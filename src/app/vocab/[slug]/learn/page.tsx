import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { LearnClient } from '@/components/vocab/LearnClient';
import { getCurrentUser } from '@/lib/data';
import { getVocabDeckWithCards } from '@/lib/vocab-data';

async function LearnContent({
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
        ? `/vocab/${slug}/learn?starred=1`
        : `/vocab/${slug}/learn`;
    redirect(
      `/auth/login?next=${encodeURIComponent(nextTarget)}&reason=auth_required`
    );
  }

  const data = await getVocabDeckWithCards(slug, user.id);
  if (!data) {
    notFound();
  }

  return (
    <LearnClient
      deck={data.deck}
      initialCards={data.cards}
      initialStarredOnly={query.starred === '1'}
      isLoggedIn={true}
      userId={user.id}
    />
  );
}

export default function LearnPage({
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
            Đang mở chế độ Học...
          </span>
        </div>
      }
    >
      <LearnContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
