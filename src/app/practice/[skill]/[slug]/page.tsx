import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { ListeningWorkspace } from '@/components/practice/ListeningWorkspace';
import { ReadingWorkspace } from '@/components/practice/ReadingWorkspace';
import { SpeakingWorkspace } from '@/components/practice/SpeakingWorkspace';
import { WritingWorkspace } from '@/components/practice/WritingWorkspace';
import {
  getAttemptWithDetails,
  getCurrentUser,
  getExerciseBySlugOrId,
  getOrCreateInProgressAttempt,
  isValidSkill,
} from '@/lib/data';

async function PracticeContent({
  params,
}: {
  params: Promise<{ skill: string; slug: string }>;
}) {
  const { skill, slug } = await params;
  if (!isValidSkill(skill)) {
    notFound();
  }

  const [user, exercise] = await Promise.all([
    getCurrentUser(),
    getExerciseBySlugOrId(slug),
  ]);

  if (!exercise || exercise.skill !== skill) {
    notFound();
  }

  // All practice exercises require signing in
  if (!user) {
    redirect(
      `/auth/login?next=${encodeURIComponent(`/practice/${skill}/${slug}`)}&reason=auth_required`
    );
  }

  const activeAttempt = user
    ? await getOrCreateInProgressAttempt(user.id, exercise.id)
    : null;

  const attemptDetails =
    activeAttempt && exercise.skill === 'speaking'
      ? await getAttemptWithDetails(activeAttempt.id)
      : null;

  const isGuest = !user;

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} activeSkill={skill} />

      <main className="flex-1">
        {exercise.content.kind === 'listening' && (
          <ListeningWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={activeAttempt?.id ?? null}
            initialDraft={activeAttempt?.draft_data}
            mode="practice"
            isGuest={isGuest}
          />
        )}

        {exercise.content.kind === 'reading' && (
          <ReadingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={activeAttempt?.id ?? null}
            initialDraft={activeAttempt?.draft_data}
            mode="practice"
            isGuest={isGuest}
          />
        )}

        {exercise.content.kind === 'speaking' && (
          <SpeakingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={activeAttempt?.id ?? null}
            initialDraft={activeAttempt?.draft_data}
            initialRecordings={attemptDetails?.recordings ?? []}
            mode="practice"
            isGuest={isGuest}
          />
        )}

        {exercise.content.kind === 'writing' && (
          <WritingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={activeAttempt?.id ?? null}
            initialDraft={activeAttempt?.draft_data}
            mode="practice"
            isGuest={isGuest}
          />
        )}
      </main>
    </div>
  );
}

export default function PracticePage({
  params,
}: {
  params: Promise<{ skill: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang mở đề luyện tập...
          </span>
        </div>
      }
    >
      <PracticeContent params={params} />
    </Suspense>
  );
}
