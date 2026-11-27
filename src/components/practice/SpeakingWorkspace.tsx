'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Square,
  UploadCloud,
} from 'lucide-react';
import { SaveStatusBadge } from '@/components/SaveStatusBadge';
import { SelfRubricPanel } from '@/components/SelfRubricPanel';
import { useDraftAutoSave } from '@/hooks/useDraftAutoSave';
import type {
  AttemptResultData,
  DraftData,
  Exercise,
  SpeakingContent,
  SpeakingRecordingRecord,
} from '@/lib/types';

interface SavedRecordingView extends SpeakingRecordingRecord {
  signedUrl?: string;
}

interface PendingClip {
  blob: Blob;
  url: string;
  durationSeconds: number;
}

interface SpeakingWorkspaceProps {
  exercise: Exercise;
  content: SpeakingContent;
  attemptId: string | null;
  initialDraft?: DraftData;
  initialResult?: AttemptResultData | null;
  initialRecordings?: SavedRecordingView[];
  mode: 'practice' | 'review';
  isGuest: boolean;
}

function formatTimer(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.floor(Math.max(0, sec) % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SpeakingWorkspace({
  exercise,
  content,
  attemptId,
  initialDraft,
  initialResult,
  initialRecordings = [],
  mode: initialMode,
  isGuest,
}: SpeakingWorkspaceProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'practice' | 'review'>(initialMode);
  const [activePartNum, setActivePartNum] = useState<1 | 2 | 3>(
    initialDraft?.currentPart ?? 1
  );

  // Part-specific countdown timer ("prep" or "speak")
  const activePart =
    content.parts.find((p) => p.partNumber === activePartNum) ?? content.parts[0];
  const [timerPhase, setTimerPhase] = useState<'prep' | 'speak'>('prep');
  const [secondsLeft, setSecondsLeft] = useState<number>(activePart.prepSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  // Microphone & recordings state
  const [micDeniedMessage, setMicDeniedMessage] = useState<string>(
    initialDraft?.micPermissionDenied
      ? 'Chế độ luyện không micro đang bật. Bạn có thể dùng đồng hồ đếm giờ và đề bài bên dưới.'
      : ''
  );
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [pendingClips, setPendingClips] = useState<Record<number, PendingClip>>(
    {}
  );
  const [savedRecordings, setSavedRecordings] = useState<
    Record<number, { url: string; durationSeconds: number }>
  >(() => {
    const map: Record<number, { url: string; durationSeconds: number }> = {};
    for (const rec of initialRecordings) {
      if (rec.signedUrl) {
        map[rec.part_number] = {
          url: rec.signedUrl,
          durationSeconds: rec.duration_seconds,
        };
      }
    }
    return map;
  });
  const [uploadingPart, setUploadingPart] = useState<number | null>(null);
  const [uploadNotice, setUploadNotice] = useState('');

  // Self assessment rubric state
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>(
    initialResult?.selfChecks ?? initialDraft?.selfChecks ?? {}
  );
  const [selfBandRatings, setSelfBandRatings] = useState<Record<string, number>>(
    initialResult?.selfBandRatings ?? initialDraft?.selfBandRatings ?? {}
  );
  const [selfNotes, setSelfNotes] = useState<string>(
    initialResult?.selfNotes ?? initialDraft?.selfNotes ?? ''
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialDraft?.elapsedSeconds ?? 0
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordStartMsRef = useRef<number>(0);

  const { saveStatus, scheduleSave, flushSave } = useDraftAutoSave({
    attemptId,
    exerciseId: exercise.id,
    initialDraft,
    enabled: true,
  });

  // Overall elapsed counter
  useEffect(() => {
    if (mode !== 'practice') return;
    const id = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [mode]);

  // Countdown timer for Prep / Speak phase
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerPhase === 'prep') {
            setTimerPhase('speak');
            return activePart.speakSeconds;
          }
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerPhase, activePart.speakSeconds]);

  // Recording elapsed ticker
  useEffect(() => {
    if (!isRecording) return;
    const id = setInterval(() => {
      setRecordingSeconds(
        Math.max(0, Math.round((Date.now() - recordStartMsRef.current) / 1000))
      );
    }, 500);
    return () => clearInterval(id);
  }, [isRecording]);

  // Clean up mic stream on unmount
  useEffect(() => {
    return () => {
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function selectPart(partNum: 1 | 2 | 3) {
    if (isRecording) {
      stopRecording();
    }
    const target =
      content.parts.find((p) => p.partNumber === partNum) ?? content.parts[0];
    setActivePartNum(partNum);
    setTimerRunning(false);
    setTimerPhase('prep');
    setSecondsLeft(target.prepSeconds);
    setUploadNotice('');
    scheduleSave({
      currentPart: partNum,
      elapsedSeconds,
      selfChecks,
      selfBandRatings,
      selfNotes,
      micPermissionDenied: Boolean(micDeniedMessage),
    });
  }

  function startPrepTimer() {
    setTimerPhase('prep');
    setSecondsLeft(activePart.prepSeconds);
    setTimerRunning(true);
  }

  function startSpeakTimer() {
    setTimerPhase('speak');
    setSecondsLeft(activePart.speakSeconds);
    setTimerRunning(true);
  }

  function resetPartTimer() {
    setTimerRunning(false);
    setTimerPhase('prep');
    setSecondsLeft(activePart.prepSeconds);
  }

  async function startRecording() {
    setUploadNotice('');
    setSubmitError('');

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setMicDeniedMessage(
        'Trình duyệt hiện tại không hỗ trợ thu âm trực tiếp. Bạn vẫn có thể luyện nói bình thường với đề bài và đồng hồ đếm giờ.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      setMicDeniedMessage('');

      const preferredTypes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg',
      ];
      const supportedMime =
        preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';

      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recordStartMsRef.current = Date.now();
      setRecordingSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const durationSec = Math.max(
          1,
          Math.round((Date.now() - recordStartMsRef.current) / 1000)
        );
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        const previewUrl = URL.createObjectURL(blob);

        setPendingClips((prev) => {
          if (prev[activePartNum]?.url) {
            URL.revokeObjectURL(prev[activePartNum].url);
          }
          return {
            ...prev,
            [activePartNum]: {
              blob,
              url: previewUrl,
              durationSeconds: durationSec,
            },
          };
        });

        stream.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
        setIsRecording(false);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
      // Automatically switch timer to speaking phase if not running
      setTimerPhase('speak');
      setSecondsLeft(activePart.speakSeconds);
      setTimerRunning(true);
    } catch {
      setMicDeniedMessage(
        'Bạn đã từ chối quyền micro hoặc thiết bị chưa gắn micro. Bạn vẫn có thể luyện tập trọn vẹn với Cue Card, câu hỏi và bộ đếm thời gian chuẩn bị/nói.'
      );
      scheduleSave({
        currentPart: activePartNum,
        elapsedSeconds,
        micPermissionDenied: true,
        selfChecks,
        selfBandRatings,
        selfNotes,
      });
    }
  }

  function stopRecording() {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
    setTimerRunning(false);
  }

  function discardPendingAndReRecord(partNum: number) {
    setPendingClips((prev) => {
      const next = { ...prev };
      if (next[partNum]?.url) {
        URL.revokeObjectURL(next[partNum].url);
      }
      delete next[partNum];
      return next;
    });
    setUploadNotice('');
  }

  async function saveRecordingForPart(partNum: number): Promise<boolean> {
    const clip = pendingClips[partNum];
    if (!clip) return true;

    if (isGuest || !attemptId) {
      setSavedRecordings((prev) => ({
        ...prev,
        [partNum]: {
          url: clip.url,
          durationSeconds: clip.durationSeconds,
        },
      }));
      setPendingClips((prev) => {
        const next = { ...prev };
        delete next[partNum];
        return next;
      });
      setUploadNotice(`Đã lưu bản thu Part ${partNum} trên phiên học thử.`);
      return true;
    }

    setUploadingPart(partNum);
    setUploadNotice('');
    try {
      const formData = new FormData();
      formData.append('audio', clip.blob, `part-${partNum}.webm`);
      formData.append('partNumber', String(partNum));
      formData.append('durationSeconds', String(clip.durationSeconds));

      const res = await fetch(`/api/attempts/${attemptId}/recordings`, {
        method: 'POST',
        body: formData,
      });
      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        setSubmitError(
          payload?.error || `Không thể lưu bản thu Part ${partNum}.`
        );
        return false;
      }

      setSavedRecordings((prev) => ({
        ...prev,
        [partNum]: {
          url: payload.signedUrl || clip.url,
          durationSeconds: clip.durationSeconds,
        },
      }));
      setPendingClips((prev) => {
        const next = { ...prev };
        delete next[partNum];
        return next;
      });
      setUploadNotice(`Đã lưu bản ghi âm Part ${partNum} vào tài khoản.`);
      return true;
    } catch {
      setSubmitError('Lỗi kết nối khi tải lên bản ghi âm.');
      return false;
    } finally {
      setUploadingPart(null);
    }
  }

  async function handleFinishSpeaking() {
    if (submitting) return;
    if (isRecording) {
      stopRecording();
    }
    setSubmitting(true);
    setSubmitError('');

    try {
      // Upload any pending un-saved recordings first
      for (const partKey of Object.keys(pendingClips)) {
        const ok = await saveRecordingForPart(Number(partKey));
        if (!ok) {
          setSubmitting(false);
          return;
        }
      }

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
            currentPart: activePartNum,
            elapsedSeconds,
            selfChecks,
            selfBandRatings,
            selfNotes,
            micPermissionDenied: Boolean(micDeniedMessage),
          },
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(payload?.error || 'Không thể hoàn tất bài Speaking.');
        return;
      }

      router.push(`/attempts/${attemptId}`);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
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
      currentPart: activePartNum,
      elapsedSeconds,
      micPermissionDenied: Boolean(micDeniedMessage),
      ...next,
    });
  }

  async function handlePracticeAgain() {
    if (isGuest || !attemptId) {
      setMode('practice');
      setSavedRecordings({});
      setPendingClips({});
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

  const currentPending = pendingClips[activePartNum];
  const currentSaved = savedRecordings[activePartNum];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-50 px-3 py-0.5 text-xs font-bold text-amber-900">
                Speaking • Đủ 3 phần (Part 1, 2, 3)
              </span>
              <SaveStatusBadge
                status={saveStatus}
                isGuest={isGuest}
                onRetry={() =>
                  void flushSave({
                    currentPart: activePartNum,
                    elapsedSeconds,
                    selfChecks,
                    selfBandRatings,
                    selfNotes,
                  })
                }
              />
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
              {exercise.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{exercise.description}</p>
          </div>

          {mode === 'review' && (
            <button
              type="button"
              onClick={handlePracticeAgain}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Luyện lại đề này
            </button>
          )}
        </div>

        {isGuest && mode === 'practice' && (
          <p className="mt-3 rounded-xl bg-teal-50 px-3.5 py-2 text-xs text-teal-950">
            Chế độ học thử miễn phí —{' '}
            <Link href="/auth/register" className="font-bold underline">
              Đăng ký tài khoản
            </Link>{' '}
            để lưu trữ lâu dài bản ghi âm của bạn trên đám mây riêng tư.
          </p>
        )}
      </div>

      {/* Part 1 / Part 2 / Part 3 Selector */}
      <div
        role="tablist"
        aria-label="Chọn phần thi Speaking"
        className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs"
      >
        {content.parts.map((part) => {
          const selected = activePartNum === part.partNumber;
          const hasAudio = Boolean(
            savedRecordings[part.partNumber] || pendingClips[part.partNumber]
          );
          return (
            <button
              key={part.partNumber}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectPart(part.partNumber)}
              className={`flex flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center transition sm:flex-row sm:gap-2 ${
                selected
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="text-xs font-bold sm:text-sm">
                Part {part.partNumber}
              </span>
              {hasAudio && (
                <span
                  className={`mt-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold sm:mt-0 ${
                    selected
                      ? 'bg-teal-900/50 text-teal-50'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  Đã thu
                </span>
              )}
            </button>
          );
        })}
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Active Part Prompt / Cue Card + Timers + Recorder */}
      {mode === 'practice' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Questions or Cue Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-900">
              {activePart.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
              {activePart.instructions}
            </p>

            {activePart.cueCard ? (
              <div className="mt-4 rounded-xl border-2 border-teal-700/30 bg-teal-50/40 p-4 sm:p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  Candidate Task Card (Cue Card)
                </span>
                <p className="mt-2 text-base font-bold text-slate-900">
                  {activePart.cueCard.topicLine}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  You should say:
                </p>
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                  {activePart.cueCard.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-teal-200/70 pt-3 text-xs font-medium italic text-slate-700">
                  {activePart.cueCard.followUp}
                </p>
              </div>
            ) : (
              <ol className="mt-4 space-y-3">
                {activePart.questions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm font-medium text-slate-900"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{question}</span>
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* Right: Prep/Speak Timers & Microphone Recorder */}
          <section className="space-y-4 lg:col-span-5">
            {/* Timer Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Đồng hồ {timerPhase === 'prep' ? 'Chuẩn bị' : 'Trình bày nói'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    timerPhase === 'prep'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-teal-100 text-teal-900'
                  }`}
                >
                  {timerPhase === 'prep'
                    ? `Chuẩn bị (${activePart.prepSeconds}s)`
                    : `Thời gian nói (${activePart.speakSeconds}s)`}
                </span>
              </div>

              <div className="my-4 flex items-center justify-center rounded-xl bg-slate-900 py-4 font-mono text-4xl font-extrabold tracking-wider text-white">
                <Clock className="mr-2.5 h-6 w-6 text-teal-400" aria-hidden="true" />
                {formatTimer(secondsLeft)}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={startPrepTimer}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  <Play className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  Đếm giờ chuẩn bị
                </button>
                <button
                  type="button"
                  onClick={startSpeakTimer}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  <Play className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  Đếm giờ nói
                </button>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  {timerRunning ? 'Tạm dừng' : 'Tiếp tục đếm'}
                </button>
                <button
                  type="button"
                  onClick={resetPartTimer}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Đặt lại giờ
                </button>
              </div>
            </div>

            {/* Microphone Recorder Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Ghi âm bài nói Part {activePartNum}
                </h3>
                {!isRecording && !micDeniedMessage && (
                  <button
                    type="button"
                    onClick={() =>
                      setMicDeniedMessage(
                        'Bạn đang chọn luyện tập không dùng micro. Bấm "Thu âm bằng micro" bất cứ lúc nào nếu muốn bật lại.'
                      )
                    }
                    className="text-xs font-semibold text-slate-500 underline hover:text-slate-800"
                  >
                    Luyện không micro
                  </button>
                )}
              </div>

              {micDeniedMessage && (
                <div
                  role="status"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950"
                >
                  <MicOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{micDeniedMessage}</span>
                </div>
              )}

              {uploadNotice && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{uploadNotice}</span>
                </div>
              )}

              <div className="mt-4 space-y-3">
                {isRecording ? (
                  <div className="space-y-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-center">
                    <p className="inline-flex items-center gap-2 text-sm font-bold text-rose-800">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-600" />
                      Đang thu âm... ({formatTimer(recordingSeconds)})
                    </p>
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-800"
                    >
                      <Square className="h-4 w-4 fill-white" aria-hidden="true" />
                      Dừng thu âm
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800"
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {currentPending || currentSaved
                        ? `Thu âm lại Part ${activePartNum}`
                        : `Thu âm bằng micro (Part ${activePartNum})`}
                    </span>
                  </button>
                )}

                {/* Preview Unsaved Pending Recording */}
                {currentPending && !isRecording && (
                  <div className="space-y-2.5 rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
                    <p className="text-xs font-bold text-teal-950">
                      Bản thu vừa thực hiện ({currentPending.durationSeconds} giây) — Nghe lại trước khi lưu:
                    </p>
                    <audio
                      controls
                      src={currentPending.url}
                      aria-label={`Nghe thử bản thu Part ${activePartNum}`}
                      className="h-10 w-full"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => discardPendingAndReRecord(activePartNum)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Hủy / Thu lại
                      </button>
                      <button
                        type="button"
                        disabled={uploadingPart === activePartNum}
                        onClick={() => void saveRecordingForPart(activePartNum)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-70"
                      >
                        {uploadingPart === activePartNum ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>Lưu bản thu</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Already Saved Recording Playback */}
                {currentSaved && !currentPending && !isRecording && (
                  <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                    <p className="text-xs font-bold text-emerald-900">
                      Bản ghi âm đã lưu cho Part {activePartNum} ({currentSaved.durationSeconds} giây):
                    </p>
                    <audio
                      controls
                      src={currentSaved.url}
                      aria-label={`Nghe lại bản thu đã lưu Part ${activePartNum}`}
                      className="h-10 w-full"
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Review Mode: Playback of All Parts & Prompts */}
      {mode === 'review' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Xem lại đề bài & Bản ghi âm 3 phần
          </h2>
          <div className="mt-4 space-y-4">
            {content.parts.map((part) => {
              const saved = savedRecordings[part.partNumber];
              return (
                <div
                  key={part.partNumber}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {part.title}
                    </h3>
                    <span className="text-xs font-semibold text-slate-600">
                      {saved
                        ? `Đã lưu bản thu (${saved.durationSeconds}s)`
                        : 'Luyện không lưu ghi âm'}
                    </span>
                  </div>

                  {part.cueCard ? (
                    <p className="mt-2 text-sm text-slate-700">
                      <strong>Cue Card:</strong> {part.cueCard.topicLine}
                    </p>
                  ) : (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 sm:text-sm">
                      {part.questions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  )}

                  {saved && (
                    <div className="mt-3">
                      <audio
                        controls
                        src={saved.url}
                        aria-label={`Bản thu âm Part ${part.partNumber}`}
                        className="h-10 w-full max-w-lg"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Self-Evaluation Rubric (Shown in Review, and available at bottom of Practice before finishing) */}
      <SelfRubricPanel
        title="Tiêu chí tự đánh giá IELTS Speaking (4 tiêu chí chuẩn)"
        rubric={content.rubric}
        selfChecks={selfChecks}
        selfBandRatings={selfBandRatings}
        selfNotes={selfNotes}
        onChange={handleRubricChange}
      />

      {mode === 'practice' && (
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">
            Bạn có thể luyện đủ 3 phần (có hoặc không thu âm micro), đánh dấu bảng tự đánh giá rồi nhấn hoàn tất.
          </p>
          <button
            type="button"
            onClick={handleFinishSpeaking}
            disabled={submitting}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-teal-800 disabled:opacity-70"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>Hoàn tất & Lưu kết quả Speaking</span>
          </button>
        </div>
      )}
    </div>
  );
}
