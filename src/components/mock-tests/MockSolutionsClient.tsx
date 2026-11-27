'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Headphones,
  Lightbulb,
  Loader2,
  MapPin,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AudioPlayer, type AudioPlayerHandle } from '@/components/AudioPlayer';
import { WritingChart } from '@/components/WritingChart';
import {
  computeOverallBand,
  computeWritingBand,
  gradeMockTest,
} from '@/lib/mock-tests/scoring';
import type {
  MockDraft,
  MockQuestion,
  MockResult,
  MockTest,
  MockVocabItem,
} from '@/lib/mock-tests/types';
import { speakVocabText } from '@/lib/vocab-speech';

interface MockSolutionsClientProps {
  test: MockTest;
  attemptId: string | null;
  initialResult: MockResult | null;
  initialDraft: MockDraft | null;
  isGuestMode: boolean;
  isLoggedIn: boolean;
}

type AnswerFilter = 'all' | 'wrong' | 'blank' | 'correct';
const BAND_OPTIONS = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

/**
 * Splits paragraph/transcript text and wraps the exact evidence quote in a vivid <mark>.
 */
function HighlightedEvidenceText({
  text,
  quote,
}: {
  text: string;
  quote: string | null;
}) {
  if (!quote) return <>{text}</>;
  const segments = quote
    .split('...')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  let nodes: React.ReactNode[] = [text];
  for (const seg of segments) {
    const nextNodes: React.ReactNode[] = [];
    nodes.forEach((node, nIdx) => {
      if (typeof node !== 'string') {
        nextNodes.push(node);
        return;
      }
      const pos = node.indexOf(seg);
      if (pos === -1) {
        nextNodes.push(node);
        return;
      }
      if (pos > 0) nextNodes.push(node.slice(0, pos));
      nextNodes.push(
        <mark
          key={`${nIdx}-${pos}`}
          className="rounded bg-amber-200 px-1 py-0.5 font-semibold text-slate-950 ring-1 ring-amber-400"
        >
          {node.slice(pos, pos + seg.length)}
        </mark>
      );
      if (pos + seg.length < node.length) {
        nextNodes.push(node.slice(pos + seg.length));
      }
    });
    nodes = nextNodes;
  }
  return <>{nodes}</>;
}

