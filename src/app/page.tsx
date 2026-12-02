import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  LogIn,
  Mic,
  PenTool,
  Smartphone,
} from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { ALL_SKILLS, getAllExercises, getCurrentUser, SKILL_META } from '@/lib/data';
import type { SkillType } from '@/lib/types';

const SKILL_ICON: Record<SkillType, typeof Headphones> = {
  listening: Headphones,
  speaking: Mic,
  reading: BookOpen,
  writing: PenTool,
};

export default async function HomePage() {
  const [user, exercises] = await Promise.all([
    getCurrentUser(),
    getAllExercises(),
  ]);

  const sampleExercises = exercises.filter((ex) => ex.is_sample);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <AppHeader userEmail={user?.email} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-mesh border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
            <div className="max-w-3xl animate-fade-up">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
                IELTS Academic • Luyện đủ 4 kỹ năng & Kho từ vựng đồng bộ
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
                Luyện thi IELTS Academic thực chiến, gọn gàng trên mọi thiết bị
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {user
                  ? 'Tiếp tục hành trình luyện 4 kỹ năng IELTS Academic, giải đề Full Test và ôn từ vựng Flashcards/Học thông minh được đồng bộ tự động giữa điện thoại và máy tính.'
                  : 'Đăng nhập tài khoản để mở khóa toàn bộ bài luyện 4 kỹ năng, kho từ vựng Flashcards & Học thông minh, thi thử Full Test và đồng bộ tiến độ giữa điện thoại và máy tính.'}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-semibold text-white shadow-xs transition hover:bg-teal-800"
                    >
                      <span>Vào trang Tổng quan</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/vocab"
                      className="inline-flex items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3.5 text-base font-semibold text-indigo-900 transition hover:bg-indigo-100"
                    >
                      Học từ vựng (Thẻ ghi nhớ)
                    </Link>
                    <Link
                      href="/mock-tests"
                      className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-base font-semibold text-emerald-900 transition hover:bg-emerald-100"
                    >
                      Thi thử & Giải đề Full Test
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-base font-semibold text-white shadow-xs transition hover:bg-teal-800"
                    >
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      <span>Đăng nhập để bắt đầu học</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/auth/register"
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition hover:bg-slate-100"
                    >
                      Tạo tài khoản miễn phí
                    </Link>
                  </>
                )}
              </div>

              {!user && (
                <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                  <Lock className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  Bắt buộc đăng nhập tài khoản để sử dụng các tính năng học tập và lưu tiến độ cá nhân.
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Audio tiếng Anh & Transcript khớp từng câu
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Thu âm Speaking 3 phần & Biểu đồ Task 1 trực quan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Đồng bộ tiến độ Điện thoại ↔ Máy tính
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Skills Preview Section */}
        <section id="sample-lessons" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Luyện đủ 4 kỹ năng IELTS Academic
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {user
                  ? 'Chọn một bài bên dưới để luyện tập ngay và lưu toàn bộ kết quả vào hồ sơ của bạn.'
                  : 'Đăng nhập để mở khóa giao diện làm bài, chấm điểm tự động và đồng bộ lịch sử học tập.'}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ALL_SKILLS.map((skill, idx) => {
              const sample = sampleExercises.find((ex) => ex.skill === skill);
              if (!sample) return null;
              const meta = SKILL_META[skill];
              const Icon = SKILL_ICON[skill];
              const targetHref = `/practice/${sample.skill}/${sample.slug}`;
              const cardHref = user
                ? targetHref
                : `/auth/login?next=${encodeURIComponent(targetHref)}&reason=auth_required`;
              return (
                <article
                  key={sample.id}
                  className={`card-interactive animate-fade-up stagger-${idx + 1} flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-teal-300`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${meta.badgeBg} ${meta.badgeText}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {meta.label} ({meta.viLabel})
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {sample.duration_minutes} phút
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      {sample.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-teal-800">
                      {sample.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {sample.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {user ? (
                        'Sẵn sàng luyện tập'
                      ) : (
                        <>
                          <Lock className="h-3 w-3 text-slate-500" aria-hidden="true" />
                          Yêu cầu đăng nhập
                        </>
                      )}
                    </span>
                    <Link
                      href={cardHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
                    >
                      <span>{user ? 'Bắt đầu luyện' : 'Đăng nhập để học'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          IELTS Practice — Nền tảng luyện thi IELTS Academic 4 kỹ năng (Listening • Speaking • Reading • Writing).
        </div>
      </footer>
    </div>
  );
}
