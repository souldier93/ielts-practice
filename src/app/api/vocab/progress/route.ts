import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { FlashcardStatus, LearnStatus } from '@/lib/vocab-types';

const VALID_FLASHCARD_STATUS = new Set<FlashcardStatus>([
  'unseen',
  'learning',
  'known',
]);
const VALID_LEARN_STATUS = new Set<LearnStatus>([
  'unseen',
  'learning',
  'mastered',
]);
const FLASHCARD_RANK: Record<FlashcardStatus, number> = {
  unseen: 0,
  learning: 1,
  known: 2,
};
const LEARN_RANK: Record<LearnStatus, number> = {
  unseen: 0,
  learning: 1,
  mastered: 2,
};
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface ExistingProgressRow {
  card_id: string;
  deck_id: string;
  is_starred: boolean;
  flashcard_status: FlashcardStatus;
  learn_status: LearnStatus;
  correct_count: number;
  wrong_count: number;
}

interface IncomingProgressPatch {
  cardId: string;
  deckId: string;
  is_starred?: boolean;
  flashcard_status?: FlashcardStatus;
  learn_status?: LearnStatus;
  incrementCorrect?: boolean;
  incrementWrong?: boolean;
  correct_count?: number;
  wrong_count?: number;
  mergeStrategy?: 'overwrite' | 'preserve_higher';
}

function isRetryableAuthError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const err = error as { status?: number; name?: string };
  return err.status === 0 || err.name === 'AuthRetryableFetchError';
}

function parseIncomingPatch(raw: unknown): IncomingProgressPatch | null {
  if (!raw || typeof raw !== 'object') return null;
  const body = raw as Record<string, unknown>;
  const cardId = String(body.cardId ?? '').trim();
  const deckId = String(body.deckId ?? '').trim();
  if (!UUID_RE.test(cardId) || !UUID_RE.test(deckId)) {
    return null;
  }

  const flashcard_status =
    typeof body.flashcard_status === 'string' &&
    VALID_FLASHCARD_STATUS.has(body.flashcard_status as FlashcardStatus)
      ? (body.flashcard_status as FlashcardStatus)
      : undefined;

  const learn_status =
    typeof body.learn_status === 'string' &&
    VALID_LEARN_STATUS.has(body.learn_status as LearnStatus)
      ? (body.learn_status as LearnStatus)
      : undefined;

  const correct_count =
    typeof body.correct_count === 'number' &&
    Number.isFinite(body.correct_count) &&
    body.correct_count >= 0
      ? Math.floor(body.correct_count)
      : undefined;

  const wrong_count =
    typeof body.wrong_count === 'number' &&
    Number.isFinite(body.wrong_count) &&
    body.wrong_count >= 0
      ? Math.floor(body.wrong_count)
      : undefined;

  return {
    cardId,
    deckId,
    ...(typeof body.is_starred === 'boolean'
      ? { is_starred: body.is_starred }
      : {}),
    ...(flashcard_status ? { flashcard_status } : {}),
    ...(learn_status ? { learn_status } : {}),
    ...(body.incrementCorrect === true ? { incrementCorrect: true } : {}),
    ...(body.incrementWrong === true ? { incrementWrong: true } : {}),
    ...(typeof correct_count === 'number' ? { correct_count } : {}),
    ...(typeof wrong_count === 'number' ? { wrong_count } : {}),
    mergeStrategy:
      body.mergeStrategy === 'preserve_higher' ? 'preserve_higher' : 'overwrite',
  };
}

