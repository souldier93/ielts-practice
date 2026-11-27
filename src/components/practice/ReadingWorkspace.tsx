'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Loader2,
  Quote,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { SaveStatusBadge } from '@/components/SaveStatusBadge';
import { useDraftAutoSave } from '@/hooks/useDraftAutoSave';
import { gradeObjectiveQuestions } from '@/lib/grading';
import type {
  AttemptResultData,
  DraftData,
  Exercise,
  ReadingContent,
} from '@/lib/types';

interface ReadingWorkspaceProps {
  exercise: Exercise;
  content: ReadingContent;
  attemptId: string | null;
  initialDraft?: DraftData;
  initialResult?: AttemptResultData | null;
  mode: 'practice' | 'review';
  isGuest: boolean;
}

export function ReadingWorkspace({
  exercise,
  content,
  attemptId,
  initialDraft,
  initialResult,
  mode: initialMode,
  isGuest,
}: ReadingWorkspaceProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'practice' | 'review'>(initialMode);
  const [mobileTab, setMobileTab] = useState<'passage' | 'questions'>('passage');
  const [answers, setAnswers] = useState<Record<string, string>>(
    initialDraft?.answers ?? {}
  );
  const [flagged, setFlagged] = useState<string[]>(
    initialDraft?.flaggedQuestions ?? []
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialDraft?.elapsedSeconds ?? 0
  );
  const [result, setResult] = useState<AttemptResultData | null>(
    initialResult ?? null
  );
  const [highlightedParagraphId, setHighlightedParagraphId] = useState<
    string | null
  >(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Store window scrollY per mobile tab so switching tabs preserves scroll offset
  const tabScrollYRef = useRef<{ passage: number; questions: number }>({
    passage: 0,
    questions: 0,
  });

  const { saveStatus, scheduleSave, flushSave, guestStorageKey } =
    useDraftAutoSave({
      attemptId,
      exerciseId: exercise.id,
      initialDraft,
      enabled: mode === 'practice',
    });

  useEffect(() => {
    if (!isGuest || mode !== 'practice') return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(guestStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as DraftData;
          if (parsed.answers) setAnswers(parsed.answers);
          if (parsed.flaggedQuestions) setFlagged(parsed.flaggedQuestions);
          if (typeof parsed.elapsedSeconds === 'number') {
            setElapsedSeconds(parsed.elapsedSeconds);
          }
        }
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, [guestStorageKey, isGuest, mode]);

  useEffect(() => {
    if (mode !== 'practice') return;
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [mode]);

  function switchMobileTab(nextTab: 'passage' | 'questions') {
    if (nextTab === mobileTab) return;
    if (typeof window !== 'undefined') {
      tabScrollYRef.current[mobileTab] = window.scrollY;
    }
    setMobileTab(nextTab);
  }

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    // Restore mobile window scroll position when switching tabs on small viewports
    if (window.innerWidth < 1024) {
      window.scrollTo({
        top: tabScrollYRef.current[mobileTab] ?? 0,
        behavior: 'instant' as ScrollBehavior,
      });
    }
  }, [mobileTab]);

  function handleAnswerChange(questionId: string, value: string) {
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);
    scheduleSave({
      answers: nextAnswers,
      flaggedQuestions: flagged,
      elapsedSeconds,
    });
  }

  function toggleFlag(questionId: string) {
    const nextFlagged = flagged.includes(questionId)
      ? flagged.filter((id) => id !== questionId)
      : [...flagged, questionId];
    setFlagged(nextFlagged);
    scheduleSave({
      answers,
      flaggedQuestions: nextFlagged,
      elapsedSeconds,
    });
  }

  function jumpToParagraphEvidence(paragraphId: string) {
    setHighlightedParagraphId(paragraphId);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      tabScrollYRef.current[mobileTab] = window.scrollY;
      setMobileTab('passage');
      setTimeout(() => {
        document
          .getElementById(`passage-para-${paragraphId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      document
        .getElementById(`passage-para-${paragraphId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  async function handleSubmit() {
    if (submitting) return;
    setSubmitError('');
    setSubmitting(true);

    try {
      if (isGuest || !attemptId) {
        const computed = gradeObjectiveQuestions(
          'reading',
          content.questions,
          answers,
          elapsedSeconds
        );
        setResult(computed);
        setMode('review');
        setMobileTab('questions');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftData: {
            answers,
            flaggedQuestions: flagged,
            elapsedSeconds,
          },
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(payload?.error || 'Không thể nộp bài đọc. Vui lòng thử lại.');
        return;
      }

      router.push(`/attempts/${attemptId}`);
      router.refresh();
    } catch {
      setSubmitError('Không thể kết nối máy chủ khi nộp bài.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePracticeAgain() {
    if (isGuest || !attemptId) {
      setAnswers({});
      setFlagged([]);
      setResult(null);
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

  const answeredCount = content.questions.filter(
    (q) => (answers[q.id] ?? '').trim().length > 0
  ).length;
  const unansweredCount = content.questions.length - answeredCount;
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-6">
      {/* Compact Header & Counter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-800">
                Reading • {exercise.difficulty}
              </span>
              {mode === 'practice' && (
                <SaveStatusBadge
                  status={saveStatus}
                  isGuest={isGuest}
                  onRetry={() =>
                    void flushSave({
                      answers,
                      flaggedQuestions: flagged,
                      elapsedSeconds,
                    })
                  }
                />
              )}
            </div>
            <h1 className="mt-1.5 text-lg font-bold text-slate-900 sm:text-xl">
              {exercise.title}
            </h1>
          </div>

          {mode === 'practice' ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-bold text-slate-800 sm:text-sm">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
              <span className="rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900">
                Còn <strong>{unansweredCount}</strong>/{content.questions.length} câu chưa trả lời
              </span>
              {flagged.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                  <Flag className="h-3.5 w-3.5 fill-amber-500 text-amber-700" aria-hidden="true" />
                  Đánh dấu: {flagged.length}
                </span>
              )}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 disabled:opacity-70 sm:text-sm"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>Nộp bài</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {result && (
                <span className="rounded-xl bg-emerald-50 px-3.5 py-2 text-sm font-bold text-emerald-900">
                  Kết quả: Đúng {result.correctCount}/{result.totalQuestions} câu ({result.accuracyPercent}% • Band ~{result.estimatedBand})
                </span>
              )}
              <button
                type="button"
                onClick={handlePracticeAgain}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Làm lại
              </button>
            </div>
          )}
        </div>

        {/* Question Navigator Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3">
          <span className="mr-1 text-xs font-semibold text-slate-500">
            Câu hỏi:
          </span>
          {content.questions.map((q) => {
            const hasAns = (answers[q.id] ?? '').trim().length > 0;
            const isFlagged = flagged.includes(q.id);
            const graded = result?.items?.[q.id];

            let pillStyle = 'bg-slate-100 text-slate-700 ring-1 ring-slate-200';
            if (mode === 'review' && graded) {
              pillStyle = graded.isCorrect
                ? 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-300'
                : 'bg-rose-100 text-rose-900 ring-1 ring-rose-300';
            } else if (isFlagged) {
              pillStyle = 'bg-amber-100 text-amber-950 ring-2 ring-amber-500';
            } else if (hasAns) {
              pillStyle = 'bg-teal-700 text-white';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                    switchMobileTab('questions');
                  }
                  setTimeout(() => {
                    document
                      .getElementById(`reading-q-${q.id}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }, 40);
                }}
                aria-label={`Đi tới câu ${q.number}${isFlagged ? ' (đã đánh dấu xem lại)' : ''}`}
                className={`inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-bold transition ${pillStyle}`}
              >
                {q.number}
                {isFlagged && mode === 'practice' ? '⚑' : ''}
              </button>
            );
          })}
        </div>

        {isGuest && mode === 'practice' && (
          <p className="mt-3 text-xs text-slate-600">
            Chế độ học thử miễn phí —{' '}
            <Link href="/auth/register" className="font-bold text-teal-700 underline">
              Tạo tài khoản
            </Link>{' '}
            để lưu tiến độ lâu dài.
          </p>
        )}
        <p className="mt-2.5 text-xs font-medium text-teal-800">
          💡 Mẹo học từ mới: Bôi đen bất kỳ từ hoặc cụm từ tiếng Anh nào trong bài đọc để đánh dấu và thêm thẳng vào mục Từ vựng.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Mobile Sticky Two-Tab Switcher ("Bài đọc" / "Câu hỏi") */}
      <div
        role="tablist"
        aria-label="Chuyển đổi Bài đọc và Câu hỏi trên điện thoại"
        className="sticky top-[98px] z-30 mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-xs backdrop-blur lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'passage'}
          onClick={() => switchMobileTab('passage')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-bold transition ${
            mobileTab === 'passage'
              ? 'bg-teal-700 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Bài đọc</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'questions'}
          onClick={() => switchMobileTab('questions')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-bold transition ${
            mobileTab === 'questions'
              ? 'bg-teal-700 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>
            Câu hỏi ({answeredCount}/{content.questions.length})
          </span>
        </button>
      </div>

      {/* Desktop Two-Column Split / Mobile Persistent Mounted Tabs */}
      <div className="mt-4 grid min-w-0 gap-6 lg:grid-cols-2 lg:items-start">
        {/* Column 1: Academic Passage */}
        <article
          aria-label="Nội dung bài đọc"
          className={`${
            mobileTab === 'passage' ? 'block' : 'hidden'
          } min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:block lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto lg:sticky lg:top-24`}
        >
          <header className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-extrabold leading-snug text-slate-900">
              {content.passageTitle}
            </h2>
            <p className="mt-1 text-sm italic text-slate-600">
              {content.passageSubtitle}
            </p>
          </header>

          <div className="mt-5 space-y-5">
            {content.paragraphs.map((para) => {
              const isHighlighted = highlightedParagraphId === para.id;
              return (
                <section
                  key={para.id}
                  id={`passage-para-${para.id}`}
                  className={`rounded-xl p-3 transition-colors ${
                    isHighlighted
                      ? 'bg-amber-50 ring-2 ring-amber-400'
                      : 'bg-transparent'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                      {para.id}
                    </span>
                    {para.heading && (
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {para.heading}
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] leading-7 text-slate-800">
                    {para.text}
                  </p>
                </section>
              );
            })}
          </div>
        </article>

        {/* Column 2: Questions & Evidence Review */}
        <section
          aria-label="Danh sách câu hỏi Reading"
          className={`${
            mobileTab === 'questions' ? 'block' : 'hidden'
          } min-w-0 space-y-4 lg:block lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto lg:pr-1`}
        >
          {content.questions.map((q) => {
            const userVal = answers[q.id] ?? '';
            const isFlagged = flagged.includes(q.id);
            const graded = result?.items?.[q.id];

            return (
              <div
                key={q.id}
                id={`reading-q-${q.id}`}
                className={`scroll-mt-36 rounded-2xl border bg-white p-5 shadow-xs ${
                  mode === 'review' && graded
                    ? graded.isCorrect
                      ? 'border-emerald-300'
                      : 'border-rose-300'
                    : isFlagged
                    ? 'border-amber-400'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      {q.number}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {q.type === 'tfng'
                        ? 'True / False / Not Given'
                        : q.type === 'fill_blank'
                        ? 'Điền từ (Sentence Completion)'
                        : 'Multiple Choice'}
                    </span>
                  </div>

                  {mode === 'practice' ? (
                    <button
                      type="button"
                      onClick={() => toggleFlag(q.id)}
                      aria-pressed={isFlagged}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        isFlagged
                          ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-400'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <Flag
                        className={`h-3.5 w-3.5 ${
                          isFlagged ? 'fill-amber-500 text-amber-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}</span>
                    </button>
                  ) : (
                    graded && (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                          graded.isCorrect
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-rose-100 text-rose-900'
                        }`}
                      >
                        {graded.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                            <span>Đúng (Correct)</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-rose-700" aria-hidden="true" />
                            <span>
                              {graded.userAnswer ? 'Sai (Incorrect)' : 'Chưa trả lời'}
                            </span>
                          </>
                        )}
                      </span>
                    )
                  )}
                </div>

                {q.instruction && (
                  <p className="mt-2 text-xs font-semibold text-teal-800">
                    {q.instruction}
                  </p>
                )}

                {q.type === 'fill_blank' ? (
                  <div className="mt-2">
                    <label
                      htmlFor={`rq-input-${q.id}`}
                      className="block text-sm font-semibold leading-relaxed text-slate-900"
                    >
                      {q.prompt}
                    </label>
                    {mode === 'practice' && (
                      <input
                        id={`rq-input-${q.id}`}
                        type="text"
                        value={userVal}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        placeholder="Nhập từ cần điền..."
                        className="mt-2.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm"
                      />
                    )}
                  </div>
                ) : (
                  <fieldset className="mt-2">
                    <legend className="text-sm font-semibold leading-relaxed text-slate-900">
                      {q.prompt}
                    </legend>
                    {mode === 'practice' && (
                      <div className="mt-3 space-y-2">
                        {q.options?.map((opt) => {
                          const checked = userVal === opt.value;
                          return (
                            <label
                              key={opt.value}
                              htmlFor={`rq-${q.id}-${opt.value}`}
                              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                                checked
                                  ? 'border-teal-600 bg-teal-50/70 font-semibold text-teal-950'
                                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <input
                                id={`rq-${q.id}-${opt.value}`}
                                type="radio"
                                name={`rq-${q.id}`}
                                value={opt.value}
                                checked={checked}
                                onChange={() =>
                                  handleAnswerChange(q.id, opt.value)
                                }
                                className="mt-0.5 h-4 w-4 accent-teal-700"
                              />
                              <span>{opt.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </fieldset>
                )}

                {/* Review Explanation + Evidence Paragraph & Quote */}
                {mode === 'review' && graded && (
                  <div className="mt-4 space-y-2.5 rounded-xl bg-slate-50 p-4 text-sm">
                    <div className="flex flex-wrap gap-x-6 gap-y-1">
                      <p>
                        <span className="font-semibold text-slate-600">
                          Bạn chọn/điền:{' '}
                        </span>
                        <span
                          className={`font-bold ${
                            graded.isCorrect
                              ? 'text-emerald-800'
                              : 'text-rose-800'
                          }`}
                        >
                          {graded.userAnswer || '(Bỏ trống)'}
                        </span>
                      </p>
                      <p>
                        <span className="font-semibold text-slate-600">
                          Đáp án đúng:{' '}
                        </span>
                        <span className="font-bold text-emerald-800">
                          {graded.primaryAnswer}
                        </span>
                      </p>
                    </div>

                    <p className="text-slate-700">
                      <strong className="text-slate-900">Lời giải: </strong>
                      {q.explanation}
                    </p>

                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950">
                          <Quote className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          Căn cứ tại Paragraph {q.evidenceParagraphId}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            jumpToParagraphEvidence(q.evidenceParagraphId)
                          }
                          className="rounded-md bg-amber-200/70 px-2.5 py-1 text-xs font-bold text-amber-950 hover:bg-amber-300/70"
                        >
                          Xem đoạn {q.evidenceParagraphId} trong bài đọc →
                        </button>
                      </div>
                      <blockquote className="mt-1.5 text-xs italic leading-relaxed text-slate-800">
                        “{q.evidenceQuote}”
                      </blockquote>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {mode === 'practice' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  Còn <strong>{unansweredCount}</strong> câu chưa trả lời
                  {flagged.length > 0 && ` • ${flagged.length} câu đánh dấu xem lại`}.
                </p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-70"
                >
                  {submitting && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>Nộp bài Reading</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
