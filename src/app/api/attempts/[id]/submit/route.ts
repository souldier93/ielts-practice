import { NextResponse, type NextRequest } from 'next/server';
import { getExerciseBySlugOrId } from '@/lib/data';
import { countWords, gradeObjectiveQuestions } from '@/lib/grading';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { AttemptResultData, DraftData, SpeakingRecordingRecord } from '@/lib/types';

export async function POST(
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
      { error: 'Vui lòng đăng nhập trước khi nộp bài.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const incomingDraft = (body?.draftData ?? {}) as DraftData;

  const { data: current } = await supabase
    .from('attempts')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!current) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài làm hoặc bạn không có quyền nộp bài này.' },
      { status: 404 }
    );
  }

  if (current.status === 'submitted') {
    return NextResponse.json({ attempt: current });
  }

  const exercise = await getExerciseBySlugOrId(current.exercise_id);
  if (!exercise) {
    return NextResponse.json(
      { error: 'Không tìm thấy đề bài tương ứng.' },
      { status: 404 }
    );
  }

  const finalDraft: DraftData = {
    ...(current.draft_data ?? {}),
    ...incomingDraft,
  };

  let resultData: AttemptResultData;
  let score = 0;
  let maxScore = 0;

  if (
    exercise.content.kind === 'listening' ||
    exercise.content.kind === 'reading'
  ) {
    resultData = gradeObjectiveQuestions(
      exercise.content.kind,
      exercise.content.questions,
      finalDraft.answers ?? {},
      finalDraft.elapsedSeconds ?? 0
    );
    score = resultData.correctCount ?? 0;
    maxScore = resultData.totalQuestions ?? exercise.content.questions.length;
  } else if (exercise.content.kind === 'writing') {
    const essay = (finalDraft.essayText ?? '').trim();
    if (!essay) {
      return NextResponse.json(
        { error: 'Vui lòng nhập nội dung bài viết trước khi nộp bài.' },
        { status: 400 }
      );
    }
    const words = countWords(essay);
    score = words;
    maxScore = exercise.content.minWords;
    resultData = {
      kind: 'writing',
      wordCount: words,
      minWords: exercise.content.minWords,
      submittedEssay: essay,
      elapsedSeconds: finalDraft.elapsedSeconds ?? 0,
      selfChecks: finalDraft.selfChecks ?? {},
      selfBandRatings: finalDraft.selfBandRatings ?? {},
      selfNotes: finalDraft.selfNotes ?? '',
    };
  } else {
    const { data: recs } = await supabase
      .from('speaking_recordings')
      .select('*')
      .eq('attempt_id', id);

    const typedRecs = (recs as SpeakingRecordingRecord[]) ?? [];
    const recordedParts = typedRecs.map((r) => r.part_number);
    score = exercise.content.parts.length;
    maxScore = exercise.content.parts.length;
    resultData = {
      kind: 'speaking',
      completedParts: exercise.content.parts.map((p) => p.partNumber),
      recordedParts,
      elapsedSeconds: finalDraft.elapsedSeconds ?? 0,
      selfChecks: finalDraft.selfChecks ?? {},
      selfBandRatings: finalDraft.selfBandRatings ?? {},
      selfNotes: finalDraft.selfNotes ?? '',
    };
  }

  const { data: submitted, error } = await supabase
    .from('attempts')
    .update({
      status: 'submitted',
      draft_data: finalDraft,
      result_data: resultData,
      score,
      max_score: maxScore,
      submitted_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ attempt: submitted });
}
