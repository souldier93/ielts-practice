import { createSupabaseServerClient } from './supabase/server';
import { findSampleVocabBundle, SAMPLE_VOCAB_BUNDLES } from './vocab-sample';
import type {
  VocabCard,
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
  VocabDeckSummary,
  VocabFolder,
} from './vocab-types';

function mergeCardsWithProgress(
  cards: VocabCard[],
  progressRows: VocabCardProgress[]
): VocabCardWithProgress[] {
  const map = new Map(progressRows.map((p) => [p.card_id, p]));
  return cards
    .sort((a, b) => a.order_index - b.order_index)
    .map((card) => {
      const p = map.get(card.id);
      return {
        ...card,
        is_starred: p?.is_starred ?? false,
        flashcard_status: p?.flashcard_status ?? 'unseen',
        learn_status: p?.learn_status ?? 'unseen',
        correct_count: p?.correct_count ?? 0,
        wrong_count: p?.wrong_count ?? 0,
      };
    });
}

function buildSampleDeckSummaries(): VocabDeckSummary[] {
  return SAMPLE_VOCAB_BUNDLES.map((b) => ({
    ...b.deck,
    cardCount: b.cards.length,
    starredCount: 0,
    knownCount: 0,
    masteredCount: 0,
    learnedCount: 0,
    learningCount: 0,
  }));
}

export async function getVocabDecksForUserWithStatus(
  userId: string | null
): Promise<{
  decks: VocabDeckSummary[];
  source: 'db' | 'fallback';
  progressLoaded: boolean;
}> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return {
        decks: buildSampleDeckSummaries(),
        source: 'fallback',
        progressLoaded: !userId,
      };
    }

    const { data: rawDecks, error } = await supabase
      .from('vocab_decks')
      .select('*, vocab_cards(count)')
      .order('is_system', { ascending: false })
      .order('updated_at', { ascending: false });

    if (error || !rawDecks || rawDecks.length === 0) {
      return {
        decks: buildSampleDeckSummaries(),
        source: 'fallback',
        progressLoaded: false,
      };
    }

    type DeckWithCardCountRow = VocabDeck & {
      vocab_cards?: Array<{ count?: number | null }> | null;
    };

    const cardCountMap = new Map<string, number>();
    const decks: VocabDeck[] = (rawDecks as DeckWithCardCountRow[]).map((row) => {
      const { vocab_cards: countRel, ...deck } = row;
      const countVal = Number(countRel?.[0]?.count ?? 0);
      cardCountMap.set(deck.id, Number.isFinite(countVal) ? countVal : 0);
      return deck;
    });

    const deckIds = decks.map((d) => d.id);

    type ProgressSummaryRow = {
      deck_id: string;
      is_starred: boolean;
      flashcard_status: string;
      learn_status: string;
    };

    const progressRows: ProgressSummaryRow[] = [];
    let progressError = false;
    if (userId && deckIds.length > 0) {
      const PAGE_SIZE = 1000;
      for (let page = 0; page < 15; page++) {
        const from = page * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;
        const { data: batch, error: batchError } = await supabase
          .from('vocab_card_progress')
          .select('deck_id, is_starred, flashcard_status, learn_status')
          .eq('user_id', userId)
          .in('deck_id', deckIds)
          .range(from, to);

        if (batchError) {
          progressError = true;
          break;
        }
        const typedBatch = (batch ?? []) as ProgressSummaryRow[];
        progressRows.push(...typedBatch);
        if (typedBatch.length < PAGE_SIZE) {
          break;
        }
      }
    }

    const progressLoaded = !userId || !progressError;

    type DeckPrefRow = {
      deck_id: string;
      is_pinned: boolean;
      pinned_at: string | null;
      is_completed: boolean;
      completed_at: string | null;
    };
    const prefMap = new Map<string, DeckPrefRow>();
    if (userId && deckIds.length > 0) {
      const { data: prefs } = await supabase
        .from('vocab_deck_preferences')
        .select('deck_id, is_pinned, pinned_at, is_completed, completed_at')
        .eq('user_id', userId)
        .in('deck_id', deckIds);
      if (Array.isArray(prefs)) {
        for (const p of prefs as DeckPrefRow[]) {
          prefMap.set(p.deck_id, p);
        }
      }
    }

    const statsMap = new Map<
      string,
      {
        starred: number;
        known: number;
        mastered: number;
        learned: number;
        learning: number;
      }
    >();
    if (progressLoaded) {
      for (const row of progressRows ?? []) {
        const cur = statsMap.get(row.deck_id) ?? {
          starred: 0,
          known: 0,
          mastered: 0,
          learned: 0,
          learning: 0,
        };
        const isKnown = row.flashcard_status === 'known';
        const isMastered = row.learn_status === 'mastered';
        const isLearned = isKnown || isMastered;
        const isLearning =
          !isLearned &&
          (row.flashcard_status === 'learning' ||
            row.learn_status === 'learning');

        if (row.is_starred) cur.starred++;
        if (isKnown) cur.known++;
        if (isMastered) cur.mastered++;
        if (isLearned) cur.learned++;
        if (isLearning) cur.learning++;
        statsMap.set(row.deck_id, cur);
      }
    }

    return {
      decks: (decks as VocabDeck[]).map((deck) => {
        const s = statsMap.get(deck.id) ?? {
          starred: 0,
          known: 0,
          mastered: 0,
          learned: 0,
          learning: 0,
        };
        const pref = prefMap.get(deck.id);
        return {
          ...deck,
          isPinned: Boolean(pref?.is_pinned),
          pinnedAt: pref?.pinned_at ?? null,
          isCompletedManual: Boolean(pref?.is_completed),
          completedAt: pref?.completed_at ?? null,
          cardCount: cardCountMap.get(deck.id) ?? 0,
          starredCount: s.starred,
          knownCount: s.known,
          masteredCount: s.mastered,
          learnedCount: s.learned,
          learningCount: s.learning,
        };
      }),
      source: 'db',
      progressLoaded,
    };
  } catch {
    return {
      decks: buildSampleDeckSummaries(),
      source: 'fallback',
      progressLoaded: false,
    };
  }
}

