import { createSupabaseServerClient } from './supabase/server';
import { findSampleVocabBundle, SAMPLE_VOCAB_BUNDLES } from './vocab-sample';
import type {
  VocabCard,
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
  VocabDeckSummary,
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

export async function getVocabDecksForUser(
  userId: string | null
): Promise<VocabDeckSummary[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return SAMPLE_VOCAB_BUNDLES.map((b) => ({
        ...b.deck,
        cardCount: b.cards.length,
        starredCount: 0,
        knownCount: 0,
        masteredCount: 0,
      }));
    }

    const { data: decks, error } = await supabase
      .from('vocab_decks')
      .select('*')
      .order('is_system', { ascending: false })
      .order('updated_at', { ascending: false });

    if (error || !decks || decks.length === 0) {
      return SAMPLE_VOCAB_BUNDLES.map((b) => ({
        ...b.deck,
        cardCount: b.cards.length,
        starredCount: 0,
        knownCount: 0,
        masteredCount: 0,
      }));
    }

    const deckIds = (decks as VocabDeck[]).map((d) => d.id);

    const [{ data: cardRows }, { data: progressRows }] = await Promise.all([
      supabase.from('vocab_cards').select('id, deck_id').in('deck_id', deckIds),
      userId
        ? supabase
            .from('vocab_card_progress')
            .select('deck_id, is_starred, flashcard_status, learn_status')
            .eq('user_id', userId)
            .in('deck_id', deckIds)
        : Promise.resolve({ data: [] }),
    ]);

    const cardCountMap = new Map<string, number>();
    for (const row of cardRows ?? []) {
      cardCountMap.set(row.deck_id, (cardCountMap.get(row.deck_id) ?? 0) + 1);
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
        (row.flashcard_status === 'learning' || row.learn_status === 'learning');

      if (row.is_starred) cur.starred++;
      if (isKnown) cur.known++;
      if (isMastered) cur.mastered++;
      if (isLearned) cur.learned++;
      if (isLearning) cur.learning++;
      statsMap.set(row.deck_id, cur);
    }

    return (decks as VocabDeck[]).map((deck) => {
      const s = statsMap.get(deck.id) ?? {
        starred: 0,
        known: 0,
        mastered: 0,
        learned: 0,
        learning: 0,
      };
      return {
        ...deck,
        cardCount: cardCountMap.get(deck.id) ?? 0,
        starredCount: s.starred,
        knownCount: s.known,
        masteredCount: s.mastered,
        learnedCount: s.learned,
        learningCount: s.learning,
      };
    });
  } catch {
    return SAMPLE_VOCAB_BUNDLES.map((b) => ({
      ...b.deck,
      cardCount: b.cards.length,
      starredCount: 0,
      knownCount: 0,
      masteredCount: 0,
    }));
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
        const [{ data: cards }, { data: progress }] = await Promise.all([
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
            : Promise.resolve({ data: [] }),
        ]);

        return {
          deck: typedDeck,
          cards: mergeCardsWithProgress(
            (cards as VocabCard[]) ?? [],
            (progress as VocabCardProgress[]) ?? []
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
