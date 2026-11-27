'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  Copy,
  Download,
  Layers,
  Loader2,
  Pencil,
  Search,
  Shuffle,
  Star,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  getVocabStorageUserKey,
  mergeRemoteAndLocalCardProgress,
  readLocalDeckProgress,
  writeLocalCardProgressPatch,
} from '@/lib/vocab-session';
import { speakVocabText } from '@/lib/vocab-speech';
import { exportVocabToCsv, shuffleArray } from '@/lib/vocab-utils';
import { VocabImportForm } from './VocabImportForm';
import type {
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
} from '@/lib/vocab-types';

interface VocabDeckDetailClientProps {
  deck: VocabDeck;
  initialCards: VocabCardWithProgress[];
  canEdit: boolean;
  isLoggedIn: boolean;
  userId?: string | null;
}

type FilterMode = 'all' | 'starred' | 'learning' | 'known';

export function VocabDeckDetailClient({
  deck,
  initialCards,
  canEdit,
  isLoggedIn,
  userId = null,
}: VocabDeckDetailClientProps) {
  const router = useRouter();
  const userKey = getVocabStorageUserKey(userId);
  const [cards, setCards] = useState<VocabCardWithProgress[]>(initialCards);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editTerm, setEditTerm] = useState('');
  const [editDef, setEditDef] = useState('');
  const [editPhonetic, setEditPhonetic] = useState('');
  const [editExample, setEditExample] = useState('');
  const [busyAction, setBusyAction] = useState('');

  // Reconcile fresh progress on mount so navigating back from Flashcards/Learn never shows stale counts
  useEffect(() => {
    let cancelled = false;
    const apply = (remoteRows: VocabCardProgress[] | null) => {
      if (cancelled) return;
      const localStore = readLocalDeckProgress(userKey, deck.id);
      setCards(mergeRemoteAndLocalCardProgress(initialCards, remoteRows, localStore));
    };

    const frame = window.requestAnimationFrame(() => apply(null));
    if (isLoggedIn) {
      void fetch(`/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}`, {
        cache: 'no-store',
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.progress)) {
            apply(data.progress as VocabCardProgress[]);
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [deck.id, initialCards, isLoggedIn, userKey]);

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
    writeLocalCardProgressPatch(userKey, deck.id, card.id, {
      is_starred: nextStar,
    });

    if (isLoggedIn) {
      await fetch('/api/vocab/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          cardId: card.id,
          deckId: deck.id,
          is_starred: nextStar,
        }),
      }).catch(() => {});
    }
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
    if (!isLoggedIn || busyAction) return;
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
    if (!canEdit || busyAction) return;
    if (!window.confirm(`Xóa vĩnh viễn bộ từ "${deck.title}" và toàn bộ thẻ bên trong?`)) {
      return;
    }
    setBusyAction('deleting_deck');
    try {
      const res = await fetch(`/api/vocab/decks/${deck.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        router.push('/vocab');
        router.refresh();
      }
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
      }
    } finally {
      setBusyAction('');
    }
  }

  async function deleteCard(cardId: string) {
    setBusyAction(`del-${cardId}`);
    try {
      const res = await fetch(
        `/api/vocab/decks/${deck.id}/cards?cardId=${encodeURIComponent(cardId)}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        setCards((prev) => prev.filter((c) => c.id !== cardId));
      }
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
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-50 px-3 py-0.5 text-xs font-bold text-teal-800">
                {cards.length} thuật ngữ
              </span>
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
            {canEdit && (
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 sm:text-sm"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Thêm / Nhập từ file
              </button>
            )}

            {!canEdit && isLoggedIn && (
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

            {canEdit && (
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

      {/* Word List Toolbar: Search, Filter & Shuffle */}
      <section className="space-y-4">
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

          <div className="flex items-center gap-2">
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
          </div>
        </div>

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
                          Phiên âm
                        </label>
                        <input
                          id={`edit-ph-${card.id}`}
                          type="text"
                          value={editPhonetic}
                          onChange={(e) => setEditPhonetic(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs text-slate-800"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edit-ex-${card.id}`}
                          className="block text-xs font-semibold text-slate-600"
                        >
                          Ví dụ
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

              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs sm:flex-row sm:items-center"
                >
                  <div className="grid flex-1 gap-3 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-5 sm:border-r sm:border-slate-100 sm:pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-bold text-slate-900">
                          {card.term}
                        </p>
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
                      {card.phonetic && (
                        <p className="font-mono text-xs text-slate-500">
                          {card.phonetic}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm font-medium text-slate-800">
                        {card.definition}
                      </p>
                      {card.example && (
                        <p className="mt-1 text-xs italic text-slate-500">
                          “{card.example}”
                        </p>
                      )}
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

                    {canEdit && (
                      <>
                        <button
                          type="button"
                          onClick={() => startEditingCard(card)}
                          aria-label={`Sửa thẻ ${card.term}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteCard(card.id)}
                          disabled={busyAction === `del-${card.id}`}
                          aria-label={`Xóa thẻ ${card.term}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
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
            router.refresh();
            // Force reload fresh cards immediately
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
