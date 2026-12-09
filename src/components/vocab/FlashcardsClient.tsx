'use client';

import Link from 'next/link';
import { ContextTranslation } from './ContextTranslation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Brain,
  Check,
  ChevronDown,
  Home,
  Layers,
  Lightbulb,
  Moon,
  RotateCcw,
  Settings,
  Shuffle,
  Star,
  Sun,
  Trash2,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  clearFlashcardSession,
  clearLocalDeckModeProgress,
  combineUserAndGuestLocalStores,
  computeFlashcardResumeState,
  getVocabStorageUserKey,
  markLocalDeckResetSynced,
  mergeRemoteAndLocalCardProgress,
  persistVocabCardProgress,
  readFlashcardSession,
  readLocalDeckProgress,
  syncLocalVocabProgressToServer,
  writeFlashcardSession,
} from '@/lib/vocab-session';
import { playVocabSound, speakVocabText } from '@/lib/vocab-speech';
import { FullscreenToggleButton } from '@/components/FullscreenToggleButton';
import {
  buildCardHint,
  shuffleArray,
  splitPartOfSpeechAndPhonetic,
} from '@/lib/vocab-utils';
import type {
  FlashcardStatus,
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
} from '@/lib/vocab-types';

interface FlashcardsClientProps {
  deck: VocabDeck;
  initialCards: VocabCardWithProgress[];
  initialStarredOnly: boolean;
  isLoggedIn: boolean;
  userId?: string | null;
}

interface HistoryEntry {
  cardId: string;
  prevIndex: number;
  prevResult?: 'learning' | 'known';
  appliedResult: 'learning' | 'known';
}

