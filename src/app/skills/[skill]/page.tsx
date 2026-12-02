import { Suspense } from 'react';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowRight, CheckCircle2, Clock, Loader2, RotateCcw } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import {
  getCurrentUser,
  getExercisesBySkill,
  getUserAttempts,
  isValidSkill,
  SKILL_META,
} from '@/lib/data';

async function SkillExercisesContent({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill } = await params;
  if (!isValidSkill(skill)) {
    notFound();
  }

  const [user, exercises] = await Promise.all([
    getCurrentUser(),
    getExercisesBySkill(skill),
  ]);

  if (!user) {
    redirect(
      `/auth/login?next=${encodeURIComponent(`/skills/${skill}`)}&reason=auth_required`
    );
  }

  const attempts = await getUserAttempts(user.id);
  const meta = SKILL_META[skill];

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} activeSkill={skill} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${meta.badgeBg} ${meta.badgeText}`}
            >
              IELTS Academic • {meta.label}
            </span>
            <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-bold text-slate-700">
              {exercises.length} bài luyện
            </span>
          </div>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Danh sách bài luyện {meta.label} ({meta.viLabel})
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{meta.tagline}</p>
        </div>

        <div className="grid gap-4">
          {exercises.map((ex) => {
            const inProgress = attempts.find(
              (a) => a.exercise_id === ex.id && a.status === 'in_progress'
            );
            const latestSubmitted = attempts.find(
              (a) => a.exercise_id === ex.id && a.status === 'submitted'
            );

            return (
              <article
                key={ex.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {ex.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {ex.duration_minutes} phút
                      </span>
                      {ex.is_sample && (
                        <span className="rounded-md bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                          Bài mẫu chuẩn
                        </span>
                      )}
                      {inProgress && (
                        <span className="rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                          Đang làm dở
                        </span>
                      )}
                      {latestSubmitted && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Đã hoàn thành
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                      {ex.title}
                    </h2>
                    <p className="text-xs font-semibold text-teal-800">
                      {ex.subtitle}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {ex.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                    <Link
                      href={`/practice/${ex.skill}/${ex.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800"
                    >
                      <span>
                        {inProgress
                          ? 'Tiếp tục làm bài'
                          : latestSubmitted
                          ? 'Làm lại bài này'
                          : 'Bắt đầu làm bài'}
                      </span>
                      {latestSubmitted && !inProgress ? (
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </Link>

                    {latestSubmitted && (
                      <Link
                        href={`/attempts/${latestSubmitted.id}`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Xem lại kết quả gần nhất
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default function SkillExercisesPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang tải danh sách bài luyện...
          </span>
        </div>
      }
    >
      <SkillExercisesContent params={params} />
    </Suspense>
  );
}