function buildUpsertRow(
  userId: string,
  incoming: IncomingProgressPatch,
  existing?: ExistingProgressRow
) {
  const preserveHigher = incoming.mergeStrategy === 'preserve_higher';

  const existingFc: FlashcardStatus = existing?.flashcard_status ?? 'unseen';
  const existingLearn: LearnStatus = existing?.learn_status ?? 'unseen';
  const existingStarred = existing?.is_starred ?? false;

  let nextFlashcardStatus: FlashcardStatus = incoming.flashcard_status ?? existingFc;
  if (preserveHigher && incoming.flashcard_status) {
    nextFlashcardStatus =
      FLASHCARD_RANK[incoming.flashcard_status] >= FLASHCARD_RANK[existingFc]
        ? incoming.flashcard_status
        : existingFc;
  }

  let nextLearnStatus: LearnStatus = incoming.learn_status ?? existingLearn;
  if (preserveHigher && incoming.learn_status) {
    nextLearnStatus =
      LEARN_RANK[incoming.learn_status] >= LEARN_RANK[existingLearn]
        ? incoming.learn_status
        : existingLearn;
  }

  const nextIsStarred = preserveHigher
    ? existingStarred || Boolean(incoming.is_starred)
    : typeof incoming.is_starred === 'boolean'
    ? incoming.is_starred
    : existingStarred;

  const baseCorrect = existing?.correct_count ?? 0;
  const baseWrong = existing?.wrong_count ?? 0;

  const nextCorrectCount =
    typeof incoming.correct_count === 'number'
      ? Math.max(baseCorrect, incoming.correct_count)
      : baseCorrect + (incoming.incrementCorrect ? 1 : 0);

  const nextWrongCount =
    typeof incoming.wrong_count === 'number'
      ? Math.max(baseWrong, incoming.wrong_count)
      : baseWrong + (incoming.incrementWrong ? 1 : 0);

  return {
    user_id: userId,
    card_id: incoming.cardId,
    deck_id: incoming.deckId,
    is_starred: nextIsStarred,
    flashcard_status: nextFlashcardStatus,
    learn_status: nextLearnStatus,
    correct_count: nextCorrectCount,
    wrong_count: nextWrongCount,
  };
}

