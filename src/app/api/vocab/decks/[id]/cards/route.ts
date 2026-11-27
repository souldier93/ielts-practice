import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { ParsedVocabRow } from '@/lib/vocab-types';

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

  const { data: inserted, error } = await supabase
    .from('vocab_cards')
    .insert(
      valid.map((c, idx) => ({
        deck_id: deckId,
        term: c.term,
        definition: c.definition,
        phonetic: c.phonetic,
        example: c.example,
        order_index: startOrder + idx,
      }))
    )
    .select('*');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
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
  const cardId = request.nextUrl.searchParams.get('cardId');
  if (!cardId) {
    return NextResponse.json({ error: 'Thiếu cardId.' }, { status: 400 });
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

  const { error, count } = await supabase
    .from('vocab_cards')
    .delete({ count: 'exact' })
    .eq('id', cardId)
    .eq('deck_id', deckId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!count) {
    return NextResponse.json(
      { error: 'Không tìm thấy thẻ hoặc không có quyền xóa.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true });
}
