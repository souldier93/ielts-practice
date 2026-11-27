import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { slugifyDeckTitle } from '@/lib/vocab-utils';
import type { MockVocabItem } from '@/lib/mock-tests/types';

/**
 * One-click "Lưu sang mục Từ vựng" from a Mock Test Solutions page.
 * Finds or creates a user deck for that mock test and inserts unique terms.
 */
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Vui lòng đăng nhập để lưu từ vựng vào kho cá nhân.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const deckTitle = String(body?.deckTitle ?? 'Từ vựng giải đề IELTS').trim();
  const items = Array.isArray(body?.items) ? (body.items as MockVocabItem[]) : [];

  const validItems = items
    .map((i) => ({
      term: String(i?.term ?? '').trim(),
      definition: String(i?.definition ?? '').trim(),
      phonetic: String(i?.phonetic ?? '').trim(),
      example: String(i?.example ?? '').trim(),
    }))
    .filter((i) => i.term && i.definition);

  if (validItems.length === 0) {
    return NextResponse.json(
      { error: 'Không có từ vựng hợp lệ để lưu.' },
      { status: 400 }
    );
  }

  // Reuse existing user deck with same title if present
  let { data: deck } = await supabase
    .from('vocab_decks')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_system', false)
    .eq('title', deckTitle)
    .maybeSingle();

  if (!deck) {
    const { data: created, error: createErr } = await supabase
      .from('vocab_decks')
      .insert({
        user_id: user.id,
        slug: slugifyDeckTitle(deckTitle),
        title: deckTitle,
        description: 'Từ vựng và cụm từ học thuật được lưu từ phần Giải đề IELTS.',
        is_system: false,
        source_lang: 'en',
        target_lang: 'vi',
      })
      .select('*')
      .single();

    if (createErr || !created) {
      return NextResponse.json(
        { error: createErr?.message || 'Không thể tạo bộ từ vựng.' },
        { status: 500 }
      );
    }
    deck = created;
  }

  const { data: existingCards } = await supabase
    .from('vocab_cards')
    .select('term, order_index')
    .eq('deck_id', deck.id);

  const existingTerms = new Set(
    (existingCards ?? []).map((c) => c.term.trim().toLowerCase())
  );
  const maxOrder = (existingCards ?? []).reduce(
    (max, c) => Math.max(max, c.order_index ?? 0),
    0
  );

  const newRows = validItems
    .filter((i) => !existingTerms.has(i.term.toLowerCase()))
    .map((i, idx) => ({
      deck_id: deck.id,
      term: i.term,
      definition: i.definition,
      phonetic: i.phonetic,
      example: i.example,
      order_index: maxOrder + idx + 1,
    }));

  if (newRows.length > 0) {
    const { error: insertErr } = await supabase
      .from('vocab_cards')
      .insert(newRows);
    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }
  }

  return NextResponse.json({
    deckSlug: deck.slug,
    deckTitle: deck.title,
    addedCount: newRows.length,
    alreadyExistedCount: validItems.length - newRows.length,
  });
}
