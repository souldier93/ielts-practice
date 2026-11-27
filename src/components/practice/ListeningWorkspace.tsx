'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { AudioPlayer, type AudioPlayerHandle } from '@/components/AudioPlayer';
import { SaveStatusBadge } from '@/components/SaveStatusBadge';
import { useDraftAutoSave } from '@/hooks/useDraftAutoSave';
import { gradeObjectiveQuestions } from '@/lib/grading';
import type {
  AttemptResultData,
  DraftData,
  Exercise,
  ListeningContent,
} from '@/lib/types';

interface ListeningWorkspaceProps {
  exercise: Exercise;
  content: ListeningContent;
  attemptId: string | null;
  initialDraft?: DraftData;
  initialResult?: AttemptResultData | null;
  mode: 'practice' | 'review';
  isGuest: boolean;
}

function parseTimeToSeconds(timeStr: string): number {
  const parts = timeStr.split(':').map(Number);
  if (parts.length === 2) {
    return (parts[0] || 0) * 60 + (parts[1] || 0);
  }
  return 0;
}

export function ListeningWorkspace({
  exercise,
  content,
  attemptId,
  initialDraft,
  initialResult,
  mode: initialMode,
  isGuest,
}: ListeningWorkspaceProps) {
  const router = useRouter();
  const audioPlayerRef = useRef<AudioPlayerHandle | null>(null);

  const [mode, setMode] = useState<'practice' | 'review'>(initialMode);
  const [answers, setAnswers] = useState<Record<string, string>>(
    initialDraft?.answers ?? {}
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialDraft?.elapsedSeconds ?? 0
  );
  const [result, setResult] = useState<AttemptResultData | null>(
    initialResult ?? null
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const { saveStatus, scheduleSave, flushSave, guestStorageKey } =
    useDraftAutoSave({
      attemptId,
      exerciseId: exercise.id,
      initialDraft,
      enabled: mode === 'practice',
    });

  // Restore guest localStorage draft if applicable
  useEffect(() => {
    if (!isGuest || mode !== 'practice') return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(guestStorageKey);
        if (saved) {
          const parsed = JSON.parse(saved) as DraftData;
          if (parsed.answers) setAnswers(parsed.answers);
          if (typeof parsed.elapsedSeconds === 'number') {
            setElapsedSeconds(parsed.elapsedSeconds);
          }
        }
      } catch {
        // Ignore malformed guest storage
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [guestStorageKey, isGuest, mode]);

  // Practice elapsed timer
  useEffect(() => {
    if (mode !== 'practice') return;
    const id = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [mode]);

  function handleAnswerChange(questionId: string, value: string) {
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);
    scheduleSave({
      answers: nextAnswers,
      elapsedSeconds,
    });
  }

  async function handleSubmit() {
    if (submitting) return;
    setSubmitError('');
    setSubmitting(true);

    try {
      if (isGuest || !attemptId) {
        const computed = gradeObjectiveQuestions(
          'listening',
          content.questions,
          answers,
          elapsedSeconds
        );
        setResult(computed);
        setMode('review');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftData: { answers, elapsedSeconds },
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(
          payload?.error || 'Không thể nộp bài lúc này. Vui lòng thử lại.'
        );
        return;
      }

      router.push(`/attempts/${attemptId}`);
      router.refresh();
    } catch {
      setSubmitError('Lỗi kết nối mạng khi nộp bài. Vui lòng kiểm tra mạng và thử lại.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePracticeAgain() {
    if (isGuest || !attemptId) {
      setAnswers({});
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
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Header & Status Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sky-50 px-3 py-0.5 text-xs font-bold text-sky-800">
                Listening • {content.sectionLabel}
              </span>
              {mode === 'practice' && (
                <SaveStatusBadge
                  status={saveStatus}
                  isGuest={isGuest}
                  onRetry={() => void flushSave({ answers, elapsedSeconds })}
                />
              )}
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
              {exercise.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{content.context}</p>
          </div>

          {mode === 'practice' ? (
            <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-sm font-bold text-slate-800">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                Đã làm {answeredCount}/{content.questions.length} • Còn{' '}
                <strong className="text-teal-800">{unansweredCount}</strong> câu
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handlePracticeAgain}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Làm lại đề này
            </button>
          )}
        </div>

        {isGuest && mode === 'practice' && (
          <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5 text-xs text-teal-950">
            Bạn đang làm bài ở chế độ học thử miễn phí.{' '}
            <Link href="/auth/register" className="font-bold underline">
              Đăng ký tài khoản
            </Link>{' '}
            để lưu kết quả và đồng bộ giữa điện thoại & máy tính.
          </div>
        )}
      </div>

      {/* Review Score Summary Banner */}
      {mode === 'review' && result && (
        <section
          aria-label="Tổng kết điểm bài nghe"
          className="grid gap-4 rounded-2xl border border-teal-200 bg-white p-5 shadow-xs sm:grid-cols-3 sm:p-6"
        >
          <div className="rounded-xl bg-teal-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
              Số câu đúng
            </p>
            <p className="mt-1 text-3xl font-extrabold text-teal-950">
              {result.correctCount} / {result.totalQuestions}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Độ chính xác
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {result.accuracyPercent}%
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Band tham khảo (Section)
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {result.estimatedBand}
            </p>
          </div>
        </section>
      )}

      {/* Sticky/Prominent Audio Player */}
      <AudioPlayer
        ref={audioPlayerRef}
        src={content.audioUrl}
        title={`Audio: ${exercise.title}`}
      />

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Questions List */}
      <section aria-label="Danh sách câu hỏi Listening" className="space-y-4">
        {content.questions.map((q) => {
          const userVal = answers[q.id] ?? '';
          const graded = result?.items?.[q.id];

          return (
            <div
              key={q.id}
              className={`rounded-2xl border bg-white p-5 shadow-xs ${
                mode === 'review' && graded
                  ? graded.isCorrect
                    ? 'border-emerald-300'
                    : 'border-rose-300'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
                    {q.number}
                  </span>
                  <span>
                    {q.type === 'fill_blank' ? 'Điền từ / số' : 'Trắc nghiệm'}
                  </span>
                </span>

                {mode === 'review' && graded && (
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
                )}
              </div>

              {q.instruction && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-teal-800">
                  {q.instruction}
                </p>
              )}

              {q.type === 'fill_blank' ? (
                <div className="mt-2">
                  <label
                    htmlFor={`input-${q.id}`}
                    className="block text-sm font-semibold text-slate-900 sm:text-base"
                  >
                    {q.prompt}
                  </label>
                  {mode === 'practice' && (
                    <input
                      id={`input-${q.id}`}
                      type="text"
                      value={userVal}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      placeholder="Nhập câu trả lời của bạn..."
                      className="mt-2.5 block w-full max-w-md rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm"
                    />
                  )}
                </div>
              ) : (
                <fieldset className="mt-2">
                  <legend className="text-sm font-semibold text-slate-900 sm:text-base">
                    {q.prompt}
                  </legend>
                  {mode === 'practice' && (
                    <div className="mt-3 space-y-2">
                      {q.options?.map((opt) => {
                        const checked = userVal === opt.value;
                        return (
                          <label
                            key={opt.value}
                            htmlFor={`opt-${q.id}-${opt.value}`}
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                              checked
                                ? 'border-teal-600 bg-teal-50/70 font-semibold text-teal-950'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              id={`opt-${q.id}-${opt.value}`}
                              type="radio"
                              name={`question-${q.id}`}
                              value={opt.value}
                              checked={checked}
                              onChange={() => handleAnswerChange(q.id, opt.value)}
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

              {/* Detailed Review Answer & Explanation */}
              {mode === 'review' && graded && (
                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                  <div className="flex flex-wrap gap-x-6 gap-y-1">
                    <p>
                      <span className="font-semibold text-slate-600">
                        Câu trả lời của bạn:{' '}
                      </span>
                      <span
                        className={`font-bold ${
                          graded.isCorrect ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {graded.userAnswer || '(Bỏ trống)'}
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-slate-600">
                        Đáp án chuẩn:{' '}
                      </span>
                      <span className="font-bold text-emerald-800">
                        {graded.primaryAnswer}
                      </span>
                      {graded.acceptedAnswers.length > 1 && (
                        <span className="ml-1.5 text-xs text-slate-500">
                          (Chấp nhận: {graded.acceptedAnswers.join(' / ')})
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Giải thích: </strong>
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Submit Action Bar (Practice Mode) */}
      {mode === 'practice' && (
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5">
          <div className="text-sm text-slate-600">
            {unansweredCount > 0 ? (
              <span>
                Bạn còn <strong className="text-amber-800">{unansweredCount} câu</strong> chưa điền đáp án. Bạn vẫn có thể nộp bài ngay hoặc kiểm tra lại.
              </span>
            ) : (
              <span className="font-semibold text-emerald-800">
                Bạn đã hoàn thành tất cả {content.questions.length} câu hỏi!
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:opacity-70"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{submitting ? 'Đang chấm bài...' : 'Nộp bài & Xem đáp án'}</span>
          </button>
        </div>
      )}

      {/* Full Interactive Transcript (Shown after submission) */}
      {mode === 'review' && (
        <section
          aria-labelledby="transcript-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h2
              id="transcript-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Transcript bài nghe (Bấm mốc giờ để nghe lại đoạn tương ứng)
            </h2>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {content.transcript.map((turn, idx) => (
              <div key={idx} className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:gap-4">
                <div className="flex shrink-0 items-center gap-2 sm:w-48">
                  <button
                    type="button"
                    onClick={() =>
                      audioPlayerRef.current?.seekTo(parseTimeToSeconds(turn.time))
                    }
                    aria-label={`Phát từ mốc ${turn.time}`}
                    className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 font-mono text-xs font-bold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100"
                  >
                    <Play className="h-3 w-3" aria-hidden="true" />
                    {turn.time}
                  </button>
                  <span className="text-xs font-bold text-slate-800">
                    {turn.speaker}
                  </span>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-slate-700">
                  {turn.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
