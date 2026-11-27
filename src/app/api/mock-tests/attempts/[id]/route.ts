import { NextResponse, type NextRequest } from 'next/server';
import { getMockTestBySlug } from '@/lib/mock-tests';
import {
  computeOverallBand,
  computeWritingBand,
  createInitialMockDraft,
  mergeMockDraft,
} from '@/lib/mock-tests/scoring';
import type { MockAttemptRow, MockDraft, MockSection } from '@/lib/mock-tests/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const VALID_ACTIVE_SECTIONS: MockSection[] = ['listening', 'reading', 'writing'];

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

  const { data: attempt, error } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error || !attempt) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài thi thử hoặc không có quyền truy cập.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ attempt });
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
      { error: 'Phiên đăng nhập đã hết hạn.' },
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
  const body = await request.json().catch(() => null);

  // Post-submission: allow learner to update optional self-assessed Writing bands
  if (typed.status === 'submitted' && typed.result) {
    const parseBand = (val: unknown): number | null => {
      if (val === null || val === undefined || val === '') return null;
      const n = Number(val);
      if (!Number.isFinite(n) || n < 0 || n > 9) return null;
      return Math.round(n * 2) / 2;
    };

    const selfTask1 = parseBand(body?.selfTask1);
    const selfTask2 = parseBand(body?.selfTask2);
    const writingBand = computeWritingBand(selfTask1, selfTask2);
    const overall = computeOverallBand(
      writingBand !== null
        ? [typed.result.listening.band, typed.result.reading.band, writingBand]
        : [typed.result.listening.band, typed.result.reading.band]
    );

    const updatedResult = {
      ...typed.result,
      writing: {
        ...typed.result.writing,
        selfTask1,
        selfTask2,
        band: writingBand,
      },
      overall,
      overallIncludesWriting: writingBand !== null,
    };

    const { data: updated, error } = await supabase
      .from('mock_test_attempts')
      .update({
        result: updatedResult,
        writing_band: writingBand,
        overall_band: overall,
      })
      .eq('id', id)
      .eq('user_id', user.id)
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ attempt: updated });
  }

  // In-progress auto-save & section advance
  const test = getMockTestBySlug(typed.test_slug);
  const baseDraft = test
    ? mergeMockDraft(createInitialMockDraft(test), typed.draft)
    : typed.draft;
  const nextDraft = mergeMockDraft(
    baseDraft,
    (body?.draft ?? {}) as Partial<MockDraft>
  );

  const requestedSection = body?.currentSection as MockSection | undefined;
  const nextSection =
    requestedSection && VALID_ACTIVE_SECTIONS.includes(requestedSection)
      ? requestedSection
      : typed.current_section;

  const { data: updated, error } = await supabase
    .from('mock_test_attempts')
    .update({
      draft: nextDraft,
      current_section: nextSection,
    })
    .eq('id', id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ attempt: updated, savedAt: updated.updated_at });
}
