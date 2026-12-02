'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  Headphones,
  HelpCircle,
  Loader2,
  Pause,
  PenTool,
  Play,
  Send,
  Volume2,
} from 'lucide-react';
import { SaveStatusBadge } from '@/components/SaveStatusBadge';
import { FullscreenToggleButton } from '@/components/FullscreenToggleButton';
import { WritingChart } from '@/components/WritingChart';
import { countWords } from '@/lib/grading';
import {
  MOCK_SECTION_LABEL,
  MOCK_SECTION_ORDER,
  type MockDraft,
  type MockSection,
  type PublicMockQuestionGroup,
  type PublicMockTest,
} from '@/lib/mock-tests/types';
import type { SaveStatus } from '@/lib/types';

interface MockExamRoomProps {
  test: PublicMockTest;
  attemptId: string | null;
  initialSection: MockSection;
  initialDraft: MockDraft;
  isGuest: boolean;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamRoom({
  test,
  attemptId,
  initialSection,
  initialDraft,
  isGuest,
}: MockExamRoomProps) {
  const router = useRouter();
  const [section, setSection] = useState<MockSection>(initialSection);
  const [draft, setDraft] = useState<MockDraft>(initialDraft);
  const [timerPaused, setTimerPaused] = useState(false);

  // Sub-navigation inside each section
  const [listeningPartIdx, setListeningPartIdx] = useState(0);
  const [readingPassageIdx, setReadingPassageIdx] = useState(0);
  const [writingTaskNum, setWritingTaskNum] = useState<1 | 2>(1);
  const [readingMobileTab, setReadingMobileTab] = useState<'passage' | 'questions'>('passage');
  const [writingMobilePromptOpen, setWritingMobilePromptOpen] = useState(true);

  // Audio playback state per Listening part
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioRate, setAudioRate] = useState(1);

  // Save & submit state
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState<'next' | 'submit' | null>(null);

  const latestDraftRef = useRef<MockDraft>(draft);
  const latestSectionRef = useRef<MockSection>(section);
  const saveSeqRef = useRef(0);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readingScrollRef = useRef<{ passage: number; questions: number }>({
    passage: 0,
    questions: 0,
  });

  const guestKey = `ielts_mock_guest_${test.slug}`;

  useEffect(() => {
    latestDraftRef.current = draft;
  }, [draft]);

  useEffect(() => {
    latestSectionRef.current = section;
  }, [section]);

