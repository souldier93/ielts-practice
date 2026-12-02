'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { AlertCircle, BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { syncLocalVocabProgressToServer } from '@/lib/vocab-session';

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get('next') || '/dashboard';
  const safeNext =
    rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/dashboard';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [formError, setFormError] = useState('');
  const [confirmationNotice, setConfirmationNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: typeof fieldErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Vui lòng nhập họ tên hoặc tên hiển thị.';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Địa chỉ email không đúng định dạng (ví dụ: hocvien@example.com).';
    }
    if (!password) {
      nextErrors.password = 'Vui lòng tạo mật khẩu.';
    } else if (password.length < 6) {
      nextErrors.password = 'Mật khẩu cần có tối thiểu 6 ký tự.';
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Vui lòng nhập lại mật khẩu để xác nhận.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Mật khẩu xác nhận không khớp.';
    }

    setFieldErrors(nextErrors);
    setFormError('');
    setConfirmationNotice('');
    if (Object.keys(nextErrors).length > 0) return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setFormError(
        'Chưa cấu hình biến môi trường Supabase (.env.local). Vui lòng xem hướng dẫn trong README.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: { full_name: trimmedName },
          emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
        },
      });

      if (error) {
        if (error.message.toLowerCase().includes('already registered')) {
          setFormError('Email này đã được đăng ký. Vui lòng chuyển sang trang Đăng nhập.');
        } else {
          setFormError(`Không thể tạo tài khoản: ${error.message}`);
        }
        return;
      }

      if (data.session) {
        if (data.user?.id) {
          await Promise.race([
            syncLocalVocabProgressToServer(data.user.id),
            new Promise((resolve) => setTimeout(resolve, 2500)),
          ]).catch(() => {});
        }
        router.push(safeNext);
        router.refresh();
        return;
      }

      setConfirmationNotice(
        'Tài khoản đã được khởi tạo! Vui lòng kiểm tra hộp thư email để xác nhận đăng ký trước khi đăng nhập.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Tạo tài khoản học viên
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Lưu bản nháp, bản thu âm Speaking và kết quả 4 kỹ năng đồng bộ trên điện thoại & máy tính.
            </p>
          </div>

          {formError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {confirmationNotice && (
            <div
              role="status"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{confirmationNotice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-sm font-semibold text-slate-800"
              >
                Họ và tên
              </label>
              <input
                id="reg-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? 'reg-fullname-error' : undefined}
                placeholder="Nguyễn Minh Anh"
                className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
                  fieldErrors.fullName ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {fieldErrors.fullName && (
                <p id="reg-fullname-error" className="mt-1.5 text-xs font-medium text-rose-700">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-slate-800"
              >
                Địa chỉ Email
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'reg-email-error' : undefined}
                placeholder="hocvien@example.com"
                className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
                  fieldErrors.email ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {fieldErrors.email && (
                <p id="reg-email-error" className="mt-1.5 text-xs font-medium text-rose-700">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-semibold text-slate-800"
              >
                Mật khẩu (tối thiểu 6 ký tự)
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'reg-password-error' : undefined}
                placeholder="Tối thiểu 6 ký tự"
                className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
                  fieldErrors.password ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {fieldErrors.password && (
                <p id="reg-password-error" className="mt-1.5 text-xs font-medium text-rose-700">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-sm font-semibold text-slate-800"
              >
                Xác nhận mật khẩu
              </label>
              <input
                id="reg-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                aria-invalid={Boolean(fieldErrors.confirmPassword)}
                aria-describedby={
                  fieldErrors.confirmPassword ? 'reg-confirm-error' : undefined
                }
                placeholder="Nhập lại mật khẩu"
                className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
                  fieldErrors.confirmPassword ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {fieldErrors.confirmPassword && (
                <p id="reg-confirm-error" className="mt-1.5 text-xs font-medium text-rose-700">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{submitting ? 'Đang tạo tài khoản...' : 'Đăng ký tài khoản'}</span>
            </button>
          </form>

          <p className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
            Đã có tài khoản?{' '}
            <Link
              href={
                searchParams.get('next')
                  ? `/auth/login?next=${encodeURIComponent(safeNext)}`
                  : '/auth/login'
              }
              className="font-semibold text-teal-700 hover:text-teal-900 hover:underline"
            >
              Đăng nhập ngay
            </Link>
          </p>
        </div>
  );
}

export default function RegisterPage() {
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
              Đang tải biểu mẫu đăng ký...
            </div>
          }
        >
          <RegisterFormInner />
        </Suspense>
      </main>
    </div>
  );
}
