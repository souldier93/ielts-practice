import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

function extensionFromMime(mime: string): string {
  const lower = mime.toLowerCase();
  if (lower.includes('mp4') || lower.includes('m4a')) return 'mp4';
  if (lower.includes('ogg')) return 'ogg';
  if (lower.includes('wav')) return 'wav';
  if (lower.includes('mpeg') || lower.includes('mp3')) return 'mp3';
  return 'webm';
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: attemptId } = await context.params;
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Chưa cấu hình Supabase.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Vui lòng đăng nhập để lưu bản ghi âm.' },
      { status: 401 }
    );
  }

  // Verify attempt ownership first
  const { data: attempt } = await supabase
    .from('attempts')
    .select('id, user_id')
    .eq('id', attemptId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!attempt) {
    return NextResponse.json(
      { error: 'Không tìm thấy bài luyện tập hợp lệ.' },
      { status: 404 }
    );
  }

  const formData = await request.formData();
  const audioFile = formData.get('audio');
  const partNumber = Number(formData.get('partNumber'));
  const durationSeconds = Math.max(0, Math.round(Number(formData.get('durationSeconds') || 0)));

  if (!(audioFile instanceof Blob) || audioFile.size === 0) {
    return NextResponse.json(
      { error: 'Tệp ghi âm trống hoặc không hợp lệ.' },
      { status: 400 }
    );
  }

  if (![1, 2, 3].includes(partNumber)) {
    return NextResponse.json(
      { error: 'Phần thi Speaking không hợp lệ (chỉ nhận Part 1, 2, 3).' },
      { status: 400 }
    );
  }

  const rawMime = audioFile.type || 'audio/webm';
  const baseMime = rawMime.split(';')[0] || 'audio/webm';
  const ext = extensionFromMime(baseMime);
  const storagePath = `${user.id}/${attemptId}/part-${partNumber}.${ext}`;

  const arrayBuffer = await audioFile.arrayBuffer();
  const { error: uploadError } = await supabase.storage
    .from('speaking-recordings')
    .upload(storagePath, arrayBuffer, {
      contentType: baseMime,
      upsert: true,
    });

  if (uploadError) {
    return NextResponse.json(
      { error: `Không thể tải lên bản ghi âm: ${uploadError.message}` },
      { status: 500 }
    );
  }

  const { data: recording, error: dbError } = await supabase
    .from('speaking_recordings')
    .upsert(
      {
        attempt_id: attemptId,
        user_id: user.id,
        part_number: partNumber,
        storage_path: storagePath,
        mime_type: baseMime,
        duration_seconds: durationSeconds,
      },
      { onConflict: 'attempt_id,part_number' }
    )
    .select('*')
    .single();

  if (dbError) {
    return NextResponse.json({ error: dbError.message }, { status: 500 });
  }

  const { data: signed } = await supabase.storage
    .from('speaking-recordings')
    .createSignedUrl(storagePath, 3600);

  return NextResponse.json({
    recording,
    signedUrl: signed?.signedUrl ?? null,
  });
}