  // Restore guest local draft on mount
  useEffect(() => {
    if (!isGuest) return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(guestKey);
        if (!raw) return;
        const parsed = JSON.parse(raw) as { draft?: MockDraft; section?: MockSection };
        if (parsed.draft) setDraft(parsed.draft);
        if (parsed.section && MOCK_SECTION_ORDER.includes(parsed.section)) {
          setSection(parsed.section);
        }
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, [guestKey, isGuest]);

  const flushSave = useCallback(
    async (overrideDraft?: MockDraft, overrideSection?: MockSection): Promise<boolean> => {
      const payloadDraft = overrideDraft ?? latestDraftRef.current;
      const payloadSection = overrideSection ?? latestSectionRef.current;

      if (isGuest || !attemptId) {
        try {
          setSaveStatus('saving');
          window.localStorage.setItem(
            guestKey,
            JSON.stringify({ draft: payloadDraft, section: payloadSection })
          );
          setSaveStatus('saved');
          return true;
        } catch {
          setSaveStatus('error');
          return false;
        }
      }

      const seq = ++saveSeqRef.current;
      setSaveStatus('saving');
      try {
        const res = await fetch(`/api/mock-tests/attempts/${attemptId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            draft: payloadDraft,
            currentSection: payloadSection,
          }),
        });
        if (!res.ok) {
          if (seq === saveSeqRef.current) setSaveStatus('error');
          return false;
        }
        if (seq === saveSeqRef.current) setSaveStatus('saved');
        return true;
      } catch {
        if (seq === saveSeqRef.current) setSaveStatus('error');
        return false;
      }
    },
    [attemptId, guestKey, isGuest]
  );

  const scheduleSave = useCallback(
    (nextDraft: MockDraft, nextSection?: MockSection) => {
      latestDraftRef.current = nextDraft;
      if (nextSection) latestSectionRef.current = nextSection;
      setSaveStatus('saving');
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => {
        void flushSave(nextDraft, nextSection ?? latestSectionRef.current);
      }, 900);
    },
    [flushSave]
  );

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  const handleSubmitFullTest = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError('');
    setShowConfirmModal(null);

    try {
      if (isGuest || !attemptId) {
        try {
          window.localStorage.setItem(
            `${guestKey}_submitted`,
            JSON.stringify(latestDraftRef.current)
          );
          window.localStorage.removeItem(guestKey);
        } catch {}
        router.push(`/mock-tests/${test.slug}/solutions?guest=1`);
        return;
      }

      const res = await fetch(`/api/mock-tests/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft: latestDraftRef.current }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(payload?.error || 'Không thể nộp bài thi thử. Vui lòng thử lại.');
        return;
      }

      router.push(`/mock-tests/${test.slug}/solutions?attempt=${attemptId}`);
      router.refresh();
    } catch {
      setSubmitError('Lỗi kết nối khi nộp bài thi thử.');
    } finally {
      setSubmitting(false);
    }
  }, [attemptId, guestKey, isGuest, router, submitting, test.slug]);

