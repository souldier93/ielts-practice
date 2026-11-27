'use client';

import type { RubricCriterion } from '@/lib/types';

interface SelfRubricPanelProps {
  title: string;
  rubric: RubricCriterion[];
  selfChecks: Record<string, boolean>;
  selfBandRatings: Record<string, number>;
  selfNotes: string;
  onChange: (next: {
    selfChecks: Record<string, boolean>;
    selfBandRatings: Record<string, number>;
    selfNotes: string;
  }) => void;
}

const BAND_CHOICES = [5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5];

export function SelfRubricPanel({
  title,
  rubric,
  selfChecks,
  selfBandRatings,
  selfNotes,
  onChange,
}: SelfRubricPanelProps) {
  function toggleCheck(key: string) {
    onChange({
      selfChecks: { ...selfChecks, [key]: !selfChecks[key] },
      selfBandRatings,
      selfNotes,
    });
  }

  function updateBand(criterionId: string, band: number) {
    onChange({
      selfChecks,
      selfBandRatings: { ...selfBandRatings, [criterionId]: band },
      selfNotes,
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">
        Đối chiếu bài làm của bạn với 4 tiêu chí chấm thi IELTS Academic chính thức để tự rà soát điểm mạnh và phần cần cải thiện.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {rubric.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {item.criterion}
              </h3>
              <div className="flex items-center gap-1.5">
                <label
                  htmlFor={`band-select-${item.id}`}
                  className="text-xs font-semibold text-slate-600"
                >
                  Tự chấm:
                </label>
                <select
                  id={`band-select-${item.id}`}
                  value={selfBandRatings[item.id] ?? ''}
                  onChange={(e) =>
                    updateBand(item.id, Number(e.target.value))
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-teal-800"
                >
                  <option value="">Chọn band</option>
                  {BAND_CHOICES.map((b) => (
                    <option key={b} value={b}>
                      Band {b.toFixed(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {item.description}
            </p>

            <div className="mt-3 space-y-2">
              {item.checklist.map((point, idx) => {
                const checkKey = `${item.id}-${idx}`;
                const checked = Boolean(selfChecks[checkKey]);
                return (
                  <label
                    key={checkKey}
                    htmlFor={`rubric-chk-${checkKey}`}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg bg-white p-2.5 text-xs text-slate-800 ring-1 ring-slate-200/80 hover:bg-teal-50/40"
                  >
                    <input
                      id={`rubric-chk-${checkKey}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(checkKey)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-teal-700"
                    />
                    <span>{point}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <label
          htmlFor="self-eval-notes"
          className="block text-sm font-semibold text-slate-800"
        >
          Ghi chú tự rút kinh nghiệm của bạn
        </label>
        <textarea
          id="self-eval-notes"
          rows={3}
          value={selfNotes}
          onChange={(e) =>
            onChange({
              selfChecks,
              selfBandRatings,
              selfNotes: e.target.value,
            })
          }
          placeholder="Ghi lại từ vựng mới, lỗi ngữ pháp cần sửa hoặc ý tưởng muốn bổ sung cho lần luyện sau..."
          className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm"
        />
      </div>
    </section>
  );
}
