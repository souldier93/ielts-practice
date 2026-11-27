import { NextResponse, type NextRequest } from 'next/server';
import { getExerciseBySlugOrId } from '@/lib/data';
import { createSupabaseServerClient } from '@/lib/supabase/server';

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
      { error: 'Vui lòng đăng nhập để lưu tiến độ học tập.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const exerciseId = body?.exerciseId as string | undefined;
  const forceNew = Boolean(body?.forceNew);

  if (!exerciseId) {
    return NextResponse.json(
      { error: 'Thiếu mã bài luyện tập (exerciseId).' },
      { status: 400 }
    );
  }

  const exercise = await getExerciseBySlugOrId(exerciseId);
  if (!exercise) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài luyện tập yêu cầu.' },
      { status: 404 }
    );
  }

  const { data: existing } = await supabase
    .from('attempts')
    .select('*')
    .eq('user_id', user.id)
    .eq('exercise_id', exercise.id)
    .eq('status', 'in_progress')
    .maybeSingle();

  if (existing && !forceNew) {
    return NextResponse.json({ attempt: existing });
  }

  if (existing && forceNew) {
    // Reset current in_progress draft cleanly if user explicitly asks to restart
    const { data: resetAttempt, error: resetErr } = await supabase
      .from('attempts')
      .update({
        draft_data: {},
        started_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .eq('user_id', user.id)
      .select('*')
      .single();

    if (resetErr) {
      return NextResponse.json({ error: resetErr.message }, { status: 500 });
    }
    return NextResponse.json({ attempt: resetAttempt });
  }

  const { data: created, error } = await supabase
    .from('attempts')
    .insert({
      user_id: user.id,
      exercise_id: exercise.id,
      status: 'in_progress',
      draft_data: {},
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ attempt: created }, { status: 201 });
}