  const advanceToNextSection = useCallback(async () => {
    setShowConfirmModal(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (section === 'listening') {
      setSection('reading');
      latestSectionRef.current = 'reading';
      await flushSave(latestDraftRef.current, 'reading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'reading') {
      setSection('writing');
      latestSectionRef.current = 'writing';
      await flushSave(latestDraftRef.current, 'writing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      await handleSubmitFullTest();
    }
  }, [flushSave, handleSubmitFullTest, section]);

  // Countdown timer for active section
  useEffect(() => {
    if (timerPaused || submitting) return;
    const id = setInterval(() => {
      setDraft((prev) => {
        const cur = prev.remaining[section];
        if (cur <= 1) {
          const nextDraft: MockDraft = {
            ...prev,
            remaining: { ...prev.remaining, [section]: 0 },
          };
          latestDraftRef.current = nextDraft;
          return nextDraft;
        }
        return {
          ...prev,
          remaining: { ...prev.remaining, [section]: cur - 1 },
        };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [section, submitting, timerPaused]);

  // Auto-advance when current section clock hits 0
  const remainingCurrent = draft.remaining[section];
  useEffect(() => {
    if (remainingCurrent === 0 && !submitting) {
      const t = setTimeout(() => {
        void advanceToNextSection();
      }, 400);
      return () => clearTimeout(t);
    }
  }, [advanceToNextSection, remainingCurrent, submitting]);

  // Close confirmation dialog with Escape when not submitting
  useEffect(() => {
    if (!showConfirmModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        setShowConfirmModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showConfirmModal, submitting]);

  // Sync audio rate when part changes
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = audioRate;
  }, [audioRate, listeningPartIdx]);

  // Preserve mobile Reading tab scroll position
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || section !== 'reading') return;
    if (window.innerWidth < 1024) {
      window.scrollTo({
        top: readingScrollRef.current[readingMobileTab] ?? 0,
        behavior: 'instant' as ScrollBehavior,
      });
    }
  }, [readingMobileTab, section]);

  function switchReadingMobileTab(next: 'passage' | 'questions') {
    if (next === readingMobileTab) return;
    readingScrollRef.current[readingMobileTab] = window.scrollY;
    setReadingMobileTab(next);
  }

  function updateAnswer(qId: string, val: string) {
    setDraft((prev) => {
      const next: MockDraft = {
        ...prev,
        answers: { ...prev.answers, [qId]: val },
      };
      scheduleSave(next);
      return next;
    });
  }

  function toggleFlag(qId: string) {
    setDraft((prev) => {
      const exists = prev.flagged.includes(qId);
      const next: MockDraft = {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((id) => id !== qId)
          : [...prev.flagged, qId],
      };
      scheduleSave(next);
      return next;
    });
  }

  function updateEssay(task: 'task1' | 'task2', value: string) {
    setDraft((prev) => {
      const next: MockDraft = {
        ...prev,
        essays: { ...prev.essays, [task]: value },
      };
      scheduleSave(next);
      return next;
    });
  }

  function toggleAllowReplay() {
    setDraft((prev) => {
      const next: MockDraft = { ...prev, allowReplay: !prev.allowReplay };
      scheduleSave(next);
      return next;
    });
  }

  const activeListeningPart = test.listening.parts[listeningPartIdx];
  const activeReadingPassage = test.reading.passages[readingPassageIdx];
  const activeWritingTask =
    test.writing.tasks.find((t) => t.taskNumber === writingTaskNum) ??
    test.writing.tasks[0];

  const listeningAllQs = useMemo(
    () => test.listening.parts.flatMap((p) => p.groups.flatMap((g) => g.questions)),
    [test.listening.parts]
  );
  const readingAllQs = useMemo(
    () => test.reading.passages.flatMap((p) => p.groups.flatMap((g) => g.questions)),
    [test.reading.passages]
  );

  const sectionQs = section === 'listening' ? listeningAllQs : readingAllQs;
  const answeredInSection =
    section === 'writing'
      ? (countWords(draft.essays.task1) > 0 ? 1 : 0) +
        (countWords(draft.essays.task2) > 0 ? 1 : 0)
      : sectionQs.filter((q) => (draft.answers[q.id] ?? '').trim().length > 0).length;
  const totalInSection = section === 'writing' ? 2 : sectionQs.length;
  const unansweredInSection = totalInSection - answeredInSection;

  const partAlreadyPlayed =
    activeListeningPart && draft.played.includes(activeListeningPart.partNumber);
  const canPlayCurrentAudio = draft.allowReplay || !partAlreadyPlayed || audioPlaying;

  async function handleTogglePartAudio() {
    const el = audioRef.current;
    if (!el || !activeListeningPart) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    if (!canPlayCurrentAudio) return;
    try {
      await el.play();
    } catch {}
  }

  function handleAudioEnded() {
    setAudioPlaying(false);
    if (!activeListeningPart) return;
    if (!draft.played.includes(activeListeningPart.partNumber)) {
      setDraft((prev) => {
        const next: MockDraft = {
          ...prev,
          played: [...prev.played, activeListeningPart.partNumber],
        };
        scheduleSave(next);
        return next;
      });
    }
  }

  const isLowTime = remainingCurrent <= 300;
  const isCriticalTime = remainingCurrent <= 60;

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      {/* Sticky Exam Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-2xs backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Test Title & Stage Stepper */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/mock-tests"
              className="text-sm font-extrabold tracking-tight text-slate-900 hover:text-teal-800"
            >
              {test.shortTitle}
            </Link>

            <nav aria-label="Tiến trình 3 phần thi" className="flex items-center gap-1">
              {MOCK_SECTION_ORDER.map((s, idx) => {
                const isCurrent = s === section;
                const currentIdx = MOCK_SECTION_ORDER.indexOf(section);
                const isDone = idx < currentIdx;
                return (
                  <span
                    key={s}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                      isCurrent
                        ? 'bg-teal-700 text-white'
                        : isDone
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {isDone && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>
                      {idx + 1}. {MOCK_SECTION_LABEL[s]}
                    </span>
                  </span>
                );
              })}
            </nav>
          </div>

          {/* Center: Countdown Timer */}
          <div className="flex items-center gap-2">
            <div
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 font-mono text-sm font-extrabold sm:text-base ${
                isCriticalTime
                  ? 'bg-rose-100 text-rose-900 ring-1 ring-rose-300'
                  : isLowTime
                  ? 'bg-amber-100 text-amber-950 ring-1 ring-amber-300'
                  : 'bg-slate-900 text-white'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{formatClock(remainingCurrent)}</span>
            </div>
            <button
              type="button"
              onClick={() => setTimerPaused((p) => !p)}
              aria-label={timerPaused ? 'Tiếp tục đếm giờ' : 'Tạm dừng đếm giờ'}
              title={timerPaused ? 'Tiếp tục đếm giờ' : 'Tạm dừng đếm giờ'}
              className="rounded-xl border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100"
            >
              {timerPaused ? (
                <Play className="h-4 w-4 text-teal-700" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <FullscreenToggleButton className="rounded-xl border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100" />
          </div>

          {/* Right: Save Status & Next/Submit Action */}
          <div className="flex items-center gap-2">
            <SaveStatusBadge
              status={saveStatus}
              isGuest={isGuest}
              onRetry={() => void flushSave()}
            />

            {section !== 'writing' ? (
              <button
                type="button"
                onClick={() => setShowConfirmModal('next')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 sm:text-sm"
              >
                <span>
                  Sang {section === 'listening' ? 'Reading' : 'Writing'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmModal('submit')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800 disabled:opacity-60 sm:text-sm"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Nộp bài Full Test</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {submitError && (
        <div
          role="alert"
          className="mx-auto mt-4 flex w-full max-w-7xl items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 1: LISTENING (4 Parts, 40 Questions)                        */}
      {/* =================================================================== */}
      {section === 'listening' && activeListeningPart && (
        <main className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-4 py-5 sm:px-6">
          {/* Part Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Chọn Part Listening">
              {test.listening.parts.map((p, idx) => {
                const pQs = p.groups.flatMap((g) => g.questions);
                const done = pQs.filter((q) => (draft.answers[q.id] ?? '').trim()).length;
                const active = idx === listeningPartIdx;
                return (
                  <button
                    key={p.partNumber}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      audioRef.current?.pause();
                      setAudioPlaying(false);
                      setAudioTime(0);
                      setAudioDuration(0);
                      setListeningPartIdx(idx);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Part {p.partNumber} ({done}/{pQs.length})
                  </button>
                );
              })}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={draft.allowReplay}
                onChange={toggleAllowReplay}
                className="h-4 w-4 accent-teal-700"
              />
              <span>Cho phép tua / nghe lại (luyện tập)</span>
            </label>
          </div>

          {/* Part Audio Player */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            <audio
              ref={audioRef}
              key={activeListeningPart.audioUrl}
              src={activeListeningPart.audioUrl}
              preload="metadata"
              onLoadedMetadata={(e) => {
                if (Number.isFinite(e.currentTarget.duration)) {
                  setAudioDuration(e.currentTarget.duration);
                }
              }}
              onCanPlay={(e) => {
                if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                  setAudioDuration(e.currentTarget.duration);
                }
              }}
              onTimeUpdate={(e) => {
                setAudioTime(e.currentTarget.currentTime);
                if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                  setAudioDuration(e.currentTarget.duration);
                }
              }}
              onPlay={() => setAudioPlaying(true)}
              onPause={() => setAudioPlaying(false)}
              onEnded={handleAudioEnded}
            />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-800">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  {activeListeningPart.title}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {activeListeningPart.context}
                </p>
              </div>

              {draft.allowReplay && (
                <div className="flex items-center gap-1.5">
                  <label htmlFor="mock-audio-rate" className="text-xs font-semibold text-slate-600">
                    Tốc độ:
                  </label>
                  <select
                    id="mock-audio-rate"
                    value={audioRate}
                    onChange={(e) => setAudioRate(Number(e.target.value))}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs font-bold text-slate-800"
                  >
                    {[0.75, 1, 1.25, 1.5].map((r) => (
                      <option key={r} value={r}>
                        {r}x
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => void handleTogglePartAudio()}
                disabled={!canPlayCurrentAudio}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                {audioPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Tạm dừng</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {!canPlayCurrentAudio
                        ? `Part ${activeListeningPart.partNumber} đã phát xong (1 lần)`
                        : `Phát Audio Part ${activeListeningPart.partNumber}`}
                    </span>
                  </>
                )}
              </button>

              <div className="flex flex-1 flex-col gap-1">
                <label htmlFor="mock-audio-seek" className="sr-only">
                  Thanh tiến trình audio Part {activeListeningPart.partNumber}
                </label>
                <input
                  id="mock-audio-seek"
                  type="range"
                  min={0}
                  max={audioDuration > 0 ? audioDuration : 100}
                  step={0.5}
                  disabled={!draft.allowReplay}
                  value={Math.min(audioTime, audioDuration > 0 ? audioDuration : 100)}
                  onChange={(e) => {
                    if (!draft.allowReplay || !audioRef.current) return;
                    const v = Number(e.target.value);
                    audioRef.current.currentTime = v;
                    setAudioTime(v);
                  }}
                  className="h-2 w-full accent-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
                />
                <div className="flex justify-between font-mono text-xs text-slate-600">
                  <span>{formatClock(audioTime)}</span>
                  <span>
                    {draft.allowReplay
                      ? 'Chế độ luyện tập (được tua)'
                      : 'Chế độ thi thật (phát 1 lần)'}
                  </span>
                  <span>{formatClock(audioDuration)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Listening Question Groups */}
          <div className="space-y-5">
            {activeListeningPart.groups.map((group) => (
              <QuestionGroupCard
                key={group.id}
                group={group}
                answers={draft.answers}
                flagged={draft.flagged}
                onAnswer={updateAnswer}
                onToggleFlag={toggleFlag}
              />
            ))}
          </div>

          {/* 40-Question Palette */}
          <QuestionPalette
            label="Bảng điều hướng 40 câu Listening"
            questions={listeningAllQs}
            answers={draft.answers}
            flagged={draft.flagged}
            onJump={(qNumber) => {
              const targetIdx = test.listening.parts.findIndex((p) =>
                p.groups.some((g) => g.questions.some((q) => q.number === qNumber))
              );
              if (targetIdx >= 0) {
                if (targetIdx !== listeningPartIdx) {
                  audioRef.current?.pause();
                  setListeningPartIdx(targetIdx);
                }
                setTimeout(() => {
                  document
                    .getElementById(`mock-q-l-${qNumber}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 50);
              }
            }}
          />
        </main>
      )}

      {/* =================================================================== */}
      {/* SECTION 2: READING (3 Passages, 40 Questions)                       */}
      {/* =================================================================== */}
      {section === 'reading' && activeReadingPassage && (
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-4 px-4 py-4 sm:px-6 sm:py-5">
          {/* Passage Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Chọn Passage Reading">
              {test.reading.passages.map((p, idx) => {
                const pQs = p.groups.flatMap((g) => g.questions);
                const done = pQs.filter((q) => (draft.answers[q.id] ?? '').trim()).length;
                const active = idx === readingPassageIdx;
                return (
                  <button
                    key={p.passageNumber}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setReadingPassageIdx(idx)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Passage {p.passageNumber} ({done}/{pQs.length})
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-600">
              Đã làm <strong className="text-teal-800">{answeredInSection}</strong>/40 câu Reading
            </span>
          </div>

          {/* Mobile Sticky Tabs */}
          <div
            role="tablist"
            aria-label="Chuyển Bài đọc và Câu hỏi"
            className="sticky top-[62px] z-30 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-xs backdrop-blur lg:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={readingMobileTab === 'passage'}
              onClick={() => switchReadingMobileTab('passage')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-bold ${
                readingMobileTab === 'passage'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-700'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Bài đọc
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={readingMobileTab === 'questions'}
              onClick={() => switchReadingMobileTab('questions')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-bold ${
                readingMobileTab === 'questions'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-700'
              }`}
            >
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              Câu hỏi
            </button>
          </div>

          {/* Two-column Split (Desktop) / Mounted Tabs (Mobile) */}
          <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start">
            <article
              aria-label={activeReadingPassage.title}
              className={`${
                readingMobileTab === 'passage' ? 'block' : 'hidden'
              } min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto`}
            >
              <h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                {activeReadingPassage.title}
              </h1>
              <p className="mt-1 text-sm italic text-slate-600">
                {activeReadingPassage.subtitle}
              </p>

              <div className="mt-5 space-y-4">
                {activeReadingPassage.paragraphs.map((para) => (
                  <section key={para.id} className="space-y-1">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                      {para.id}
                    </span>
                    <p className="text-[15px] leading-7 text-slate-800">{para.text}</p>
                  </section>
                ))}
              </div>
            </article>

            <section
              aria-label="Câu hỏi Reading"
              className={`${
                readingMobileTab === 'questions' ? 'block' : 'hidden'
              } min-w-0 space-y-5 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:pr-1`}
            >
              {activeReadingPassage.groups.map((group) => (
                <QuestionGroupCard
                  key={group.id}
                  group={group}
                  answers={draft.answers}
                  flagged={draft.flagged}
                  onAnswer={updateAnswer}
                  onToggleFlag={toggleFlag}
                />
              ))}
            </section>
          </div>

          <QuestionPalette
            label="Bảng điều hướng 40 câu Reading"
            questions={readingAllQs}
            answers={draft.answers}
            flagged={draft.flagged}
            onJump={(qNumber) => {
              const targetIdx = test.reading.passages.findIndex((p) =>
                p.groups.some((g) => g.questions.some((q) => q.number === qNumber))
              );
              if (targetIdx >= 0) {
                setReadingPassageIdx(targetIdx);
                if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                  switchReadingMobileTab('questions');
                }
                setTimeout(() => {
                  document
                    .getElementById(`mock-q-r-${qNumber}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 60);
              }
            }}
          />
        </main>
      )}

      {/* =================================================================== */}
      {/* SECTION 3: WRITING (Task 1 + Task 2, 60 Minutes)                    */}
      {/* =================================================================== */}
      {section === 'writing' && activeWritingTask && (
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-4 px-4 py-4 sm:px-6 sm:py-5">
          {/* Task Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Chọn Task Writing">
              {test.writing.tasks.map((task) => {
                const key = task.taskNumber === 1 ? 'task1' : 'task2';
                const words = countWords(draft.essays[key]);
                const active = writingTaskNum === task.taskNumber;
                return (
                  <button
                    key={task.taskNumber}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWritingTaskNum(task.taskNumber)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Task {task.taskNumber} ({words}/{task.minWords} từ)
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-600">
              Khuyến nghị: ~{activeWritingTask.suggestedMinutes} phút • Tối thiểu{' '}
              {activeWritingTask.minWords} từ
            </span>
          </div>

          {/* Mobile Prompt Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-expanded={writingMobilePromptOpen}
              onClick={() => setWritingMobilePromptOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-teal-300 bg-teal-50/80 px-4 py-2.5 text-sm font-bold text-teal-950"
            >
              <span>
                {writingMobilePromptOpen
                  ? 'Thu gọn đề bài & biểu đồ'
                  : 'Mở lại đề bài & biểu đồ'}
              </span>
              {writingMobilePromptOpen ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start">
            <section
              className={`${
                writingMobilePromptOpen ? 'block' : 'hidden'
              } min-w-0 max-w-full space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto`}
            >
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
                  Academic Writing Task {activeWritingTask.taskNumber}
                </p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                  {activeWritingTask.prompt}
                </p>
                <p className="mt-2.5 border-t border-slate-200 pt-2 text-xs font-semibold text-slate-700 sm:text-sm">
                  {activeWritingTask.instruction}
                </p>
              </div>
              {activeWritingTask.chart && <WritingChart data={activeWritingTask.chart} />}
            </section>

            <section className="min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6">
              {(() => {
                const essayKey = activeWritingTask.taskNumber === 1 ? 'task1' : 'task2';
                const currentText = draft.essays[essayKey];
                const words = countWords(currentText);
                const enough = words >= activeWritingTask.minWords;
                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`mock-essay-${essayKey}`}
                        className="text-sm font-bold text-slate-900 sm:text-base"
                      >
                        Bài viết Task {activeWritingTask.taskNumber}
                      </label>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          enough
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-amber-100 text-amber-950'
                        }`}
                      >
                        {words} / {activeWritingTask.minWords} từ tối thiểu
                      </span>
                    </div>

                    <textarea
                      id={`mock-essay-${essayKey}`}
                      rows={15}
                      value={currentText}
                      onChange={(e) => updateEssay(essayKey, e.target.value)}
                      placeholder={`Nhập bài viết Academic Writing Task ${activeWritingTask.taskNumber} tại đây...`}
                      className="mt-3 block min-h-[280px] w-full rounded-xl border border-slate-300 bg-white p-4 text-base leading-7 text-slate-900 placeholder:text-slate-400 sm:min-h-[420px] sm:text-[15px]"
                    />

                    <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                      <span className="text-xs text-slate-500">
                        Task 1: {countWords(draft.essays.task1)} từ • Task 2:{' '}
                        {countWords(draft.essays.task2)} từ
                      </span>
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => setShowConfirmModal('submit')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-60"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>Nộp bài Full Test & Xem Band</span>
                      </button>
                    </div>
                  </>
                );
              })()}
            </section>
          </div>
        </main>
      )}

      {/* Confirm Next Section / Final Submit Modal */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mock-confirm-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !submitting) {
              setShowConfirmModal(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-modal-in">
            <h2 id="mock-confirm-title" className="text-lg font-bold text-slate-900">
              {showConfirmModal === 'submit'
                ? 'Xác nhận nộp toàn bộ Full Test?'
                : `Chuyển sang phần ${section === 'listening' ? 'Reading' : 'Writing'}?`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {showConfirmModal === 'submit' ? (
                <>
                  Hệ thống sẽ chấm điểm 40 câu Listening, 40 câu Reading, quy đổi Band IELTS Academic và mở trang <strong>Giải đề chi tiết</strong>.
                </>
              ) : (
                <>
                  Bạn đã làm <strong>{answeredInSection}/{totalInSection}</strong> câu phần{' '}
                  <strong>{MOCK_SECTION_LABEL[section]}</strong>
                  {unansweredInSection > 0
                    ? ` (còn ${unansweredInSection} câu chưa điền)`
                    : ''}
                  . Giống kỳ thi thật, sau khi chuyển sang phần kế tiếp bạn sẽ không quay lại sửa phần trước.
                </>
              )}
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(null)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Ở lại kiểm tra
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  showConfirmModal === 'submit'
                    ? void handleSubmitFullTest()
                    : void advanceToNextSection()
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>
                  {showConfirmModal === 'submit'
                    ? 'Nộp bài & Xem giải'
                    : 'Xác nhận chuyển phần'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function QuestionGroupCard({
  group,
  answers,
  flagged,
  onAnswer,
  onToggleFlag,
}: {
  group: PublicMockQuestionGroup;
  answers: Record<string, string>;
  flagged: string[];
  onAnswer: (qId: string, val: string) => void;
  onToggleFlag: (qId: string) => void;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="border-b border-slate-100 pb-3">
        <h2 className="text-base font-bold text-slate-900">{group.title}</h2>
        <p className="mt-1 text-xs font-semibold text-teal-800 sm:text-sm">
          {group.instructions}
        </p>
      </div>

      {/* Shared Options Reference Box for Matching / Headings / Word Box */}
      {group.options && group.optionsTitle && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
            {group.optionsTitle}
          </p>
          <ul className="mt-2 grid gap-1.5 text-xs text-slate-800 sm:grid-cols-2 sm:text-sm">
            {group.options.map((opt) => (
              <li key={opt.value} className="leading-snug">
                {opt.label}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 space-y-4">
        {group.questions.map((q) => {
          const val = answers[q.id] ?? '';
          const isFlagged = flagged.includes(q.id);

          return (
            <div
              key={q.id}
              id={`mock-q-${q.id}`}
              className={`scroll-mt-28 rounded-xl border p-4 ${
                isFlagged ? 'border-amber-400 bg-amber-50/30' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {q.number}
                  </span>
                  <label
                    htmlFor={`field-${q.id}`}
                    className="text-sm font-semibold leading-relaxed text-slate-900"
                  >
                    {q.prompt}
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFlag(q.id)}
                  aria-pressed={isFlagged}
                  aria-label={`Đánh dấu xem lại câu ${q.number}`}
                  className={`shrink-0 rounded-lg p-1.5 transition ${
                    isFlagged
                      ? 'bg-amber-100 text-amber-800'
                      : 'text-slate-400 hover:bg-slate-100 hover:text-amber-700'
                  }`}
                >
                  <Flag
                    className={`h-4 w-4 ${isFlagged ? 'fill-amber-500' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {group.type === 'fill' && (
                <input
                  id={`field-${q.id}`}
                  type="text"
                  value={val}
                  onChange={(e) => onAnswer(q.id, e.target.value)}
                  placeholder="Nhập đáp án..."
                  className="mt-3 block w-full max-w-md rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-400 sm:text-sm"
                />
              )}

              {group.type === 'select' && group.options && (
                <select
                  id={`field-${q.id}`}
                  value={val}
                  onChange={(e) => onAnswer(q.id, e.target.value)}
                  className="mt-3 block w-full max-w-md rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                >
                  <option value="">-- Chọn đáp án --</option>
                  {group.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}

              {group.type === 'radio' && q.options && (
                <fieldset className="mt-3 space-y-2">
                  <legend className="sr-only">{q.prompt}</legend>
                  {q.options.map((opt) => {
                    const checked = val === opt.value;
                    return (
                      <label
                        key={opt.value}
                        htmlFor={`radio-${q.id}-${opt.value}`}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition ${
                          checked
                            ? 'border-teal-600 bg-teal-50/70 font-semibold text-teal-950'
                            : 'border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          id={`radio-${q.id}-${opt.value}`}
                          type="radio"
                          name={`radio-${q.id}`}
                          value={opt.value}
                          checked={checked}
                          onChange={() => onAnswer(q.id, opt.value)}
                          className="mt-0.5 h-4 w-4 accent-teal-700"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </fieldset>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function QuestionPalette({
  label,
  questions,
  answers,
  flagged,
  onJump,
}: {
  label: string;
  questions: Array<{ id: string; number: number }>;
  answers: Record<string, string>;
  flagged: string[];
  onJump: (qNumber: number) => void;
}) {
  return (
    <section
      aria-label={label}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q) => {
          const answered = (answers[q.id] ?? '').trim().length > 0;
          const isFlagged = flagged.includes(q.id);
          const style = isFlagged
            ? 'bg-amber-100 text-amber-950 ring-2 ring-amber-500'
            : answered
            ? 'bg-teal-700 text-white'
            : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-200';

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJump(q.number)}
              aria-label={`Đi tới câu ${q.number}`}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition ${style}`}
            >
              {q.number}
            </button>
          );
        })}
      </div>
    </section>
  );
}
