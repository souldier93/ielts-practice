import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { FlashcardsClient } from '@/components/vocab/FlashcardsClient';
import { getCurrentUser } from '@/lib/data';
import { getVocabDeckWithCards } from '@/lib/vocab-data';

async function FlashcardsContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ starred?: string }>;
}) {
  const [{ slug }, query, user] = await Promise.all([
    params,
    searchParams,
    getCurrentUser(),
  ]);

  if (!user) {
    const nextTarget =
      query.starred === '1'
        ? `/vocab/${slug}/flashcards?starred=1`
        : `/vocab/${slug}/flashcards`;
    redirect(
      `/auth/login?next=${encodeURIComponent(nextTarget)}&reason=auth_required`
    );
  }

  const data = await getVocabDeckWithCards(slug, user.id);
  if (!data) {
    notFound();
  }

  return (
    <FlashcardsClient
      deck={data.deck}
      initialCards={data.cards}
      initialStarredOnly={query.starred === '1'}
      isLoggedIn={true}
      userId={user.id}
    />
  );
}

export default function FlashcardsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ starred?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#0a092d] text-white">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-400" aria-hidden="true" />
            Đang mở Thẻ ghi nhớ...
          </span>
        </div>
      }
    >
      <FlashcardsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
