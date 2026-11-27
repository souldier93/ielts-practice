import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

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
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const title = String(body?.title ?? '').trim();
  const description = String(body?.description ?? '').trim();

  if (!title) {
    return NextResponse.json(
      { error: 'Tên bộ từ vựng không được để trống.' },
      { status: 400 }
    );
  }

  const { data: updated, error } = await supabase
    .from('vocab_decks')
    .update({ title, description })
    .eq('id', id)
    .eq('user_id', user.id)
    .eq('is_system', false)
    .select('*')
    .maybeSingle();

  if (error || !updated) {
    return NextResponse.json(
      { error: error?.message || 'Không có quyền sửa bộ từ vựng này.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ deck: updated });
}

export async function DELETE(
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
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const { error, count } = await supabase
    .from('vocab_decks')
    .delete({ count: 'exact' })
    .eq('id', id)
    .eq('user_id', user.id)
    .eq('is_system', false);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!count) {
    return NextResponse.json(
      { error: 'Không tìm thấy bộ từ vựng hoặc không thể xóa bộ mặc định.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true });
}
