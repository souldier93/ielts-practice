import Link from 'next/link';
import {
  BookOpen,
  FileCheck2,
  History,
  Layers,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { ALL_SKILLS, SKILL_META } from '@/lib/data';
import { FullscreenToggleButton } from './FullscreenToggleButton';

interface AppHeaderProps {
  userEmail?: string | null;
  activeSkill?: string;
}

export function AppHeader({ userEmail, activeSkill }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={userEmail ? '/dashboard' : '/'}
            className="flex items-center gap-2.5 rounded-lg py-1 text-slate-900 hover:text-teal-800"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white shadow-xs">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight">
                IELTS Practice
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Academic 4 Skills
              </span>
            </span>
          </Link>

          {userEmail && (
            <nav
              aria-label="Điều hướng kỹ năng"
              className="ml-4 hidden items-center gap-1 lg:flex"
            >
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                <LayoutDashboard className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Tổng quan
              </Link>
              {ALL_SKILLS.map((skill) => {
                const isCurrent = activeSkill === skill;
                return (
                  <Link
                    key={skill}
                    href={`/skills/${skill}`}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      isCurrent
                        ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {SKILL_META[skill].label}
                  </Link>
                );
              })}
              <Link
                href="/mock-tests"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                  activeSkill === 'mock-tests'
                    ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <FileCheck2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Giải đề
              </Link>
              <Link
                href="/vocab"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                  activeSkill === 'vocab'
                    ? 'bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <Layers className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                Từ vựng
              </Link>
              <Link
                href="/history"
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                <History className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Lịch sử
              </Link>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          <FullscreenToggleButton />
          {userEmail ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                Tổng quan
              </Link>
              <span
                title={userEmail}
                className="hidden max-w-[190px] truncate rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 sm:inline-block"
              >
                {userEmail}
              </span>
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 sm:text-sm"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Đăng xuất</span>
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                Đăng nhập
              </Link>
              <Link
                href="/auth/register"
                className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800"
              >
                Đăng ký
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Compact mobile skill strip */}
      {userEmail && (
        <nav
          aria-label="Kỹ năng trên điện thoại"
          className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-slate-50/80 px-4 py-2 lg:hidden"
        >
          {ALL_SKILLS.map((skill) => {
            const isCurrent = activeSkill === skill;
            return (
              <Link
                key={skill}
                href={`/skills/${skill}`}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isCurrent
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {SKILL_META[skill].label}
              </Link>
            );
          })}
          <Link
            href="/mock-tests"
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
              activeSkill === 'mock-tests'
                ? 'bg-emerald-700 text-white'
                : 'bg-white text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-50'
            }`}
          >
            Giải đề
          </Link>
          <Link
            href="/vocab"
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
              activeSkill === 'vocab'
                ? 'bg-indigo-700 text-white'
                : 'bg-white text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-50'
            }`}
          >
            Từ vựng
          </Link>
          <Link
            href="/history"
            className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
          >
            Lịch sử
          </Link>
        </nav>
      )}
    </header>
  );
}
