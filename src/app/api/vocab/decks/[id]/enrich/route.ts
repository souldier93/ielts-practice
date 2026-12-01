import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { cardNeedsEnrichment } from '@/lib/vocab-enrich';
import {
  enrichAndPersistDeckCards,
  type PersistedCardToEnrich,
} from '@/lib/vocab-enrich-server';

const DEFAULT_BATCH_LIMIT = 25;
const MAX_BATCH_LIMIT = 50;

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: deckId } = await context.params;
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
      { error: 'Vui lòng đăng nhập để bổ sung từ vựng.' },
      { status: 401 }
    );
  }

  const { data: deck } = await supabase
    .from('vocab_decks')
    .select('id, user_id, is_system')
    .eq('id', deckId)
    .eq('user_id', user.id)
    .eq('is_system', false)
    .maybeSingle();

  if (!deck) {
    return NextResponse.json(
      { error: 'Không tìm thấy bộ từ vựng cá nhân thuộc tài khoản của bạn.' },
      { status: 404 }
    );
  }

  const body = await request.json().catch(() => null);
  const rawLimit = Number(body?.limit ?? DEFAULT_BATCH_LIMIT);
  const limit = Number.isFinite(rawLimit)
    ? Math.max(1, Math.min(Math.trunc(rawLimit), MAX_BATCH_LIMIT))
    : DEFAULT_BATCH_LIMIT;

  const { data: allCards, error: cardsErr } = await supabase
    .from('vocab_cards')
    .select('id, deck_id, term, definition, phonetic, example, order_index')
    .eq('deck_id', deckId)
    .order('order_index', { ascending: true });

  if (cardsErr) {
    return NextResponse.json({ error: cardsErr.message }, { status: 500 });
  }

  const typedCards = (allCards ?? []) as PersistedCardToEnrich[];
  const needsEnrich = typedCards.filter((c) => cardNeedsEnrichment(c));

  if (needsEnrich.length === 0) {
    return NextResponse.json({
      updatedCards: [],
      enrichedCount: 0,
      remainingCount: 0,
      totalMissingBefore: 0,
    });
  }

  const batch = needsEnrich.slice(0, limit);
  const { updatedCards } = await enrichAndPersistDeckCards(supabase, batch, {
    chunkSize: batch.length,
    concurrency: 8,
  });

  const remainingCount = Math.max(0, needsEnrich.length - batch.length);

  return NextResponse.json({
    updatedCards,
    enrichedCount: updatedCards.length,
    remainingCount,
    totalMissingBefore: needsEnrich.length,
  });
}
