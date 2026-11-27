import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { ListeningWorkspace } from '@/components/practice/ListeningWorkspace';
import { ReadingWorkspace } from '@/components/practice/ReadingWorkspace';
import { SpeakingWorkspace } from '@/components/practice/SpeakingWorkspace';
import { WritingWorkspace } from '@/components/practice/WritingWorkspace';
import { getAttemptWithDetails, getCurrentUser } from '@/lib/data';

async function AttemptReviewContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/auth/login?next=/attempts/${id}`);
  }

  const details = await getAttemptWithDetails(id);

  // If attempt doesn't exist or belongs to another account (blocked by RLS), show explicit 404/access denied screen
  if (!details) {
    return (
      <div className="flex min-h-dvh flex-col bg-slate-50">
        <AppHeader userEmail={user.email} />
        <main className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Không tìm thấy bài làm hoặc không có quyền truy cập
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Mỗi học viên chỉ được phép xem lại lịch sử, bản nháp và bản ghi âm thuộc tài khoản của chính mình.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Về trang Tổng quan
          </Link>
        </main>
      </div>
    );
  }

  const { attempt, exercise, recordings } = details;

  if (attempt.status === 'in_progress') {
    redirect(`/practice/${exercise.skill}/${exercise.slug}`);
  }

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user.email} activeSkill={exercise.skill} />

      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-800 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại Tổng quan
        </Link>
      </div>

      <main className="flex-1">
        {exercise.content.kind === 'listening' && (
          <ListeningWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={attempt.id}
            initialDraft={attempt.draft_data}
            initialResult={attempt.result_data}
            mode="review"
            isGuest={false}
          />
        )}

        {exercise.content.kind === 'reading' && (
          <ReadingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={attempt.id}
            initialDraft={attempt.draft_data}
            initialResult={attempt.result_data}
            mode="review"
            isGuest={false}
          />
        )}

        {exercise.content.kind === 'speaking' && (
          <SpeakingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={attempt.id}
            initialDraft={attempt.draft_data}
            initialResult={attempt.result_data}
            initialRecordings={recordings}
            mode="review"
            isGuest={false}
          />
        )}

        {exercise.content.kind === 'writing' && (
          <WritingWorkspace
            exercise={exercise}
            content={exercise.content}
            attemptId={attempt.id}
            initialDraft={attempt.draft_data}
            initialResult={attempt.result_data}
            mode="review"
            isGuest={false}
          />
        )}
      </main>
    </div>
  );
}

export default function AttemptReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang tải kết quả bài làm...
          </span>
        </div>
      }
    >
      <AttemptReviewContent params={params} />
    </Suspense>
  );
}
