import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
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
  if (!user) {
    redirect(
      `/auth/login?next=${encodeURIComponent(`/vocab/${slug}`)}&reason=auth_required`
    );
  }

  const [data, folders] = await Promise.all([
    getVocabDeckWithCards(slug, user.id),
    getVocabFoldersForUser(user.id),
  ]);

  if (!data) {
    notFound();
  }

  const canEdit = Boolean(!data.deck.is_system && data.deck.user_id === user.id);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user.email} activeSkill="vocab" />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <VocabDeckDetailClient
          deck={data.deck}
          initialCards={data.cards}
          initialFolders={folders}
          canEdit={canEdit}
          isLoggedIn={true}
          userId={user.id}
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
