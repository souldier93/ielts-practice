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
  const hasTitleField = body && Object.prototype.hasOwnProperty.call(body, 'title');
  const hasDescField = body && Object.prototype.hasOwnProperty.call(body, 'description');
  const hasFolderField = body && Object.prototype.hasOwnProperty.call(body, 'folderId');

  const patch: Record<string, unknown> = {};

  if (hasTitleField) {
    const title = String(body?.title ?? '').trim();
    if (!title) {
      return NextResponse.json(
        { error: 'Tên bộ từ vựng không được để trống.' },
        { status: 400 }
      );
    }
    patch.title = title;
  }

  if (hasDescField) {
    patch.description = String(body?.description ?? '').trim();
  }

  if (hasFolderField) {
    const rawFolderId = body?.folderId;
    if (rawFolderId === null || rawFolderId === '') {
      patch.folder_id = null;
    } else {
      const folderId = String(rawFolderId).trim();
      const { data: ownedFolder } = await supabase
        .from('vocab_folders')
        .select('id')
        .eq('id', folderId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (!ownedFolder) {
        return NextResponse.json(
          { error: 'Thư mục đích không tồn tại hoặc không thuộc tài khoản của bạn.' },
          { status: 404 }
        );
      }
      patch.folder_id = folderId;
    }
  }

  if (Object.keys(patch).length === 0) {
    return NextResponse.json(
      { error: 'Không có thông tin nào cần cập nhật.' },
      { status: 400 }
    );
  }

  const { data: updated, error } = await supabase
    .from('vocab_decks')
    .update(patch)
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
