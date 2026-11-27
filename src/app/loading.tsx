import { Loader2 } from 'lucide-react';

export default function GlobalLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-50 px-4">
      <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-xs">
        <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
        <span>Đang tải nội dung bài học...</span>
      </div>
    </div>
  );
}