export function FlashcardsClient({
  deck,
  initialCards,
  initialStarredOnly,
  isLoggedIn,
  userId = null,
}: FlashcardsClientProps) {
  const [liveAuth, setLiveAuth] = useState<{
    isLoggedIn: boolean;
    userId: string | null;
  }>({ isLoggedIn, userId });
  const effectiveLoggedIn = isLoggedIn || liveAuth.isLoggedIn;
  const effectiveUserId = userId ?? liveAuth.userId;
  const effectiveCanEdit = Boolean(
    !deck.is_system &&
      effectiveLoggedIn &&
      effectiveUserId &&
      deck.user_id === effectiveUserId
  );
  const userKey = getVocabStorageUserKey(effectiveUserId);
  const initialStarredFlag =
    initialStarredOnly && initialCards.some((c) => c.is_starred);
  const initialResume = useMemo(
    () =>
      computeFlashcardResumeState(initialCards, {
        starredOnly: initialStarredFlag,
      }),
    [initialCards, initialStarredFlag]
  );

  const [cards, setCards] = useState<VocabCardWithProgress[]>(initialCards);
  const [trackProgress, setTrackProgress] = useState(initialResume.trackProgress);
  const [starredOnly, setStarredOnly] = useState(initialStarredFlag);
  const [shuffled, setShuffled] = useState(initialResume.shuffled);
  const [soundEffects, setSoundEffects] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [frontLang, setFrontLang] = useState<'en' | 'vi'>(initialResume.frontLang);
  const [darkStudyTheme, setDarkStudyTheme] = useState(true);
  const [reviewOnlyLearning, setReviewOnlyLearning] = useState(
    initialResume.reviewOnlyLearning
  );

  const [queueIds, setQueueIds] = useState<string[]>(initialResume.queueIds);
  const [currentIndex, setCurrentIndex] = useState(initialResume.currentIndex);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionResults, setSessionResults] = useState<
    Record<string, 'learning' | 'known'>
  >(initialResume.sessionResults);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [showModeMenu, setShowModeMenu] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [syncWarning, setSyncWarning] = useState<string | null>(null);
  const [deletingCardId, setDeletingCardId] = useState<string | null>(null);

  const hasUserActedRef = useRef(false);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);

  const saveSessionSnapshot = useCallback(
    (next: {
      queueIds: string[];
      currentIndex: number;
      shuffled: boolean;
      frontLang: 'en' | 'vi';
      trackProgress: boolean;
      reviewOnlyLearning: boolean;
      starredOnly: boolean;
      sessionResults?: Record<string, 'learning' | 'known'>;
    }) => {
      writeFlashcardSession(userKey, deck.id, next.starredOnly, {
        queueIds: next.queueIds,
        currentIndex: next.currentIndex,
        shuffled: next.shuffled,
        frontLang: next.frontLang,
        trackProgress: next.trackProgress,
        reviewOnlyLearning: next.reviewOnlyLearning,
        ...(next.reviewOnlyLearning && next.sessionResults
          ? { subRoundResults: next.sessionResults }
          : {}),
      });
    },
    [deck.id, userKey]
  );

  // Reconcile on mount with localStorage snapshot (including guest migration & pending retries) + fresh DB progress
  useEffect(() => {
    let cancelled = false;

    const applyMergedState = (
      remoteRows: VocabCardProgress[] | null,
      targetUserKey: string
    ) => {
      if (cancelled || hasUserActedRef.current) return;
      const primaryStore = readLocalDeckProgress(targetUserKey, deck.id);
      const localStore =
        targetUserKey !== 'guest'
          ? combineUserAndGuestLocalStores(
              primaryStore,
              readLocalDeckProgress('guest', deck.id)
            )
          : primaryStore;
      const mergedCards = mergeRemoteAndLocalCardProgress(
        initialCards,
        remoteRows,
        localStore
      );
      const useStarred =
        initialStarredOnly && mergedCards.some((c) => c.is_starred);
      const snapshot =
        readFlashcardSession(targetUserKey, deck.id, useStarred) ??
        (targetUserKey !== 'guest'
          ? readFlashcardSession('guest', deck.id, useStarred)
          : null);
      const resumed = computeFlashcardResumeState(mergedCards, {
        starredOnly: useStarred,
        snapshot,
      });

      setCards(mergedCards);
      setStarredOnly(useStarred);
      setQueueIds(resumed.queueIds);
      setCurrentIndex(resumed.currentIndex);
      setSessionResults(resumed.sessionResults);
      setShuffled(resumed.shuffled);
      setFrontLang(resumed.frontLang);
      setTrackProgress(resumed.trackProgress);
      setReviewOnlyLearning(resumed.reviewOnlyLearning);
    };

    const frame = window.requestAnimationFrame(() => {
      applyMergedState(null, userKey);
    });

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

          const syncRes = await syncLocalVocabProgressToServer(resolvedUid, {
            deckId: deck.id,
            remoteRows,
          });
          if (cancelled) return;
          setSyncWarning(
            syncRes.failed
              ? 'Đã lưu tạm tiến độ trên máy — sẽ tự đồng bộ lại khi kết nối ổn định.'
              : null
          );

          if (syncRes.syncedCount > 0) {
            const freshRes = await fetch(
              `/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}`,
              { cache: 'no-store' }
            );
            const freshData = freshRes.ok
              ? await freshRes.json().catch(() => null)
              : null;
            if (!cancelled && Array.isArray(freshData?.progress)) {
              applyMergedState(
                freshData.progress as VocabCardProgress[],
                resolvedUid
              );
              return;
            }
          }

          applyMergedState(remoteRows, resolvedUid);
        } else {
          applyMergedState(null, 'guest');
        }
      } catch {
        // Keep localStorage state intact when offline/restarting
      }
    };

    void fetchAndSync();

    const handleRetryPending = () => {
      if (document.visibilityState === 'hidden') return;
      if (effectiveUserId) {
        void syncLocalVocabProgressToServer(effectiveUserId, {
          deckId: deck.id,
        }).then((r) => {
          if (!cancelled && !r.failed) setSyncWarning(null);
        });
      }
    };
    window.addEventListener('online', handleRetryPending);
    document.addEventListener('visibilitychange', handleRetryPending);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('online', handleRetryPending);
      document.removeEventListener('visibilitychange', handleRetryPending);
    };
  }, [deck.id, effectiveUserId, initialCards, initialStarredOnly, userKey]);

  const cardMap = useMemo(
    () => new Map(cards.map((c) => [c.id, c])),
    [cards]
  );

  const queueCards = useMemo(
    () =>
      queueIds
        .map((id) => cardMap.get(id))
        .filter((c): c is VocabCardWithProgress => Boolean(c)),
    [queueIds, cardMap]
  );

  const isCompleted = queueCards.length > 0 && currentIndex >= queueCards.length;
  const activeCard = !isCompleted ? queueCards[currentIndex] : null;

  const starredCount = useMemo(
    () => cards.filter((c) => c.is_starred).length,
    [cards]
  );

  const learningCount = useMemo(
    () =>
      queueIds.filter((id) => sessionResults[id] === 'learning').length,
    [queueIds, sessionResults]
  );

  const knownCount = useMemo(
    () => queueIds.filter((id) => sessionResults[id] === 'known').length,
    [queueIds, sessionResults]
  );

  const rebuildQueue = useCallback(
    (opts: {
      nextStarredOnly?: boolean;
      nextShuffled?: boolean;
      onlyCardIds?: string[];
      resetResults?: boolean;
      sourceCards?: VocabCardWithProgress[];
    }) => {
      hasUserActedRef.current = true;
      const workingCards = opts.sourceCards ?? cards;
      const useStarred = opts.nextStarredOnly ?? starredOnly;
      const useShuffle = opts.nextShuffled ?? shuffled;
      const isReviewSubRound = Boolean(opts.onlyCardIds);

      let pool = opts.onlyCardIds
        ? workingCards.filter((c) => opts.onlyCardIds!.includes(c.id))
        : useStarred
        ? workingCards.filter((c) => c.is_starred)
        : workingCards;

      let resolvedStarred = useStarred;
      if (pool.length === 0 && useStarred) {
        pool = workingCards;
        resolvedStarred = false;
        setStarredOnly(false);
      }

      let nextIds: string[];
      let nextIndex = 0;
      let nextResults: Record<string, 'learning' | 'known'>;

      if (opts.resetResults !== false) {
        nextIds = (useShuffle ? shuffleArray(pool) : pool).map((c) => c.id);
        nextIndex = 0;
        nextResults = {};
      } else {
        // Preserve already-marked cards & resume right at remaining unseen cards (e.g. when shuffling mid-deck)
        const baseResults: Record<string, 'learning' | 'known'> = {};
        if (isReviewSubRound) {
          for (const c of pool) {
            if (sessionResults[c.id]) baseResults[c.id] = sessionResults[c.id];
          }
        } else {
          for (const c of pool) {
            if (c.flashcard_status === 'known' || c.flashcard_status === 'learning') {
              baseResults[c.id] = c.flashcard_status;
            }
          }
        }
        nextResults = baseResults;

        if (trackProgress) {
          const answered = pool.filter((c) => Boolean(baseResults[c.id]));
          const unanswered = pool.filter((c) => !baseResults[c.id]);
          const orderedUnanswered = useShuffle ? shuffleArray(unanswered) : unanswered;
          nextIds = [...answered, ...orderedUnanswered].map((c) => c.id);
          nextIndex = answered.length;
        } else {
          nextIds = (useShuffle ? shuffleArray(pool) : pool).map((c) => c.id);
          nextIndex = 0;
        }
      }

      setQueueIds(nextIds);
      setCurrentIndex(nextIndex);
      setIsFlipped(false);
      setShowHint(false);
      setHistory([]);
      setSessionResults(nextResults);
      setReviewOnlyLearning(isReviewSubRound);

      saveSessionSnapshot({
        queueIds: nextIds,
        currentIndex: nextIndex,
        shuffled: useShuffle,
        frontLang,
        trackProgress,
        reviewOnlyLearning: isReviewSubRound,
        starredOnly: resolvedStarred,
        sessionResults: nextResults,
      });
    },
    [
      cards,
      frontLang,
      saveSessionSnapshot,
      sessionResults,
      shuffled,
      starredOnly,
      trackProgress,
    ]
  );

  const persistProgress = useCallback(
    (
      cardId: string,
      patch: { is_starred?: boolean; flashcard_status?: FlashcardStatus }
    ) => {
      void persistVocabCardProgress({
        userKey,
        isLoggedIn: effectiveLoggedIn,
        deckId: deck.id,
        cardId,
        patch,
      }).then(({ ok }) => {
        if (!effectiveLoggedIn) return;
        setSyncWarning(
          ok
            ? null
            : 'Đã lưu tạm tiến độ trên máy — sẽ tự đồng bộ lại khi kết nối ổn định.'
        );
      });
    },
    [deck.id, effectiveLoggedIn, userKey]
  );

  const toggleStar = useCallback(
    (card: VocabCardWithProgress) => {
      hasUserActedRef.current = true;
      const nextStar = !card.is_starred;
      playVocabSound(nextStar ? 'star' : 'unstar', soundEffects);
      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, is_starred: nextStar } : c))
      );
      persistProgress(card.id, { is_starred: nextStar });
    },
    [persistProgress, soundEffects]
  );

  const handleFlipCard = useCallback(() => {
    hasUserActedRef.current = true;
    playVocabSound('flip', soundEffects);
    setIsFlipped((f) => !f);
  }, [soundEffects]);

  const handleDeleteActiveCard = useCallback(async () => {
    if (!effectiveCanEdit || !activeCard || deletingCardId) return;
    if (
      !window.confirm(
        `Xóa vĩnh viễn thẻ "${activeCard.term}" khỏi học phần này?`
      )
    ) {
      return;
    }

    const targetId = activeCard.id;
    hasUserActedRef.current = true;
    setDeletingCardId(targetId);
    setSyncWarning(null);

    try {
      const res = await fetch(
        `/api/vocab/decks/${deck.id}/cards?cardId=${encodeURIComponent(targetId)}`,
        { method: 'DELETE' }
      );
      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        setSyncWarning(payload?.error || 'Không thể xóa thẻ từ này.');
        return;
      }

      const nextQueueIds = queueIds.filter((id) => id !== targetId);
      const nextResults = { ...sessionResults };
      delete nextResults[targetId];
      const nextIndex = Math.min(currentIndex, nextQueueIds.length);

      setCards((prev) => prev.filter((c) => c.id !== targetId));
      setQueueIds(nextQueueIds);
      setSessionResults(nextResults);
      setHistory((prev) => prev.filter((h) => h.cardId !== targetId));
      setCurrentIndex(nextIndex);
      setIsFlipped(false);
      setShowHint(false);

      saveSessionSnapshot({
        queueIds: nextQueueIds,
        currentIndex: nextIndex,
        shuffled,
        frontLang,
        trackProgress,
        reviewOnlyLearning,
        starredOnly,
        sessionResults: nextResults,
      });
    } catch {
      setSyncWarning('Lỗi kết nối khi xóa thẻ từ.');
    } finally {
      setDeletingCardId(null);
    }
  }, [
    activeCard,
    currentIndex,
    deck.id,
    deletingCardId,
    effectiveCanEdit,
    frontLang,
    queueIds,
    reviewOnlyLearning,
    saveSessionSnapshot,
    sessionResults,
    shuffled,
    starredOnly,
    trackProgress,
  ]);

  const handleMarkCard = useCallback(
    (status: 'learning' | 'known') => {
      if (!activeCard) return;
      hasUserActedRef.current = true;
      playVocabSound(status === 'known' ? 'correct' : 'wrong', soundEffects);

      setHistory((prev) => [
        ...prev,
        {
          cardId: activeCard.id,
          prevIndex: currentIndex,
          prevResult: sessionResults[activeCard.id],
          appliedResult: status,
        },
      ]);

      const nextResults: Record<string, 'learning' | 'known'> = {
        ...sessionResults,
        [activeCard.id]: status,
      };
      const nextIndex = currentIndex + 1;

      setSessionResults(nextResults);
      setCards((prev) =>
        prev.map((c) =>
          c.id === activeCard.id ? { ...c, flashcard_status: status } : c
        )
      );
      persistProgress(activeCard.id, { flashcard_status: status });

      setIsFlipped(false);
      setShowHint(false);
      setCurrentIndex(nextIndex);

      saveSessionSnapshot({
        queueIds,
        currentIndex: nextIndex,
        shuffled,
        frontLang,
        trackProgress,
        reviewOnlyLearning,
        starredOnly,
        sessionResults: nextResults,
      });
    },
    [
      activeCard,
      currentIndex,
      frontLang,
      persistProgress,
      queueIds,
      reviewOnlyLearning,
      saveSessionSnapshot,
      sessionResults,
      shuffled,
      soundEffects,
      starredOnly,
      trackProgress,
    ]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    hasUserActedRef.current = true;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));

    const nextResults = { ...sessionResults };
    if (last.prevResult) {
      nextResults[last.cardId] = last.prevResult;
    } else {
      delete nextResults[last.cardId];
    }
    const revertedStatus: FlashcardStatus = last.prevResult ?? 'unseen';

    setSessionResults(nextResults);
    setCards((prev) =>
      prev.map((c) =>
        c.id === last.cardId ? { ...c, flashcard_status: revertedStatus } : c
      )
    );
    persistProgress(last.cardId, { flashcard_status: revertedStatus });
    setCurrentIndex(last.prevIndex);
    setIsFlipped(false);
    setShowHint(false);

    saveSessionSnapshot({
      queueIds,
      currentIndex: last.prevIndex,
      shuffled,
      frontLang,
      trackProgress,
      reviewOnlyLearning,
      starredOnly,
      sessionResults: nextResults,
    });
  }, [
    frontLang,
    history,
    persistProgress,
    queueIds,
    reviewOnlyLearning,
    saveSessionSnapshot,
    sessionResults,
    shuffled,
    starredOnly,
    trackProgress,
  ]);

  const handlePrevNext = useCallback(
    (delta: -1 | 1) => {
      hasUserActedRef.current = true;
      setIsFlipped(false);
      setShowHint(false);
      const nextIdx = Math.max(0, Math.min(queueCards.length - 1, currentIndex + delta));
      setCurrentIndex(nextIdx);
      saveSessionSnapshot({
        queueIds,
        currentIndex: nextIdx,
        shuffled,
        frontLang,
        trackProgress,
        reviewOnlyLearning,
        starredOnly,
        sessionResults,
      });
    },
    [
      currentIndex,
      frontLang,
      queueCards.length,
      queueIds,
      reviewOnlyLearning,
      saveSessionSnapshot,
      sessionResults,
      shuffled,
      starredOnly,
      trackProgress,
    ]
  );

  const handleToggleShuffle = useCallback(() => {
    const nextShuffled = !shuffled;
    setShuffled(nextShuffled);
    rebuildQueue({
      nextShuffled,
      onlyCardIds: reviewOnlyLearning ? queueIds : undefined,
      resetResults: false,
    });
  }, [queueIds, rebuildQueue, reviewOnlyLearning, shuffled]);

  const handleResetAll = useCallback(async () => {
    hasUserActedRef.current = true;
    const resetAt = clearLocalDeckModeProgress(userKey, deck.id, 'flashcards', {
      pendingSync: effectiveLoggedIn,
    });
    clearFlashcardSession(userKey, deck.id);
    if (effectiveLoggedIn) {
      try {
        const res = await fetch(
          `/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}&mode=flashcards`,
          { method: 'DELETE', keepalive: true }
        );
        if (res.ok) {
          markLocalDeckResetSynced(userKey, deck.id, 'flashcards', resetAt);
          setSyncWarning(null);
        }
      } catch {
        setSyncWarning(
          'Đã đặt lại cục bộ — sẽ tự đồng bộ lại khi kết nối ổn định.'
        );
      }
    }
    const resetCards = cards.map((c) => ({
      ...c,
      flashcard_status: 'unseen' as const,
    }));
    setCards(resetCards);
    rebuildQueue({ sourceCards: resetCards, resetResults: true });
    setShowOptionsModal(false);
  }, [cards, deck.id, effectiveLoggedIn, rebuildQueue, userKey]);

  // Close mode switcher dropdown when clicking outside
  useEffect(() => {
    if (!showModeMenu) return;
    function onMouseDown(e: MouseEvent) {
      if (modeMenuRef.current && !modeMenuRef.current.contains(e.target as Node)) {
        setShowModeMenu(false);
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [showModeMenu]);

  // Keyboard shortcuts: Enter = lật thẻ, Space = đánh dấu sao, ArrowLeft/1 = Không biết, ArrowRight/2 = Đã biết
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (showOptionsModal) {
          setShowOptionsModal(false);
          return;
        }
        if (showModeMenu) {
          setShowModeMenu(false);
          return;
        }
      }
      if (showOptionsModal) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Enter') {
        if (tag === 'A') return;
        e.preventDefault();
        if (activeCard) handleFlipCard();
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (activeCard) toggleStar(activeCard);
      } else if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault();
        if (trackProgress) {
          handleMarkCard('learning');
        } else {
          handlePrevNext(-1);
        }
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault();
        if (trackProgress) {
          handleMarkCard('known');
        } else {
          handlePrevNext(1);
        }
      } else if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleUndo();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeCard,
    handleFlipCard,
    handleMarkCard,
    handlePrevNext,
    handleUndo,
    showModeMenu,
    showOptionsModal,
    toggleStar,
    trackProgress,
  ]);

  // Hydrate persisted auto-speak preference after mount
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem('ielts_vocab_auto_speak_v1') === '1') {
          setAutoSpeak(true);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Auto-pronounce English word when advancing to a new card (if Auto-Speak is enabled)
  useEffect(() => {
    if (
      !autoSpeak ||
      !hasUserActedRef.current ||
      isCompleted ||
      !activeCard ||
      frontLang !== 'en'
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      speakVocabText(activeCard.term, 'en-US');
    }, 160);
    return () => window.clearTimeout(timer);
  }, [activeCard, autoSpeak, currentIndex, frontLang, isCompleted]);

  // Play celebratory chime when finishing a Flashcards pass
  const prevCompletedRef = useRef(isCompleted);
  useEffect(() => {
    if (
      !prevCompletedRef.current &&
      isCompleted &&
      hasUserActedRef.current &&
      soundEffects
    ) {
      const timer = window.setTimeout(() => {
        playVocabSound(
          learningCount === 0 ? 'deck_complete' : 'round_complete',
          true
        );
      }, 190);
      prevCompletedRef.current = isCompleted;
      return () => window.clearTimeout(timer);
    }
    prevCompletedRef.current = isCompleted;
  }, [isCompleted, learningCount, soundEffects]);

  // Visual theme tokens (Quizlet Navy Dark OR IELTS Practice Crisp Light)
  const bgPage = darkStudyTheme
    ? 'bg-[#0a092d] text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardSurface = darkStudyTheme
    ? 'bg-[#2e3856] text-white border-[#3f4b70]'
    : 'bg-white text-slate-900 border-slate-200';
  const controlBtn = darkStudyTheme
    ? 'bg-[#282e48] text-slate-200 hover:bg-[#363e5e] border-[#3d466a]'
    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-300';

  const frontText = activeCard
    ? frontLang === 'en'
      ? activeCard.term
      : activeCard.definition
    : '';
  const backText = activeCard
    ? frontLang === 'en'
      ? activeCard.definition
      : activeCard.term
    : '';

  return (
    <div className={`flex min-h-dvh flex-col transition-colors ${bgPage}`}>
      {/* Top Study Navigation Bar (Full-width symmetrical 3-column grid so title is dead-center) */}
      <header
        className={`sticky top-0 z-30 border-b px-4 py-3 sm:px-6 ${
          darkStudyTheme
            ? 'border-white/10 bg-[#0a092d]/95'
            : 'border-slate-200 bg-white/95'
        } backdrop-blur`}
      >
        <div className="flex w-full items-center justify-between gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
          {/* Left Home Button + Mode Switcher Dropdown */}
          <div className="flex items-center gap-1.5 justify-self-start sm:gap-2">
            <Link
              href={effectiveLoggedIn ? '/dashboard' : '/'}
              aria-label="Trở về trang chủ"
              title="Trở về trang chủ"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition sm:px-3 sm:text-sm ${controlBtn}`}
            >
              <Home className="h-4 w-4 text-teal-400" aria-hidden="true" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>

            <div ref={modeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setShowModeMenu((o) => !o)}
                aria-expanded={showModeMenu}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-sm font-bold transition sm:gap-2 sm:px-3 ${
                  darkStudyTheme
                    ? 'text-white hover:bg-white/10'
                    : 'text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Thẻ ghi nhớ</span>
                <ChevronDown className="h-4 w-4 opacity-70" aria-hidden="true" />
              </button>

              {showModeMenu && (
                <div
                  className={`absolute left-0 mt-2 w-56 rounded-xl border p-1.5 shadow-lg ${
                    darkStudyTheme
                      ? 'border-white/15 bg-[#1b213b] text-white'
                      : 'border-slate-200 bg-white text-slate-900'
                  }`}
                >
                  <Link
                    href={`/vocab/${deck.slug}/learn${starredOnly ? '?starred=1' : ''}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      darkStudyTheme ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Brain className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                    Chế độ Học (Learn)
                  </Link>
                  <Link
                    href={`/vocab/${deck.slug}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      darkStudyTheme ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Danh sách thuật ngữ
                  </Link>
                  <Link
                    href="/vocab"
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      darkStudyTheme ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Layers className="h-4 w-4 text-teal-400" aria-hidden="true" />
                    Kho từ vựng
                  </Link>
                  <Link
                    href={effectiveLoggedIn ? '/dashboard' : '/'}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      darkStudyTheme ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Home className="h-4 w-4 text-teal-400" aria-hidden="true" />
                    Về trang chủ
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Center Counter & Title (Dead-center 50% aligned with flashcard below) */}
          <div className="hidden max-w-md justify-self-center text-center sm:block lg:max-w-lg">
            <p className="text-xs font-bold tracking-wide opacity-80">
              {queueCards.length === 0
                ? '0 / 0'
                : `${Math.min(currentIndex + 1, queueCards.length)} / ${queueCards.length}`}
            </p>
            <p className="truncate text-sm font-bold">
              {deck.title}
              {starredOnly ? ' — Từ đã gắn sao' : ''}
            </p>
          </div>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
            <Link
              href={`/vocab/${deck.slug}/learn${starredOnly ? '?starred=1' : ''}`}
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition md:inline-flex ${controlBtn}`}
            >
              <Brain className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              Biến thuật ngữ thành câu hỏi
            </Link>

            <button
              type="button"
              onClick={() => {
                hasUserActedRef.current = true;
                const next = !autoSpeak;
                setAutoSpeak(next);
                try {
                  window.localStorage.setItem(
                    'ielts_vocab_auto_speak_v1',
                    next ? '1' : '0'
                  );
                } catch {}
                if (next && activeCard) {
                  speakVocabText(activeCard.term, 'en-US');
                }
              }}
              aria-pressed={autoSpeak}
              aria-label={
                autoSpeak
                  ? 'Tắt tự động đọc phát âm'
                  : 'Bật tự động đọc phát âm tiếng Anh'
              }
              title={
                autoSpeak
                  ? 'Đang bật Tự động đọc từ (nhấn để tắt)'
                  : 'Bật Tự động đọc phát âm tiếng Anh khi sang thẻ mới'
              }
              className={`rounded-xl border p-2 transition ${
                autoSpeak
                  ? 'border-teal-400 bg-teal-600/30 text-teal-200'
                  : controlBtn
              }`}
            >
              <AudioLines className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                hasUserActedRef.current = true;
                const next = !soundEffects;
                setSoundEffects(next);
                if (next) playVocabSound('star', true);
              }}
              aria-pressed={soundEffects}
              aria-label={
                soundEffects
                  ? 'Tắt hiệu ứng âm thanh'
                  : 'Bật hiệu ứng âm thanh'
              }
              title={
                soundEffects
                  ? 'Hiệu ứng âm thanh đang bật (nhấn để tắt)'
                  : 'Hiệu ứng âm thanh đang tắt (nhấn để bật)'
              }
              className={`rounded-xl border p-2 transition ${
                soundEffects
                  ? 'border-indigo-400 bg-indigo-600/30 text-indigo-200'
                  : controlBtn
              }`}
            >
              {soundEffects ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-70" aria-hidden="true" />
              )}
            </button>

            <FullscreenToggleButton
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            />

            <button
              type="button"
              onClick={() => setDarkStudyTheme((d) => !d)}
              aria-label={
                darkStudyTheme
                  ? 'Chuyển sang giao diện nền sáng'
                  : 'Chuyển sang giao diện tối kiểu Quizlet'
              }
              title={darkStudyTheme ? 'Nền sáng' : 'Nền tối kiểu Quizlet'}
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            >
              {darkStudyTheme ? (
                <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowOptionsModal(true)}
              aria-label="Mở tùy chọn Thẻ ghi nhớ"
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              href={`/vocab/${deck.slug}`}
              aria-label="Đóng và quay về bộ từ"
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Flashcard Stage */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-6 sm:px-6">
        {syncWarning && (
          <div
            role="status"
            className="mb-3 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-center text-xs font-semibold text-amber-300"
          >
            {syncWarning}
          </div>
        )}
        {/* Mobile Title & Progress */}
        <div className="mb-3 text-center sm:hidden">
          <p className="text-xs font-bold opacity-80">
            {Math.min(currentIndex + 1, queueCards.length)} / {queueCards.length}
            {starredOnly ? ' • Từ gắn sao' : ''}
          </p>
          <p className="truncate text-sm font-bold">{deck.title}</p>
        </div>

        {queueCards.length === 0 ? (
          <section
            className={`rounded-2xl border p-6 text-center shadow-lg sm:p-8 ${cardSurface}`}
          >
            <h1 className="text-xl font-extrabold sm:text-2xl">
              {starredOnly
                ? 'Không còn thẻ gắn sao nào để ôn.'
                : 'Bộ từ vựng này hiện chưa còn thẻ nào.'}
            </h1>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {starredOnly && cards.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setStarredOnly(false);
                    rebuildQueue({ nextStarredOnly: false, resetResults: false });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Học toàn bộ bộ từ ({cards.length})
                </button>
              )}
              <Link
                href={`/vocab/${deck.slug}`}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition ${controlBtn}`}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Quay về bộ từ
              </Link>
            </div>
          </section>
        ) : !isCompleted && activeCard ? (
          <>
            {/* Đang học / Đã biết Counters + Live % Progress Bar above card */}
            {trackProgress && (
              <div className="mb-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold sm:text-sm">
                  <div className="flex items-center gap-2 text-amber-500">
                    <span className="inline-flex min-w-7 items-center justify-center rounded-full border border-amber-500/60 bg-amber-500/15 px-2 py-0.5 text-xs">
                      {learningCount}
                    </span>
                    <span>Đang học</span>
                  </div>
                  <span className="text-xs font-semibold opacity-80">
                    {queueCards.length > 0
                      ? `${Math.round((knownCount / queueCards.length) * 100)}% đã biết`
                      : '0%'}
                  </span>
                  <div className="flex items-center gap-2 text-emerald-500">
                    <span>Đã biết</span>
                    <span className="inline-flex min-w-7 items-center justify-center rounded-full border border-emerald-500/60 bg-emerald-500/15 px-2 py-0.5 text-xs">
                      {knownCount}
                    </span>
                  </div>
                </div>
                <div
                  className={`flex h-2 w-full overflow-hidden rounded-full ${
                    darkStudyTheme ? 'bg-slate-700/80' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{
                      width: `${
                        queueCards.length > 0
                          ? (knownCount / queueCards.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                  <div
                    className="h-full bg-amber-400 transition-all duration-300"
                    style={{
                      width: `${
                        queueCards.length > 0
                          ? (learningCount / queueCards.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Main Interactive 3D Flip Flashcard */}
            <div key={`${activeCard.id}-${currentIndex}`} className="flashcard-scene animate-fade-up">
              <div
                className={`flashcard-inner min-h-[340px] sm:min-h-[410px] ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* FRONT FACE */}
                <div
                  className={`flashcard-face absolute inset-0 flex flex-col overflow-hidden rounded-2xl border shadow-lg ${cardSurface}`}
                >
                  <div className="flex items-center justify-between px-5 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint((h) => !h);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        darkStudyTheme
                          ? 'text-slate-200 hover:bg-white/10'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Lightbulb className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      <span>
                        {showHint
                          ? `Gợi ý: ${buildCardHint(backText)}`
                          : 'Hiển thị gợi ý'}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {activeCard.flashcard_status === 'known' && (
                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                          Đã biết
                        </span>
                      )}
                      {activeCard.flashcard_status === 'learning' && (
                        <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                          Đang học
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(activeCard);
                        }}
                        aria-pressed={activeCard.is_starred}
                        aria-label={
                          activeCard.is_starred
                            ? 'Bỏ đánh dấu sao thuật ngữ này'
                            : 'Đánh dấu sao thuật ngữ này'
                        }
                        className={`rounded-lg p-2 transition ${
                          activeCard.is_starred
                            ? 'text-amber-400 animate-star-pop'
                            : darkStudyTheme
                            ? 'text-slate-300 hover:bg-white/10'
                            : 'text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        <Star
                          className={`h-5 w-5 ${
                            activeCard.is_starred ? 'fill-amber-400' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakVocabText(activeCard.term, 'en-US');
                        }}
                        aria-label={`Nghe phát âm ${activeCard.term}`}
                        className={`rounded-lg p-2 transition ${
                          darkStudyTheme
                            ? 'text-slate-200 hover:bg-white/10'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Volume2 className="h-5 w-5" aria-hidden="true" />
                      </button>

                      {effectiveCanEdit && (
                        <button
                          type="button"
                          disabled={deletingCardId === activeCard.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDeleteActiveCard();
                          }}
                          title="Xóa thẻ từ này"
                          aria-label={`Xóa thẻ ${activeCard.term}`}
                          className={`rounded-lg p-2 transition disabled:opacity-50 ${
                            darkStudyTheme
                              ? 'text-slate-300 hover:bg-rose-500/20 hover:text-rose-300'
                              : 'text-slate-400 hover:bg-rose-50 hover:text-rose-700'
                          }`}
                        >
                          <Trash2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleFlipCard}
                    aria-label="Lật thẻ ghi nhớ"
                    className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center focus:outline-none"
                  >
                    <span className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {frontText}
                    </span>
                    {frontLang === 'en' && activeCard.phonetic && (() => {
                      const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(
                        activeCard.phonetic
                      );
                      return (
                        <span className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                          {partOfSpeech && (
                            <span
                              className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                                darkStudyTheme
                                  ? 'bg-indigo-400/20 text-indigo-200 ring-1 ring-indigo-300/30'
                                  : 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                              }`}
                            >
                              {partOfSpeech}
                            </span>
                          )}
                          {ipa && (
                            <span className="font-mono text-sm opacity-80">
                              {ipa}
                            </span>
                          )}
                        </span>
                      );
                    })()}
                  </button>

                  <div
                    className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2.5 text-xs font-semibold ${
                      darkStudyTheme
                        ? 'bg-indigo-300/85 text-slate-950'
                        : 'border-t border-slate-100 bg-teal-50 text-teal-950'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        Enter
                      </kbd>
                      <span>Lật từ</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        Space
                      </kbd>
                      <span>Đánh dấu sao</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        ←
                      </kbd>
                      <span>{trackProgress ? 'Không biết' : 'Thẻ trước'}</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        →
                      </kbd>
                      <span>{trackProgress ? 'Đã biết' : 'Thẻ sau'}</span>
                    </span>
                  </div>
                </div>

                {/* BACK FACE (Rotated 180deg in 3D space) */}
                <div
                  aria-hidden={!isFlipped}
                  className={`flashcard-face flashcard-back absolute inset-0 flex flex-col overflow-hidden rounded-2xl border shadow-lg ${cardSurface}`}
                >
                  <div className="flex items-center justify-between px-5 pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                      {frontLang === 'en' ? 'Định nghĩa' : 'Thuật ngữ Tiếng Anh'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {activeCard.flashcard_status === 'known' && (
                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                          Đã biết
                        </span>
                      )}
                      {activeCard.flashcard_status === 'learning' && (
                        <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                          Đang học
                        </span>
                      )}
                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(activeCard);
                        }}
                        aria-pressed={activeCard.is_starred}
                        aria-label="Đánh dấu sao"
                        className={`rounded-lg p-2 transition ${
                          activeCard.is_starred
                            ? 'text-amber-400 animate-star-pop'
                            : darkStudyTheme
                            ? 'text-slate-300 hover:bg-white/10'
                            : 'text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        <Star
                          className={`h-5 w-5 ${
                            activeCard.is_starred ? 'fill-amber-400' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakVocabText(activeCard.term, 'en-US');
                        }}
                        aria-label={`Nghe phát âm ${activeCard.term}`}
                        className={`rounded-lg p-2 transition ${
                          darkStudyTheme
                            ? 'text-slate-200 hover:bg-white/10'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Volume2 className="h-5 w-5" aria-hidden="true" />
                      </button>

                      {effectiveCanEdit && (
                        <button
                          type="button"
                          tabIndex={isFlipped ? 0 : -1}
                          disabled={deletingCardId === activeCard.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDeleteActiveCard();
                          }}
                          title="Xóa thẻ từ này"
                          aria-label={`Xóa thẻ ${activeCard.term}`}
                          className={`rounded-lg p-2 transition disabled:opacity-50 ${
                            darkStudyTheme
                              ? 'text-slate-300 hover:bg-rose-500/20 hover:text-rose-300'
                              : 'text-slate-400 hover:bg-rose-50 hover:text-rose-700'
                          }`}
                        >
                          <Trash2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={handleFlipCard}
                    aria-label="Lật lại mặt trước"
                    className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center focus:outline-none"
                  >
                    <span className="text-2xl font-bold leading-snug sm:text-3xl">
                      {backText}
                    </span>
                    {frontLang === 'vi' && activeCard.phonetic && (() => {
                      const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(
                        activeCard.phonetic
                      );
                      return (
                        <span className="mt-2 flex flex-wrap items-center justify-center gap-2">
                          {partOfSpeech && (
                            <span
                              className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                                darkStudyTheme
                                  ? 'bg-indigo-400/20 text-indigo-200 ring-1 ring-indigo-300/30'
                                  : 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                              }`}
                            >
                              {partOfSpeech}
                            </span>
                          )}
                          {ipa && (
                            <span className="font-mono text-sm opacity-80">
                              {ipa}
                            </span>
                          )}
                        </span>
                      );
                    })()}
                    {activeCard.example && (
                      <p className="mt-4 max-w-xl text-sm italic leading-relaxed opacity-85">
                        “{activeCard.example}”
                      </p>
                    )}
                  </button>
                  {isFlipped && activeCard.example && (
                    <div className="flex justify-center px-5 pb-4 text-center">
                      <ContextTranslation key={activeCard.id} term={activeCard.term} example={activeCard.example} />
                    </div>
                  )}

                  <div
                    className={`flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2.5 text-xs font-semibold ${
                      darkStudyTheme
                        ? 'bg-emerald-300/85 text-slate-950'
                        : 'border-t border-slate-100 bg-emerald-50 text-emerald-950'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        Enter
                      </kbd>
                      <span>Lật lại</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        Space
                      </kbd>
                      <span>Đánh dấu sao</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        ←
                      </kbd>
                      <span>{trackProgress ? 'Không biết' : 'Thẻ trước'}</span>
                    </span>
                    <span className="opacity-45">•</span>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-slate-400 bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-900">
                        →
                      </kbd>
                      <span>{trackProgress ? 'Đã biết' : 'Thẻ sau'}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Controls Bar (Symmetrical 3-column grid on desktop so X / Check sit dead-center under card) */}
            <div className="mt-5 grid grid-cols-2 items-center gap-y-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-y-0">
              {/* Left: Theo dõi tiến độ pill switch */}
              <div className="order-2 justify-self-start sm:order-1">
                <button
                  type="button"
                  role="switch"
                  aria-checked={trackProgress}
                  onClick={() => {
                    hasUserActedRef.current = true;
                    const nextTrack = !trackProgress;
                    setTrackProgress(nextTrack);
                    saveSessionSnapshot({
                      queueIds,
                      currentIndex,
                      shuffled,
                      frontLang,
                      trackProgress: nextTrack,
                      reviewOnlyLearning,
                      starredOnly,
                      sessionResults,
                    });
                  }}
                  className="inline-flex items-center gap-2.5 text-xs font-bold sm:text-sm"
                >
                  <span
                    className={
                      darkStudyTheme ? 'text-indigo-200' : 'text-slate-700'
                    }
                  >
                    Theo dõi tiến độ
                  </span>
                  <span
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                      trackProgress
                        ? 'bg-indigo-500'
                        : darkStudyTheme
                        ? 'bg-slate-600'
                        : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${
                        trackProgress ? 'translate-x-4.5' : 'translate-x-1'
                      }`}
                    />
                  </span>
                </button>
              </div>

              {/* Center: X / Check OR Prev / Next (Dead-center 50%) */}
              <div className="order-1 col-span-2 flex items-center justify-center gap-3 sm:order-2 sm:col-span-1 sm:justify-self-center">
                {trackProgress ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleMarkCard('learning')}
                      aria-label="Đánh dấu Không biết"
                      title="Không biết (Phím ←)"
                      className={`inline-flex h-12 w-16 items-center justify-center rounded-full border text-amber-500 transition hover:border-amber-500 ${controlBtn}`}
                    >
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMarkCard('known')}
                      aria-label="Đánh dấu Đã biết"
                      title="Đã biết (Phím →)"
                      className={`inline-flex h-12 w-16 items-center justify-center rounded-full border text-emerald-500 transition hover:border-emerald-500 ${controlBtn}`}
                    >
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePrevNext(-1)}
                      disabled={currentIndex === 0}
                      aria-label="Thẻ trước"
                      className={`inline-flex h-12 w-16 items-center justify-center rounded-full border transition disabled:opacity-40 ${controlBtn}`}
                    >
                      <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePrevNext(1)}
                      disabled={currentIndex >= queueCards.length - 1}
                      aria-label="Thẻ tiếp theo"
                      className={`inline-flex h-12 w-16 items-center justify-center rounded-full border transition disabled:opacity-40 ${controlBtn}`}
                    >
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Right: Undo & Shuffle */}
              <div className="order-3 flex items-center gap-2 justify-self-end">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  aria-label="Hoàn tác thẻ vừa đánh dấu"
                  title="Hoàn tác"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition disabled:opacity-35 ${controlBtn}`}
                >
                  <Undo2 className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleShuffle}
                  aria-pressed={shuffled}
                  aria-label="Trộn thẻ"
                  title="Trộn thẻ"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
                    shuffled
                      ? 'border-indigo-400 bg-indigo-600 text-white'
                      : controlBtn
                  }`}
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* End of Flashcard Round Summary */
          <section
            className={`rounded-2xl border p-6 text-center shadow-lg sm:p-8 ${cardSurface}`}
          >
            <h1 className="text-2xl font-extrabold">
              {learningCount === 0
                ? 'Tuyệt vời! Bạn đã nắm vững tất cả thẻ trong lượt này!'
                : 'Hoàn thành lượt lật thẻ! Tiếp tục ôn nhóm từ Đang học nhé!'}
            </h1>

            <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-4">
                <p className="text-xs font-bold uppercase text-emerald-400">
                  Đã biết
                </p>
                <p className="mt-1 text-3xl font-extrabold">{knownCount}</p>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/15 p-4">
                <p className="text-xs font-bold uppercase text-amber-400">
                  Đang học
                </p>
                <p className="mt-1 text-3xl font-extrabold">{learningCount}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {learningCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const missedIds = queueIds.filter(
                      (id) => sessionResults[id] === 'learning'
                    );
                    rebuildQueue({ onlyCardIds: missedIds, resetResults: true });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ôn lại {learningCount} từ Đang học
                </button>
              )}

              <Link
                href={`/vocab/${deck.slug}/learn${starredOnly ? '?starred=1' : ''}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"
              >
                <Brain className="h-4 w-4" aria-hidden="true" />
                Chuyển sang chế độ Học
              </Link>

              <button
                type="button"
                onClick={() => void handleResetAll()}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold ${controlBtn}`}
              >
                Lật lại toàn bộ
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Flashcards Options Modal */}
      {showOptionsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="flashcard-opt-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowOptionsModal(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl animate-modal-in ${
              darkStudyTheme
                ? 'border-white/15 bg-[#1b213b] text-white'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 id="flashcard-opt-title" className="text-xl font-bold">
                Tùy chọn Thẻ ghi nhớ
              </h2>
              <button
                type="button"
                onClick={() => setShowOptionsModal(false)}
                aria-label="Đóng tùy chọn"
                className="rounded-lg p-1.5 opacity-75 hover:opacity-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !shuffled;
                  setShuffled(next);
                  rebuildQueue({ nextShuffled: next, resetResults: false });
                }}
                className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  shuffled
                    ? 'border-indigo-400 bg-indigo-600/30 text-indigo-200'
                    : controlBtn
                }`}
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Trộn thẻ</span>
              </button>

              <button
                type="button"
                disabled={starredCount === 0}
                onClick={() => {
                  const next = !starredOnly;
                  setStarredOnly(next);
                  rebuildQueue({ nextStarredOnly: next, resetResults: false });
                }}
                className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-bold transition disabled:opacity-40 ${
                  starredOnly
                    ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                    : controlBtn
                }`}
              >
                <Star className="h-4 w-4" aria-hidden="true" />
                <span>Gắn sao ({starredCount})</span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEffects((s) => !s)}
                className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  soundEffects
                    ? 'border-indigo-400 bg-indigo-600/30 text-indigo-200'
                    : controlBtn
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Âm thanh</span>
              </button>
            </div>

            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold uppercase opacity-75">
                Mặt trước hiển thị
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    hasUserActedRef.current = true;
                    setFrontLang('en');
                    setIsFlipped(false);
                    saveSessionSnapshot({
                      queueIds,
                      currentIndex,
                      shuffled,
                      frontLang: 'en',
                      trackProgress,
                      reviewOnlyLearning,
                      starredOnly,
                      sessionResults,
                    });
                  }}
                  className={`rounded-xl border py-2.5 text-xs font-bold ${
                    frontLang === 'en'
                      ? 'border-indigo-400 bg-indigo-600 text-white'
                      : controlBtn
                  }`}
                >
                  Tiếng Anh (Thuật ngữ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    hasUserActedRef.current = true;
                    setFrontLang('vi');
                    setIsFlipped(false);
                    saveSessionSnapshot({
                      queueIds,
                      currentIndex,
                      shuffled,
                      frontLang: 'vi',
                      trackProgress,
                      reviewOnlyLearning,
                      starredOnly,
                      sessionResults,
                    });
                  }}
                  className={`rounded-xl border py-2.5 text-xs font-bold ${
                    frontLang === 'vi'
                      ? 'border-indigo-400 bg-indigo-600 text-white'
                      : controlBtn
                  }`}
                >
                  Tiếng Việt (Định nghĩa)
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => void handleResetAll()}
                className="text-xs font-bold text-rose-400 hover:underline"
              >
                Khởi động lại Thẻ ghi nhớ
              </button>
              <button
                type="button"
                onClick={() => setShowOptionsModal(false)}
                className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Xong
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
