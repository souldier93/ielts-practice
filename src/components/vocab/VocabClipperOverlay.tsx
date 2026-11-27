'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  BookMarked,
  CheckCircle2,
  Highlighter,
  Languages,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  cleanSelectedPhrase,
  describeStudySourcePath,
  extractContextSentence,
  lookupBuiltInMeaning,
  type MarkedPhraseItem,
} from '@/lib/vocab-highlight';
import { speakVocabText } from '@/lib/vocab-speech';
import type { VocabDeckSummary } from '@/lib/vocab-types';

const STORAGE_KEY = 'ielts_practice_marked_phrases_v1';

interface LiveTranslationPreview {
  loading: boolean;
  definition: string;
  phonetic: string;
  alternatives: string[];
  contextTranslation: string;
  source?: string;
}

interface SelectionPopoverState {
  phrase: string;
  example: string;
  x: number;
  y: number;
  placement: 'above' | 'below';
  width: number;
}

function isStudyRoute(pathname: string): boolean {
  return (
    pathname.startsWith('/practice/') ||
    pathname.startsWith('/attempts/') ||
    pathname.startsWith('/mock-tests/')
  );
}

function isInsideInteractiveField(node: Node | null): boolean {
  let el: HTMLElement | null =
    node instanceof HTMLElement ? node : node?.parentElement ?? null;
  while (el) {
    const tag = el.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      tag === 'BUTTON' ||
      el.dataset.vocabClipperUi === 'true'
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function VocabClipperOverlay() {
  const pathname = usePathname() || '/';
  const studyActive = isStudyRoute(pathname);
  const hideCompletely =
    pathname.startsWith('/auth/') ||
    pathname.endsWith('/flashcards') ||
    pathname.endsWith('/learn');

  const [markedItems, setMarkedItems] = useState<MarkedPhraseItem[]>([]);
  const [popover, setPopover] = useState<SelectionPopoverState | null>(null);
  const [livePreview, setLivePreview] = useState<LiveTranslationPreview | null>(
    null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [badgeBump, setBadgeBump] = useState(false);
  const [quickToast, setQuickToast] = useState<string | null>(null);

  // Manual quick-add form inside drawer
  const [manualTerm, setManualTerm] = useState('');
  const [manualDef, setManualDef] = useState('');

  // Target deck selector & save state
  const [userDecks, setUserDecks] = useState<VocabDeckSummary[]>([]);
  const [targetDeckMode, setTargetDeckMode] = useState<string>('__new__');
  const [newDeckTitle, setNewDeckTitle] = useState('Từ vựng đánh dấu IELTS');
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
    deckSlug?: string;
  } | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const markedItemsRef = useRef<MarkedPhraseItem[]>([]);

  useEffect(() => {
    markedItemsRef.current = markedItems;
  }, [markedItems]);

  // Hydrate persisted marked phrases from localStorage after mount
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as MarkedPhraseItem[];
          if (Array.isArray(parsed)) {
            const cleanLoaded = parsed.map((p) => ({ ...p, translating: false }));
            setMarkedItems(cleanLoaded);
            markedItemsRef.current = cleanLoaded;
          }
        }
      } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const persistItems = useCallback((next: MarkedPhraseItem[]) => {
    markedItemsRef.current = next;
    setMarkedItems(next);
    try {
      const serializable = next.map(({ translating: _t, ...rest }) => {
        void _t;
        return rest;
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {}
  }, []);

  const flashToast = useCallback((msg: string) => {
    setQuickToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setQuickToast(null), 2800);
  }, []);

  const requestTranslation = useCallback(
    async (
      phrase: string,
      context: string,
      signal?: AbortSignal
    ): Promise<Omit<LiveTranslationPreview, 'loading'> | null> => {
      try {
        const res = await fetch('/api/vocab/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal,
          body: JSON.stringify({ phrase, context }),
        });
        if (!res.ok) return null;
        const data = await res.json();
        return {
          definition: String(data?.definition ?? '').trim(),
          phonetic: String(data?.phonetic ?? '').trim(),
          alternatives: Array.isArray(data?.alternatives) ? data.alternatives : [],
          contextTranslation: String(data?.contextTranslation ?? '').trim(),
          source: data?.source,
        };
      } catch {
        return null;
      }
    },
    []
  );

  // Instant contextual auto-translate whenever the user highlights a phrase
  useEffect(() => {
    if (!popover) {
      return;
    }

    const builtIn = lookupBuiltInMeaning(popover.phrase);
    const controller = new AbortController();

    const frame = window.requestAnimationFrame(() => {
      setLivePreview({
        loading: true,
        definition: builtIn?.definition ?? '',
        phonetic: builtIn?.phonetic ?? '',
        alternatives: [],
        contextTranslation: '',
      });
    });

    void requestTranslation(popover.phrase, popover.example, controller.signal).then(
      (res) => {
        if (controller.signal.aborted) return;
        if (res) {
          setLivePreview({
            loading: false,
            ...res,
          });
        } else {
          setLivePreview((prev) =>
            prev ? { ...prev, loading: false } : null
          );
        }
      }
    );

    return () => {
      window.cancelAnimationFrame(frame);
      controller.abort();
    };
  }, [popover, requestTranslation]);

  // Load user's existing personal decks whenever drawer opens, and allow closing with Escape
  useEffect(() => {
    if (!drawerOpen) return;
    let cancelled = false;
    void fetch('/api/vocab/decks')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.decks) return;
        const owned = (data.decks as VocabDeckSummary[]).filter(
          (d) => !d.is_system
        );
        setUserDecks(owned);
      })
      .catch(() => {});

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  // Listen for text selection inside study pages (/practice/*, /attempts/*, /mock-tests/*)
  useEffect(() => {
    if (!studyActive) {
      return;
    }

    const inspectSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setPopover(null);
        setLivePreview(null);
        return;
      }

      if (
        isInsideInteractiveField(sel.anchorNode) ||
        isInsideInteractiveField(sel.focusNode)
      ) {
        return;
      }

      const cleaned = cleanSelectedPhrase(sel.toString());
      if (!cleaned) {
        setPopover(null);
        setLivePreview(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setPopover(null);
        return;
      }

      let containerEl: HTMLElement | null =
        range.commonAncestorContainer instanceof HTMLElement
          ? range.commonAncestorContainer
          : range.commonAncestorContainer.parentElement;
      while (
        containerEl &&
        containerEl.parentElement &&
        (containerEl.textContent?.trim().length ?? 0) < cleaned.length + 12 &&
        containerEl.tagName !== 'P' &&
        containerEl.tagName !== 'SECTION' &&
        containerEl.tagName !== 'ARTICLE'
      ) {
        containerEl = containerEl.parentElement;
      }
      const example = extractContextSentence(
        containerEl?.textContent ?? '',
        cleaned
      );

      // Clamp popover coordinates inside visible clientWidth so it never clips on mobile (390px)
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const popoverWidth = Math.min(344, Math.max(240, vw - 16));
      const halfWidth = popoverWidth / 2;
      const minX = halfWidth + 8;
      const maxX = Math.max(minX, vw - halfWidth - 8);
      const clampedX = Math.max(minX, Math.min(maxX, rect.left + rect.width / 2));
      const preferAbove = rect.top > 140;
      const clampedY = preferAbove
        ? Math.max(12, rect.top - 10)
        : Math.min(window.innerHeight - 130, rect.bottom + 10);

      setPopover({
        phrase: cleaned,
        example,
        x: clampedX,
        y: clampedY,
        placement: preferAbove ? 'above' : 'below',
        width: popoverWidth,
      });
    };

    const onMouseUp = () => setTimeout(inspectSelection, 20);
    const onTouchEnd = () => setTimeout(inspectSelection, 60);
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.shiftKey || e.key === 'Escape') {
        if (e.key === 'Escape') {
          setPopover(null);
          setLivePreview(null);
        } else {
          setTimeout(inspectSelection, 20);
        }
      }
    };
    const onScroll = () => {
      setPopover(null);
      setLivePreview(null);
    };

    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('touchend', onTouchEnd);
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, [studyActive]);

  const enrichItemTranslation = useCallback(
    async (itemId: string, term: string, context: string) => {
      const translated = await requestTranslation(term, context);
      const current = markedItemsRef.current;
      persistItems(
        current.map((item) => {
          if (item.id !== itemId) return item;
          if (!translated) return { ...item, translating: false };
          return {
            ...item,
            definition: item.definition.trim() || translated.definition,
            phonetic: item.phonetic.trim() || translated.phonetic,
            alternatives: translated.alternatives,
            contextTranslation:
              item.contextTranslation || translated.contextTranslation,
            translating: false,
          };
        })
      );
    },
    [persistItems, requestTranslation]
  );

  const addMarkedPhrase = useCallback(
    (phrase: string, example = '', openDrawerAfter = false) => {
      const cleaned = cleanSelectedPhrase(phrase);
      if (!cleaned) return;

      const lower = cleaned.toLowerCase();
      const existing = markedItemsRef.current.find(
        (item) => item.term.toLowerCase() === lower
      );

      if (!existing) {
        const previewMatches =
          popover?.phrase.toLowerCase() === lower ? livePreview : null;
        const suggestion = lookupBuiltInMeaning(cleaned);

        const initialDef =
          previewMatches?.definition || suggestion?.definition || '';
        const initialPhonetic =
          previewMatches?.phonetic || suggestion?.phonetic || '';
        const needsAsyncTranslate =
          !initialDef || (!previewMatches?.contextTranslation && Boolean(example));

        const itemId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const nextItem: MarkedPhraseItem = {
          id: itemId,
          term: cleaned,
          definition: initialDef,
          phonetic: initialPhonetic,
          example: example || suggestion?.example || '',
          contextTranslation: previewMatches?.contextTranslation || '',
          alternatives: previewMatches?.alternatives || [],
          translating: needsAsyncTranslate,
          sourceLabel: describeStudySourcePath(pathname),
          sourcePath: pathname,
          createdAt: new Date().toISOString(),
        };

        persistItems([nextItem, ...markedItemsRef.current]);
        setBadgeBump(true);
        setTimeout(() => setBadgeBump(false), 380);
        flashToast(
          initialDef
            ? `Đã đánh dấu "${cleaned}" → ${initialDef}`
            : `Đã đánh dấu "${cleaned}" — đang tự động dịch...`
        );

        if (needsAsyncTranslate) {
          void enrichItemTranslation(itemId, cleaned, nextItem.example);
        }
      } else {
        flashToast(`"${cleaned}" đã có sẵn trong khay đánh dấu`);
      }

      window.getSelection()?.removeAllRanges();
      setPopover(null);
      setLivePreview(null);
      if (openDrawerAfter) {
        setSaveFeedback(null);
        setDrawerOpen(true);
      }
    },
    [
      enrichItemTranslation,
      flashToast,
      livePreview,
      pathname,
      persistItems,
      popover?.phrase,
    ]
  );

  function updateItemField(
    id: string,
    field: 'definition' | 'phonetic' | 'example',
    value: string
  ) {
    persistItems(
      markedItemsRef.current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function removeItem(id: string) {
    persistItems(markedItemsRef.current.filter((item) => item.id !== id));
  }

  function handleRetranslateItem(item: MarkedPhraseItem) {
    persistItems(
      markedItemsRef.current.map((m) =>
        m.id === item.id ? { ...m, translating: true } : m
      )
    );
    void requestTranslation(item.term, item.example).then((res) => {
      persistItems(
        markedItemsRef.current.map((m) => {
          if (m.id !== item.id) return m;
          if (!res) return { ...m, translating: false };
          return {
            ...m,
            definition: res.definition || m.definition,
            phonetic: res.phonetic || m.phonetic,
            alternatives: res.alternatives,
            contextTranslation: res.contextTranslation || m.contextTranslation,
            translating: false,
          };
        })
      );
    });
  }

  function handleManualAdd(e: FormEvent) {
    e.preventDefault();
    const cleaned = cleanSelectedPhrase(manualTerm);
    if (!cleaned) return;
    const suggestion = lookupBuiltInMeaning(cleaned);
    const typedDef = manualDef.trim() || suggestion?.definition || '';
    const itemId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    const nextItem: MarkedPhraseItem = {
      id: itemId,
      term: cleaned,
      definition: typedDef,
      phonetic: suggestion?.phonetic ?? '',
      example: suggestion?.example ?? '',
      translating: !typedDef,
      sourceLabel: describeStudySourcePath(pathname),
      sourcePath: pathname,
      createdAt: new Date().toISOString(),
    };
    persistItems([
      nextItem,
      ...markedItemsRef.current.filter(
        (m) => m.term.toLowerCase() !== cleaned.toLowerCase()
      ),
    ]);
    setManualTerm('');
    setManualDef('');

    if (!typedDef) {
      void enrichItemTranslation(itemId, cleaned, '');
    }
  }

  const readyToSaveItems = useMemo(
    () =>
      markedItems.filter(
        (item) => item.term.trim().length > 0 && item.definition.trim().length > 0
      ),
    [markedItems]
  );

  async function saveItemsToVocab(itemsToSave: MarkedPhraseItem[]) {
    const valid = itemsToSave.filter(
      (i) => i.term.trim().length > 0 && i.definition.trim().length > 0
    );
    if (valid.length === 0) {
      setSaveFeedback({
        type: 'error',
        text: 'Đang chờ dịch hoặc chưa có nghĩa tiếng Việt cho các từ này.',
      });
      return;
    }

    setSaving(true);
    setSaveFeedback(null);
    try {
      const bodyPayload =
        targetDeckMode === '__new__'
          ? {
              deckTitle: newDeckTitle.trim() || 'Từ vựng đánh dấu IELTS',
              items: valid.map((i) => ({
                term: i.term,
                definition: i.definition,
                phonetic: i.phonetic,
                example: i.example,
              })),
            }
          : {
              deckId: targetDeckMode,
              items: valid.map((i) => ({
                term: i.term,
                definition: i.definition,
                phonetic: i.phonetic,
                example: i.example,
              })),
            };

      const res = await fetch('/api/mock-tests/save-vocab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setSaveFeedback({
          type: 'error',
          text:
            res.status === 401
              ? 'Vui lòng đăng nhập tài khoản để đồng bộ các từ đã đánh dấu vào mục Từ vựng.'
              : data?.error || 'Không thể lưu vào mục Từ vựng lúc này.',
        });
        return;
      }

      const savedIds = new Set(valid.map((i) => i.id));
      persistItems(
        markedItemsRef.current.map((m) =>
          savedIds.has(m.id) ? { ...m, savedToDeckSlug: data.deckSlug } : m
        )
      );

      setSaveFeedback({
        type: 'success',
        text:
          data.addedCount > 0
            ? `Đã thêm ${data.addedCount} từ/cụm từ vào bộ "${data.deckTitle}".`
            : `Các cụm từ này đã có sẵn trong bộ "${data.deckTitle}".`,
        deckSlug: data.deckSlug,
      });
    } catch {
      setSaveFeedback({
        type: 'error',
        text: 'Lỗi kết nối mạng khi lưu từ vựng.',
      });
    } finally {
      setSaving(false);
    }
  }

  if (hideCompletely) return null;
  const showFloatingButton = studyActive || markedItems.length > 0;

  return (
    <div data-vocab-clipper-ui="true">
      {/* 1. Floating Selection Popover Toolbar WITH Live Contextual Translation */}
      {studyActive && popover && (
        <div
          role="toolbar"
          aria-label="Dịch và đánh dấu cụm từ vừa chọn"
          style={{
            left: `${popover.x}px`,
            top: `${popover.y}px`,
            width: `${popover.width}px`,
            transform:
              popover.placement === 'above'
                ? 'translate(-50%, -100%)'
                : 'translate(-50%, 0)',
          }}
          className="fixed z-50"
        >
          <div className="rounded-2xl border border-slate-700 bg-slate-900/95 p-2.5 text-white shadow-2xl backdrop-blur animate-pop-in">
            {/* Live contextual translation row */}
            <div className="mb-2 flex items-start justify-between gap-2 border-b border-white/10 pb-2">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-xs font-extrabold text-amber-300">
                    {popover.phrase}
                  </span>
                  {livePreview?.phonetic && (
                    <span className="font-mono text-[11px] text-slate-400">
                      {livePreview.phonetic}
                    </span>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-300">
                  {livePreview?.loading && !livePreview.definition ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin text-teal-400" aria-hidden="true" />
                      <span className="text-slate-300">Đang dịch theo ngữ cảnh...</span>
                    </>
                  ) : livePreview?.definition ? (
                    <span className="font-semibold leading-snug">
                      → {livePreview.definition}
                    </span>
                  ) : (
                    <span className="text-slate-400">
                      Bấm Đánh dấu để tự dịch & lưu từ
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => speakVocabText(popover.phrase, 'en-US')}
                aria-label={`Nghe phát âm ${popover.phrase}`}
                title="Nghe phát âm"
                className="shrink-0 rounded-xl bg-white/10 p-1.5 text-slate-100 transition hover:bg-white/20"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => addMarkedPhrase(popover.phrase, popover.example, false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
              >
                <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đánh dấu</span>
              </button>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => addMarkedPhrase(popover.phrase, popover.example, true)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-teal-500"
              >
                <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lưu ngay vào Từ vựng</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Quick Confirmation Toast */}
      {quickToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 flex max-w-xs items-center gap-2 rounded-xl border border-teal-200 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg animate-pop-in sm:right-6"
        >
          <Sparkles className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>{quickToast}</span>
        </div>
      )}

      {/* 3. Persistent Floating Marked Words Pill Button */}
      {showFloatingButton && (
        <button
          type="button"
          onClick={() => {
            setSaveFeedback(null);
            setDrawerOpen(true);
          }}
          aria-label={`Mở khay từ đã đánh dấu (${markedItems.length} từ)`}
          className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/95 px-4 py-2.5 text-xs font-bold text-slate-900 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-xl sm:bottom-6 sm:right-6 sm:text-sm ${
            badgeBump ? 'animate-badge-bump' : ''
          }`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-800">
            <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Từ đã đánh dấu</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-700 px-1.5 text-[11px] font-extrabold text-white">
            {markedItems.length}
          </span>
        </button>
      )}

      {/* 4. Slide-over Marked Words Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="marked-vocab-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            aria-hidden="true"
            data-testid="marked-vocab-backdrop"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-slide-in-right">
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div>
                <h2
                  id="marked-vocab-drawer-title"
                  className="inline-flex items-center gap-2 text-lg font-extrabold text-slate-900"
                >
                  <BookMarked className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <span>Từ / cụm từ đã đánh dấu ({markedItems.length})</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Hệ thống <strong>tự động dịch nghĩa theo câu ngữ cảnh</strong> và lấy phiên âm IPA — bạn chỉ cần bấm thêm vào bộ Từ vựng.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Đóng khay từ đã đánh dấu"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Quick Manual Add (auto-translates if Vietnamese meaning left empty!) */}
            <form
              onSubmit={handleManualAdd}
              className="border-b border-slate-100 bg-slate-50/80 px-5 py-3"
            >
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Thêm nhanh cụm từ (bỏ trống nghĩa để tự dịch)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={manualTerm}
                  onChange={(e) => setManualTerm(e.target.value)}
                  aria-label="Thuật ngữ tiếng Anh muốn thêm"
                  placeholder="Từ / cụm từ tiếng Anh..."
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                />
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={manualDef}
                    onChange={(e) => setManualDef(e.target.value)}
                    aria-label="Nghĩa tiếng Việt (để trống để tự dịch)"
                    placeholder="Bỏ trống để tự dịch..."
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                  />
                  <button
                    type="submit"
                    disabled={!manualTerm.trim()}
                    aria-label="Thêm vào danh sách đánh dấu"
                    className="inline-flex shrink-0 items-center justify-center rounded-lg bg-teal-700 px-2.5 text-white hover:bg-teal-800 disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>

            {/* Drawer Content List */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {saveFeedback && (
                <div
                  role={saveFeedback.type === 'error' ? 'alert' : 'status'}
                  className={`rounded-xl border p-3 text-xs font-semibold ${
                    saveFeedback.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {saveFeedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                    )}
                    <div className="space-y-1.5">
                      <p>{saveFeedback.text}</p>
                      {saveFeedback.deckSlug && (
                        <Link
                          href={`/vocab/${saveFeedback.deckSlug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800"
                        >
                          Mở bộ Từ vựng & Ôn ngay →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {markedItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                  <Highlighter className="mx-auto h-7 w-7 text-amber-500" aria-hidden="true" />
                  <p className="mt-2 text-sm font-bold text-slate-800">
                    Chưa có từ hoặc cụm từ nào được đánh dấu
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Hãy bôi đen bất kỳ từ/cụm từ tiếng Anh nào trong bài đọc, transcript hoặc đề thi — hệ thống sẽ <strong>tự dịch nghĩa theo ngữ cảnh</strong> để bạn lưu ngay chỉ với 1 bấm!
                  </p>
                </div>
              ) : (
                markedItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 transition hover:border-teal-300"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-extrabold text-slate-900">
                            {item.term}
                          </span>
                          {item.phonetic && (
                            <span className="font-mono text-[11px] text-slate-500">
                              {item.phonetic}
                            </span>
                          )}
                          {item.savedToDeckSlug && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                              Đã lưu ✓
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Nguồn: {item.sourceLabel}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleRetranslateItem(item)}
                          disabled={item.translating}
                          aria-label={`Tự dịch lại ${item.term}`}
                          title="Dịch tự động lại"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-indigo-700 disabled:opacity-50"
                        >
                          {item.translating ? (
                            <Loader2 className="h-4 w-4 animate-spin text-teal-700" aria-hidden="true" />
                          ) : (
                            <Languages className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => speakVocabText(item.term, 'en-US')}
                          aria-label={`Nghe phát âm ${item.term}`}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-teal-700"
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Xóa ${item.term} khỏi khay đánh dấu`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 space-y-2">
                      <div>
                        <label
                          htmlFor={`marked-def-${item.id}`}
                          className="flex items-center justify-between text-[11px] font-semibold text-slate-700"
                        >
                          <span>Nghĩa tiếng Việt (tự dịch — có thể chỉnh)</span>
                          {item.translating && (
                            <span className="text-teal-700">Đang dịch...</span>
                          )}
                        </label>
                        <input
                          id={`marked-def-${item.id}`}
                          type="text"
                          value={item.definition}
                          onChange={(e) =>
                            updateItemField(item.id, 'definition', e.target.value)
                          }
                          placeholder={
                            item.translating
                              ? 'Đang tự động dịch nghĩa...'
                              : 'Nhập nghĩa tiếng Việt...'
                          }
                          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900"
                        />
                      </div>

                      {/* Alternative contextual meanings chips (1-click swap) */}
                      {item.alternatives && item.alternatives.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="text-[10px] font-bold text-slate-500">
                            Nghĩa khác:
                          </span>
                          {item.alternatives.map((alt) => (
                            <button
                              key={alt}
                              type="button"
                              onClick={() =>
                                updateItemField(item.id, 'definition', alt)
                              }
                              className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-teal-50 hover:text-teal-800 hover:ring-teal-300"
                            >
                              {alt}
                            </button>
                          ))}
                        </div>
                      )}

                      {item.example && (
                        <div className="rounded-lg bg-white px-2.5 py-2 text-[11px] ring-1 ring-slate-200/70">
                          <p className="italic text-slate-700">
                            “{item.example}”
                          </p>
                          {item.contextTranslation && (
                            <p className="mt-1 border-t border-slate-100 pt-1 text-slate-600">
                              → {item.contextTranslation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer: Deck Selector & Save All */}
            {markedItems.length > 0 && (
              <div className="space-y-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
                <div>
                  <label
                    htmlFor="marked-target-deck"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Lưu vào bộ Từ vựng:
                  </label>
                  <select
                    id="marked-target-deck"
                    value={targetDeckMode}
                    onChange={(e) => setTargetDeckMode(e.target.value)}
                    className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                  >
                    <option value="__new__">+ Tạo / gộp vào bộ theo tên dưới đây</option>
                    {userDecks.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title} ({d.cardCount} từ)
                      </option>
                    ))}
                  </select>

                  {targetDeckMode === '__new__' && (
                    <input
                      type="text"
                      value={newDeckTitle}
                      onChange={(e) => setNewDeckTitle(e.target.value)}
                      aria-label="Tên bộ từ vựng đích"
                      placeholder="Tên bộ từ vựng..."
                      className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                    />
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => persistItems([])}
                    className="text-xs font-semibold text-slate-500 hover:text-rose-700 hover:underline"
                  >
                    Xóa toàn bộ khay
                  </button>

                  <button
                    type="button"
                    disabled={saving || readyToSaveItems.length === 0}
                    onClick={() => void saveItemsToVocab(readyToSaveItems)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {saving ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      Thêm {readyToSaveItems.length}/{markedItems.length} từ vào Từ vựng
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