export function MockSolutionsClient({
  test,
  attemptId,
  initialResult,
  initialDraft,
  isGuestMode,
  isLoggedIn,
}: MockSolutionsClientProps) {
  const [result, setResult] = useState<MockResult | null>(initialResult);
  const [draft, setDraft] = useState<MockDraft | null>(initialDraft);

  const [activeTab, setActiveTab] = useState<'listening' | 'reading' | 'writing'>('listening');
  const [listeningPartIdx, setListeningPartIdx] = useState(0);
  const [readingPassageIdx, setReadingPassageIdx] = useState(0);
  const [writingTaskNum, setWritingTaskNum] = useState<1 | 2>(1);
  const [answerFilter, setAnswerFilter] = useState<AnswerFilter>('all');
  const [mobileReadingPane, setMobileReadingPane] = useState<'solutions' | 'passage'>('solutions');

  // Evidence highlighting state
  const [highlightedTranscript, setHighlightedTranscript] = useState<{
    turnIdx: number;
    quote: string;
  } | null>(null);
  const [highlightedParagraph, setHighlightedParagraph] = useState<{
    paraId: string;
    quote: string;
  } | null>(null);

  // Writing self-band rating
  const [savingSelfBand, setSavingSelfBand] = useState(false);

  // Vocabulary save feedback
  const [savingVocabKey, setSavingVocabKey] = useState('');
  const [savedVocabNotice, setSavedVocabNotice] = useState<{
    message: string;
    deckSlug?: string;
  } | null>(null);

  const audioPlayerRef = useRef<AudioPlayerHandle | null>(null);

  // If guest just submitted a timed test in browser, compute their result from localStorage
  useEffect(() => {
    if (!isGuestMode || initialResult) return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(
          `ielts_mock_guest_${test.slug}_submitted`
        );
        if (!raw) return;
        const parsedDraft = JSON.parse(raw) as MockDraft;
        setDraft(parsedDraft);
        setResult(gradeMockTest(test, parsedDraft));
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialResult, isGuestMode, test]);

  const activeListeningPart = test.listening.parts[listeningPartIdx];
  const activeReadingPassage = test.reading.passages[readingPassageIdx];
  const activeWritingTask =
    test.writing.tasks.find((t) => t.taskNumber === writingTaskNum) ??
    test.writing.tasks[0];

  const filterCounts = useMemo(() => {
    if (!result) return null;
    const ids =
      activeTab === 'listening'
        ? test.listening.parts.flatMap((p) =>
            p.groups.flatMap((g) => g.questions.map((q) => q.id))
          )
        : test.reading.passages.flatMap((p) =>
            p.groups.flatMap((g) => g.questions.map((q) => q.id))
          );

    let correct = 0;
    let wrong = 0;
    let blank = 0;
    for (const id of ids) {
      const item = result.items[id];
      if (!item || !item.user) blank++;
      else if (item.correct) correct++;
      else wrong++;
    }
    return { all: ids.length, correct, wrong, blank };
  }, [activeTab, result, test]);

  function matchesFilter(qId: string): boolean {
    if (!result || answerFilter === 'all') return true;
    const item = result.items[qId];
    if (answerFilter === 'correct') return Boolean(item?.correct);
    if (answerFilter === 'blank') return !item || !item.user;
    if (answerFilter === 'wrong') return Boolean(item && item.user && !item.correct);
    return true;
  }

  async function handleUpdateWritingSelfBand(
    task: 'selfTask1' | 'selfTask2',
    rawVal: string
  ) {
    if (!result) return;
    const parsed = rawVal === '' ? null : Number(rawVal);
    const nextT1 = task === 'selfTask1' ? parsed : result.writing.selfTask1;
    const nextT2 = task === 'selfTask2' ? parsed : result.writing.selfTask2;
    const nextWBand = computeWritingBand(nextT1, nextT2);
    const nextOverall = computeOverallBand(
      nextWBand !== null
        ? [result.listening.band, result.reading.band, nextWBand]
        : [result.listening.band, result.reading.band]
    );

    setResult({
      ...result,
      writing: {
        ...result.writing,
        selfTask1: nextT1,
        selfTask2: nextT2,
        band: nextWBand,
      },
      overall: nextOverall,
      overallIncludesWriting: nextWBand !== null,
    });

    if (attemptId && isLoggedIn) {
      setSavingSelfBand(true);
      try {
        await fetch(`/api/mock-tests/attempts/${attemptId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ selfTask1: nextT1, selfTask2: nextT2 }),
        });
      } finally {
        setSavingSelfBand(false);
      }
    }
  }

  async function handleSaveVocab(items: MockVocabItem[], key: string) {
    if (!isLoggedIn) {
      setSavedVocabNotice({
        message: 'Hãy đăng nhập tài khoản để lưu trực tiếp từ vựng vào kho Từ vựng cá nhân của bạn.',
      });
      return;
    }
    setSavingVocabKey(key);
    setSavedVocabNotice(null);
    try {
      const res = await fetch('/api/mock-tests/save-vocab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deckTitle: `Từ vựng giải đề — ${test.shortTitle}`,
          items,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSavedVocabNotice({
          message: payload?.error || 'Không thể lưu từ vựng lúc này.',
        });
        return;
      }
      setSavedVocabNotice({
        message:
          payload.addedCount > 0
            ? `Đã lưu ${payload.addedCount} từ mới vào bộ "${payload.deckTitle}".`
            : `Các từ này đã có sẵn trong bộ "${payload.deckTitle}".`,
        deckSlug: payload.deckSlug,
      });
    } finally {
      setSavingVocabKey('');
    }
  }

  function locateListeningEvidence(q: MockQuestion) {
    const turnIdx = Number(q.evidence.ref);
    const turn = activeListeningPart.transcript[turnIdx];
    setHighlightedTranscript({ turnIdx, quote: q.evidence.quote });
    if (turn) {
      audioPlayerRef.current?.seekTo(turn.seconds);
    }
    setTimeout(() => {
      document
        .getElementById(`sol-transcript-turn-${turnIdx}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  function locateReadingEvidence(q: MockQuestion) {
    setHighlightedParagraph({ paraId: q.evidence.ref, quote: q.evidence.quote });
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileReadingPane('passage');
    }
    setTimeout(() => {
      document
        .getElementById(`sol-para-${q.evidence.ref}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Breadcrumb + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/mock-tests"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-800 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại Thư viện Đề thi thử & Giải đề
        </Link>

        <Link
          href={`/mock-tests/${test.slug}/take`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 sm:text-sm"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {result ? 'Thi thử lại đề này' : 'Bắt đầu làm đề tính giờ'}
        </Link>
      </div>

      {/* Header & Overall Band Scoreboard */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Giải đề chi tiết • Paraphrase • Bẫy thường gặp • Highlight căn cứ
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Giải chi tiết — {test.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {result
                ? 'Đối chiếu bài làm của bạn với đáp án chuẩn, quy đổi Band IELTS Academic, bảng paraphrase và lưu nhanh từ vựng hay.'
                : 'Chế độ xem giải đề tham khảo đầy đủ 40 câu Listening, 40 câu Reading và bài mẫu Band 8.0 Writing Task 1 & 2.'}
            </p>
            <p className="mt-2 text-xs font-medium text-teal-800">
              💡 Mẹo: Bôi đen bất kỳ từ hoặc cụm từ tiếng Anh nào trong bài đọc, transcript hoặc bài mẫu để đánh dấu và lưu vào kho Từ vựng.
            </p>
          </div>

          {result && (
            <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 px-6 py-4 text-white shadow-sm">
              <Award className="h-9 w-9 text-amber-400" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-200">
                  Overall Band {result.overallIncludesWriting ? '(L+R+W)' : '(L+R)'}
                </p>
                <p className="text-3xl font-extrabold leading-none">
                  {result.overall.toFixed(1)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 3-Skill Band Breakdown */}
        {result && (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <p className="text-xs font-bold uppercase text-sky-800">Listening</p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-slate-900">
                  Band {result.listening.band.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-sky-900">
                  Đúng {result.listening.raw}/{result.listening.total} câu
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-bold uppercase text-emerald-800">Reading</p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-slate-900">
                  Band {result.reading.band.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-emerald-900">
                  Đúng {result.reading.raw}/{result.reading.total} câu
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase text-indigo-800">
                  Writing (Tự chấm)
                </p>
                {savingSelfBand && (
                  <span className="text-[11px] font-semibold text-indigo-700">
                    Đang lưu...
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-slate-900">
                  {result.writing.band !== null
                    ? `Band ${result.writing.band.toFixed(1)}`
                    : 'Chưa chấm'}
                </span>
                <span className="text-xs font-semibold text-indigo-900">
                  T1: {result.writing.task1Words}t • T2: {result.writing.task2Words}t
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <label className="text-[11px] font-semibold text-slate-700">
                  Band Task 1
                  <select
                    value={result.writing.selfTask1 ?? ''}
                    onChange={(e) =>
                      void handleUpdateWritingSelfBand('selfTask1', e.target.value)
                    }
                    className="mt-0.5 block w-full rounded-lg border border-indigo-200 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                  >
                    <option value="">--</option>
                    {BAND_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b.toFixed(1)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] font-semibold text-slate-700">
                  Band Task 2 (×2)
                  <select
                    value={result.writing.selfTask2 ?? ''}
                    onChange={(e) =>
                      void handleUpdateWritingSelfBand('selfTask2', e.target.value)
                    }
                    className="mt-0.5 block w-full rounded-lg border border-indigo-200 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                  >
                    <option value="">--</option>
                    {BAND_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b.toFixed(1)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Global Save-to-Vocab Notification Toast */}
      {savedVocabNotice && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950"
        >
          <span>{savedVocabNotice.message}</span>
          {savedVocabNotice.deckSlug && (
            <Link
              href={`/vocab/${savedVocabNotice.deckSlug}`}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
            >
              Mở bộ Từ vựng ngay →
            </Link>
          )}
        </div>
      )}

      {/* Main Skill Tabs */}
      <div
        role="tablist"
        aria-label="Chọn phần xem giải đề"
        className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
      >
        {(
          [
            ['listening', 'Listening (40 câu)', Headphones],
            ['reading', 'Reading (40 câu)', BookOpen],
            ['writing', 'Writing (Task 1 & 2)', PenTool],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => {
              setActiveTab(key);
              setAnswerFilter('all');
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === key
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {/* Filter Bar when viewing graded Listening / Reading */}
      {result && activeTab !== 'writing' && filterCounts && (
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['all', `Tất cả (${filterCounts.all})`],
              ['wrong', `Câu sai (${filterCounts.wrong})`],
              ['blank', `Bỏ trống (${filterCounts.blank})`],
              ['correct', `Câu đúng (${filterCounts.correct})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setAnswerFilter(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                answerFilter === key
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 1: LISTENING DETAILED SOLUTIONS                                 */}
      {/* =================================================================== */}
      {activeTab === 'listening' && activeListeningPart && (
        <div className="space-y-5">
          {/* Part Tabs */}
          <div className="flex flex-wrap gap-2">
            {test.listening.parts.map((p, idx) => (
              <button
                key={p.partNumber}
                type="button"
                onClick={() => {
                  setListeningPartIdx(idx);
                  setHighlightedTranscript(null);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  idx === listeningPartIdx
                    ? 'bg-sky-700 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                Part {p.partNumber} (Q{(p.partNumber - 1) * 10 + 1}–{p.partNumber * 10})
              </button>
            ))}
          </div>

          <AudioPlayer
            ref={audioPlayerRef}
            key={activeListeningPart.audioUrl}
            src={activeListeningPart.audioUrl}
            title={activeListeningPart.title}
          />

          <div className="grid min-w-0 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Solutions Column */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              {activeListeningPart.groups.map((group) => {
                const visibleQs = group.questions.filter((q) => matchesFilter(q.id));
                if (visibleQs.length === 0) return null;
                return (
                  <section
                    key={group.id}
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        {group.title}
                      </h2>
                      <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50/70 p-3 text-xs leading-relaxed text-teal-950">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <span>
                          <strong>Mẹo làm dạng bài:</strong> {group.tip}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {visibleQs.map((q) => (
                        <SolutionQuestionCard
                          key={q.id}
                          q={q}
                          itemResult={result?.items[q.id] ?? null}
                          evidenceLabel={`Nghe & tô sáng Transcript (lượt #${Number(q.evidence.ref) + 1})`}
                          onLocate={() => locateListeningEvidence(q)}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}

              {/* Part Vocabulary Card with 1-Click Save */}
              <VocabHighlightBox
                title={`Từ vựng hay cần nhớ — Listening Part ${activeListeningPart.partNumber}`}
                items={activeListeningPart.vocabulary}
                savingKey={savingVocabKey}
                onSaveOne={(item) => void handleSaveVocab([item], `l-${item.term}`)}
                onSaveAll={() =>
                  void handleSaveVocab(
                    activeListeningPart.vocabulary,
                    `l-part-${activeListeningPart.partNumber}`
                  )
                }
              />
            </div>

            {/* Interactive Highlighted Transcript Column */}
            <aside className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:sticky lg:top-20 lg:col-span-5 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
              <h2 className="text-base font-bold text-slate-900">
                Transcript Part {activeListeningPart.partNumber} (bấm mốc giờ để nghe)
              </h2>
              <div className="mt-3 divide-y divide-slate-100">
                {activeListeningPart.transcript.map((turn, idx) => {
                  const isHighlighted = highlightedTranscript?.turnIdx === idx;
                  return (
                    <div
                      key={idx}
                      id={`sol-transcript-turn-${idx}`}
                      className={`py-3 transition-colors ${
                        isHighlighted
                          ? 'rounded-xl bg-amber-50/80 px-3 ring-1 ring-amber-300'
                          : ''
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => audioPlayerRef.current?.seekTo(turn.seconds)}
                          className="inline-flex items-center gap-1 rounded-md bg-teal-50 px-2 py-0.5 font-mono text-xs font-bold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100"
                        >
                          <Play className="h-3 w-3" aria-hidden="true" />
                          {turn.time}
                        </button>
                        <span className="text-xs font-bold text-slate-700">
                          {turn.speaker}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-800">
                        <HighlightedEvidenceText
                          text={turn.text}
                          quote={isHighlighted ? highlightedTranscript.quote : null}
                        />
                      </p>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: READING DETAILED SOLUTIONS                                   */}
      {/* =================================================================== */}
      {activeTab === 'reading' && activeReadingPassage && (
        <div className="space-y-5">
          {/* Passage Tabs */}
          <div className="flex flex-wrap gap-2">
            {test.reading.passages.map((p, idx) => {
              const qs = p.groups.flatMap((g) => g.questions);
              return (
                <button
                  key={p.passageNumber}
                  type="button"
                  onClick={() => {
                    setReadingPassageIdx(idx);
                    setHighlightedParagraph(null);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    idx === readingPassageIdx
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Passage {p.passageNumber} (Q{qs[0]?.number}–{qs[qs.length - 1]?.number})
                </button>
              );
            })}
          </div>

          {/* Mobile switcher between Passage & Solutions */}
          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileReadingPane('solutions')}
              className={`rounded-lg py-2 text-xs font-bold ${
                mobileReadingPane === 'solutions'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-700'
              }`}
            >
              Đáp án & Giải chi tiết
            </button>
            <button
              type="button"
              onClick={() => setMobileReadingPane('passage')}
              className={`rounded-lg py-2 text-xs font-bold ${
                mobileReadingPane === 'passage'
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-700'
              }`}
            >
              Bài đọc (Highlight căn cứ)
            </button>
          </div>

          <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:items-start">
            {/* Left: Highlighted Academic Passage */}
            <article
              className={`${
                mobileReadingPane === 'passage' ? 'block' : 'hidden'
              } min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto`}
            >
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                {activeReadingPassage.title}
              </h2>
              <p className="mt-1 text-sm italic text-slate-600">
                {activeReadingPassage.subtitle}
              </p>
              <div className="mt-5 space-y-4">
                {activeReadingPassage.paragraphs.map((para) => {
                  const isTarget = highlightedParagraph?.paraId === para.id;
                  return (
                    <section
                      key={para.id}
                      id={`sol-para-${para.id}`}
                      className={`rounded-xl p-3 transition-colors ${
                        isTarget
                          ? 'bg-amber-50/70 ring-2 ring-amber-400'
                          : 'bg-transparent'
                      }`}
                    >
                      <span className="mb-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                        {para.id}
                      </span>
                      <p className="text-[15px] leading-7 text-slate-800">
                        <HighlightedEvidenceText
                          text={para.text}
                          quote={isTarget ? highlightedParagraph.quote : null}
                        />
                      </p>
                    </section>
                  );
                })}
              </div>
            </article>

            {/* Right: Detailed Reading Solutions + Vocab */}
            <div
              className={`${
                mobileReadingPane === 'solutions' ? 'block' : 'hidden'
              } min-w-0 space-y-5 lg:block`}
            >
              {activeReadingPassage.groups.map((group) => {
                const visibleQs = group.questions.filter((q) => matchesFilter(q.id));
                if (visibleQs.length === 0) return null;
                return (
                  <section
                    key={group.id}
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {group.title}
                      </h3>
                      <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50/70 p-3 text-xs leading-relaxed text-teal-950">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <span>
                          <strong>Mẹo làm dạng bài:</strong> {group.tip}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {visibleQs.map((q) => (
                        <SolutionQuestionCard
                          key={q.id}
                          q={q}
                          itemResult={result?.items[q.id] ?? null}
                          evidenceLabel={`Tô sáng căn cứ tại Đoạn ${q.evidence.ref}`}
                          onLocate={() => locateReadingEvidence(q)}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}

              <VocabHighlightBox
                title={`Từ vựng học thuật — Reading Passage ${activeReadingPassage.passageNumber}`}
                items={activeReadingPassage.vocabulary}
                savingKey={savingVocabKey}
                onSaveOne={(item) => void handleSaveVocab([item], `r-${item.term}`)}
                onSaveAll={() =>
                  void handleSaveVocab(
                    activeReadingPassage.vocabulary,
                    `r-p-${activeReadingPassage.passageNumber}`
                  )
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: WRITING SOLUTIONS (Outline, Band 8.0 Sample, 4 Criteria)     */}
      {/* =================================================================== */}
      {activeTab === 'writing' && activeWritingTask && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {test.writing.tasks.map((t) => (
              <button
                key={t.taskNumber}
                type="button"
                onClick={() => setWritingTaskNum(t.taskNumber)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  writingTaskNum === t.taskNumber
                    ? 'bg-indigo-700 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                Writing Task {t.taskNumber} ({t.taskNumber === 1 ? 'Biểu đồ & Bảng' : 'Nghị luận'})
              </button>
            ))}
          </div>

          {/* Prompt + Chart */}
          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-base font-bold text-slate-900">
              Đề bài Writing Task {activeWritingTask.taskNumber}
            </h2>
            <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
              {activeWritingTask.prompt}
            </p>
            {activeWritingTask.chart && <WritingChart data={activeWritingTask.chart} />}
          </section>

          {/* User Essay (if available) + Structured Outline */}
          <div className="grid min-w-0 gap-6 lg:grid-cols-2">
            {draft && (
              <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Bài viết bạn đã nộp (Task {activeWritingTask.taskNumber})
                </h3>
                <div className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-800">
                  {(activeWritingTask.taskNumber === 1
                    ? draft.essays.task1
                    : draft.essays.task2
                  ).trim() || '(Bạn chưa viết nội dung cho phần này trong lượt thi vừa rồi.)'}
                </div>
              </section>
            )}

            <section
              className={`min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 ${
                !draft ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-base font-bold text-slate-900">
                Dàn ý triển khai chi tiết (Band 8.0 Structure)
              </h3>
              <div className="mt-4 space-y-3.5">
                {activeWritingTask.outline.map((sec, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
                      {sec.heading}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-slate-700">
                      {sec.points.map((pt, j) => (
                        <li key={j}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Band 8.0 Sample Essay + 4-Criterion Analysis */}
          <div className="grid min-w-0 gap-6 lg:grid-cols-12">
            <section className="min-w-0 rounded-2xl border border-teal-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900">Bài mẫu tham khảo</h3>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                  {activeWritingTask.sample.band}
                </span>
              </div>
              <div className="mt-4 space-y-3.5 text-[15px] leading-7 text-slate-800">
                {activeWritingTask.sample.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            <section className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
              <h3 className="text-lg font-bold text-slate-900">
                Phân tích theo 4 tiêu chí chấm thi
              </h3>
              <div className="space-y-3">
                {activeWritingTask.analysis.map((a, i) => (
                  <div key={i} className="rounded-xl bg-slate-50 p-3.5">
                    <p className="text-xs font-bold text-indigo-800">{a.criterion}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {a.comment}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Band-boosting Phrases with 1-Click Save */}
          <VocabHighlightBox
            title={`Cụm từ & cấu trúc ăn điểm — Writing Task ${activeWritingTask.taskNumber}`}
            items={activeWritingTask.phrases.map((p) => ({
              term: p.phrase,
              definition: p.meaning,
            }))}
            savingKey={savingVocabKey}
            onSaveOne={(item) => void handleSaveVocab([item], `w-${item.term}`)}
            onSaveAll={() =>
              void handleSaveVocab(
                activeWritingTask.phrases.map((p) => ({
                  term: p.phrase,
                  definition: p.meaning,
                })),
                `w-t${activeWritingTask.taskNumber}`
              )
            }
          />
        </div>
      )}
    </div>
  );
}

function SolutionQuestionCard({
  q,
  itemResult,
  evidenceLabel,
  onLocate,
}: {
  q: MockQuestion;
  itemResult: { user: string; correct: boolean } | null;
  evidenceLabel: string;
  onLocate: () => void;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        itemResult
          ? itemResult.correct
            ? 'border-emerald-300 bg-emerald-50/20'
            : 'border-rose-300 bg-rose-50/20'
          : 'border-slate-200 bg-slate-50/40'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
            {q.number}
          </span>
          <p className="text-sm font-bold text-slate-900">{q.prompt}</p>
        </div>

        {itemResult && (
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
              itemResult.correct
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-rose-100 text-rose-900'
            }`}
          >
            {itemResult.correct ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Đúng
              </>
            ) : (
              <>
                <XCircle className="h-3.5 w-3.5 text-rose-700" aria-hidden="true" />
                {itemResult.user ? 'Sai' : 'Bỏ trống'}
              </>
            )}
          </span>
        )}
      </div>

      {/* User Answer vs Official Answer */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        {itemResult && (
          <p>
            <span className="font-semibold text-slate-600">Bạn trả lời: </span>
            <span
              className={`font-bold ${
                itemResult.correct ? 'text-emerald-800' : 'text-rose-800'
              }`}
            >
              {itemResult.user || '(Bỏ trống)'}
            </span>
          </p>
        )}
        <p>
          <span className="font-semibold text-slate-600">Đáp án chuẩn: </span>
          <span className="font-extrabold text-emerald-800">{q.answer}</span>
          {q.accepted && q.accepted.length > 0 && (
            <span className="ml-1.5 text-xs text-slate-500">
              (Chấp nhận: {q.accepted.join(' / ')})
            </span>
          )}
        </p>
      </div>

      {/* Explanation */}
      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
        <strong className="text-slate-900">Giải thích: </strong>
        {q.explanation}
      </p>

      {/* Keywords */}
      {q.keywords && q.keywords.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500">Từ khóa:</span>
          {q.keywords.map((kw) => (
            <span
              key={kw}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700"
            >
              {kw}
            </span>
          ))}
        </div>
      )}

      {/* Paraphrase Table */}
      {q.paraphrase && q.paraphrase.length > 0 && (
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-1.5 font-bold">Trong câu hỏi</th>
                <th className="px-3 py-1.5 font-bold">Paraphrase trong bài</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {q.paraphrase.map(([qWord, pWord], idx) => (
                <tr key={idx}>
                  <td className="px-3 py-1.5 font-semibold text-slate-800">{qWord}</td>
                  <td className="px-3 py-1.5 font-semibold text-teal-800">{pWord}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Common IELTS Trap */}
      {q.trap && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            <strong>Bẫy thường gặp: </strong>
            {q.trap}
          </span>
        </div>
      )}

      {/* Locate & Highlight Evidence Button */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
        <p className="line-clamp-1 flex-1 text-xs italic text-slate-500">
          “{q.evidence.quote}”
        </p>
        <button
          type="button"
          onClick={onLocate}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-950 transition hover:bg-amber-200"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{evidenceLabel}</span>
        </button>
      </div>
    </div>
  );
}

function VocabHighlightBox({
  title,
  items,
  savingKey,
  onSaveOne,
  onSaveAll,
}: {
  title: string;
  items: MockVocabItem[];
  savingKey: string;
  onSaveOne: (item: MockVocabItem) => void;
  onSaveAll: () => void;
}) {
  if (items.length === 0) return null;
  const isSavingAll = savingKey.includes('-part-') || savingKey.includes('-p-') || savingKey.includes('-t');

  return (
    <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="inline-flex items-center gap-2 text-base font-bold text-slate-900">
          <BookMarked className="h-4 w-4 text-indigo-700" aria-hidden="true" />
          <span>{title}</span>
        </h3>
        <button
          type="button"
          disabled={Boolean(savingKey)}
          onClick={onSaveAll}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-800 disabled:opacity-60"
        >
          {isSavingAll && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
          <span>Lưu tất cả sang mục Từ vựng</span>
        </button>
      </div>

      <div className="mt-4 divide-y divide-slate-100">
        {items.map((item) => {
          const busy = savingKey.endsWith(`-${item.term}`);
          return (
            <div
              key={item.term}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm font-bold text-slate-900">{item.term}</span>
                  {item.phonetic && (
                    <span className="font-mono text-xs text-slate-500">
                      {item.phonetic}
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-slate-700 sm:text-sm">
                  {item.definition}
                </p>
                {item.example && (
                  <p className="mt-0.5 text-xs italic text-slate-500">“{item.example}”</p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakVocabText(item.term, 'en-US')}
                  aria-label={`Nghe phát âm ${item.term}`}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={Boolean(savingKey)}
                  onClick={() => onSaveOne(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-60"
                >
                  {busy && <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />}
                  <span>+ Lưu từ</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
