'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { AlertCircle, BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [formError, setFormError] = useState('');
  const [sentMessage, setSentMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError('Vui lòng nhập email đã đăng ký tài khoản.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Địa chỉ email không đúng định dạng.');
      return;
    }

    setEmailError('');
    setFormError('');
    setSentMessage('');

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setFormError('Chưa cấu hình kết nối Supabase (.env.local).');
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
        redirectTo: `${origin}/auth/callback?next=/auth/reset-password`,
      });

      if (error) {
        setFormError(`Không thể gửi yêu cầu đặt lại mật khẩu: ${error.message}`);
        return;
      }

      setSentMessage(
        `Đã gửi hướng dẫn đặt lại mật khẩu tới ${trimmed}. Vui lòng kiểm tra hộp thư (hoặc Mailpit cục bộ tại cổng 54324 khi chạy local).`
      );
    } finally {
      setSubmitting(false);
    }
  }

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
            href="/auth/login"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Quay lại đăng nhập
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Quên mật khẩu
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Nhập email tài khoản của bạn để nhận liên kết khôi phục mật khẩu.
          </p>

          {formError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {sentMessage && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{sentMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-sm font-semibold text-slate-800"
              >
                Email đăng ký
              </label>
              <input
                id="forgot-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'forgot-email-error' : undefined}
                placeholder="hocvien@example.com"
                className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm ${
                  emailError ? 'border-rose-500' : 'border-slate-300'
                }`}
              />
              {emailError && (
                <p id="forgot-email-error" className="mt-1.5 text-xs font-medium text-rose-700">
                  {emailError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{submitting ? 'Đang gửi liên kết...' : 'Gửi liên kết đặt lại mật khẩu'}</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
