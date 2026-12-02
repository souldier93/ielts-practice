import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { MockSolutionsClient } from '@/components/mock-tests/MockSolutionsClient';
import { getCurrentUser } from '@/lib/data';
import { getMockTestBySlug } from '@/lib/mock-tests';
import { getMockAttemptById } from '@/lib/mock-tests/data';

async function MockSolutionsContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ attempt?: string; guest?: string }>;
}) {
  const [{ slug }, query, user] = await Promise.all([
    params,
    searchParams,
    getCurrentUser(),
  ]);

  if (!user) {
    const nextTarget = query.attempt
      ? `/mock-tests/${slug}/solutions?attempt=${encodeURIComponent(query.attempt)}`
      : `/mock-tests/${slug}/solutions`;
    redirect(
      `/auth/login?next=${encodeURIComponent(nextTarget)}&reason=auth_required`
    );
  }

  const test = getMockTestBySlug(slug);
  if (!test) {
    notFound();
  }

  // Only load graded attempt if user owns it (RLS guarantees cross-account IDs return null)
  const attempt = query.attempt ? await getMockAttemptById(query.attempt) : null;

  const validAttempt =
    attempt && attempt.test_slug === test.slug && attempt.status === 'submitted'
      ? attempt
      : null;

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} activeSkill="mock-tests" />
      <main className="flex-1">
        <MockSolutionsClient
          test={test}
          attemptId={validAttempt?.id ?? null}
          initialResult={validAttempt?.result ?? null}
          initialDraft={validAttempt?.draft ?? null}
          isGuestMode={query.guest === '1' && !validAttempt}
          isLoggedIn={Boolean(user)}
        />
      </main>
    </div>
  );
}

export default function MockSolutionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ attempt?: string; guest?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang tải trang Giải đề chi tiết...
          </span>
        </div>
      }
    >
      <MockSolutionsContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
