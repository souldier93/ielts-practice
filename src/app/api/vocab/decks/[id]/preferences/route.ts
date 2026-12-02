import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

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
    return NextResponse.json(
      { error: 'Vui lòng đăng nhập để lưu trạng thái học phần.' },
      { status: 401 }
    );
  }

  // Verify deck is visible to user (system deck or own personal deck)
  const { data: deck } = await supabase
    .from('vocab_decks')
    .select('id, is_system, user_id')
    .eq('id', deckId)
    .maybeSingle();

  if (!deck || (!deck.is_system && deck.user_id !== user.id)) {
    return NextResponse.json(
      { error: 'Không tìm thấy học phần hoặc không có quyền cập nhật.' },
      { status: 404 }
    );
  }

  const body = await request.json().catch(() => null);
  const hasPinned = Boolean(
    body && Object.prototype.hasOwnProperty.call(body, 'isPinned')
  );
  const hasCompleted = Boolean(
    body && Object.prototype.hasOwnProperty.call(body, 'isCompleted')
  );

  if (!hasPinned && !hasCompleted) {
    return NextResponse.json(
      { error: 'Thiếu trường isPinned hoặc isCompleted cần cập nhật.' },
      { status: 400 }
    );
  }

  const { data: existing } = await supabase
    .from('vocab_deck_preferences')
    .select('is_pinned, pinned_at, is_completed, completed_at')
    .eq('user_id', user.id)
    .eq('deck_id', deckId)
    .maybeSingle();

  const nowIso = new Date().toISOString();
  const nextPinned = hasPinned
    ? Boolean(body.isPinned)
    : Boolean(existing?.is_pinned);
  const nextPinnedAt = hasPinned
    ? nextPinned
      ? nowIso
      : null
    : existing?.pinned_at ?? null;

  const nextCompleted = hasCompleted
    ? Boolean(body.isCompleted)
    : Boolean(existing?.is_completed);
  const nextCompletedAt = hasCompleted
    ? nextCompleted
      ? nowIso
      : null
    : existing?.completed_at ?? null;

  const { data: saved, error } = await supabase
    .from('vocab_deck_preferences')
    .upsert(
      {
        user_id: user.id,
        deck_id: deckId,
        is_pinned: nextPinned,
        pinned_at: nextPinnedAt,
        is_completed: nextCompleted,
        completed_at: nextCompletedAt,
      },
      { onConflict: 'user_id,deck_id' }
    )
    .select('deck_id, is_pinned, pinned_at, is_completed, completed_at')
    .single();

  if (error || !saved) {
    return NextResponse.json(
      { error: error?.message || 'Không thể lưu trạng thái ghim / hoàn thành.' },
      { status: 500 }
    );
  }

  return NextResponse.json({
    preference: {
      deckId: saved.deck_id,
      isPinned: Boolean(saved.is_pinned),
      pinnedAt: saved.pinned_at ?? null,
      isCompletedManual: Boolean(saved.is_completed),
      completedAt: saved.completed_at ?? null,
    },
  });
}
