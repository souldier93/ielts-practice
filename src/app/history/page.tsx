import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CheckCircle2, Clock } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import {
  getAllExercises,
  getCurrentUser,
  getUserAttempts,
  SKILL_META,
} from '@/lib/data';

export default async function HistoryPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login?next=/history');
  }

  const [exercises, attempts] = await Promise.all([
    getAllExercises(),
    getUserAttempts(user.id),
  ]);
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]));

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user.email} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Lịch sử luyện tập của tôi
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Chỉ tài khoản của bạn ({user.email}) mới có quyền xem bản nháp, kết quả và bản thu âm dưới đây.
          </p>
        </div>

        {attempts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">
              Bạn chưa có bài làm nào được lưu.
            </p>
            <Link
              href="/dashboard"
              className="mt-4 inline-flex rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Về trang Tổng quan
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {attempts.map((attempt) => {
              const ex = attempt.exercise ?? exerciseMap.get(attempt.exercise_id);
              if (!ex) return null;
              const meta = SKILL_META[ex.skill];
              const isSubmitted = attempt.status === 'submitted';

              return (
                <div
                  key={attempt.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        {meta.label}
                      </span>
                      {isSubmitted ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Đã nộp bài
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Bản nháp đang lưu
                        </span>
                      )}
                    </div>

                    <h2 className="text-base font-bold text-slate-900">
                      {ex.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Cập nhật: {new Date(attempt.updated_at).toLocaleString('vi-VN')}
                      {isSubmitted && attempt.score !== null && attempt.max_score !== null && (
                        <>
                          {' • '}
                          <strong className="text-slate-800">
                            {ex.skill === 'writing'
                              ? `${attempt.score} từ (yêu cầu ≥ ${attempt.max_score} từ)`
                              : ex.skill === 'speaking'
                              ? `Hoàn thành ${attempt.score}/${attempt.max_score} phần`
                              : `Đúng ${attempt.score}/${attempt.max_score} câu`}
                          </strong>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isSubmitted ? (
                      <Link
                        href={`/attempts/${attempt.id}`}
                        className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 sm:w-auto"
                      >
                        Xem lại chi tiết
                      </Link>
                    ) : (
                      <Link
                        href={`/practice/${ex.skill}/${ex.slug}`}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 sm:w-auto"
                      >
                        Tiếp tục bài làm
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
