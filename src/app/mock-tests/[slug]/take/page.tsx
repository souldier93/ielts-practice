import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { MockExamRoom } from '@/components/mock-tests/MockExamRoom';
import { getCurrentUser } from '@/lib/data';
import { getMockTestBySlug } from '@/lib/mock-tests';
import { getOrCreateInProgressMockAttempt } from '@/lib/mock-tests/data';
import {
  createInitialMockDraft,
  mergeMockDraft,
  toPublicMockTest,
} from '@/lib/mock-tests/scoring';
import type { MockSection } from '@/lib/mock-tests/types';

async function TakeMockTestContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const test = getMockTestBySlug(slug);
  if (!test) {
    notFound();
  }

  const user = await getCurrentUser();
  if (!user) {
    redirect(
      `/auth/login?next=${encodeURIComponent(`/mock-tests/${slug}/take`)}&reason=auth_required`
    );
  }
  const attempt = await getOrCreateInProgressMockAttempt(user.id, test.slug);

  const initialSection: MockSection =
    attempt && attempt.current_section !== 'completed'
      ? attempt.current_section
      : 'listening';

  const initialDraft = mergeMockDraft(
    createInitialMockDraft(test),
    attempt?.draft
  );

  // Strip all answers, explanations, transcripts, and sample essays before sending to browser
  const publicTest = toPublicMockTest(test);

  return (
    <MockExamRoom
      test={publicTest}
      attemptId={attempt?.id ?? null}
      initialSection={initialSection}
      initialDraft={initialDraft}
      isGuest={!user}
    />
  );
}

export default function TakeMockTestPage({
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
            Đang mở phòng thi IELTS Full Test...
          </span>
        </div>
      }
    >
      <TakeMockTestContent params={params} />
    </Suspense>
  );
}
