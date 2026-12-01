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
  const name = String(body?.name ?? '').trim().slice(0, 100);
  const description = String(body?.description ?? '').trim().slice(0, 240);

  if (!name) {
    return NextResponse.json(
      { error: 'Tên thư mục không được để trống.' },
      { status: 400 }
    );
  }

  const { data: folder, error } = await supabase
    .from('vocab_folders')
    .update({ name, description })
    .eq('id', id)
    .eq('user_id', user.id)
    .select('id, user_id, name, description, created_at, updated_at')
    .maybeSingle();

  if (error || !folder) {
    return NextResponse.json(
      { error: error?.message || 'Không tìm thấy thư mục.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ folder });
}

/**
 * Syncs which personal study sets belong to this folder (`{ deckIds: string[] }`).
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: folderId } = await context.params;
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

  const { data: folder } = await supabase
    .from('vocab_folders')
    .select('id')
    .eq('id', folderId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!folder) {
    return NextResponse.json({ error: 'Không tìm thấy thư mục.' }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.deckIds)) {
    return NextResponse.json(
      { error: 'Thiếu danh sách học phần (deckIds).' },
      { status: 400 }
    );
  }

  const targetIds = Array.from(
    new Set(
      body.deckIds
        .map((x: unknown) => String(x ?? '').trim())
        .filter((x: string) => x.length > 0)
    )
  );

  // Unassign decks currently in this folder that were unchecked
  const { data: currentlyInFolder } = await supabase
    .from('vocab_decks')
    .select('id')
    .eq('user_id', user.id)
    .eq('is_system', false)
    .eq('folder_id', folderId);

  const toRemoveIds = (currentlyInFolder ?? [])
    .map((d) => String(d.id))
    .filter((deckId) => !targetIds.includes(deckId));

  if (toRemoveIds.length > 0) {
    const { error: rmErr } = await supabase
      .from('vocab_decks')
      .update({ folder_id: null })
      .eq('user_id', user.id)
      .eq('is_system', false)
      .in('id', toRemoveIds);
    if (rmErr) {
      return NextResponse.json({ error: rmErr.message }, { status: 500 });
    }
  }

  if (targetIds.length > 0) {
    const { error: addErr } = await supabase
      .from('vocab_decks')
      .update({ folder_id: folderId })
      .eq('user_id', user.id)
      .eq('is_system', false)
      .in('id', targetIds);
    if (addErr) {
      return NextResponse.json({ error: addErr.message }, { status: 500 });
    }
  }

  await supabase
    .from('vocab_folders')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', folderId)
    .eq('user_id', user.id);

  return NextResponse.json({ folderId, deckIds: targetIds });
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
    .from('vocab_folders')
    .delete({ count: 'exact' })
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!count) {
    return NextResponse.json(
      { error: 'Không tìm thấy thư mục.' },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true });
}
