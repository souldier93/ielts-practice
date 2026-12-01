import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ folders: [] }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ folders: [] }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const { data: folders, error } = await supabase
    .from('vocab_folders')
    .select('id, user_id, name, description, created_at, updated_at')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message, folders: [] }, { status: 500 });
  }

  return NextResponse.json(
    { folders: folders ?? [] },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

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
      { error: 'Vui lòng đăng nhập để tạo thư mục học phần.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? '').trim().slice(0, 100);
  const description = String(body?.description ?? '').trim().slice(0, 240);

  if (!name) {
    return NextResponse.json(
      { error: 'Vui lòng nhập tên thư mục.' },
      { status: 400 }
    );
  }

  const { data: folder, error } = await supabase
    .from('vocab_folders')
    .insert({
      user_id: user.id,
      name,
      description,
    })
    .select('id, user_id, name, description, created_at, updated_at')
    .single();

  if (error || !folder) {
    return NextResponse.json(
      { error: error?.message || 'Không thể tạo thư mục.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ folder }, { status: 201 });
}
