import { NextResponse, type NextRequest } from 'next/server';
import { getMockTestBySlug } from '@/lib/mock-tests';
import { createInitialMockDraft } from '@/lib/mock-tests/scoring';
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
      { error: 'Vui lòng đăng nhập để lưu tiến độ đề thi thử.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const testSlug = String(body?.testSlug ?? '').trim();
  const forceNew = Boolean(body?.forceNew);

  const test = getMockTestBySlug(testSlug);
  if (!test) {
    return NextResponse.json(
      { error: 'Không tìm thấy đề thi thử yêu cầu.' },
      { status: 404 }
    );
  }

  const { data: existing } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('user_id', user.id)
    .eq('test_slug', test.slug)
    .eq('status', 'in_progress')
    .maybeSingle();

  if (existing && !forceNew) {
    return NextResponse.json({ attempt: existing });
  }

  const freshDraft = createInitialMockDraft(test);

  if (existing && forceNew) {
    const { data: resetRow, error } = await supabase
      .from('mock_test_attempts')
      .update({
        current_section: 'listening',
        draft: freshDraft,
        started_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .eq('user_id', user.id)
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ attempt: resetRow });
  }

  const { data: created, error } = await supabase
    .from('mock_test_attempts')
    .insert({
      user_id: user.id,
      test_slug: test.slug,
      status: 'in_progress',
      current_section: 'listening',
      draft: freshDraft,
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ attempt: created }, { status: 201 });
}