export async function getVocabDecksForUser(
  userId: string | null
): Promise<VocabDeckSummary[]> {
  const { decks } = await getVocabDecksForUserWithStatus(userId);
  return decks;
}

export async function getVocabFoldersForUser(
  userId: string | null
): Promise<VocabFolder[]> {
  if (!userId) return [];
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('vocab_folders')
      .select('id, user_id, name, description, created_at, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error || !Array.isArray(data)) return [];
    return data as VocabFolder[];
  } catch {
    return [];
  }
}

export async function getVocabDeckWithCards(
  slugOrId: string,
  userId: string | null
): Promise<{ deck: VocabDeck; cards: VocabCardWithProgress[] } | null> {
  try {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          slugOrId
        );
      const q = supabase.from('vocab_decks').select('*');
      const { data: deck } = isUuid
        ? await q.eq('id', slugOrId).maybeSingle()
        : await q.eq('slug', slugOrId).maybeSingle();

      if (deck) {
        const typedDeck = deck as VocabDeck;
        const [
          { data: cards },
          { data: progress, error: progressError },
          { data: pref },
        ] = await Promise.all([
          supabase
            .from('vocab_cards')
            .select('*')
            .eq('deck_id', typedDeck.id)
            .order('order_index', { ascending: true })
            .order('created_at', { ascending: true }),
          userId
            ? supabase
                .from('vocab_card_progress')
                .select('*')
                .eq('user_id', userId)
                .eq('deck_id', typedDeck.id)
            : Promise.resolve({ data: [], error: null }),
          userId
            ? supabase
                .from('vocab_deck_preferences')
                .select('is_pinned, pinned_at, is_completed, completed_at')
                .eq('user_id', userId)
                .eq('deck_id', typedDeck.id)
                .maybeSingle()
            : Promise.resolve({ data: null }),
        ]);

        const enrichedDeck: VocabDeck = {
          ...typedDeck,
          isPinned: Boolean(pref?.is_pinned),
          pinnedAt: pref?.pinned_at ?? null,
          isCompletedManual: Boolean(pref?.is_completed),
          completedAt: pref?.completed_at ?? null,
        };

        return {
          deck: enrichedDeck,
          cards: mergeCardsWithProgress(
            (cards as VocabCard[]) ?? [],
            progressError ? [] : ((progress as VocabCardProgress[]) ?? [])
          ),
        };
      }
    }
  } catch {
    // Fallback below
  }

  const sample = findSampleVocabBundle(slugOrId);
  if (!sample) return null;
  return {
    deck: sample.deck,
    cards: mergeCardsWithProgress(sample.cards, []),
  };
}
