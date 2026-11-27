import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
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
  const deckId = String(body?.deckId ?? '').trim();

  if (!cardId || !deckId) {
    return NextResponse.json(
      { error: 'Thiếu cardId hoặc deckId.' },
      { status: 400 }
    );
  }

  const { data: existing } = await supabase
    .from('vocab_card_progress')
    .select('*')
    .eq('user_id', user.id)
    .eq('card_id', cardId)
    .maybeSingle();

  const nextRow = {
    user_id: user.id,
    card_id: cardId,
    deck_id: deckId,
    is_starred:
      typeof body?.is_starred === 'boolean'
        ? body.is_starred
        : (existing?.is_starred ?? false),
    flashcard_status:
      body?.flashcard_status ?? existing?.flashcard_status ?? 'unseen',
    learn_status: body?.learn_status ?? existing?.learn_status ?? 'unseen',
    correct_count:
      (existing?.correct_count ?? 0) + (body?.incrementCorrect ? 1 : 0),
    wrong_count: (existing?.wrong_count ?? 0) + (body?.incrementWrong ? 1 : 0),
  };

  const { data: saved, error } = await supabase
    .from('vocab_card_progress')
    .upsert(nextRow, { onConflict: 'user_id,card_id' })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ progress: saved });
}

export async function DELETE(request: NextRequest) {
  const deckId = request.nextUrl.searchParams.get('deckId');
  const mode = request.nextUrl.searchParams.get('mode'); // 'flashcards' | 'learn'
  if (!deckId || (mode !== 'flashcards' && mode !== 'learn')) {
    return NextResponse.json(
      { error: 'Thiếu deckId hoặc mode (flashcards/learn).' },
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

  const patch =
    mode === 'flashcards'
      ? { flashcard_status: 'unseen' }
      : { learn_status: 'unseen' };

  const { error } = await supabase
    .from('vocab_card_progress')
    .update(patch)
    .eq('user_id', user.id)
    .eq('deck_id', deckId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reset: true });
}
