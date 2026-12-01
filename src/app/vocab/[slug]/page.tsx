import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { VocabDeckDetailClient } from '@/components/vocab/VocabDeckDetailClient';
import { getCurrentUser } from '@/lib/data';
import {
  getVocabDeckWithCards,
  getVocabFoldersForUser,
} from '@/lib/vocab-data';

async function VocabDeckDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const [data, folders] = await Promise.all([
    getVocabDeckWithCards(slug, user?.id ?? null),
    getVocabFoldersForUser(user?.id ?? null),
  ]);

  if (!data) {
    notFound();
  }

  const canEdit = Boolean(
    user && !data.deck.is_system && data.deck.user_id === user.id
  );

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} activeSkill="vocab" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <VocabDeckDetailClient
          deck={data.deck}
          initialCards={data.cards}
          initialFolders={folders}
          canEdit={canEdit}
          isLoggedIn={Boolean(user)}
          userId={user?.id ?? null}
        />
      </main>
    </div>
  );
}

export default function VocabDeckDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang mở bộ từ vựng...
          </span>
        </div>
      }
    >
      <VocabDeckDetailContent params={params} />
    </Suspense>
  );
}
