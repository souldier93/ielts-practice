import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { translatePhraseInContext } from '@/lib/vocab-translate';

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
      { error: 'Vui lòng đăng nhập để sử dụng tính năng dịch từ.' },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const phrase = String(body?.phrase ?? '').trim();
  const context = String(body?.context ?? '').trim();

  if (!phrase) {
    return NextResponse.json(
      { error: 'Thiếu từ hoặc cụm từ cần dịch.' },
      { status: 400 }
    );
  }

  const result = await translatePhraseInContext({ phrase, context, preferContext: body?.preferContext === true });
  if (!result) {
    return NextResponse.json(
      { error: 'Cụm từ không hợp lệ hoặc quá dài (tối đa 12 từ).' },
      { status: 400 }
    );
  }

  return NextResponse.json(result);
}
