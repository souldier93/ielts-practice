import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { DraftData } from '@/lib/types';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Chưa đăng nhập.' }, { status: 401 });
  }

  // Relies on PostgreSQL RLS (and explicit user check) so cross-account reads return 404
  const { data: attempt, error } = await supabase
    .from('attempts')
    .select('*, exercise:exercises(*)')
    .eq('id', id)
    .maybeSingle();

  if (error || !attempt) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài làm hoặc bạn không có quyền truy cập.' },
      { status: 404 }
    );
  }

  const { data: recordings } = await supabase
    .from('speaking_recordings')
    .select('*')
    .eq('attempt_id', id)
    .order('part_number', { ascending: true });

  return NextResponse.json({
    attempt,
    recordings: recordings ?? [],
  });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const incomingDraft = (body?.draftData ?? {}) as DraftData;

  const { data: current } = await supabase
    .from('attempts')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!current) {
    return NextResponse.json(
      { error: 'Không tìm thấy bản nháp hoặc không có quyền chỉnh sửa.' },
      { status: 404 }
    );
  }

  const mergedDraft: DraftData = {
    ...(current.draft_data ?? {}),
    ...incomingDraft,
  };

  // If already submitted, allow saving self-assessment notes/checks onto result_data as well
  const updatePayload: Record<string, unknown> = {
    draft_data: mergedDraft,
  };

  if (current.status === 'submitted' && current.result_data) {
    updatePayload.result_data = {
      ...current.result_data,
      ...(incomingDraft.selfChecks ? { selfChecks: incomingDraft.selfChecks } : {}),
      ...(incomingDraft.selfBandRatings
        ? { selfBandRatings: incomingDraft.selfBandRatings }
        : {}),
      ...(incomingDraft.selfNotes !== undefined
        ? { selfNotes: incomingDraft.selfNotes }
        : {}),
    };
  }

  const { data: updated, error } = await supabase
    .from('attempts')
    .update(updatePayload)
    .eq('id', id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    attempt: updated,
    savedAt: updated.updated_at,
  });
}
