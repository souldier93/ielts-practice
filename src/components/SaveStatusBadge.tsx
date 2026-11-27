'use client';

import { AlertTriangle, CheckCircle2, Cloud, Loader2, RefreshCw } from 'lucide-react';
import type { SaveStatus } from '@/lib/types';

interface SaveStatusBadgeProps {
  status: SaveStatus;
  isGuest?: boolean;
  onRetry?: () => void;
}

export function SaveStatusBadge({
  status,
  isGuest = false,
  onRetry,
}: SaveStatusBadgeProps) {
  if (status === 'saving') {
    return (
      <span
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800 ring-1 ring-sky-200"
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        <span>Đang lưu...</span>
      </span>
    );
  }

  if (status === 'error') {
    return (
      <span
        role="alert"
        className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 ring-1 ring-rose-200"
      >
        <AlertTriangle className="h-3.5 w-3.5 text-rose-700" aria-hidden="true" />
        <span>Lưu thất bại</span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="ml-1 inline-flex items-center gap-1 rounded bg-rose-700 px-1.5 py-0.5 text-[11px] font-bold text-white hover:bg-rose-800"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            Thử lại
          </button>
        )}
      </span>
    );
  }

  if (status === 'saved') {
    return (
      <span
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200"
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
        <span>{isGuest ? 'Đã lưu tạm trên máy' : 'Đã lưu'}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
      <Cloud className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      <span>{isGuest ? 'Chế độ học thử' : 'Tự động lưu nháp'}</span>
    </span>
  );
}
