import { after, NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  normalizeDeckTitleKey,
  sanitizeQuizletDeck,
  type QuizletImportDeck,
} from '@/lib/quizlet-import';
import {
  cardNeedsEnrichment,
  enrichParsedVocabRows,
} from '@/lib/vocab-enrich';
import {
  enrichAndPersistDeckCards,
  type PersistedCardToEnrich,
} from '@/lib/vocab-enrich-server';
import { slugifyDeckTitle } from '@/lib/vocab-utils';

const MAX_DECKS_PER_BATCH = 60;
const CARD_INSERT_CHUNK_SIZE = 500;
const INLINE_ENRICH_MAX_CARDS = 15;

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Chưa cấu hình kết nối Supabase.' },
      { status: 503 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Vui lòng đăng nhập để nhập bộ từ vựng từ Quizlet.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const rawDecks = Array.isArray(body?.decks) ? body.decks : null;
  const skipDuplicates = body?.skipDuplicates !== false;
  const rawFolderId =
    typeof body?.folderId === 'string' ? body.folderId.trim() : '';

  if (!rawDecks || rawDecks.length === 0) {
    return NextResponse.json(
      { error: 'Danh sách học phần cần nhập đang trống.' },
      { status: 400 }
    );
  }

  if (rawDecks.length > MAX_DECKS_PER_BATCH) {
    return NextResponse.json(
      {
        error: `Mỗi lượt chỉ hỗ trợ tối đa ${MAX_DECKS_PER_BATCH} học phần. Hãy chia nhỏ danh sách và thử lại.`,
      },
      { status: 400 }
    );
  }

  let resolvedFolderId: string | null = null;
  if (rawFolderId) {
    const { data: ownedFolder } = await supabase
      .from('vocab_folders')
      .select('id')
      .eq('id', rawFolderId)
      .eq('user_id', user.id)
      .maybeSingle();

    if (!ownedFolder) {
      return NextResponse.json(
        { error: 'Thư mục đích không tồn tại hoặc không thuộc tài khoản của bạn.' },
        { status: 404 }
      );
    }
    resolvedFolderId = ownedFolder.id;
  }

  // Load user's existing personal deck titles once to support fast duplicate detection
  const { data: existingDecks } = await supabase
    .from('vocab_decks')
    .select('id, title, slug')
    .eq('user_id', user.id)
    .eq('is_system', false);

  const existingTitleSet = new Set(
    (existingDecks ?? []).map((d) => normalizeDeckTitleKey(String(d.title ?? '')))
  );

  const created: Array<{
    id: string;
    slug: string;
    title: string;
    cardCount: number;
  }> = [];
  const skipped: Array<{ title: string; reason: 'duplicate' }> = [];
  const failed: Array<{ title: string; error: string }> = [];
  const cardsForBackgroundEnrich: PersistedCardToEnrich[] = [];

  // Pre-count total cards across batch to decide inline vs instant background enrichment
  const totalIncomingCards = rawDecks.reduce((sum: number, item: unknown) => {
    const rec = item as Record<string, unknown> | null;
    const list = Array.isArray(rec?.cards) ? rec.cards.length : 0;
    return sum + list;
  }, 0);
  const enrichInline = totalIncomingCards <= INLINE_ENRICH_MAX_CARDS;

  for (let i = 0; i < rawDecks.length; i++) {
    const rawItem = rawDecks[i] as Record<string, unknown> | null;
    const rawTitle = String(rawItem?.title ?? rawItem?.name ?? '').trim();
    const sanitized: QuizletImportDeck | null = sanitizeQuizletDeck(rawItem);

    if (!sanitized) {
      failed.push({
        title: rawTitle || `Học phần #${i + 1}`,
        error: 'Thiếu tên học phần hoặc không có cặp Thuật ngữ — Định nghĩa hợp lệ.',
      });
      continue;
    }

    const titleKey = normalizeDeckTitleKey(sanitized.title);
    if (skipDuplicates && existingTitleSet.has(titleKey)) {
      skipped.push({ title: sanitized.title, reason: 'duplicate' });
      continue;
    }

    const description =
      sanitized.description ||
      `Nhập nhanh từ Quizlet (${sanitized.cards.length} thuật ngữ)`;

    const { data: deck, error: deckErr } = await supabase
      .from('vocab_decks')
      .insert({
        user_id: user.id,
        ...(resolvedFolderId ? { folder_id: resolvedFolderId } : {}),
        slug: slugifyDeckTitle(sanitized.title),
        title: sanitized.title,
        description,
        is_system: false,
        source_lang: 'en',
        target_lang: 'vi',
      })
      .select('id, slug, title')
      .single();

    if (deckErr || !deck) {
      failed.push({
        title: sanitized.title,
        error: deckErr?.message || 'Không thể tạo bộ từ vựng.',
      });
      continue;
    }

    const cardsToInsert = enrichInline
      ? await enrichParsedVocabRows(sanitized.cards, { concurrency: 8 })
      : sanitized.cards;

    const cardRows = cardsToInsert.map((card, idx) => ({
      deck_id: deck.id,
      term: card.term,
      definition: card.definition,
      phonetic: card.phonetic ?? '',
      example: card.example ?? '',
      order_index: idx + 1,
    }));

    let insertErrorMessage: string | null = null;
    const insertedForDeck: PersistedCardToEnrich[] = [];
    for (let start = 0; start < cardRows.length; start += CARD_INSERT_CHUNK_SIZE) {
      const chunk = cardRows.slice(start, start + CARD_INSERT_CHUNK_SIZE);
      const { data: insertedChunk, error: chunkErr } = await supabase
        .from('vocab_cards')
        .insert(chunk)
        .select('id, deck_id, term, definition, phonetic, example');
      if (chunkErr) {
        insertErrorMessage = chunkErr.message;
        break;
      }
      if (Array.isArray(insertedChunk)) {
        insertedForDeck.push(...(insertedChunk as PersistedCardToEnrich[]));
      }
    }

    if (insertErrorMessage) {
      await supabase.from('vocab_decks').delete().eq('id', deck.id);
      failed.push({
        title: sanitized.title,
        error: insertErrorMessage,
      });
      continue;
    }

    if (!enrichInline) {
      for (const insertedCard of insertedForDeck) {
        if (cardNeedsEnrichment(insertedCard)) {
          cardsForBackgroundEnrich.push(insertedCard);
        }
      }
    }

    existingTitleSet.add(titleKey);
    created.push({
      id: deck.id,
      slug: deck.slug,
      title: deck.title,
      cardCount: cardRows.length,
    });
  }

  if (cardsForBackgroundEnrich.length > 0) {
    after(async () => {
      try {
        await enrichAndPersistDeckCards(supabase, cardsForBackgroundEnrich, {
          chunkSize: 25,
          concurrency: 8,
        });
      } catch {
        // Non-fatal: deck detail page also auto-enriches any remaining missing cards seamlessly
      }
    });
  }

  const totalCardsCreated = created.reduce((sum, d) => sum + d.cardCount, 0);
  const status =
    created.length > 0 ? 201 : failed.length === 0 ? 200 : 400;

  return NextResponse.json(
    {
      created,
      skipped,
      failed,
      summary: {
        createdCount: created.length,
        skippedCount: skipped.length,
        failedCount: failed.length,
        totalCardsCreated,
        autoEnrichQueued: cardsForBackgroundEnrich.length,
      },
    },
    { status }
  );
}
