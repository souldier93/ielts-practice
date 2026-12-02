import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  Headphones,
  Loader2,
  PenTool,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { getCurrentUser } from '@/lib/data';
import { MOCK_TESTS } from '@/lib/mock-tests';
import { getUserMockAttempts } from '@/lib/mock-tests/data';
import { MOCK_SECTION_LABEL } from '@/lib/mock-tests/types';

async function MockTestsHubContent() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login?next=%2Fmock-tests&reason=auth_required');
  }
  const attempts = await getUserMockAttempts(user.id);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} activeSkill="mock-tests" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-6 sm:px-6 sm:py-10">
        {/* Hero */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Full Test tính giờ • Quy đổi Band IELTS • Giải đề chi tiết
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Thi thử Full Test & Giải đề IELTS Academic
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            Làm trọn vẹn đề thi thử IELTS Academic tính giờ liên tục (<strong>Listening 30p → Reading 60p → Writing 60p</strong>), tự động quy đổi Band điểm chuẩn và mở ngay trang <strong>Giải đề chi tiết</strong> với vị trí căn cứ tô sáng, bảng paraphrase, bẫy thường gặp, dàn ý + bài mẫu Band 8.0 và nút lưu nhanh từ vựng sang mục Từ vựng.
          </p>
        </section>

        {/* Mock Tests Catalog */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Bộ đề thi thử IELTS Academic ({MOCK_TESTS.length} đề trọn bộ)
          </h2>

          <div className="grid gap-5">
            {MOCK_TESTS.map((test) => {
              const activeAttempt = attempts.find(
                (a) => a.test_slug === test.slug && a.status === 'in_progress'
              );
              const submittedForTest = attempts.filter(
                (a) => a.test_slug === test.slug && a.status === 'submitted'
              );
              const latestSubmitted = submittedForTest[0] ?? null;

              const totalL = test.listening.parts.reduce(
                (acc, p) =>
                  acc + p.groups.reduce((s, g) => s + g.questions.length, 0),
                0
              );
              const totalR = test.reading.passages.reduce(
                (acc, p) =>
                  acc + p.groups.reduce((s, g) => s + g.questions.length, 0),
                0
              );

              return (
                <article
                  key={test.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-900 px-3 py-0.5 text-xs font-bold text-white">
                          Full Academic Test
                        </span>
                        {test.level && (
                          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
                            {test.level}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                          <Clock className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                          {test.listening.minutes +
                            test.reading.minutes +
                            test.writing.minutes}{' '}
                          phút (3 phần)
                        </span>
                        {activeAttempt && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                            Đang làm dở:{' '}
                            {activeAttempt.current_section !== 'completed'
                              ? MOCK_SECTION_LABEL[activeAttempt.current_section]
                              : ''}
                          </span>
                        )}
                        {latestSubmitted && latestSubmitted.overall_band !== null && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            Gần nhất: Overall {Number(latestSubmitted.overall_band).toFixed(1)}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-extrabold text-slate-900">
                        {test.title}
                      </h3>
                      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                        {test.description}
                      </p>

                      {(test.topics?.length || test.source) && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {test.topics?.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                            >
                              {topic}
                            </span>
                          ))}
                          {test.source && (
                            <a
                              href={test.source.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-600 transition hover:border-teal-300 hover:text-teal-800"
                            >
                              <span>
                                Nguồn: {test.source.name} ({test.source.license})
                              </span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}

                      {/* 3-Section Breakdown Chips */}
                      <div className="grid gap-2.5 pt-1 sm:grid-cols-3">
                        <div className="flex items-center gap-2.5 rounded-xl bg-sky-50/70 px-3.5 py-2.5 text-xs">
                          <Headphones className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-slate-900">
                              Listening • {totalL} câu
                            </p>
                            <p className="text-slate-600">
                              4 Parts audio • {test.listening.minutes} phút
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50/70 px-3.5 py-2.5 text-xs">
                          <BookOpen className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-slate-900">
                              Reading • {totalR} câu
                            </p>
                            <p className="text-slate-600">
                              3 Passages • {test.reading.minutes} phút
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 rounded-xl bg-indigo-50/70 px-3.5 py-2.5 text-xs">
                          <PenTool className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                          <div>
                            <p className="font-bold text-slate-900">
                              Writing • 2 Tasks
                            </p>
                            <p className="text-slate-600">
                              Task 1 & 2 • {test.writing.minutes} phút
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:w-60 lg:flex-col">
                      <Link
                        href={`/mock-tests/${test.slug}/take`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800"
                      >
                        <PlayCircle className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {activeAttempt
                            ? 'Tiếp tục làm đề'
                            : 'Bắt đầu thi thử'}
                        </span>
                      </Link>

                      <Link
                        href={
                          latestSubmitted
                            ? `/mock-tests/${test.slug}/solutions?attempt=${latestSubmitted.id}`
                            : `/mock-tests/${test.slug}/solutions`
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
                      >
                        <FileCheck2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        <span>
                          {latestSubmitted
                            ? 'Xem kết quả & Giải đề'
                            : 'Xem giải đề chi tiết'}
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* User's Submitted Mock Test History */}
        {user && attempts.filter((a) => a.status === 'submitted').length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              Lịch sử kết quả Full Test của bạn
            </h2>
            <div className="space-y-2.5">
              {attempts
                .filter((a) => a.status === 'submitted')
                .map((att) => (
                  <div
                    key={att.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Overall {Number(att.overall_band ?? 0).toFixed(1)}
                        </span>
                        <span className="text-xs font-semibold text-slate-600">
                          L: {Number(att.listening_band ?? 0).toFixed(1)} • R:{' '}
                          {Number(att.reading_band ?? 0).toFixed(1)}
                          {att.writing_band !== null
                            ? ` • W: ${Number(att.writing_band).toFixed(1)}`
                            : ''}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-900">
                        {MOCK_TESTS.find((t) => t.slug === att.test_slug)?.title ??
                          att.test_slug}
                      </p>
                      <p className="text-xs text-slate-500">
                        Nộp lúc{' '}
                        {new Date(
                          att.submitted_at ?? att.updated_at
                        ).toLocaleString('vi-VN')}
                      </p>
                    </div>

                    <Link
                      href={`/mock-tests/${att.test_slug}/solutions?attempt=${att.id}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <span>Xem giải chi tiết</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default function MockTestsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-slate-50">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
            Đang tải thư viện đề thi thử IELTS...
          </span>
        </div>
      }
    >
      <MockTestsHubContent />
    </Suspense>
  );
}