export async function GET(request: NextRequest) {
  const deckId = request.nextUrl.searchParams.get('deckId')?.trim();
  if (!deckId) {
    return NextResponse.json({ error: 'Thiếu deckId.' }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error: 'Chưa cấu hình Supabase.',
        progress: [],
        authenticated: false,
        userId: null,
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let user: { id: string } | null = null;
  try {
    const { data, error: authError } = await supabase.auth.getUser();
    if (isRetryableAuthError(authError)) {
      return NextResponse.json(
        { error: 'Không thể kết nối máy chủ xác thực.' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    user = data.user;
  } catch {
    return NextResponse.json(
      { error: 'Không thể kết nối máy chủ xác thực.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!user) {
    return NextResponse.json(
      { progress: [], authenticated: false, userId: null },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const { data, error } = await supabase
    .from('vocab_card_progress')
    .select(
      'card_id, deck_id, is_starred, flashcard_status, learn_status, correct_count, wrong_count, updated_at'
    )
    .eq('user_id', user.id)
    .eq('deck_id', deckId);

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    { progress: data ?? [], authenticated: true, userId: user.id },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Chưa cấu hình Supabase.' },
      { status: 503 }
    );
  }

  let user: { id: string } | null = null;
  try {
    const { data, error: authError } = await supabase.auth.getUser();
    if (isRetryableAuthError(authError)) {
      return NextResponse.json(
        { error: 'Không thể kết nối máy chủ xác thực.' },
        { status: 503 }
      );
    }
    user = data.user;
  } catch {
    return NextResponse.json(
      { error: 'Không thể kết nối máy chủ xác thực.' },
      { status: 503 }
    );
  }

  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);

  // Batch sync mode: { items: [...] }
  if (Array.isArray(body?.items)) {
    const deduped = new Map<string, IncomingProgressPatch>();
    for (const raw of body.items.slice(0, 500)) {
      const parsed = parseIncomingPatch(raw);
      if (!parsed) continue;
      deduped.set(parsed.cardId, parsed);
    }

    const validPatches = Array.from(deduped.values());
    if (validPatches.length === 0) {
      return NextResponse.json({ progress: [], syncedCount: 0 });
    }

    const cardIds = validPatches.map((p) => p.cardId);

    // Filter strictly to existing accessible cards so a stale/deleted local card never fails the whole batch
    const [
      { data: accessibleCards, error: cardsErr },
      { data: existingRows, error: existingErr },
    ] = await Promise.all([
      supabase.from('vocab_cards').select('id, deck_id').in('id', cardIds),
      supabase
        .from('vocab_card_progress')
        .select(
          'card_id, deck_id, is_starred, flashcard_status, learn_status, correct_count, wrong_count'
        )
        .eq('user_id', user.id)
        .in('card_id', cardIds),
    ]);

    if (cardsErr || existingErr) {
      return NextResponse.json(
        { error: cardsErr?.message || existingErr?.message || 'Lỗi truy vấn cơ sở dữ liệu.' },
        { status: 500 }
      );
    }

    const accessibleCardDeckMap = new Map<string, string>();
    for (const c of accessibleCards ?? []) {
      accessibleCardDeckMap.set(c.id, c.deck_id);
    }

    const existingMap = new Map<string, ExistingProgressRow>();
    for (const row of (existingRows as ExistingProgressRow[]) ?? []) {
      existingMap.set(row.card_id, row);
    }

    const rowsToUpsert = validPatches
      .filter((patch) => accessibleCardDeckMap.get(patch.cardId) === patch.deckId)
      .map((patch) =>
        buildUpsertRow(user.id, patch, existingMap.get(patch.cardId))
      );

    if (rowsToUpsert.length === 0) {
      return NextResponse.json({ progress: [], syncedCount: 0 });
    }

    const { data: savedRows, error: upsertErr } = await supabase
      .from('vocab_card_progress')
      .upsert(rowsToUpsert, { onConflict: 'user_id,card_id' })
      .select('*');

    if (upsertErr) {
      return NextResponse.json({ error: upsertErr.message }, { status: 500 });
    }

    revalidatePath('/vocab', 'layout');
    return NextResponse.json({
      progress: savedRows ?? [],
      syncedCount: savedRows?.length ?? 0,
    });
  }

  // Single-card mode (backwards compatible)
  const parsed = parseIncomingPatch(body);
  if (!parsed) {
    return NextResponse.json(
      { error: 'Thiếu hoặc sai định dạng cardId / deckId.' },
      { status: 400 }
    );
  }

  const { data: existing, error: existingErr } = await supabase
    .from('vocab_card_progress')
    .select(
      'card_id, deck_id, is_starred, flashcard_status, learn_status, correct_count, wrong_count'
    )
    .eq('user_id', user.id)
    .eq('card_id', parsed.cardId)
    .maybeSingle();

  if (existingErr) {
    return NextResponse.json({ error: existingErr.message }, { status: 500 });
  }

  const nextRow = buildUpsertRow(
    user.id,
    parsed,
    (existing as ExistingProgressRow | null) ?? undefined
  );

  const { data: saved, error } = await supabase
    .from('vocab_card_progress')
    .upsert(nextRow, { onConflict: 'user_id,card_id' })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidatePath('/vocab', 'layout');
  return NextResponse.json({ progress: saved });
}

export async function DELETE(request: NextRequest) {
  const deckId = request.nextUrl.searchParams.get('deckId');
  const mode = request.nextUrl.searchParams.get('mode'); // 'flashcards' | 'learn'
  if (!deckId || (mode !== 'flashcards' && mode !== 'learn')) {
    return NextResponse.json(
      { error: 'Thiếu deckId hoặc mode (flashcards/learn).' },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Chưa cấu hình Supabase.' },
      { status: 503 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập.' }, { status: 401 });
  }

  const patch =
    mode === 'flashcards'
      ? { flashcard_status: 'unseen' }
      : { learn_status: 'unseen' };

  const { error } = await supabase
    .from('vocab_card_progress')
    .update(patch)
    .eq('user_id', user.id)
    .eq('deck_id', deckId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidatePath('/vocab', 'layout');
  return NextResponse.json({ reset: true });
}
