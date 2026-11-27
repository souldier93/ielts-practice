import { NextResponse, type NextRequest } from 'next/server';
import { getMockTestBySlug } from '@/lib/mock-tests';
import {
  createInitialMockDraft,
  gradeMockTest,
  mergeMockDraft,
} from '@/lib/mock-tests/scoring';
import type { MockAttemptRow, MockDraft } from '@/lib/mock-tests/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';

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
      { error: 'Vui lòng đăng nhập trước khi nộp đề thi thử.' },
      { status: 401 }
    );
  }

  const { data: current } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!current) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài thi thử.' },
      { status: 404 }
    );
  }

  const typed = current as MockAttemptRow;
  if (typed.status === 'submitted') {
    return NextResponse.json({ attempt: typed });
  }

  const test = getMockTestBySlug(typed.test_slug);
  if (!test) {
    return NextResponse.json(
      { error: 'Không tìm thấy dữ liệu đề thi.' },
      { status: 404 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const finalDraft = mergeMockDraft(
    mergeMockDraft(createInitialMockDraft(test), typed.draft),
    (body?.draft ?? {}) as Partial<MockDraft>
  );

  const result = gradeMockTest(test, finalDraft);

  const { data: submitted, error } = await supabase
    .from('mock_test_attempts')
    .update({
      status: 'submitted',
      current_section: 'completed',
      draft: finalDraft,
      result,
      listening_band: result.listening.band,
      reading_band: result.reading.band,
      writing_band: result.writing.band,
      overall_band: result.overall,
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
