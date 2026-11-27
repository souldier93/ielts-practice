import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getVocabDecksForUser } from '@/lib/vocab-data';
import { slugifyDeckTitle } from '@/lib/vocab-utils';
import type { ParsedVocabRow } from '@/lib/vocab-types';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const user = supabase
    ? (await supabase.auth.getUser()).data.user
    : null;
  const decks = await getVocabDecksForUser(user?.id ?? null);
  return NextResponse.json(
    { decks },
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

  const slug = slugifyDeckTitle(title);

  const { data: deck, error: deckErr } = await supabase
    .from('vocab_decks')
    .insert({
      user_id: user.id,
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

  const cardRows = validCards.map((c, idx) => ({
    deck_id: deck.id,
    term: c.term,
    definition: c.definition,
    phonetic: c.phonetic,
    example: c.example,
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

  return NextResponse.json(
    { deck, cards: insertedCards ?? [] },
    { status: 201 }
  );
}
