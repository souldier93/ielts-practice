import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { VocabHubClient } from '@/components/vocab/VocabHubClient';
import { getCurrentUser } from '@/lib/data';
import {
  getVocabDecksForUser,
  getVocabFoldersForUser,
} from '@/lib/vocab-data';

async function VocabHubContent() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login?next=%2Fvocab&reason=auth_required');
  }

  const [decks, folders] = await Promise.all([
    getVocabDecksForUser(user.id),
    getVocabFoldersForUser(user.id),
  ]);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user.email} activeSkill="vocab" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <VocabHubClient
          decks={decks}
          initialFolders={folders}
          isLoggedIn={true}
          userId={user.id}
        />
      </main>
    </div>
  );
}

export default function VocabPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang tải kho từ vựng IELTS...
          </span>
        </div>
      }
    >
      <VocabHubContent />
    </Suspense>
  );
}
