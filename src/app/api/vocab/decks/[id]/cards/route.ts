import { after, NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  cardNeedsEnrichment,
  enrichParsedVocabRows,
} from '@/lib/vocab-enrich';
import {
  enrichAndPersistDeckCards,
  type PersistedCardToEnrich,
} from '@/lib/vocab-enrich-server';
import type { ParsedVocabRow } from '@/lib/vocab-types';

const INLINE_ENRICH_MAX_CARDS = 15;

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: deckId } = await context.params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const { data: deck } = await supabase
    .from('vocab_decks')
    .select('id, user_id, is_system')
    .eq('id', deckId)
    .eq('user_id', user.id)
    .eq('is_system', false)
    .maybeSingle();

  if (!deck) {
    return NextResponse.json(
      { error: 'Không tìm thấy bộ từ vựng thuộc tài khoản của bạn.' },
      { status: 404 }
    );
  }

  const body = await request.json().catch(() => null);
  const incoming: ParsedVocabRow[] = Array.isArray(body?.cards)
    ? body.cards
    : body?.term && body?.definition
    ? [body]
    : [];

  const valid = incoming
    .map((c) => ({
      term: String(c.term ?? '').trim(),
      definition: String(c.definition ?? '').trim(),
      phonetic: String(c.phonetic ?? '').trim(),
      example: String(c.example ?? '').trim(),
    }))
    .filter((c) => c.term && c.definition);

  if (valid.length === 0) {
    return NextResponse.json(
      { error: 'Vui lòng nhập đầy đủ Thuật ngữ và Định nghĩa.' },
      { status: 400 }
    );
  }

  const { data: existingLast } = await supabase
    .from('vocab_cards')
    .select('order_index')
    .eq('deck_id', deckId)
    .order('order_index', { ascending: false })
    .limit(1)
    .maybeSingle();

  const startOrder = (existingLast?.order_index ?? 0) + 1;

  const enrichInline = valid.length <= INLINE_ENRICH_MAX_CARDS;
  const preparedValid = enrichInline
    ? await enrichParsedVocabRows(valid, { concurrency: 8 })
    : valid;

  const { data: inserted, error } = await supabase
    .from('vocab_cards')
    .insert(
      preparedValid.map((c, idx) => ({
        deck_id: deckId,
        term: c.term,
        definition: c.definition,
        phonetic: c.phonetic ?? '',
        example: c.example ?? '',
        order_index: startOrder + idx,
      }))
    )
    .select('*');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (!enrichInline && Array.isArray(inserted)) {
    const pendingBg = (inserted as PersistedCardToEnrich[]).filter((c) =>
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

  // Touch parent deck updated_at
  await supabase
    .from('vocab_decks')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', deckId);

  return NextResponse.json({ cards: inserted ?? [] }, { status: 201 });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: deckId } = await context.params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const cardId = String(body?.cardId ?? '').trim();
  const term = String(body?.term ?? '').trim();
  const definition = String(body?.definition ?? '').trim();
  const phonetic = String(body?.phonetic ?? '').trim();
  const example = String(body?.example ?? '').trim();

  if (!cardId || !term || !definition) {
    return NextResponse.json(
      { error: 'Thiếu thông tin thẻ hoặc Thuật ngữ/Định nghĩa trống.' },
      { status: 400 }
    );
  }

  const { data: updated, error } = await supabase
    .from('vocab_cards')
    .update({ term, definition, phonetic, example })
    .eq('id', cardId)
    .eq('deck_id', deckId)
    .select('*')
    .maybeSingle();

  if (error || !updated) {
    return NextResponse.json(
      { error: error?.message || 'Không thể cập nhật thẻ này.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ card: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: deckId } = await context.params;
  const queryCardId = request.nextUrl.searchParams.get('cardId');
  const body = queryCardId ? null : await request.json().catch(() => null);
  const targetCardIds: string[] = queryCardId
    ? [queryCardId.trim()]
    : Array.isArray(body?.cardIds)
      ? Array.from(
          new Set(
            body.cardIds
              .map((x: unknown) => String(x ?? '').trim())
              .filter((x: string) => x.length > 0)
          )
        )
      : [];

  if (targetCardIds.length === 0) {
    return NextResponse.json(
      { error: 'Thiếu mã thẻ từ cần xóa.' },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const { data: ownedDeck } = await supabase
    .from('vocab_decks')
    .select('id')
    .eq('id', deckId)
    .eq('user_id', user.id)
    .eq('is_system', false)
    .maybeSingle();

  if (!ownedDeck) {
    return NextResponse.json(
      { error: 'Không có quyền xóa thẻ trong bộ từ vựng này.' },
      { status: 403 }
    );
  }

  const { error, count } = await supabase
    .from('vocab_cards')
    .delete({ count: 'exact' })
    .eq('deck_id', deckId)
    .in('id', targetCardIds);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!count) {
    return NextResponse.json(
      { error: 'Không tìm thấy thẻ từ hoặc thẻ đã bị xóa trước đó.' },
      { status: 404 }
    );
  }

  await supabase
    .from('vocab_decks')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', deckId);

  return NextResponse.json({ deleted: true, deletedCount: count });
}
