'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  Loader2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { SaveStatusBadge } from '@/components/SaveStatusBadge';
import { SelfRubricPanel } from '@/components/SelfRubricPanel';
import { WritingChart } from '@/components/WritingChart';
import { useDraftAutoSave } from '@/hooks/useDraftAutoSave';
import { countWords } from '@/lib/grading';
import type {
  AttemptResultData,
  DraftData,
  Exercise,
  WritingContent,
} from '@/lib/types';

interface WritingWorkspaceProps {
  exercise: Exercise;
  content: WritingContent;
  attemptId: string | null;
  initialDraft?: DraftData;
  initialResult?: AttemptResultData | null;
  mode: 'practice' | 'review';
  isGuest: boolean;
}

export function WritingWorkspace({
  exercise,
  content,
  attemptId,
  initialDraft,
  initialResult,
  mode: initialMode,
  isGuest,
}: WritingWorkspaceProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'practice' | 'review'>(initialMode);
  const [essayText, setEssayText] = useState<string>(
    initialResult?.submittedEssay ?? initialDraft?.essayText ?? ''
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialResult?.elapsedSeconds ?? initialDraft?.elapsedSeconds ?? 0
  );
  const [timerPaused, setTimerPaused] = useState(false);
  const [mobilePromptOpen, setMobilePromptOpen] = useState(true);

  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>(
    initialResult?.selfChecks ?? initialDraft?.selfChecks ?? {}
  );
  const [selfBandRatings, setSelfBandRatings] = useState<Record<string, number>>(
    initialResult?.selfBandRatings ?? initialDraft?.selfBandRatings ?? {}
  );
  const [selfNotes, setSelfNotes] = useState<string>(
    initialResult?.selfNotes ?? initialDraft?.selfNotes ?? ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const { saveStatus, scheduleSave, flushSave, guestStorageKey } =
    useDraftAutoSave({
      attemptId,
      exerciseId: exercise.id,
      initialDraft,
      enabled: true,
    });

  // Restore guest draft from localStorage on mount
  useEffect(() => {
    if (!isGuest || mode !== 'practice') return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(guestStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as DraftData;
          if (typeof parsed.essayText === 'string') {
            setEssayText(parsed.essayText);
          }
          if (typeof parsed.elapsedSeconds === 'number') {
            setElapsedSeconds(parsed.elapsedSeconds);
          }
        }
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, [guestStorageKey, isGuest, mode]);

  // Practice stopwatch
  useEffect(() => {
    if (mode !== 'practice' || timerPaused) return;
    const id = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [mode, timerPaused]);

  const wordCount = countWords(essayText);
  const meetsMinWords = wordCount >= content.minWords;
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  function handleEssayChange(value: string) {
    setEssayText(value);
    if (submitError) setSubmitError('');
    scheduleSave({
      essayText: value,
      elapsedSeconds,
      selfChecks,
      selfBandRatings,
      selfNotes,
    });
  }

  function handleRubricChange(next: {
    selfChecks: Record<string, boolean>;
    selfBandRatings: Record<string, number>;
    selfNotes: string;
  }) {
    setSelfChecks(next.selfChecks);
    setSelfBandRatings(next.selfBandRatings);
    setSelfNotes(next.selfNotes);
    scheduleSave({
      essayText,
      elapsedSeconds,
      ...next,
    });
  }

  async function handleSubmit() {
    if (submitting) return;
    if (!essayText.trim()) {
      setSubmitError('Vui lòng viết nội dung bài làm vào khung soạn thảo trước khi nộp.');
      return;
    }

    setSubmitError('');
    setSubmitting(true);
    try {
      if (isGuest || !attemptId) {
        setMode('review');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftData: {
            essayText,
            elapsedSeconds,
            selfChecks,
            selfBandRatings,
            selfNotes,
          },
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(payload?.error || 'Không thể nộp bài viết. Vui lòng thử lại.');
        return;
      }

      router.push(`/attempts/${attemptId}`);
      router.refresh();
    } catch {
      setSubmitError('Lỗi mạng khi nộp bài viết.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePracticeAgain() {
    if (isGuest || !attemptId) {
      setEssayText('');
      setElapsedSeconds(0);
      setMode('practice');
      try {
        window.localStorage.removeItem(guestStorageKey);
      } catch {}
      return;
    }

    const res = await fetch('/api/attempts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ exerciseId: exercise.id, forceNew: true }),
    });
    if (res.ok) {
      router.push(`/practice/${exercise.skill}/${exercise.slug}`);
      router.refresh();
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 px-4 py-4 sm:px-6 sm:py-6">
      {/* Header & Save Status */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-bold text-indigo-800">
                Writing • {content.taskType === 'task1' ? 'Academic Task 1' : 'Academic Task 2'}
              </span>
              <SaveStatusBadge
                status={saveStatus}
                isGuest={isGuest}
                onRetry={() =>
                  void flushSave({
                    essayText,
                    elapsedSeconds,
                    selfChecks,
                    selfBandRatings,
                    selfNotes,
                  })
                }
              />
            </div>
            <h1 className="mt-1.5 text-lg font-bold text-slate-900 sm:text-xl">
              {exercise.title}
            </h1>
          </div>

          {mode === 'practice' ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-xs font-bold text-slate-800 sm:text-sm">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </span>
                <span className="font-sans text-xs font-normal text-slate-500">
                  / {content.recommendedMinutes}p
                </span>
                <button
                  type="button"
                  onClick={() => setTimerPaused((p) => !p)}
                  aria-label={timerPaused ? 'Tiếp tục đồng hồ' : 'Tạm dừng đồng hồ'}
                  className="ml-1 rounded bg-white p-1 text-slate-700 hover:bg-slate-200"
                >
                  {timerPaused ? (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              </div>

              <span
                className={`rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  meetsMinWords
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-amber-100 text-amber-950'
                }`}
              >
                {wordCount} / {content.minWords} từ tối thiểu
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-sm font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Đã nộp: {wordCount} từ ({meetsMinWords ? 'Đạt độ dài chuẩn' : `Chưa đủ ${content.minWords} từ`})
              </span>
              <button
                type="button"
                onClick={handlePracticeAgain}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Viết lại đề mới
              </button>
            </div>
          )}
        </div>

        {isGuest && mode === 'practice' && (
          <p className="mt-3 text-xs text-slate-600">
            Chế độ học thử miễn phí —{' '}
            <Link href="/auth/register" className="font-bold text-teal-700 underline">
              Đăng ký tài khoản
            </Link>{' '}
            để lưu bản nháp đồng bộ giữa điện thoại & máy tính.
          </p>
        )}
      </div>

      {/* Practice Mode: Two-Column on Desktop, Re-openable Prompt Toggle on Mobile */}
      {mode === 'practice' && (
        <>
          {/* Mobile Toggle Bar so learner can always re-open/collapse Prompt & Chart while writing */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-expanded={mobilePromptOpen}
              aria-controls="writing-prompt-panel"
              onClick={() => setMobilePromptOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded-xl border border-teal-300 bg-teal-50/80 px-4 py-3 text-sm font-bold text-teal-950 shadow-xs"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>
                  {mobilePromptOpen
                    ? 'Thu gọn đề bài để mở rộng vùng viết'
                    : 'Mở lại đề bài & bảng số liệu'}
                </span>
              </span>
              {mobilePromptOpen ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:items-start">
            {/* Left Column: Prompt + Chart/Table */}
            <section
              id="writing-prompt-panel"
              aria-label="Đề bài Writing"
              className={`${
                mobilePromptOpen ? 'block' : 'hidden'
              } min-w-0 max-w-full space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 lg:block lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto lg:sticky lg:top-24`}
            >
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Đề bài ({content.taskType === 'task1' ? 'Writing Task 1' : 'Writing Task 2'})
                </p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                  {content.prompt}
                </p>
                <p className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-semibold text-slate-700 sm:text-sm">
                  {content.instruction}
                </p>
              </div>

              {content.chartData && <WritingChart data={content.chartData} />}
            </section>

            {/* Right Column: Essay Editor (Mobile-keyboard safe, no fixed bottom overlay) */}
            <section
              aria-label="Khung soạn thảo bài viết"
              className="min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="writing-essay-editor"
                  className="text-sm font-bold text-slate-900 sm:text-base"
                >
                  Bài viết của bạn
                </label>
                <span className="text-xs font-semibold text-slate-600">
                  Số từ hiện tại:{' '}
                  <strong
                    className={
                      meetsMinWords ? 'text-emerald-700' : 'text-amber-800'
                    }
                  >
                    {wordCount}
                  </strong>{' '}
                  / {content.minWords} từ
                </span>
              </div>

              {/* Word progress bar */}
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full transition-all ${
                    meetsMinWords ? 'bg-emerald-600' : 'bg-teal-600'
                  }`}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((wordCount / content.minWords) * 100)
                    )}%`,
                  }}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-900 sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <textarea
                id="writing-essay-editor"
                value={essayText}
                onChange={(e) => handleEssayChange(e.target.value)}
                rows={14}
                spellCheck={true}
                placeholder={`Nhập bài viết tiếng Anh của bạn tại đây (khuyến nghị tối thiểu ${content.minWords} từ). Bản nháp sẽ tự động được lưu...`}
                className="mt-3 block min-h-[260px] w-full scroll-mt-24 rounded-xl border border-slate-300 bg-white p-4 text-base leading-7 text-slate-900 placeholder:text-slate-400 sm:min-h-[380px] sm:text-[15px]"
              />

              <div className="mt-4 flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  {meetsMinWords
                    ? `Đã đạt yêu cầu tối thiểu ${content.minWords} từ.`
                    : `Cần viết thêm ${content.minWords - wordCount} từ để đạt mốc khuyến nghị ${content.minWords} từ.`}
                </p>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:opacity-70"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{submitting ? 'Đang nộp bài...' : 'Nộp bài Writing'}</span>
                </button>
              </div>
            </section>
          </div>
        </>
      )}

      {/* Review Mode: Prompt/Chart + Learner Essay vs Band 8.0 Sample + Self Rubric */}
      {mode === 'review' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-base font-bold text-slate-900">Đề bài đã làm</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              {content.prompt}
            </p>
            {content.chartData && (
              <div className="mt-4">
                <WritingChart data={content.chartData} />
              </div>
            )}
          </section>

          <div className="grid min-w-0 gap-6 lg:grid-cols-2">
            {/* Learner's Submitted Essay */}
            <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  Bài viết của bạn
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">
                  {wordCount} từ
                </span>
              </div>
              <div className="mt-4 whitespace-pre-wrap text-[15px] leading-7 text-slate-800">
                {essayText}
              </div>
            </section>

            {/* Reference Sample Essay */}
            <section className="min-w-0 rounded-2xl border border-teal-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  Bài mẫu tham khảo
                </h2>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                  {content.sampleEssay.band}
                </span>
              </div>

              <div className="mt-3 rounded-xl bg-teal-50/60 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
                  Điểm nổi bật cần học hỏi:
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                  {content.sampleEssay.keyFeatures.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-3.5 text-[15px] leading-7 text-slate-800">
                {content.sampleEssay.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          </div>

          <SelfRubricPanel
            title="Tiêu chí tự đánh giá IELTS Writing Academic"
            rubric={content.rubric}
            selfChecks={selfChecks}
            selfBandRatings={selfBandRatings}
            selfNotes={selfNotes}
            onChange={handleRubricChange}
          />
        </div>
      )}
    </div>
  );
}
