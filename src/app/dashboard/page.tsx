import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  FileCheck2,
  Headphones,
  Layers,
  Mic,
  PenTool,
  PlayCircle,
  Star,
} from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import {
  ALL_SKILLS,
  getAllExercises,
  getCurrentUser,
  getUserAttempts,
  SKILL_META,
} from '@/lib/data';
import { MOCK_TESTS } from '@/lib/mock-tests';
import { getUserMockAttempts } from '@/lib/mock-tests/data';
import { getVocabDecksForUser } from '@/lib/vocab-data';
import type { SkillType } from '@/lib/types';

const SKILL_ICON: Record<SkillType, typeof Headphones> = {
  listening: Headphones,
  speaking: Mic,
  reading: BookOpen,
  writing: PenTool,
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth/login?next=/dashboard');
  }

  const [exercises, attempts, vocabDecks, mockAttempts] = await Promise.all([
    getAllExercises(),
    getUserAttempts(user.id),
    getVocabDecksForUser(user.id),
    getUserMockAttempts(user.id),
  ]);

  const latestMockInProgress =
    mockAttempts.find((a) => a.status === 'in_progress') ?? null;
  const featuredMockTest =
    (latestMockInProgress
      ? MOCK_TESTS.find((t) => t.slug === latestMockInProgress.test_slug)
      : null) ??
    MOCK_TESTS[0] ??
    null;

  const totalVocabCards = vocabDecks.reduce((acc, d) => acc + d.cardCount, 0);
  const totalStarredCards = vocabDecks.reduce((acc, d) => acc + d.starredCount, 0);
  const featuredVocabDeck = vocabDecks[0] ?? null;

  const exerciseMap = new Map(exercises.map((ex) => [ex.id, ex]));
  const inProgressAttempts = attempts.filter((a) => a.status === 'in_progress');
  const submittedAttempts = attempts.filter((a) => a.status === 'submitted');

  const latestInProgress = inProgressAttempts[0] ?? null;
  const latestInProgressExercise = latestInProgress
    ? latestInProgress.exercise ?? exerciseMap.get(latestInProgress.exercise_id)
    : null;

  // Fallback next recommended exercise if learner has no active draft yet
  const completedExerciseIds = new Set(submittedAttempts.map((a) => a.exercise_id));
  const nextRecommendedExercise =
    exercises.find((ex) => !completedExerciseIds.has(ex.id)) ?? exercises[0];

  const continueTargetExercise =
    latestInProgressExercise ?? nextRecommendedExercise;

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user.email} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {/* 1. Primary Priority Card: "Tiếp tục học" */}
        {continueTargetExercise && (
          <section
            aria-labelledby="continue-learning-heading"
            className="cta-gradient-animated animate-fade-up rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-5 text-white shadow-sm sm:p-7"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal-400/20 px-3 py-1 text-xs font-semibold text-teal-100 ring-1 ring-teal-300/30">
                    {latestInProgressExercise
                      ? 'Bài đang làm dở gần nhất'
                      : 'Gợi ý bắt đầu ngay'}
                  </span>
                  <span className="text-xs font-medium text-teal-200">
                    {SKILL_META[continueTargetExercise.skill].label} •{' '}
                    {continueTargetExercise.duration_minutes} phút
                  </span>
                </div>

                <h1
                  id="continue-learning-heading"
                  className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {continueTargetExercise.title}
                </h1>
                <p className="max-w-2xl text-sm text-teal-100/90">
                  {latestInProgress
                    ? `Đã lưu bản nháp lúc ${new Date(
                        latestInProgress.updated_at
                      ).toLocaleString('vi-VN')}. Mở lại để tiếp tục ngay từ tiến độ đã lưu.`
                    : continueTargetExercise.subtitle}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={`/practice/${continueTargetExercise.skill}/${continueTargetExercise.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-teal-950 shadow-xs transition hover:bg-teal-50 sm:w-auto"
                >
                  <PlayCircle className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <span>Tiếp tục học</span>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* 2. Four Skill Cards with clear Name & Exercise Count */}
        <section aria-labelledby="skills-grid-heading" className="mt-8">
          <div className="flex items-baseline justify-between">
            <h2
              id="skills-grid-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Bốn kỹ năng IELTS Academic
            </h2>
            <span className="text-xs font-medium text-slate-500">
              Tổng cộng {exercises.length} bài luyện
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_SKILLS.map((skill, idx) => {
              const meta = SKILL_META[skill];
              const Icon = SKILL_ICON[skill];
              const skillExercises = exercises.filter((ex) => ex.skill === skill);
              const skillIds = new Set(skillExercises.map((e) => e.id));
              const completedInSkill = new Set(
                submittedAttempts
                  .filter((a) => skillIds.has(a.exercise_id))
                  .map((a) => a.exercise_id)
              ).size;
              const draftInSkill = inProgressAttempts.find((a) =>
                skillIds.has(a.exercise_id)
              );

              return (
                <Link
                  key={skill}
                  href={`/skills/${skill}`}
                  className={`card-interactive animate-fade-up stagger-${idx + 1} group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-teal-400`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">
                        {skillExercises.length} bài
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-teal-800">
                      {meta.label}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">
                      {meta.viLabel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {meta.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold">
                    <span className="text-slate-600">
                      {draftInSkill
                        ? 'Đang làm dở 1 bài'
                        : `Hoàn thành ${completedInSkill}/${skillExercises.length}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-teal-700 group-hover:translate-x-0.5 transition-transform">
                      Chọn bài <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2.4 Full Mock Test & Detailed Solutions Card */}
        {featuredMockTest && (
          <section
            aria-labelledby="mock-tests-banner-heading"
            className="mt-8 rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-800">
                    <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Kho Full Test & Giải đề • {MOCK_TESTS.length} đề trọn bộ
                  </span>
                  {latestMockInProgress && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      Đang thi dở
                    </span>
                  )}
                </div>
                <h2
                  id="mock-tests-banner-heading"
                  className="text-lg font-bold text-slate-900 sm:text-xl"
                >
                  {featuredMockTest.title}
                </h2>
                <p className="text-sm text-slate-600">
                  Thi thử tính giờ chuẩn Listening → Reading → Writing, quy đổi Band IELTS Academic và xem giải chi tiết (paraphrase, bẫy, highlight căn cứ & lưu từ vựng).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/mock-tests/${featuredMockTest.slug}/take`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  {latestMockInProgress ? 'Tiếp tục Full Test' : 'Thi thử Full Test'}
                </Link>
                <Link
                  href="/mock-tests"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                >
                  Xem cả {MOCK_TESTS.length} đề Full Test →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* 2.5 Vocabulary Study Card (Quizlet-style Flashcards & Learn) */}
        <section
          aria-labelledby="vocab-banner-heading"
          className="mt-8 rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-bold text-indigo-800">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Từ vựng IELTS • {vocabDecks.length} bộ ({totalVocabCards} thẻ)
                </span>
                {totalStarredCards > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                    {totalStarredCards} từ gắn sao
                  </span>
                )}
              </div>
              <h2
                id="vocab-banner-heading"
                className="text-lg font-bold text-slate-900 sm:text-xl"
              >
                Học từ mới kiểu Quizlet (Thẻ ghi nhớ, Học, Nhập từ file)
              </h2>
              <p className="text-sm text-slate-600">
                Tạo bộ từ mới từ file CSV/TSV/TXT, gắn sao từ khó, trộn thẻ và luyện ghi nhớ theo vòng với Trắc nghiệm, Tự luận & Thẻ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {featuredVocabDeck && (
                <>
                  <Link
                    href={`/vocab/${featuredVocabDeck.slug}/flashcards`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
                  >
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    Thẻ ghi nhớ
                  </Link>
                  <Link
                    href={`/vocab/${featuredVocabDeck.slug}/learn`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800"
                  >
                    <Brain className="h-4 w-4" aria-hidden="true" />
                    Học ngay
                  </Link>
                </>
              )}
              <Link
                href="/vocab"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                Quản lý & Nhập file →
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Recent Activity / Review Completed Results */}
        <section aria-labelledby="recent-results-heading" className="mt-10">
          <div className="flex items-center justify-between">
            <h2
              id="recent-results-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Bài đang làm & Kết quả gần đây
            </h2>
            {attempts.length > 0 && (
              <Link
                href="/history"
                className="text-sm font-semibold text-teal-700 hover:text-teal-900 hover:underline"
              >
                Xem toàn bộ lịch sử →
              </Link>
            )}
          </div>

          {attempts.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Bạn chưa có lịch sử làm bài nào. Hãy nhấn nút <strong>“Tiếp tục học”</strong> hoặc chọn một kỹ năng ở trên để bắt đầu!
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-3">
              {attempts.slice(0, 6).map((attempt) => {
                const ex =
                  attempt.exercise ?? exerciseMap.get(attempt.exercise_id);
                if (!ex) return null;
                const meta = SKILL_META[ex.skill];
                const isSubmitted = attempt.status === 'submitted';

                return (
                  <div
                    key={attempt.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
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
                            Đang làm dở
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                        {ex.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Cập nhật lúc{' '}
                        {new Date(attempt.updated_at).toLocaleString('vi-VN')}
                        {isSubmitted && attempt.score !== null && attempt.max_score !== null && (
                          <>
                            {' • '}
                            <strong className="text-slate-700">
                              {ex.skill === 'writing'
                                ? `${attempt.score} từ`
                                : ex.skill === 'speaking'
                                ? `Hoàn thành ${attempt.score} phần`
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
                          className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 sm:w-auto"
                        >
                          Xem lại kết quả
                        </Link>
                      ) : (
                        <Link
                          href={`/practice/${ex.skill}/${ex.slug}`}
                          className="inline-flex w-full items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 sm:w-auto"
                        >
                          Tiếp tục làm bài
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
