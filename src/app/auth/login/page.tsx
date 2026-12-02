'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { AlertCircle, BookOpen, Loader2, Lock } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { syncLocalVocabProgressToServer } from '@/lib/vocab-session';

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/dashboard';
  const authReason = searchParams.get('reason') || '';
  const initialUrlError = searchParams.get('error') || '';
  const showAuthRequiredNotice =
    !initialUrlError &&
    (authReason === 'auth_required' || Boolean(searchParams.get('next')));

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [formError, setFormError] = useState(initialUrlError);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email của bạn.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Địa chỉ email không đúng định dạng (ví dụ: hocvien@example.com).';
    }

    if (!password) {
      nextErrors.password = 'Vui lòng nhập mật khẩu.';
    } else if (password.length < 6) {
      nextErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự.';
    }

    setFieldErrors(nextErrors);
    setFormError('');
    if (Object.keys(nextErrors).length > 0) return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setFormError(
        'Chưa cấu hình biến môi trường Supabase (.env.local). Vui lòng kiểm tra cấu hình hệ thống.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        if (error.message.toLowerCase().includes('invalid login credentials')) {
          setFormError('Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.');
        } else {
          setFormError(`Đăng nhập không thành công: ${error.message}`);
        }
        return;
      }

      if (data.user?.id) {
        await Promise.race([
          syncLocalVocabProgressToServer(data.user.id),
          new Promise((resolve) => setTimeout(resolve, 2500)),
        ]).catch(() => {});
      }

      const safeTarget =
        nextPath.startsWith('/') && !nextPath.startsWith('//')
          ? nextPath
          : '/dashboard';
      router.push(safeTarget);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Đăng nhập tài khoản
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Đăng nhập để mở khóa toàn bộ tính năng luyện thi IELTS và học từ vựng trên mọi thiết bị.
        </p>
      </div>

      {showAuthRequiredNotice && !formError && (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900"
        >
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            Vui lòng đăng nhập tài khoản để sử dụng các tính năng luyện thi và học từ vựng.
          </span>
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-semibold text-slate-800"
          >
            Địa chỉ Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
            placeholder="hocvien@example.com"
            className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
              fieldErrors.email ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {fieldErrors.email && (
            <p id="login-email-error" className="mt-1.5 text-xs font-medium text-rose-700">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-slate-800"
            >
              Mật khẩu
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline"
            >
              Quên mật khẩu?
            </Link>
          </div>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
            placeholder="Nhập mật khẩu của bạn"
            className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
              fieldErrors.password ? 'border-rose-500' : 'border-slate-300'
            }`}
          />
          {fieldErrors.password && (
            <p id="login-password-error" className="mt-1.5 text-xs font-medium text-rose-700">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
        </button>
      </form>

      <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        Chưa có tài khoản?{' '}
        <Link
          href={
            searchParams.get('next')
              ? `/auth/register?next=${encodeURIComponent(nextPath)}`
              : '/auth/register'
          }
          className="font-semibold text-teal-700 hover:text-teal-900 hover:underline"
        >
          Đăng ký miễn phí
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-bold">IELTS Practice</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Về trang chủ
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Đang tải biểu mẫu đăng nhập...
            </div>
          }
        >
          <LoginFormInner />
        </Suspense>
      </main>
    </div>
  );
}
