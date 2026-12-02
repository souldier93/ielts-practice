'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Brain,
  CheckCircle2,
  CheckSquare,
  Copy,
  Download,
  Folder,
  Layers,
  Loader2,
  Pencil,
  Pin,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import {
  combineUserAndGuestLocalStores,
  getVocabStorageUserKey,
  mergeRemoteAndLocalCardProgress,
  persistVocabCardProgress,
  readLocalDeckProgress,
  syncLocalVocabProgressToServer,
} from '@/lib/vocab-session';
import { speakVocabText } from '@/lib/vocab-speech';
import {
  exportVocabToCsv,
  shuffleArray,
  splitPartOfSpeechAndPhonetic,
} from '@/lib/vocab-utils';
import { VocabImportForm } from './VocabImportForm';
import type {
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
  VocabFolder,
} from '@/lib/vocab-types';

interface VocabDeckDetailClientProps {
  deck: VocabDeck;
  initialCards: VocabCardWithProgress[];
  initialFolders?: VocabFolder[];
  canEdit: boolean;
  isLoggedIn: boolean;
  userId?: string | null;
}

type FilterMode = 'all' | 'starred' | 'learning' | 'known';

export function VocabDeckDetailClient({
  deck,
  initialCards,
  initialFolders = [],
  canEdit,
  isLoggedIn,
  userId = null,
}: VocabDeckDetailClientProps) {
  const router = useRouter();
  const [liveAuth, setLiveAuth] = useState<{
    isLoggedIn: boolean;
    userId: string | null;
  }>({ isLoggedIn, userId });
  const effectiveLoggedIn = isLoggedIn || liveAuth.isLoggedIn;
  const effectiveUserId = userId ?? liveAuth.userId;
  const effectiveCanEdit =
    canEdit ||
    Boolean(
      effectiveLoggedIn &&
        !deck.is_system &&
        effectiveUserId &&
        deck.user_id === effectiveUserId
    );
  const userKey = getVocabStorageUserKey(effectiveUserId);
  const [cards, setCards] = useState<VocabCardWithProgress[]>(initialCards);
  const [folders, setFolders] = useState<VocabFolder[]>(initialFolders);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(
    deck.folder_id ?? null
  );
  const [isPinned, setIsPinned] = useState<boolean>(Boolean(deck.isPinned));
  const [isCompletedManual, setIsCompletedManual] = useState<boolean>(
    Boolean(deck.isCompletedManual)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editTerm, setEditTerm] = useState('');
  const [editDef, setEditDef] = useState('');
  const [editPhonetic, setEditPhonetic] = useState('');
  const [editExample, setEditExample] = useState('');
  const [selectDeleteMode, setSelectDeleteMode] = useState(false);
  const [selectedCardIds, setSelectedCardIds] = useState<Record<string, boolean>>(
    {}
  );
  const [actionError, setActionError] = useState('');
  const [busyAction, setBusyAction] = useState('');
  const [reloadingAfterAdd, setReloadingAfterAdd] = useState(false);
  const [enriching, setEnriching] = useState(false);
  const [enrichProgress, setEnrichProgress] = useState<{
    done: number;
    remaining: number;
  } | null>(null);
  const autoEnrichTriggeredRef = useRef(false);
  const enrichingRef = useRef(false);

  const missingEnrichCount = useMemo(
    () =>
      cards.filter((c) => {
        const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(c.phonetic);
        return !partOfSpeech || !ipa || !c.example.trim();
      }).length,
    [cards]
  );

  const runAutoEnrich = useCallback(async () => {
    if (!effectiveCanEdit || enrichingRef.current) return;
    enrichingRef.current = true;
    setEnriching(true);
    let totalDone = 0;

    try {
      for (let step = 0; step < 30; step++) {
        const res = await fetch(`/api/vocab/decks/${deck.id}/enrich`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ limit: 25 }),
        });
        if (!res.ok) break;
        const data = (await res.json().catch(() => null)) as {
          updatedCards?: Array<{ id: string; phonetic: string; example: string }>;
          enrichedCount?: number;
          remainingCount?: number;
        } | null;
        if (!data) break;

        const updates = Array.isArray(data.updatedCards) ? data.updatedCards : [];
        if (updates.length > 0) {
          const updateMap = new Map(updates.map((u) => [u.id, u]));
          setCards((prev) =>
            prev.map((c) => {
              const hit = updateMap.get(c.id);
              return hit
                ? { ...c, phonetic: hit.phonetic, example: hit.example }
                : c;
            })
          );
          totalDone += updates.length;
        }

        const remaining = Number(data.remainingCount ?? 0);
        setEnrichProgress({ done: totalDone, remaining });

        if (remaining <= 0 || updates.length === 0) {
          break;
        }
      }
    } catch {
      // Keep any cards already enriched; user can retry with button
    } finally {
      enrichingRef.current = false;
      setEnriching(false);
    }
  }, [deck.id, effectiveCanEdit]);

  // Automatically enrich any personal deck cards missing POS, IPA, or example sentence
  useEffect(() => {
    if (!effectiveCanEdit || autoEnrichTriggeredRef.current || missingEnrichCount === 0) {
      return;
    }
    autoEnrichTriggeredRef.current = true;
    const frame = window.requestAnimationFrame(() => {
      void runAutoEnrich();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [effectiveCanEdit, missingEnrichCount, runAutoEnrich]);

  // Reconcile fresh progress on mount (including migrating guest progress & retrying pending local writes)
  useEffect(() => {
    let cancelled = false;
    const apply = (
      remoteRows: VocabCardProgress[] | null,
      targetUserKey: string
    ) => {
      if (cancelled) return;
      const primary = readLocalDeckProgress(targetUserKey, deck.id);
      const localStore =
        targetUserKey !== 'guest'
          ? combineUserAndGuestLocalStores(
              primary,
              readLocalDeckProgress('guest', deck.id)
            )
          : primary;
      setCards(
        mergeRemoteAndLocalCardProgress(initialCards, remoteRows, localStore)
      );
    };

    const frame = window.requestAnimationFrame(() => apply(null, userKey));

    const fetchAndSync = async () => {
      try {
        const res = await fetch(
          `/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}`,
          { cache: 'no-store' }
        );
        if (!res.ok) return;
        const data = await res.json().catch(() => null);
        if (cancelled || !data || !Array.isArray(data.progress)) return;

        const remoteRows = data.progress as VocabCardProgress[];
        if (data.authenticated && data.userId) {
          const resolvedUid = String(data.userId);
          setLiveAuth((prev) =>
            prev.isLoggedIn && prev.userId === resolvedUid
              ? prev
              : { isLoggedIn: true, userId: resolvedUid }
          );
          if (!deck.is_system) {
            void fetch('/api/vocab/folders', { cache: 'no-store' })
              .then((r) => (r.ok ? r.json().catch(() => null) : null))
              .then((fData) => {
                if (!cancelled && Array.isArray(fData?.folders)) {
                  setFolders(fData.folders as VocabFolder[]);
                }
              })
              .catch(() => {});
          }
          const syncRes = await syncLocalVocabProgressToServer(resolvedUid, {
            deckId: deck.id,
            remoteRows,
          });
          if (cancelled) return;

          if (syncRes.syncedCount > 0) {
            const freshRes = await fetch(
              `/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}`,
              { cache: 'no-store' }
            );
            const freshData = freshRes.ok
              ? await freshRes.json().catch(() => null)
              : null;
            if (!cancelled && Array.isArray(freshData?.progress)) {
              apply(freshData.progress as VocabCardProgress[], resolvedUid);
              return;
            }
          }

          apply(remoteRows, resolvedUid);
        } else {
          apply(null, 'guest');
        }
      } catch {
        // Keep local progress visible when offline/restarting
      }
    };

    void fetchAndSync();

    const handleResumeSync = () => {
      if (document.visibilityState === 'hidden') return;
      void fetchAndSync();
    };
    window.addEventListener('online', handleResumeSync);
    document.addEventListener('visibilitychange', handleResumeSync);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('online', handleResumeSync);
      document.removeEventListener('visibilitychange', handleResumeSync);
    };
  }, [deck.id, deck.is_system, initialCards, userKey]);

  const starredCount = cards.filter((c) => c.is_starred).length;
  const knownCount = cards.filter(
    (c) => c.flashcard_status === 'known' || c.learn_status === 'mastered'
  ).length;
  const learningCount = cards.filter(
    (c) => c.flashcard_status === 'learning' || c.learn_status === 'learning'
  ).length;
  const flashcardDoneCount = cards.filter(
    (c) => c.flashcard_status === 'known' || c.flashcard_status === 'learning'
  ).length;
  const learnMasteredCount = cards.filter(
    (c) => c.learn_status === 'mastered'
  ).length;
  const learningOnlyCount = cards.filter(
    (c) =>
      (c.flashcard_status === 'learning' || c.learn_status === 'learning') &&
      c.flashcard_status !== 'known' &&
      c.learn_status !== 'mastered'
  ).length;
  const deckProgressPct =
    cards.length > 0 ? Math.round((knownCount / cards.length) * 100) : 0;
  const deckLearningPct =
    cards.length > 0
      ? Math.min(
          100 - deckProgressPct,
          Math.round((learningOnlyCount / cards.length) * 100)
        )
      : 0;

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cards.filter((card) => {
      if (filterMode === 'starred' && !card.is_starred) return false;
      if (
        filterMode === 'learning' &&
        card.flashcard_status !== 'learning' &&
        card.learn_status !== 'learning'
      ) {
        return false;
      }
      if (
        filterMode === 'known' &&
        card.flashcard_status !== 'known' &&
        card.learn_status !== 'mastered'
      ) {
        return false;
      }
      if (!q) return true;
      return (
        card.term.toLowerCase().includes(q) ||
        card.definition.toLowerCase().includes(q) ||
        card.example.toLowerCase().includes(q)
      );
    });
  }, [cards, filterMode, searchQuery]);

  async function toggleStar(card: VocabCardWithProgress) {
    const nextStar = !card.is_starred;
    setCards((prev) =>
      prev.map((c) => (c.id === card.id ? { ...c, is_starred: nextStar } : c))
    );
    await persistVocabCardProgress({
      userKey,
      isLoggedIn: effectiveLoggedIn,
      deckId: deck.id,
      cardId: card.id,
      patch: { is_starred: nextStar },
    });
  }

  function handleShuffleDisplay() {
    setCards((prev) => shuffleArray(prev));
  }

  function handleExportCsv() {
    const csv = exportVocabToCsv(
      cards.map((c) => ({
        term: c.term,
        definition: c.definition,
        phonetic: c.phonetic,
        example: c.example,
      }))
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${deck.slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCloneDeck() {
    if (!effectiveLoggedIn || busyAction) return;
    setBusyAction('cloning');
    try {
      const res = await fetch('/api/vocab/decks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${deck.title} (Bản sao của tôi)`,
          description: deck.description,
          cards: cards.map((c) => ({
            term: c.term,
            definition: c.definition,
            phonetic: c.phonetic,
            example: c.example,
          })),
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (res.ok && payload?.deck?.slug) {
        router.push(`/vocab/${payload.deck.slug}`);
      }
    } finally {
      setBusyAction('');
    }
  }

  async function handleDeleteDeck() {
    if (!effectiveCanEdit || busyAction) return;
    if (!window.confirm(`Xóa vĩnh viễn bộ từ "${deck.title}" và toàn bộ thẻ bên trong?`)) {
      return;
    }
    setBusyAction('deleting_deck');
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        router.push('/vocab');
        router.refresh();
      } else {
        const payload = await res.json().catch(() => null);
        setActionError(payload?.error || 'Không thể xóa bộ từ vựng.');
      }
    } finally {
      setBusyAction('');
    }
  }

  async function handleTogglePin() {
    if (!effectiveLoggedIn || busyAction) return;
    const nextPinned = !isPinned;
    setIsPinned(nextPinned);
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/preferences`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPinned: nextPinned }),
      });
      if (!res.ok) {
        setIsPinned(!nextPinned);
        const payload = await res.json().catch(() => null);
        setActionError(payload?.error || 'Không thể cập nhật ghim học phần.');
      }
    } catch {
      setIsPinned(!nextPinned);
      setActionError('Lỗi kết nối khi ghim học phần.');
    }
  }

  async function handleToggleComplete() {
    if (!effectiveLoggedIn || busyAction) return;
    const nextDone = !isCompletedManual;
    setIsCompletedManual(nextDone);
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/preferences`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted: nextDone }),
      });
      if (!res.ok) {
        setIsCompletedManual(!nextDone);
        const payload = await res.json().catch(() => null);
        setActionError(
          payload?.error || 'Không thể cập nhật trạng thái hoàn thành.'
        );
      }
    } catch {
      setIsCompletedManual(!nextDone);
      setActionError('Lỗi kết nối khi đánh dấu hoàn thành.');
    }
  }

  async function handleMoveFolder(nextFolderId: string | null) {
    if (!effectiveCanEdit || busyAction) return;
    setBusyAction('moving_folder');
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folderId: nextFolderId }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setActionError(payload?.error || 'Không thể chuyển thư mục cho học phần.');
        return;
      }
      setCurrentFolderId(nextFolderId);
    } catch {
      setActionError('Lỗi kết nối khi cập nhật thư mục.');
    } finally {
      setBusyAction('');
    }
  }

  function startEditingCard(card: VocabCardWithProgress) {
    setEditingCardId(card.id);
    setEditTerm(card.term);
    setEditDef(card.definition);
    setEditPhonetic(card.phonetic);
    setEditExample(card.example);
  }

  async function saveCardEdit(cardId: string) {
    if (!editTerm.trim() || !editDef.trim()) return;
    setBusyAction(`edit-${cardId}`);
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/cards`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId,
          term: editTerm.trim(),
          definition: editDef.trim(),
          phonetic: editPhonetic.trim(),
          example: editExample.trim(),
        }),
      });
      if (res.ok) {
        setCards((prev) =>
          prev.map((c) =>
            c.id === cardId
              ? {
                  ...c,
                  term: editTerm.trim(),
                  definition: editDef.trim(),
                  phonetic: editPhonetic.trim(),
                  example: editExample.trim(),
                }
              : c
          )
        );
        setEditingCardId(null);
      } else {
        const payload = await res.json().catch(() => null);
        setActionError(payload?.error || 'Không thể cập nhật thẻ từ.');
      }
    } finally {
      setBusyAction('');
    }
  }

  async function deleteCard(card: VocabCardWithProgress) {
    if (!effectiveCanEdit || busyAction) return;
    if (!window.confirm(`Xóa vĩnh viễn thẻ "${card.term}" khỏi học phần này?`)) {
      return;
    }
    setBusyAction(`del-${card.id}`);
    setActionError('');
    try {
      const res = await fetch(
        `/api/vocab/decks/${deck.id}/cards?cardId=${encodeURIComponent(card.id)}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        setCards((prev) => prev.filter((c) => c.id !== card.id));
        setSelectedCardIds((prev) => {
          if (!(card.id in prev)) return prev;
          const next = { ...prev };
          delete next[card.id];
          return next;
        });
      } else {
        const payload = await res.json().catch(() => null);
        setActionError(payload?.error || 'Không thể xóa thẻ từ này.');
      }
    } catch {
      setActionError('Lỗi kết nối khi xóa thẻ từ.');
    } finally {
      setBusyAction('');
    }
  }

  const selectedIdsList = useMemo(
    () =>
      Object.entries(selectedCardIds)
        .filter(([, checked]) => checked)
        .map(([id]) => id),
    [selectedCardIds]
  );

  async function handleBulkDeleteCards() {
    if (!effectiveCanEdit || busyAction || selectedIdsList.length === 0) return;
    if (
      !window.confirm(
        `Xóa vĩnh viễn ${selectedIdsList.length} thẻ từ đã chọn khỏi học phần này? Thao tác không thể hoàn tác.`
      )
    ) {
      return;
    }
    setBusyAction('bulk_delete');
    setActionError('');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}/cards`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardIds: selectedIdsList }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setActionError(payload?.error || 'Không thể xóa các thẻ đã chọn.');
        return;
      }
      const deletedSet = new Set(selectedIdsList);
      setCards((prev) => prev.filter((c) => !deletedSet.has(c.id)));
      setSelectedCardIds({});
      setSelectDeleteMode(false);
    } catch {
      setActionError('Lỗi kết nối khi xóa nhiều thẻ từ.');
    } finally {
      setBusyAction('');
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/vocab"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-800 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại kho từ vựng
        </Link>
      </div>

      {/* Deck Overview Header */}
      <section
        className={`rounded-2xl border p-5 shadow-xs transition sm:p-7 ${
          (cards.length > 0 && knownCount >= cards.length) || isCompletedManual
            ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/75 via-white to-teal-50/40'
            : isPinned
            ? 'border-amber-300 bg-gradient-to-br from-amber-50/40 via-white to-white'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-50 px-3 py-0.5 text-xs font-bold text-teal-800">
                {cards.length} thuật ngữ
              </span>
              {isPinned && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-300">
                  <Pin className="h-3 w-3 fill-amber-600 text-amber-700" aria-hidden="true" />
                  Đã ghim
                </span>
              )}
              {((cards.length > 0 && knownCount >= cards.length) ||
                isCompletedManual) && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  {cards.length > 0 && knownCount >= cards.length
                    ? 'Hoàn thành 100%'
                    : 'Đã học xong'}
                </span>
              )}
              {starredCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {starredCount} từ gắn sao
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Đã thuộc/biết: {knownCount}
              </span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {deck.title}
            </h1>
            {deck.description && (
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                {deck.description}
              </p>
            )}

            {/* Synchronized Deck Progress Bar */}
            {cards.length > 0 && (
              <div className="mt-4 max-w-md">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                  <span>
                    Tiến độ bộ từ:{' '}
                    <strong className="text-emerald-700">{deckProgressPct}%</strong>
                  </span>
                  <span>
                    Đã biết {knownCount}/{cards.length}
                    {learningOnlyCount > 0 ? ` • Đang học ${learningOnlyCount}` : ''}
                  </span>
                </div>
                <div className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${deckProgressPct}%` }}
                  />
                  {deckLearningPct > 0 && (
                    <div
                      className="h-full bg-amber-400 transition-all duration-300"
                      style={{ width: `${deckLearningPct}%` }}
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Management Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {effectiveLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => void handleTogglePin()}
                  aria-pressed={isPinned}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition sm:text-sm ${
                    isPinned
                      ? 'border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800'
                  }`}
                >
                  <Pin
                    className={`h-4 w-4 ${
                      isPinned ? 'fill-amber-600 text-amber-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isPinned ? 'Bỏ ghim' : 'Ghim'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleToggleComplete()}
                  disabled={
                    cards.length > 0 &&
                    knownCount >= cards.length &&
                    !isCompletedManual
                  }
                  aria-pressed={
                    (cards.length > 0 && knownCount >= cards.length) ||
                    isCompletedManual
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition disabled:opacity-75 sm:text-sm ${
                    (cards.length > 0 && knownCount >= cards.length) ||
                    isCompletedManual
                      ? 'border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {(cards.length > 0 && knownCount >= cards.length) ||
                    isCompletedManual
                      ? 'Đã học xong'
                      : 'Đánh dấu xong'}
                  </span>
                </button>
              </>
            )}

            {effectiveCanEdit && folders.length > 0 && (
              <label className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-900">
                <Folder className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
                <span className="sr-only">Thư mục của bộ từ này</span>
                <select
                  value={currentFolderId ?? ''}
                  disabled={busyAction === 'moving_folder'}
                  onChange={(e) =>
                    void handleMoveFolder(e.target.value || null)
                  }
                  className="bg-transparent text-xs font-bold text-indigo-950 focus:outline-none"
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

            {effectiveCanEdit && (missingEnrichCount > 0 || enriching) && (
              <button
                type="button"
                onClick={() => void runAutoEnrich()}
                disabled={enriching}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-800 disabled:opacity-75 sm:text-sm"
              >
                {enriching ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {enriching
                    ? `Đang bổ sung (${enrichProgress?.remaining ?? missingEnrichCount} còn lại)...`
                    : `Bổ sung loại từ & ví dụ (${missingEnrichCount})`}
                </span>
              </button>
            )}

            {effectiveCanEdit && (
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 sm:text-sm"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Thêm / Nhập từ file
              </button>
            )}

            {!effectiveCanEdit && effectiveLoggedIn && (
              <button
                type="button"
                onClick={handleCloneDeck}
                disabled={busyAction === 'cloning'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 sm:text-sm"
              >
                {busyAction === 'cloning' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                Nhân bản để thêm từ
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Xuất CSV
            </button>

            {effectiveCanEdit && (
              <button
                type="button"
                onClick={handleDeleteDeck}
                disabled={busyAction === 'deleting_deck'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 sm:text-sm"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Xóa bộ
              </button>
            )}
          </div>
        </div>

        {/* Big Study Mode Launch Cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href={`/vocab/${deck.slug}/flashcards`}
            className="flex items-center gap-3.5 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 transition hover:border-teal-400 hover:bg-teal-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">Thẻ ghi nhớ</p>
              <p className="text-xs text-slate-600">
                {flashcardDoneCount > 0 && flashcardDoneCount < cards.length
                  ? `Tiếp tục từ thẻ ${flashcardDoneCount + 1}/${cards.length}`
                  : flashcardDoneCount === cards.length && cards.length > 0
                  ? `Đã xem ${cards.length}/${cards.length} thẻ • Ôn tiếp`
                  : 'Lật thẻ, gợi ý, trộn thẻ'}
              </p>
            </div>
          </Link>

          <Link
            href={`/vocab/${deck.slug}/learn`}
            className="flex items-center gap-3.5 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 transition hover:border-indigo-400 hover:bg-indigo-50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white">
              <Brain className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">Học (Learn)</p>
              <p className="text-xs text-slate-600">
                {learnMasteredCount > 0 || learningCount > 0
                  ? `Tiếp tục học (${learnMasteredCount}/${cards.length} đã thuộc)`
                  : 'Trắc nghiệm, tự luận, thẻ'}
              </p>
            </div>
          </Link>

          <Link
            href={`/vocab/${deck.slug}/flashcards?starred=1`}
            aria-disabled={starredCount === 0}
            className={`flex items-center gap-3.5 rounded-2xl border p-4 transition ${
              starredCount > 0
                ? 'border-amber-200 bg-amber-50/70 hover:border-amber-400 hover:bg-amber-50'
                : 'pointer-events-none border-slate-200 bg-slate-50 opacity-55'
            }`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
              <Star className="h-5 w-5 fill-white" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Thẻ gắn sao ({starredCount})
              </p>
              <p className="text-xs text-slate-600">Chỉ ôn từ đánh dấu sao</p>
            </div>
          </Link>

          <Link
            href={`/vocab/${deck.slug}/learn?starred=1`}
            aria-disabled={starredCount === 0}
            className={`flex items-center gap-3.5 rounded-2xl border p-4 transition ${
              starredCount > 0
                ? 'border-amber-200 bg-amber-50/70 hover:border-amber-400 hover:bg-amber-50'
                : 'pointer-events-none border-slate-200 bg-slate-50 opacity-55'
            }`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
              <Star className="h-5 w-5 fill-amber-400" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Học từ gắn sao ({starredCount})
              </p>
              <p className="text-xs text-slate-600">Luyện tập chuyên sâu từ khó</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Live Auto-Enrichment / Reloading Banner */}
      {effectiveCanEdit && (enriching || reloadingAfterAdd) && (
        <section
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-white to-teal-50/80 p-4 shadow-xs animate-pop-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-sm font-bold text-indigo-950">
              <Loader2
                className="h-4 w-4 shrink-0 animate-spin text-indigo-700"
                aria-hidden="true"
              />
              <span>
                {reloadingAfterAdd
                  ? 'Đang tải danh sách thẻ từ vừa thêm...'
                  : 'Đang tự động bổ sung loại từ, phiên âm IPA và câu ví dụ ngữ cảnh...'}
              </span>
            </div>
            {!reloadingAfterAdd && (
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-indigo-800 ring-1 ring-indigo-200">
                {cards.length - missingEnrichCount}/{cards.length} thẻ đã đầy đủ
              </span>
            )}
          </div>
          <div className="relative mt-2.5 h-2 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-600 transition-all duration-500"
              style={{
                width: `${
                  cards.length > 0
                    ? Math.max(
                        8,
                        Math.round(
                          ((cards.length - missingEnrichCount) / cards.length) *
                            100
                        )
                      )
                    : 15
                }%`,
              }}
            />
            <div className="animate-shimmer-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
          </div>
        </section>
      )}

      {/* Word List Toolbar: Search, Filter, Shuffle & Bulk Delete */}
      <section className="space-y-4">
        {actionError && (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900"
          >
            <span className="inline-flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
              {actionError}
            </span>
            <button
              type="button"
              onClick={() => setActionError('')}
              aria-label="Đóng thông báo lỗi"
              className="rounded p-1 hover:bg-rose-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', `Tất cả (${cards.length})`],
                ['starred', `Gắn sao (${starredCount})`],
                ['learning', `Đang học (${learningCount})`],
                ['known', `Đã biết (${knownCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilterMode(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filterMode === key
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <label htmlFor="vocab-search-input" className="sr-only">
                Tìm kiếm thuật ngữ trong bộ từ
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="vocab-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm từ vựng hoặc nghĩa..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <button
              type="button"
              onClick={handleShuffleDisplay}
              title="Trộn thứ tự hiển thị danh sách"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <Shuffle className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span className="hidden sm:inline">Trộn danh sách</span>
            </button>

            {effectiveCanEdit && cards.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectDeleteMode((prev) => {
                    if (prev) setSelectedCardIds({});
                    return !prev;
                  });
                }}
                aria-pressed={selectDeleteMode}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  selectDeleteMode
                    ? 'border-rose-300 bg-rose-50 text-rose-800'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50/70 hover:text-rose-800'
                }`}
              >
                <CheckSquare className="h-4 w-4" aria-hidden="true" />
                <span>{selectDeleteMode ? 'Thoát chọn xóa' : 'Chọn xóa nhiều thẻ'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Bulk Delete Action Bar */}
        {effectiveCanEdit && selectDeleteMode && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-rose-950">
              <span>
                Đã chọn{' '}
                <strong className="text-rose-700">{selectedIdsList.length}</strong>{' '}
                thẻ từ
              </span>
              <button
                type="button"
                onClick={() => {
                  const next: Record<string, boolean> = { ...selectedCardIds };
                  for (const c of filteredCards) next[c.id] = true;
                  setSelectedCardIds(next);
                }}
                className="font-bold text-teal-800 underline-offset-2 hover:underline"
              >
                Chọn tất cả đang hiện ({filteredCards.length})
              </button>
              {selectedIdsList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCardIds({})}
                  className="font-semibold text-slate-600 underline-offset-2 hover:underline"
                >
                  Bỏ chọn
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={
                  selectedIdsList.length === 0 || busyAction === 'bulk_delete'
                }
                onClick={() => void handleBulkDeleteCards()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busyAction === 'bulk_delete' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Xóa {selectedIdsList.length} thẻ đã chọn</span>
              </button>
            </div>
          </div>
        )}

        {/* Terms List */}
        {filteredCards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            Không có thuật ngữ nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredCards.map((card) => {
              const isEditing = editingCardId === card.id;

              if (isEditing) {
                return (
                  <div
                    key={card.id}
                    className="rounded-xl border-2 border-teal-500 bg-white p-4 shadow-xs"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`edit-term-${card.id}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Thuật ngữ
                        </label>
                        <input
                          id={`edit-term-${card.id}`}
                          type="text"
                          value={editTerm}
                          onChange={(e) => setEditTerm(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edit-def-${card.id}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Định nghĩa
                        </label>
                        <input
                          id={`edit-def-${card.id}`}
                          type="text"
                          value={editDef}
                          onChange={(e) => setEditDef(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edit-ph-${card.id}`}
                          className="block text-xs font-semibold text-slate-600"
                        >
                          Loại từ & Phiên âm
                        </label>
                        <input
                          id={`edit-ph-${card.id}`}
                          type="text"
                          value={editPhonetic}
                          placeholder="(adj) /spɒnˈteɪ.ni.əs/"
                          onChange={(e) => setEditPhonetic(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs text-slate-800"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edit-ex-${card.id}`}
                          className="block text-xs font-semibold text-slate-600"
                        >
                          Câu ngữ cảnh (ví dụ)
                        </label>
                        <input
                          id={`edit-ex-${card.id}`}
                          type="text"
                          value={editExample}
                          onChange={(e) => setEditExample(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-800"
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingCardId(null)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => void saveCardEdit(card.id)}
                        disabled={busyAction === `edit-${card.id}`}
                        className="rounded-lg bg-teal-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-teal-800"
                      >
                        Lưu thay đổi
                      </button>
                    </div>
                  </div>
                );
              }

              const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(
                card.phonetic
              );

              const isSelectedForDelete = Boolean(selectedCardIds[card.id]);

              return (
                <div
                  key={card.id}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-4 shadow-2xs transition sm:flex-row sm:items-center ${
                    isSelectedForDelete
                      ? 'border-rose-300 bg-rose-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {effectiveCanEdit && selectDeleteMode && (
                    <label className="flex shrink-0 cursor-pointer items-center">
                      <input
                        type="checkbox"
                        checked={isSelectedForDelete}
                        onChange={(e) =>
                          setSelectedCardIds((prev) => ({
                            ...prev,
                            [card.id]: e.target.checked,
                          }))
                        }
                        aria-label={`Chọn xóa thẻ ${card.term}`}
                        className="h-4 w-4 rounded border-slate-300 accent-rose-600"
                      />
                    </label>
                  )}
                  <div className="grid flex-1 gap-3 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-5 sm:border-r sm:border-slate-100 sm:pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-bold text-slate-900">
                          {card.term}
                        </p>
                        {partOfSpeech ? (
                          <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200/80">
                            {partOfSpeech}
                          </span>
                        ) : enriching ? (
                          <span
                            aria-hidden="true"
                            className="skeleton-shimmer inline-block h-4 w-9 rounded-md"
                          />
                        ) : null}
                        {(card.flashcard_status === 'known' ||
                          card.learn_status === 'mastered') && (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                            Đã biết
                          </span>
                        )}
                        {(card.flashcard_status === 'learning' ||
                          card.learn_status === 'learning') &&
                          card.flashcard_status !== 'known' &&
                          card.learn_status !== 'mastered' && (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                              Đang học
                            </span>
                          )}
                      </div>
                      {ipa ? (
                        <p className="mt-0.5 font-mono text-xs text-slate-500">
                          {ipa}
                        </p>
                      ) : enriching ? (
                        <div
                          aria-hidden="true"
                          className="skeleton-shimmer mt-1.5 h-3.5 w-24 rounded-md"
                        />
                      ) : null}
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm font-medium text-slate-800">
                        {card.definition}
                      </p>
                      {card.example ? (
                        <p className="mt-1.5 text-xs italic leading-relaxed text-slate-600">
                          <span className="not-italic font-semibold text-teal-800">
                            Ví dụ:{' '}
                          </span>
                          “{card.example}”
                        </p>
                      ) : enriching ? (
                        <div
                          aria-hidden="true"
                          className="skeleton-shimmer mt-2 h-3.5 w-4/5 rounded-md"
                        />
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end gap-1.5 border-t border-slate-100 pt-2.5 sm:border-t-0 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => void toggleStar(card)}
                      aria-pressed={card.is_starred}
                      aria-label={
                        card.is_starred
                          ? `Bỏ gắn sao từ ${card.term}`
                          : `Gắn sao từ ${card.term}`
                      }
                      className={`rounded-lg p-2 transition ${
                        card.is_starred
                          ? 'bg-amber-50 text-amber-500 ring-1 ring-amber-200'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-amber-500'
                      }`}
                    >
                      <Star
                        className={`h-4 w-4 ${card.is_starred ? 'fill-amber-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => speakVocabText(card.term, 'en-US')}
                      aria-label={`Nghe phát âm ${card.term}`}
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-teal-700"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {effectiveCanEdit && (
                      <>
                        <button
                          type="button"
                          onClick={() => startEditingCard(card)}
                          title="Sửa thẻ từ"
                          aria-label={`Sửa thẻ ${card.term}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteCard(card)}
                          disabled={busyAction === `del-${card.id}`}
                          title="Xóa thẻ từ này"
                          aria-label={`Xóa thẻ ${card.term}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                        >
                          {busyAction === `del-${card.id}` ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {showAddModal && (
        <VocabImportForm
          mode="add_to_deck"
          deckId={deck.id}
          deckTitle={deck.title}
          onCancel={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            setReloadingAfterAdd(true);
            router.refresh();
            // Force reload fresh cards immediately
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
