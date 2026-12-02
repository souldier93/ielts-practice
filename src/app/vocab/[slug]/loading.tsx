import { Loader2 } from 'lucide-react';

export default function VocabDeckLoading() {
  return (
    <div className="min-h-dvh bg-slate-50">
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Đang tải học phần và danh sách thẻ từ...</span>
        </div>

        {/* Deck Header Skeleton */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <div className="skeleton-shimmer h-5 w-24 rounded-full" />
            <div className="skeleton-shimmer h-5 w-28 rounded-full" />
          </div>
          <div className="skeleton-shimmer mt-3 h-8 w-2/3 max-w-md rounded-lg" />
          <div className="skeleton-shimmer mt-2 h-4 w-1/2 max-w-sm rounded-md" />

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="skeleton-shimmer h-20 rounded-2xl border border-slate-100"
              />
            ))}
          </div>
        </div>

        {/* Cards List Skeleton */}
        <div className="space-y-2.5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
            >
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="space-y-2 sm:col-span-5">
                  <div className="skeleton-shimmer h-5 w-36 rounded-md" />
                  <div className="skeleton-shimmer h-3.5 w-24 rounded-md" />
                </div>
                <div className="space-y-2 sm:col-span-7">
                  <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
                  <div className="skeleton-shimmer h-3.5 w-5/6 rounded-md" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
