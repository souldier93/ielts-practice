'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  ExternalLink,
  Folder,
  FolderSync,
  Loader2,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  buildQuizletBookmarkletCode,
  normalizeDeckTitleKey,
  parseQuizletQuickInput,
  type QuizletBridgeProgress,
  type QuizletImportDeck,
} from '@/lib/quizlet-import';
import type { VocabFolder } from '@/lib/vocab-types';

export interface QuizletBatchImportResult {
  created: Array<{ id: string; slug: string; title: string; cardCount: number }>;
  skipped: Array<{ title: string; reason: string }>;
  failed: Array<{ title: string; error: string }>;
  summary: {
    createdCount: number;
    skippedCount: number;
    failedCount: number;
    totalCardsCreated: number;
    autoEnrichQueued?: number;
  };
}

interface QuizletQuickImportModalProps {
  existingTitles: string[];
  folders?: VocabFolder[];
  defaultFolderId?: string | null;
  incomingDecks?: QuizletImportDeck[] | null;
  bridgeWaiting?: boolean;
  bridgeProgress?: QuizletBridgeProgress | null;
  onClose: () => void;
  onImported: (result: QuizletBatchImportResult) => void;
}

export function QuizletQuickImportModal({
  existingTitles,
  folders = [],
  defaultFolderId = null,
  incomingDecks = null,
  bridgeWaiting = false,
  bridgeProgress = null,
  onClose,
  onImported,
}: QuizletQuickImportModalProps) {
  const hasIncoming = Boolean(incomingDecks && incomingDecks.length > 0);
  const [activeTab, setActiveTab] = useState<'bookmarklet' | 'paste' | 'review'>(
    bridgeWaiting || hasIncoming ? 'review' : 'bookmarklet'
  );
  const [appOrigin, setAppOrigin] = useState('http://localhost:3000');
  const [copiedCode, setCopiedCode] = useState(false);
  const [dragHint, setDragHint] = useState(false);

  // Quick paste state
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteRaw, setPasteRaw] = useState('');

  // Selection & submission state
  const [skipDuplicates, setSkipDuplicates] = useState(true);
  const [selectedFolderId, setSelectedFolderId] = useState(
    defaultFolderId ?? ''
  );
  const [selectedIndices, setSelectedIndices] = useState<Record<number, boolean>>({});
  const [customSingleTitle, setCustomSingleTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<QuizletBatchImportResult | null>(null);

  const bookmarkletAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const handledIncomingRef = useRef<QuizletImportDeck[] | null>(null);

  const existingTitleSet = useMemo(
    () => new Set(existingTitles.map((t) => normalizeDeckTitleKey(t))),
    [existingTitles]
  );

  // Resolve current browser origin after mount (avoids SSR mismatch)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (window.location.origin) {
        setAppOrigin(window.location.origin);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const bookmarkletCode = useMemo(
    () => buildQuizletBookmarkletCode(appOrigin),
    [appOrigin]
  );

  // Attach real `javascript:` href imperatively so React 19 emits no security warning
  useEffect(() => {
    const anchor = bookmarkletAnchorRef.current;
    if (!anchor) return;
    anchor.setAttribute('href', bookmarkletCode);
  }, [bookmarkletCode, activeTab]);

  // Switch automatically into review view ONLY when a new incomingDecks batch arrives
  // (never reset `result` when `existingTitleSet` refreshes after a successful import)
  useEffect(() => {
    if (!incomingDecks || incomingDecks.length === 0) return;
    if (handledIncomingRef.current === incomingDecks) return;
    handledIncomingRef.current = incomingDecks;

    const frame = window.requestAnimationFrame(() => {
      setActiveTab('review');
      setResult(null);
      setError('');
      const initialSelection: Record<number, boolean> = {};
      incomingDecks.forEach((deck, idx) => {
        const isDup = existingTitleSet.has(normalizeDeckTitleKey(deck.title));
        initialSelection[idx] = !isDup;
      });
      setSelectedIndices(initialSelection);
      if (incomingDecks.length === 1) {
        setCustomSingleTitle(incomingDecks[0].title);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [incomingDecks, existingTitleSet]);

  // Close on Escape key when not submitting
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, submitting]);

  const parsedPaste = useMemo(
    () => parseQuizletQuickInput(pasteRaw, pasteTitle || 'Học phần Quizlet'),
    [pasteRaw, pasteTitle]
  );

  const activeDecks: QuizletImportDeck[] = useMemo(() => {
    if (activeTab === 'review' && incomingDecks && incomingDecks.length > 0) {
      if (incomingDecks.length === 1 && customSingleTitle.trim()) {
        return [{ ...incomingDecks[0], title: customSingleTitle.trim() }];
      }
      return incomingDecks;
    }
    if (activeTab === 'paste') {
      return parsedPaste.decks;
    }
    return [];
  }, [activeTab, incomingDecks, customSingleTitle, parsedPaste.decks]);

  const isDeckSelected = (idx: number, deck: QuizletImportDeck) => {
    if (activeTab === 'paste') return true;
    if (idx in selectedIndices) return selectedIndices[idx];
    return !existingTitleSet.has(normalizeDeckTitleKey(deck.title));
  };

  const selectedDecks = activeDecks.filter((deck, idx) =>
    isDeckSelected(idx, deck)
  );
  const selectedTotalCards = selectedDecks.reduce(
    (sum, d) => sum + d.cards.length,
    0
  );

  async function handleCopyBookmarklet() {
    try {
      await navigator.clipboard.writeText(bookmarkletCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setError('Trình duyệt không cho phép sao chép tự động. Hãy kéo thả trực tiếp nút lên thanh dấu trang.');
    }
  }

  function toggleAllReviewDecks(checked: boolean, skipExistingOnly = false) {
    const next: Record<number, boolean> = {};
    activeDecks.forEach((deck, idx) => {
      if (skipExistingOnly) {
        next[idx] = !existingTitleSet.has(normalizeDeckTitleKey(deck.title));
      } else {
        next[idx] = checked;
      }
    });
    setSelectedIndices(next);
  }

  async function handleImportSelected() {
    if (submitting || selectedDecks.length === 0) return;
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/vocab/decks/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          decks: selectedDecks,
          skipDuplicates,
          folderId: selectedFolderId || null,
        }),
      });

      const payload = (await res.json().catch(() => null)) as
        | (QuizletBatchImportResult & { error?: string })
        | null;

      if (!res.ok && !payload?.summary) {
        setError(payload?.error || 'Không thể nhập học phần từ Quizlet.');
        return;
      }

      if (payload?.summary) {
        setResult(payload);
        onImported(payload);
      }
    } catch {
      setError('Lỗi kết nối khi lưu học phần. Hãy kiểm tra lại máy chủ cục bộ.');
    } finally {
      setSubmitting(false);
    }
  }

  const formatLabel =
    parsedPaste.format === 'json'
      ? 'Gói JSON Quizlet'
      : parsedPaste.format === 'alternating'
        ? 'Copy trực tiếp từ trang Quizlet (dòng xen kẽ)'
        : 'Danh sách phân tách Tab/CSV';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quizlet-quick-import-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-modal-in">
        {/* In-modal Saving / Enriching Loading Overlay */}
        {submitting && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-white/92 px-6 text-center backdrop-blur-xs animate-pop-in"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 shadow-xs">
              <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
            </span>
            <div className="max-w-md space-y-1.5">
              <p className="text-base font-extrabold text-slate-900">
                Đang lưu {selectedDecks.length} học phần ({selectedTotalCards} thuật ngữ)...
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Hệ thống đang tạo bộ từ vựng trong tài khoản và chuẩn bị tự động bổ sung loại từ <code className="font-semibold text-indigo-700">(n)/(v)/(adj)</code>, phiên âm IPA và câu ví dụ ngữ cảnh.
              </p>
            </div>
            <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-indigo-100">
              <div className="animate-shimmer-bar h-full w-2/5 rounded-full bg-gradient-to-r from-indigo-500 via-teal-500 to-indigo-600" />
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="quizlet-quick-import-title"
                className="text-lg font-bold text-slate-900 sm:text-xl"
              >
                Nhập nhanh học phần từ Quizlet
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Lấy đủ 100% thuật ngữ (kể cả bộ 200–550 từ) từ 1 học phần hoặc cả thư mục Quizlet chỉ trong vài giây.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Đóng hộp thoại nhập nhanh Quizlet"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-rose-700"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          {/* Mode Tabs */}
          {!result && (
            <div
              role="tablist"
              aria-label="Phương thức nhập từ Quizlet"
              className={`grid gap-1.5 rounded-xl bg-slate-100 p-1 ${
                bridgeWaiting || hasIncoming ? 'grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {(bridgeWaiting || hasIncoming) && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'review'}
                  onClick={() => setActiveTab('review')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold transition sm:text-sm ${
                    activeTab === 'review'
                      ? 'bg-white text-indigo-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FolderSync className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Dữ liệu từ Quizlet
                    {incomingDecks ? ` (${incomingDecks.length})` : ''}
                  </span>
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'bookmarklet'}
                onClick={() => setActiveTab('bookmarklet')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold transition sm:text-sm ${
                  activeTab === 'bookmarklet'
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Nút 1-Click trên Edge</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'paste'}
                onClick={() => setActiveTab('paste')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold transition sm:text-sm ${
                  activeTab === 'paste'
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ClipboardPaste className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Dán nhanh (JSON / Copy)</span>
              </button>
            </div>
          )}

          {/* Import Success Summary */}
          {result ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-emerald-950 sm:text-base">
                      {result.summary.createdCount > 0
                        ? `Đã thêm thành công ${result.summary.createdCount} học phần (${result.summary.totalCardsCreated} thuật ngữ)!`
                        : 'Không có học phần mới nào cần thêm.'}
                    </h3>
                    <p className="text-xs text-emerald-900/80">
                      {result.summary.skippedCount > 0
                        ? `Đã tự động bỏ qua ${result.summary.skippedCount} học phần trùng tên đã có sẵn.`
                        : 'Tất cả học phần đã lưu trực tiếp vào tài khoản của bạn.'}
                      {result.summary.createdCount > 0
                        ? ' Hệ thống tự động bổ sung loại từ (n)/(v)/(adj), phiên âm IPA và câu ví dụ ngữ cảnh.'
                        : ''}
                      {result.summary.failedCount > 0
                        ? ` • ${result.summary.failedCount} học phần gặp lỗi.`
                        : ''}
                    </p>
                  </div>
                </div>
              </div>

              {result.created.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Học phần vừa tạo
                  </p>
                  <div className="max-h-56 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 bg-white">
                    {result.created.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.cardCount} thuật ngữ
                          </p>
                        </div>
                        <Link
                          href={`/vocab/${item.slug}`}
                          onClick={onClose}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800 hover:bg-teal-100"
                        >
                          <span>Mở học ngay</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.skipped.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
                  <strong>Bỏ qua do đã tồn tại ({result.skipped.length}):</strong>{' '}
                  {result.skipped.map((s) => s.title).join(', ')}
                </div>
              )}

              {result.failed.length > 0 && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                  <strong>Lỗi ({result.failed.length}):</strong>{' '}
                  {result.failed.map((f) => `${f.title} (${f.error})`).join('; ')}
                </div>
              )}
            </div>
          ) : activeTab === 'review' ? (
            /* Bridge Waiting / Review View */
            bridgeWaiting && (!incomingDecks || incomingDecks.length === 0) ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 px-6 py-10 text-center">
                <Loader2
                  className="h-8 w-8 animate-spin text-indigo-700"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    {bridgeProgress
                      ? `Đang trích xuất từ Quizlet (${bridgeProgress.current}/${bridgeProgress.total})...`
                      : 'Đang chờ nhận dữ liệu từ tab Quizlet...'}
                  </p>
                  {bridgeProgress?.currentTitle && (
                    <p className="text-xs text-slate-600">
                      {bridgeProgress.currentTitle}
                    </p>
                  )}
                </div>
                {bridgeProgress && bridgeProgress.total > 0 && (
                  <div className="mt-1 h-2 w-full max-w-sm overflow-hidden rounded-full bg-indigo-100">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round(
                            (bridgeProgress.current / bridgeProgress.total) * 100
                          )
                        )}%`,
                      }}
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab('bookmarklet')}
                  className="mt-2 text-xs font-semibold text-indigo-700 underline-offset-2 hover:underline"
                >
                  Chưa thấy dữ liệu? Xem hướng dẫn cài nút 1-Click hoặc dán thủ công
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-950 sm:text-sm">
                    <Sparkles className="h-4 w-4 text-indigo-700" aria-hidden="true" />
                    <span>
                      Đã nhận {activeDecks.length} học phần (
                      {activeDecks.reduce((s, d) => s + d.cards.length, 0)} thuật ngữ) từ Quizlet
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => toggleAllReviewDecks(true, true)}
                      className="font-semibold text-teal-800 hover:underline"
                    >
                      Chỉ chọn bộ mới
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={() => toggleAllReviewDecks(true, false)}
                      className="font-semibold text-slate-700 hover:underline"
                    >
                      Chọn hết
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={() => toggleAllReviewDecks(false, false)}
                      className="font-semibold text-slate-600 hover:underline"
                    >
                      Bỏ chọn
                    </button>
                  </div>
                </div>

                {activeDecks.length === 1 && (
                  <div>
                    <label
                      htmlFor="quizlet-single-title"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Tên bộ từ vựng sẽ lưu
                    </label>
                    <input
                      id="quizlet-single-title"
                      type="text"
                      value={customSingleTitle}
                      onChange={(e) => setCustomSingleTitle(e.target.value)}
                      className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={skipDuplicates}
                      onChange={(e) => setSkipDuplicates(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-teal-700"
                    />
                    <span>Tự động bỏ qua nếu trùng tên bộ từ đã có trong kho</span>
                  </label>

                  {folders.length > 0 && (
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <Folder className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      <span>Lưu vào thư mục:</span>
                      <select
                        value={selectedFolderId}
                        onChange={(e) => setSelectedFolderId(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                      >
                        <option value="">Chưa xếp thư mục</option>
                        {folders.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 bg-white">
                  {activeDecks.map((deck, idx) => {
                    const isDup = existingTitleSet.has(
                      normalizeDeckTitleKey(deck.title)
                    );
                    const checked = isDeckSelected(idx, deck);
                    return (
                      <label
                        key={`${deck.title}-${idx}`}
                        className="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setSelectedIndices((prev) => ({
                              ...prev,
                              [idx]: e.target.checked,
                            }))
                          }
                          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-teal-700"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {deck.title}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                              {deck.cards.length} từ
                            </span>
                            {isDup && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                                Đã có trong kho
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-slate-500">
                            {deck.cards
                              .slice(0, 4)
                              .map((c) => `${c.term}: ${c.definition}`)
                              .join(' • ')}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )
          ) : activeTab === 'bookmarklet' ? (
            /* Tab 1: 1-Click Edge Bookmarklet */
            <div className="space-y-4">
              <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/90 to-indigo-50/60 p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-teal-800 ring-1 ring-teal-200">
                      Cài 1 lần • Dùng mãi trên Microsoft Edge
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Kéo nút dưới đây lên thanh dấu trang Edge
                    </h3>
                    <p className="text-xs text-slate-600">
                      Chạy được cả trên <strong>1 học phần Quizlet</strong> (1 click lấy ngay) lẫn <strong>cả thư mục Quizlet</strong> (chọn nhiều bộ cùng lúc).
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <a
                      ref={bookmarkletAnchorRef}
                      href="#quizlet-bookmarklet"
                      draggable
                      onClick={(e) => {
                        e.preventDefault();
                        setDragHint(true);
                      }}
                      title="Kéo nút này thả lên thanh dấu trang của Microsoft Edge"
                      className="inline-flex cursor-grab items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm ring-2 ring-teal-700/20 transition hover:bg-teal-800 active:cursor-grabbing"
                    >
                      <Zap className="h-4 w-4" aria-hidden="true" />
                      <span>⚡ Quizlet → IELTS</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBookmarklet}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Đã sao chép!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Sao chép mã</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {dragHint && (
                  <p className="mt-3 rounded-lg bg-white/80 px-3 py-2 text-xs font-medium text-teal-900 ring-1 ring-teal-200">
                    Mẹo: Giữ chuột vào nút <strong>⚡ Quizlet → IELTS</strong> rồi kéo thả lên thanh dấu trang Edge (nhấn <kbd className="rounded border border-slate-300 bg-slate-100 px-1 py-0.5 font-mono text-[11px]">Ctrl+Shift+B</kbd> nếu chưa hiện thanh dấu trang). Hoặc bấm <strong>Sao chép mã</strong> rồi tạo dấu trang mới và dán vào ô URL.
                  </p>
                )}
              </div>

              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    1
                  </span>
                  <p className="mt-2 text-xs font-bold text-slate-900">
                    Đặt nút lên thanh dấu trang
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Kéo thả nút <strong>⚡ Quizlet → IELTS</strong> lên thanh dấu trang Edge (chỉ cần làm đúng 1 lần).
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    2
                  </span>
                  <p className="mt-2 text-xs font-bold text-slate-900">
                    Bấm khi đang ở Quizlet
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Đang mở 1 học phần sẽ gửi ngay lập tức; đang mở <strong>thư mục</strong> sẽ hiện bảng tích chọn nhiều bộ cùng lúc.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    3
                  </span>
                  <p className="mt-2 text-xs font-bold text-slate-900">
                    1 click lưu vào web
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Web tự mở bảng xác nhận, tự báo bộ trùng tên để tránh nhập lặp, lưu 55–550 từ trong chưa đầy 1 giây.
                  </p>
                </li>
              </ol>
            </div>
          ) : (
            /* Tab 2: Smart Quick Paste */
            <div className="space-y-4">
              {parsedPaste.format !== 'json' && (
                <div>
                  <label
                    htmlFor="quizlet-paste-title"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Tên học phần (tự động bỏ qua nếu dán gói JSON nhiều bộ)
                  </label>
                  <input
                    id="quizlet-paste-title"
                    type="text"
                    value={pasteTitle}
                    onChange={(e) => setPasteTitle(e.target.value)}
                    placeholder="Ví dụ: 02. IELTS Intermediate - Giải phẫu, sức khỏe và làm đẹp"
                    className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="quizlet-paste-textarea"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Dán dữ liệu từ Quizlet (JSON từ Bookmarklet, xuất Tab, hoặc bôi đen copy thẳng trên trang Quizlet)
                </label>
                <textarea
                  id="quizlet-paste-textarea"
                  rows={7}
                  value={pasteRaw}
                  onChange={(e) => setPasteRaw(e.target.value)}
                  placeholder={`Hỗ trợ tự nhận diện cả 3 kiểu:\n1. JSON từ nút Bookmarklet (1 hoặc nhiều học phần)\n2. Xuất Tab: activity\\thoạt động; sự nhộn nhịp\n3. Copy trực tiếp từ trang Quizlet (dòng 1 từ, dòng 2 nghĩa)`}
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 placeholder:text-slate-400"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={skipDuplicates}
                    onChange={(e) => setSkipDuplicates(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-teal-700"
                  />
                  <span>Tự động bỏ qua học phần trùng tên đã có trong kho</span>
                </label>

                {folders.length > 0 && (
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Folder className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                    <span>Lưu vào thư mục:</span>
                    <select
                      value={selectedFolderId}
                      onChange={(e) => setSelectedFolderId(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                    >
                      <option value="">Chưa xếp thư mục</option>
                      {folders.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                    Nhận diện: {parsedPaste.decks.length} học phần •{' '}
                    {parsedPaste.decks.reduce((s, d) => s + d.cards.length, 0)} thẻ hợp lệ
                  </span>
                  {parsedPaste.decks.length > 0 && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                      {formatLabel}
                    </span>
                  )}
                </div>

                {parsedPaste.decks.length > 0 && (
                  <ul className="mt-2.5 max-h-40 divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200 bg-white text-xs">
                    {parsedPaste.decks.map((d, idx) => {
                      const isDup = existingTitleSet.has(
                        normalizeDeckTitleKey(d.title)
                      );
                      return (
                        <li
                          key={`${d.title}-${idx}`}
                          className="flex items-center justify-between gap-2 px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-slate-900">
                              {d.title}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">
                              {d.cards
                                .slice(0, 3)
                                .map((c) => `${c.term} — ${c.definition}`)
                                .join(' • ')}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {isDup && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                                Đã có
                              </span>
                            )}
                            <span className="rounded-full bg-teal-50 px-2 py-0.5 font-bold text-teal-800">
                              {d.cards.length} từ
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
          {result ? (
            <>
              <span className="text-xs font-semibold text-slate-600">
                Kho từ vựng đã được cập nhật ngay lập tức.
              </span>
              <div className="flex items-center gap-2">
                {result.created.length === 1 && (
                  <Link
                    href={`/vocab/${result.created[0].slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"
                  >
                    <span>Mở bộ vừa tạo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Đóng
                </button>
              </div>
            </>
          ) : activeTab === 'bookmarklet' ? (
            <>
              <span className="text-xs text-slate-600">
                Không muốn cài dấu trang? Chuyển sang tab <strong>Dán nhanh</strong>.
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Đóng
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-semibold text-slate-600">
                Sẽ nhập{' '}
                <strong className="text-teal-800">{selectedDecks.length}</strong> học phần (
                <strong className="text-teal-800">{selectedTotalCards}</strong> từ)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={submitting || selectedDecks.length === 0}
                  onClick={handleImportSelected}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>
                    Nhập ngay ({selectedDecks.length} bộ • {selectedTotalCards} từ)
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
