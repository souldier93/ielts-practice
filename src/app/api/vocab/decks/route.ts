import { after, NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  getVocabDecksForUserWithStatus,
  getVocabFoldersForUser,
} from '@/lib/vocab-data';
import {
  cardNeedsEnrichment,
  enrichParsedVocabRows,
} from '@/lib/vocab-enrich';
import {
  enrichAndPersistDeckCards,
  type PersistedCardToEnrich,
} from '@/lib/vocab-enrich-server';
import { slugifyDeckTitle } from '@/lib/vocab-utils';
import type { ParsedVocabRow } from '@/lib/vocab-types';

const INLINE_ENRICH_MAX_CARDS = 15;

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Chưa cấu hình kết nối Supabase.' },
      { status: 503 }
    );
  }

  let user: { id: string } | null = null;
  let authReachable = true;

  try {
    const { data, error } = await supabase.auth.getUser();
    if (error && (error.status === 0 || error.name === 'AuthRetryableFetchError')) {
      authReachable = false;
    } else {
      user = data.user;
    }
  } catch {
    authReachable = false;
  }

  if (!user) {
    return NextResponse.json(
      { error: 'Vui lòng đăng nhập để sử dụng kho từ vựng.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const [{ decks, source, progressLoaded }, folders] = await Promise.all([
    getVocabDecksForUserWithStatus(user.id),
    getVocabFoldersForUser(user.id),
  ]);

  return NextResponse.json(
    {
      decks,
      folders,
      authenticated: true,
      userId: user.id,
      progressLoaded: authReachable && progressLoaded,
      source,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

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
      { error: 'Vui lòng đăng nhập để tạo và lưu bộ từ vựng cá nhân.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const title = String(body?.title ?? '').trim();
  const description = String(body?.description ?? '').trim();
  const rawCards = Array.isArray(body?.cards) ? (body.cards as ParsedVocabRow[]) : [];

  if (!title) {
    return NextResponse.json(
      { error: 'Vui lòng nhập tên bộ từ vựng.' },
      { status: 400 }
    );
  }

  const validCards = rawCards
    .map((c) => ({
      term: String(c?.term ?? '').trim(),
      definition: String(c?.definition ?? '').trim(),
      phonetic: String(c?.phonetic ?? '').trim(),
      example: String(c?.example ?? '').trim(),
    }))
    .filter((c) => c.term.length > 0 && c.definition.length > 0);

  if (validCards.length === 0) {
    return NextResponse.json(
      { error: 'Bộ từ vựng cần có ít nhất 1 cặp Thuật ngữ — Định nghĩa.' },
      { status: 400 }
    );
  }

  const rawFolderId =
    typeof body?.folderId === 'string' ? body.folderId.trim() : '';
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

  const slug = slugifyDeckTitle(title);

  const { data: deck, error: deckErr } = await supabase
    .from('vocab_decks')
    .insert({
      user_id: user.id,
      ...(resolvedFolderId ? { folder_id: resolvedFolderId } : {}),
      slug,
      title,
      description,
      is_system: false,
      source_lang: 'en',
      target_lang: 'vi',
    })
    .select('*')
    .single();

  if (deckErr || !deck) {
    return NextResponse.json(
      { error: deckErr?.message || 'Không thể tạo bộ từ vựng.' },
      { status: 500 }
    );
  }

  const enrichInline = validCards.length <= INLINE_ENRICH_MAX_CARDS;
  const preparedCards = enrichInline
    ? await enrichParsedVocabRows(validCards, { concurrency: 8 })
    : validCards;

  const cardRows = preparedCards.map((c, idx) => ({
    deck_id: deck.id,
    term: c.term,
    definition: c.definition,
    phonetic: c.phonetic ?? '',
    example: c.example ?? '',
    order_index: idx + 1,
  }));

  const { data: insertedCards, error: cardsErr } = await supabase
    .from('vocab_cards')
    .insert(cardRows)
    .select('*');

  if (cardsErr) {
    // Clean up empty deck on partial failure
    await supabase.from('vocab_decks').delete().eq('id', deck.id);
    return NextResponse.json({ error: cardsErr.message }, { status: 500 });
  }

  if (!enrichInline && Array.isArray(insertedCards)) {
    const pendingBg = (insertedCards as PersistedCardToEnrich[]).filter((c) =>
      cardNeedsEnrichment(c)
    );
    if (pendingBg.length > 0) {
      after(async () => {
        try {
          await enrichAndPersistDeckCards(supabase, pendingBg, {
            chunkSize: 25,
            concurrency: 8,
          });
        } catch {
          // Non-fatal; deck page auto-enriches remaining cards cleanly
        }
      });
    }
  }

  return NextResponse.json(
    { deck, cards: insertedCards ?? [] },
    { status: 201 }
  );
}
