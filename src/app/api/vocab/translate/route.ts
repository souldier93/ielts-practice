import { NextResponse, type NextRequest } from 'next/server';
import { translatePhraseInContext } from '@/lib/vocab-translate';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const phrase = String(body?.phrase ?? '').trim();
  const context = String(body?.context ?? '').trim();

  if (!phrase) {
    return NextResponse.json(
      { error: 'Thiếu từ hoặc cụm từ cần dịch.' },
      { status: 400 }
    );
  }

  const result = await translatePhraseInContext({ phrase, context });
  if (!result) {
    return NextResponse.json(
      { error: 'Cụm từ không hợp lệ hoặc quá dài (tối đa 12 từ).' },
      { status: 400 }
    );
  }

  return NextResponse.json(result);
}
