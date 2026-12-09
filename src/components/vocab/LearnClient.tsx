'use client';

import Link from 'next/link';
import { ContextTranslation } from './ContextTranslation';
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  AudioLines,
  Brain,
  Check,
  ChevronDown,
  Home,
  Layers,
  ListChecks,
  Moon,
  PenLine,
  RotateCcw,
  Settings,
  Shuffle,
  Star,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  clearLearnSession,
  clearLocalDeckModeProgress,
  combineUserAndGuestLocalStores,
  computeLearnResumeState,
  getVocabStorageUserKey,
  markLocalDeckResetSynced,
  mergeRemoteAndLocalCardProgress,
  persistVocabCardProgress,
  readLearnSession,
  readLocalDeckProgress,
  syncLocalVocabProgressToServer,
  writeLearnSession,
  type LearnRoundOutcome,
} from '@/lib/vocab-session';
import { playVocabSound, speakVocabText } from '@/lib/vocab-speech';
import { FullscreenToggleButton } from '@/components/FullscreenToggleButton';
import {
  buildMultipleChoiceOptions,
  computeLearnProgressSegments,
  isWrittenVocabAnswerCorrect,
  pickAnswerLanguage,
  pickQuestionKind,
  selectNextLearnRound,
  splitPartOfSpeechAndPhonetic,
} from '@/lib/vocab-utils';
import type {
  LearnOptions,
  LearnStatus,
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeck,
} from '@/lib/vocab-types';

interface LearnClientProps {
  deck: VocabDeck;
  initialCards: VocabCardWithProgress[];
  initialStarredOnly: boolean;
  isLoggedIn: boolean;
  userId?: string | null;
}

export function LearnClient({
  deck,
  initialCards,
  initialStarredOnly,
  isLoggedIn,
  userId = null,
}: LearnClientProps) {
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
  const initialResume = useMemo(
    () =>
      computeLearnResumeState(initialCards, {
        initialStarredOnly,
      }),
    [initialCards, initialStarredOnly]
  );

  const [cards, setCards] = useState<VocabCardWithProgress[]>(initialCards);
  const [darkStudyTheme, setDarkStudyTheme] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [options, setOptions] = useState<LearnOptions>(initialResume.options);

  // Draft state inside "Tùy chọn" modal before clicking "Lưu"
  const [draftOptions, setDraftOptions] = useState<LearnOptions>(
    initialResume.options
  );
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [showModeMenu, setShowModeMenu] = useState(false);
  const [syncWarning, setSyncWarning] = useState<string | null>(null);
  const [deletingCardId, setDeletingCardId] = useState<string | null>(null);
  const modeMenuRef = useRef<HTMLDivElement | null>(null);

  // Round session state
  const [roundCardIds, setRoundCardIds] = useState<string[]>(
    initialResume.roundCardIds
  );
  const [stepIndex, setStepIndex] = useState(initialResume.stepIndex);
  const [roundNumber, setRoundNumber] = useState(initialResume.roundNumber);
  const [phase, setPhase] = useState<'question' | 'checkpoint'>(
    initialResume.phase
  );
  const [roundOutcomes, setRoundOutcomes] = useState<LearnRoundOutcome[]>(
    initialResume.roundOutcomes
  );

  // Per-question UI interaction state
  const [cardRevealed, setCardRevealed] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [writtenInput, setWrittenInput] = useState('');
  const [answerFeedback, setAnswerFeedback] = useState<
    null | { correct: boolean; expectedText: string; canOverride?: boolean }
  >(null);

  const hasUserActedRef = useRef(false);

  const saveLearnSnapshot = useCallback(
    (next: {
      roundCardIds: string[];
      stepIndex: number;
      roundNumber: number;
      phase: 'question' | 'checkpoint';
      roundOutcomes: LearnRoundOutcome[];
      options: LearnOptions;
    }) => {
      writeLearnSession(userKey, deck.id, initialStarredOnly, next);
    },
    [deck.id, initialStarredOnly, userKey]
  );

  // Reconcile on mount with localStorage mid-round snapshot (including guest migration & pending retries) + fresh DB progress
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
      const snapshot =
        readLearnSession(targetUserKey, deck.id, initialStarredOnly) ??
        (targetUserKey !== 'guest'
          ? readLearnSession('guest', deck.id, initialStarredOnly)
          : null);
      const resumed = computeLearnResumeState(mergedCards, {
        initialStarredOnly,
        snapshot,
      });

      setCards(mergedCards);
      setOptions(resumed.options);
      setDraftOptions(resumed.options);
      setRoundCardIds(resumed.roundCardIds);
      setStepIndex(resumed.stepIndex);
      setRoundNumber(resumed.roundNumber);
      setPhase(resumed.phase);
      setRoundOutcomes(resumed.roundOutcomes);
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

  const eligiblePool = useMemo(
    () =>
      options.starredOnly ? cards.filter((c) => c.is_starred) : cards,
    [cards, options.starredOnly]
  );

  const starredCount = useMemo(
    () => cards.filter((c) => c.is_starred).length,
    [cards]
  );

  const masteredCount = useMemo(
    () => eligiblePool.filter((c) => c.learn_status === 'mastered').length,
    [eligiblePool]
  );

  const learningCount = useMemo(
    () => eligiblePool.filter((c) => c.learn_status === 'learning').length,
    [eligiblePool]
  );

  const totalPoolCount = eligiblePool.length;
  const overallPercent =
    totalPoolCount > 0 ? Math.round((masteredCount / totalPoolCount) * 100) : 0;
  const learningPercent =
    totalPoolCount > 0
      ? Math.min(
          100 - overallPercent,
          Math.round((learningCount / totalPoolCount) * 100)
        )
      : 0;

  const activeCard =
    phase === 'question' ? cardMap.get(roundCardIds[stepIndex]) ?? null : null;

  const questionKind = useMemo(
    () => pickQuestionKind(options, stepIndex, cards.length),
    [options, stepIndex, cards.length]
  );

  const answerLang = useMemo(
    () => pickAnswerLanguage(options, stepIndex),
    [options, stepIndex]
  );

  const mcChoices = useMemo(() => {
    if (!activeCard || questionKind !== 'multiple_choice') return [];
    return buildMultipleChoiceOptions(activeCard, cards, answerLang, roundNumber);
  }, [activeCard, answerLang, cards, questionKind, roundNumber]);

  const persistProgress = useCallback(
    (
      cardId: string,
      patch: {
        is_starred?: boolean;
        learn_status?: LearnStatus;
        incrementCorrect?: boolean;
        incrementWrong?: boolean;
      },
      localCounts?: { correct_count?: number; wrong_count?: number }
    ) => {
      void persistVocabCardProgress({
        userKey,
        isLoggedIn: effectiveLoggedIn,
        deckId: deck.id,
        cardId,
        patch,
        localCounts,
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
      playVocabSound(nextStar ? 'star' : 'unstar', options.soundEffects);
      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, is_starred: nextStar } : c))
      );
      persistProgress(card.id, { is_starred: nextStar });
    },
    [options.soundEffects, persistProgress]
  );

  const toggleFlashcardReveal = useCallback(() => {
    hasUserActedRef.current = true;
    playVocabSound('flip', options.soundEffects);
    setCardRevealed((r) => !r);
  }, [options.soundEffects]);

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

      const nextCards = cards.filter((c) => c.id !== targetId);
      const nextRoundIds = roundCardIds.filter((id) => id !== targetId);
      const nextOutcomes = roundOutcomes.filter((o) => o.cardId !== targetId);

      setCards(nextCards);
      setCardRevealed(false);
      setSelectedChoiceId(null);
      setWrittenInput('');
      setAnswerFeedback(null);

      if (nextRoundIds.length === 0 || stepIndex >= nextRoundIds.length) {
        // Either finish current round at checkpoint or select next round if no outcomes yet
        if (nextOutcomes.length > 0) {
          setRoundCardIds(nextRoundIds);
          setRoundOutcomes(nextOutcomes);
          setStepIndex(0);
          setPhase('checkpoint');
          saveLearnSnapshot({
            roundCardIds: nextRoundIds,
            stepIndex: 0,
            roundNumber,
            phase: 'checkpoint',
            roundOutcomes: nextOutcomes,
            options,
          });
        } else {
          const freshRound = selectNextLearnRound(nextCards, {
            starredOnly: options.starredOnly,
            shuffle: options.shuffle,
            roundSize: options.roundSize,
          }).map((c) => c.id);
          const nextPhase: 'question' | 'checkpoint' =
            freshRound.length > 0 ? 'question' : 'checkpoint';
          setRoundCardIds(freshRound);
          setRoundOutcomes([]);
          setStepIndex(0);
          setPhase(nextPhase);
          saveLearnSnapshot({
            roundCardIds: freshRound,
            stepIndex: 0,
            roundNumber,
            phase: nextPhase,
            roundOutcomes: [],
            options,
          });
        }
      } else {
        setRoundCardIds(nextRoundIds);
        setRoundOutcomes(nextOutcomes);
        saveLearnSnapshot({
          roundCardIds: nextRoundIds,
          stepIndex,
          roundNumber,
          phase: 'question',
          roundOutcomes: nextOutcomes,
          options,
        });
      }
    } catch {
      setSyncWarning('Lỗi kết nối khi xóa thẻ từ.');
    } finally {
      setDeletingCardId(null);
    }
  }, [
    activeCard,
    cards,
    deck.id,
    deletingCardId,
    effectiveCanEdit,
    options,
    roundCardIds,
    roundNumber,
    roundOutcomes,
    saveLearnSnapshot,
    stepIndex,
  ]);

  const resetQuestionInputs = useCallback(() => {
    setCardRevealed(false);
    setSelectedChoiceId(null);
    setWrittenInput('');
    setAnswerFeedback(null);
  }, []);

  const advanceQuestion = useCallback(() => {
    hasUserActedRef.current = true;
    resetQuestionInputs();
    const nextPhase =
      stepIndex + 1 >= roundCardIds.length ? 'checkpoint' : 'question';
    const nextStep =
      nextPhase === 'checkpoint' ? stepIndex : stepIndex + 1;
    if (nextPhase === 'checkpoint') {
      setPhase('checkpoint');
    } else {
      setStepIndex(nextStep);
    }
    saveLearnSnapshot({
      roundCardIds,
      stepIndex: nextStep,
      roundNumber,
      phase: nextPhase,
      roundOutcomes,
      options,
    });
  }, [
    options,
    resetQuestionInputs,
    roundCardIds,
    roundNumber,
    roundOutcomes,
    saveLearnSnapshot,
    stepIndex,
  ]);

  const recordAnswerOutcome = useCallback(
    (card: VocabCardWithProgress, correct: boolean, autoAdvance: boolean) => {
      hasUserActedRef.current = true;
      playVocabSound(correct ? 'correct' : 'wrong', options.soundEffects);

      const nextStatus: LearnStatus = correct ? 'mastered' : 'learning';
      const nextCorrectCount = card.correct_count + (correct ? 1 : 0);
      const nextWrongCount = card.wrong_count + (correct ? 0 : 1);

      setCards((prev) =>
        prev.map((c) =>
          c.id === card.id
            ? {
                ...c,
                learn_status: nextStatus,
                correct_count: nextCorrectCount,
                wrong_count: nextWrongCount,
              }
            : c
        )
      );

      persistProgress(
        card.id,
        {
          learn_status: nextStatus,
          incrementCorrect: correct,
          incrementWrong: !correct,
        },
        {
          correct_count: nextCorrectCount,
          wrong_count: nextWrongCount,
        }
      );

      const nextOutcomes: LearnRoundOutcome[] = [
        ...roundOutcomes,
        { cardId: card.id, correct },
      ];
      setRoundOutcomes(nextOutcomes);

      const nextPhase =
        stepIndex + 1 >= roundCardIds.length ? 'checkpoint' : 'question';
      const nextStep =
        nextPhase === 'checkpoint' ? stepIndex : stepIndex + 1;

      // Save resumed pointer at the NEXT card right away so leaving even before clicking "Tiếp tục" never repeats this card
      saveLearnSnapshot({
        roundCardIds,
        stepIndex: nextStep,
        roundNumber,
        phase: nextPhase,
        roundOutcomes: nextOutcomes,
        options,
      });

      if (autoAdvance) {
        resetQuestionInputs();
        if (nextPhase === 'checkpoint') {
          setPhase('checkpoint');
        } else {
          setStepIndex(nextStep);
        }
      }
    },
    [
      options,
      persistProgress,
      resetQuestionInputs,
      roundCardIds,
      roundNumber,
      roundOutcomes,
      saveLearnSnapshot,
      stepIndex,
    ]
  );

  const handleSelectMultipleChoice = useCallback(
    (choice: { cardId: string; label: string; isCorrect: boolean }) => {
      if (!activeCard || answerFeedback) return;
      setSelectedChoiceId(choice.cardId);
      const expectedText =
        answerLang === 'en' ? activeCard.term : activeCard.definition;
      setAnswerFeedback({ correct: choice.isCorrect, expectedText });
      recordAnswerOutcome(activeCard, choice.isCorrect, false);
    },
    [activeCard, answerFeedback, answerLang, recordAnswerOutcome]
  );

  const handleWrittenSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      if (!activeCard || answerFeedback) return;
      const expectedText =
        answerLang === 'en' ? activeCard.term : activeCard.definition;
      const correct = isWrittenVocabAnswerCorrect(writtenInput, expectedText);
      setAnswerFeedback({
        correct,
        expectedText,
        canOverride: !correct && writtenInput.trim().length > 0,
      });
      recordAnswerOutcome(activeCard, correct, false);
    },
    [activeCard, answerFeedback, answerLang, recordAnswerOutcome, writtenInput]
  );

  const handleSkipDontKnow = useCallback(() => {
    if (!activeCard || answerFeedback) return;
    const expectedText =
      answerLang === 'en' ? activeCard.term : activeCard.definition;
    setAnswerFeedback({ correct: false, expectedText, canOverride: false });
    recordAnswerOutcome(activeCard, false, false);
  }, [activeCard, answerFeedback, answerLang, recordAnswerOutcome]);

  const handleOverrideCorrect = useCallback(() => {
    if (!activeCard) return;
    hasUserActedRef.current = true;
    const nextCorrectCount = activeCard.correct_count + 1;
    setCards((prev) =>
      prev.map((c) =>
        c.id === activeCard.id
          ? { ...c, learn_status: 'mastered', correct_count: nextCorrectCount }
          : c
      )
    );
    const updatedOutcomes = roundOutcomes.map((o, idx) =>
      idx === roundOutcomes.length - 1 ? { ...o, correct: true } : o
    );
    setRoundOutcomes(updatedOutcomes);
    persistProgress(
      activeCard.id,
      {
        learn_status: 'mastered',
        incrementCorrect: true,
      },
      { correct_count: nextCorrectCount }
    );

    resetQuestionInputs();
    const nextPhase =
      stepIndex + 1 >= roundCardIds.length ? 'checkpoint' : 'question';
    const nextStep =
      nextPhase === 'checkpoint' ? stepIndex : stepIndex + 1;
    if (nextPhase === 'checkpoint') {
      setPhase('checkpoint');
    } else {
      setStepIndex(nextStep);
    }
    saveLearnSnapshot({
      roundCardIds,
      stepIndex: nextStep,
      roundNumber,
      phase: nextPhase,
      roundOutcomes: updatedOutcomes,
      options,
    });
  }, [
    activeCard,
    options,
    persistProgress,
    resetQuestionInputs,
    roundCardIds,
    roundNumber,
    roundOutcomes,
    saveLearnSnapshot,
    stepIndex,
  ]);

  const startNextRound = useCallback(
    (sourceCards?: VocabCardWithProgress[], overrideOpts?: LearnOptions) => {
      hasUserActedRef.current = true;
      const targetCards = sourceCards ?? cards;
      const activeOpts = overrideOpts ?? options;
      const nextRound = selectNextLearnRound(targetCards, {
        shuffle: activeOpts.shuffle,
        starredOnly: activeOpts.starredOnly,
        roundSize: activeOpts.roundSize,
      });
      const nextRoundIds = nextRound.map((c) => c.id);
      const nextPhase = nextRoundIds.length > 0 ? 'question' : 'checkpoint';
      const nextRoundNum = roundNumber + 1;

      resetQuestionInputs();
      setRoundOutcomes([]);
      setStepIndex(0);
      setRoundNumber(nextRoundNum);
      setRoundCardIds(nextRoundIds);
      setPhase(nextPhase);

      saveLearnSnapshot({
        roundCardIds: nextRoundIds,
        stepIndex: 0,
        roundNumber: nextRoundNum,
        phase: nextPhase,
        roundOutcomes: [],
        options: activeOpts,
      });
    },
    [cards, options, resetQuestionInputs, roundNumber, saveLearnSnapshot]
  );

  const handleRestartLearn = useCallback(async () => {
    hasUserActedRef.current = true;
    const resetAt = clearLocalDeckModeProgress(userKey, deck.id, 'learn', {
      pendingSync: effectiveLoggedIn,
    });
    clearLearnSession(userKey, deck.id);
    if (effectiveLoggedIn) {
      try {
        const res = await fetch(
          `/api/vocab/progress?deckId=${encodeURIComponent(deck.id)}&mode=learn`,
          { method: 'DELETE', keepalive: true }
        );
        if (res.ok) {
          markLocalDeckResetSynced(userKey, deck.id, 'learn', resetAt);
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
      learn_status: 'unseen' as const,
    }));
    setCards(resetCards);
    setShowOptionsModal(false);
    startNextRound(resetCards, options);
  }, [cards, deck.id, effectiveLoggedIn, options, startNextRound, userKey]);

  function openOptions() {
    setDraftOptions(options);
    setShowOptionsModal(true);
  }

  function saveOptions() {
    const safeOpts: LearnOptions = {
      ...draftOptions,
      starredOnly: draftOptions.starredOnly && starredCount > 0,
    };
    setOptions(safeOpts);
    setShowOptionsModal(false);
    startNextRound(cards, safeOpts);
  }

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

  // Keyboard shortcuts: Enter = lật từ / tiếp tục, Space = đánh dấu sao, ArrowLeft = Không biết, ArrowRight = Đã biết, MC 1-4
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

      if (phase === 'checkpoint') {
        if (
          e.key === 'Shift' ||
          e.key === 'Control' ||
          e.key === 'Alt' ||
          e.key === 'Meta'
        ) {
          return;
        }
        if (masteredCount < totalPoolCount) {
          e.preventDefault();
          startNextRound();
        }
        return;
      }

      if (e.code === 'Space') {
        if (activeCard) {
          e.preventDefault();
          toggleStar(activeCard);
        }
        return;
      }

      if (answerFeedback) {
        if (e.key === 'Enter') {
          if (tag === 'A') return;
          e.preventDefault();
          advanceQuestion();
        }
        return;
      }

      if (questionKind === 'flashcard') {
        if (e.key === 'Enter') {
          if (tag === 'A') return;
          e.preventDefault();
          toggleFlashcardReveal();
        } else if (e.key === 'ArrowLeft' && activeCard) {
          e.preventDefault();
          recordAnswerOutcome(activeCard, false, true);
        } else if (e.key === 'ArrowRight' && activeCard) {
          e.preventDefault();
          recordAnswerOutcome(activeCard, true, true);
        }
      } else if (questionKind === 'multiple_choice') {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < mcChoices.length) {
          e.preventDefault();
          handleSelectMultipleChoice(mcChoices[idx]);
        }
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeCard,
    advanceQuestion,
    answerFeedback,
    handleSelectMultipleChoice,
    masteredCount,
    mcChoices,
    phase,
    questionKind,
    recordAnswerOutcome,
    showModeMenu,
    showOptionsModal,
    startNextRound,
    toggleFlashcardReveal,
    toggleStar,
    totalPoolCount,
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
      phase !== 'question' ||
      !activeCard ||
      answerLang !== 'vi'
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      speakVocabText(activeCard.term, 'en-US');
    }, 160);
    return () => window.clearTimeout(timer);
  }, [activeCard, answerLang, autoSpeak, phase, stepIndex]);

  // Play celebratory fanfare when finishing a 7-word round or mastering the whole deck
  const prevPhaseRef = useRef(phase);
  useEffect(() => {
    if (
      prevPhaseRef.current === 'question' &&
      phase === 'checkpoint' &&
      hasUserActedRef.current &&
      options.soundEffects
    ) {
      const isAllMastered = totalPoolCount > 0 && masteredCount >= totalPoolCount;
      const timer = window.setTimeout(() => {
        playVocabSound(
          isAllMastered ? 'deck_complete' : 'round_complete',
          true
        );
      }, 190);
      prevPhaseRef.current = phase;
      return () => window.clearTimeout(timer);
    }
    prevPhaseRef.current = phase;
  }, [masteredCount, options.soundEffects, phase, totalPoolCount]);

  // Segmented round progress indicator: strictly 7 words (`options.roundSize`) per segment
  const segmentedProgress = useMemo(
    () =>
      computeLearnProgressSegments(
        masteredCount,
        learningCount,
        totalPoolCount,
        options.roundSize,
        6
      ),
    [learningCount, masteredCount, options.roundSize, totalPoolCount]
  );

  const bgPage = darkStudyTheme
    ? 'bg-[#0a092d] text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardSurface = darkStudyTheme
    ? 'bg-[#2e3856] text-white border-[#3f4b70]'
    : 'bg-white text-slate-900 border-slate-200';
  const controlBtn = darkStudyTheme
    ? 'bg-[#282e48] text-slate-200 hover:bg-[#363e5e] border-[#3d466a]'
    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-300';

  const promptText = activeCard
    ? answerLang === 'vi'
      ? activeCard.term
      : activeCard.definition
    : '';
  const revealAnswerText = activeCard
    ? answerLang === 'vi'
      ? activeCard.definition
      : activeCard.term
    : '';

  const roundCardsForSummary = useMemo(() => {
    const uniqueIds = Array.from(new Set(roundOutcomes.map((o) => o.cardId)));
    return uniqueIds
      .map((id) => ({
        card: cardMap.get(id),
        correct: roundOutcomes.find((o) => o.cardId === id)?.correct ?? false,
      }))
      .filter((x): x is { card: VocabCardWithProgress; correct: boolean } =>
        Boolean(x.card)
      );
  }, [cardMap, roundOutcomes]);

  return (
    <div className={`flex min-h-dvh flex-col transition-colors ${bgPage}`}>
      {/* Top Bar (Full-width symmetrical 3-column grid so title sits dead-center) */}
      <header
        className={`sticky top-0 z-30 border-b px-4 py-3 sm:px-6 ${
          darkStudyTheme
            ? 'border-white/10 bg-[#0a092d]/95'
            : 'border-slate-200 bg-white/95'
        } backdrop-blur`}
      >
        <div className="flex w-full items-center justify-between gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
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
                <Brain className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Học</span>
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
                    href={`/vocab/${deck.slug}/flashcards${
                      options.starredOnly ? '?starred=1' : ''
                    }`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                      darkStudyTheme ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Layers className="h-4 w-4 text-teal-400" aria-hidden="true" />
                    Thẻ ghi nhớ (Flashcards)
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
                    <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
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

          <p className="hidden max-w-md justify-self-center truncate text-center text-sm font-bold opacity-85 sm:block lg:max-w-lg">
            {deck.title}
            {options.starredOnly ? ' • Từ gắn sao' : ''}
          </p>

          <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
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
                  : 'Bật Tự động đọc phát âm tiếng Anh khi sang từ mới'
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
                const nextSound = !options.soundEffects;
                const nextOpts = { ...options, soundEffects: nextSound };
                setOptions(nextOpts);
                setDraftOptions((d) => ({ ...d, soundEffects: nextSound }));
                if (nextSound) {
                  playVocabSound('star', true);
                }
                saveLearnSnapshot({
                  roundCardIds,
                  stepIndex,
                  roundNumber,
                  phase,
                  roundOutcomes,
                  options: nextOpts,
                });
              }}
              aria-pressed={options.soundEffects}
              aria-label={
                options.soundEffects
                  ? 'Tắt hiệu ứng âm thanh'
                  : 'Bật hiệu ứng âm thanh'
              }
              title={
                options.soundEffects
                  ? 'Hiệu ứng âm thanh đang bật (nhấn để tắt)'
                  : 'Hiệu ứng âm thanh đang tắt (nhấn để bật)'
              }
              className={`rounded-xl border p-2 transition ${
                options.soundEffects
                  ? 'border-indigo-400 bg-indigo-600/30 text-indigo-200'
                  : controlBtn
              }`}
            >
              {options.soundEffects ? (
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
              aria-label="Đổi giao diện Sáng / Tối"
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
              onClick={openOptions}
              aria-label="Mở Tùy chọn Học"
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href={`/vocab/${deck.slug}`}
              aria-label="Đóng chế độ Học"
              className={`rounded-xl border p-2 transition ${controlBtn}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-6 sm:px-6">
        {syncWarning && (
          <div
            role="status"
            className="mx-auto mb-3 w-full max-w-3xl rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-center text-xs font-semibold text-amber-300"
          >
            {syncWarning}
          </div>
        )}
        {phase === 'question' && activeCard ? (
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center">
            {/* Segmented Progress Bar: strictly 7 words per segment */}
            <div className="mb-6 space-y-2">
              <div className="flex items-center gap-2">
                <span
                  title="Số từ đã thuộc / đã biết"
                  className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-extrabold text-white"
                >
                  {masteredCount}
                </span>
                <div
                  className="grid flex-1 gap-1.5"
                  style={{
                    gridTemplateColumns: `repeat(${segmentedProgress.segments.length}, minmax(0, 1fr))`,
                  }}
                >
                  {segmentedProgress.segments.map((seg) => (
                    <div
                      key={seg.index}
                      title={`Ô ${seg.index + 1}: ${seg.masteredInSeg} đã biết${
                        seg.learningInSeg > 0
                          ? `, ${seg.learningInSeg} chưa nhớ`
                          : ''
                      } / ${seg.capacity} từ`}
                      className={`flex h-2.5 overflow-hidden rounded-full ${
                        darkStudyTheme ? 'bg-slate-700' : 'bg-slate-200'
                      }`}
                    >
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${seg.masteredPct}%` }}
                      />
                      {seg.learningPct > 0 && (
                        <div
                          className="h-full bg-amber-400 transition-all duration-300"
                          style={{ width: `${seg.learningPct}%` }}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <span
                  title={
                    segmentedProgress.totalStages > 1
                      ? `Mốc chặng ${segmentedProgress.stageIndex + 1}/${segmentedProgress.totalStages} (Tổng ${totalPoolCount} từ)`
                      : `Tổng ${totalPoolCount} từ`
                  }
                  className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-extrabold ${
                    darkStudyTheme
                      ? 'bg-slate-700 text-slate-200'
                      : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  {segmentedProgress.stageEndCount}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-semibold">
                <span className="opacity-85">
                  Tiến độ:{' '}
                  <strong className="text-emerald-400">{overallPercent}%</strong>{' '}
                  (Đã biết {masteredCount}/{totalPoolCount})
                </span>
                <span className="opacity-70">
                  Mỗi ô {segmentedProgress.segmentSize} từ
                  {segmentedProgress.totalStages > 1
                    ? ` • Chặng ${segmentedProgress.stageIndex + 1}/${segmentedProgress.totalStages}`
                    : ''}
                </span>
                {learningCount > 0 && (
                  <span className="text-amber-400">
                    Chưa nhớ: {learningCount} từ
                  </span>
                )}
              </div>
            </div>

            {/* TYPE 1: Flashcard inside Learn (Exact Screenshot 2) */}
            {questionKind === 'flashcard' && (
              <div key={`fc-${activeCard.id}-${stepIndex}`} className="space-y-5 animate-fade-up">
                <div
                  className={`flex min-h-[300px] flex-col rounded-2xl border p-5 shadow-lg sm:min-h-[350px] sm:p-6 ${cardSurface}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                        Thẻ ghi nhớ • Vòng này ({stepIndex + 1}/{roundCardIds.length})
                      </span>
                      {activeCard.learn_status === 'learning' && (
                        <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                          Ôn lại • Chưa nhớ trước đó
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleStar(activeCard)}
                        aria-pressed={activeCard.is_starred}
                        aria-label="Đánh dấu sao"
                        className={`rounded-lg p-2 ${
                          activeCard.is_starred ? 'text-amber-400' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${activeCard.is_starred ? 'fill-amber-400' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakVocabText(activeCard.term, 'en-US')}
                        aria-label={`Phát âm ${activeCard.term}`}
                        className="rounded-lg p-2 opacity-75 hover:opacity-100"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {effectiveCanEdit && (
                        <button
                          type="button"
                          disabled={deletingCardId === activeCard.id}
                          onClick={() => void handleDeleteActiveCard()}
                          title="Xóa thẻ từ này"
                          aria-label={`Xóa thẻ ${activeCard.term}`}
                          className="rounded-lg p-2 opacity-70 transition hover:bg-rose-500/20 hover:text-rose-400 hover:opacity-100 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleFlashcardReveal}
                    className="flex flex-1 flex-col items-center justify-center py-6 text-center focus:outline-none"
                  >
                    <span className="text-3xl font-bold sm:text-4xl">
                      {promptText}
                    </span>
                    {answerLang === 'vi' && activeCard.phonetic && (() => {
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
                            <span className="font-mono text-sm opacity-75">
                              {ipa}
                            </span>
                          )}
                        </span>
                      );
                    })()}

                    {cardRevealed ? (
                      <div className="mt-6 w-full max-w-lg border-t border-current/15 pt-5">
                        <p className="text-xl font-bold text-emerald-400 sm:text-2xl">
                          {revealAnswerText}
                        </p>
                        {activeCard.example && (
                          <p className="mt-2 text-xs italic opacity-80 sm:text-sm">
                            “{activeCard.example}”
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="mt-6 text-xs font-medium opacity-70">
                        Nhấp vào thẻ hoặc nhấn <strong>Enter</strong> để lật từ • <strong>Space</strong> gắn sao
                      </span>
                    )}
                  </button>
                  {cardRevealed && activeCard.example && (
                    <div className="flex justify-center px-5 pb-4 text-center">
                      <ContextTranslation key={activeCard.id} term={activeCard.term} example={activeCard.example} />
                    </div>
                  )}
                </div>

                {/* Exact Screenshot 2 Bottom Buttons: Không biết / Đã biết */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => recordAnswerOutcome(activeCard, false, true)}
                    title="Không biết (Phím ←)"
                    className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition hover:border-amber-400 ${controlBtn}`}
                  >
                    <X className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    <span>Không biết</span>
                    <kbd className="hidden rounded border border-current/25 px-1.5 py-0.5 font-mono text-[10px] opacity-70 sm:inline">
                      ←
                    </kbd>
                  </button>
                  <button
                    type="button"
                    onClick={() => recordAnswerOutcome(activeCard, true, true)}
                    title="Đã biết (Phím →)"
                    className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition hover:border-emerald-400 ${controlBtn}`}
                  >
                    <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                    <span>Đã biết</span>
                    <kbd className="hidden rounded border border-current/25 px-1.5 py-0.5 font-mono text-[10px] opacity-70 sm:inline">
                      →
                    </kbd>
                  </button>
                </div>
              </div>
            )}

            {/* TYPE 2: Multiple Choice (Trắc nghiệm) */}
            {questionKind === 'multiple_choice' && (
              <div
                key={`mc-${activeCard.id}-${stepIndex}`}
                className={`rounded-2xl border p-5 shadow-lg animate-fade-up sm:p-7 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                      {answerLang === 'vi' ? 'Thuật ngữ' : 'Định nghĩa'} • Trắc nghiệm ({stepIndex + 1}/{roundCardIds.length})
                    </span>
                    {activeCard.learn_status === 'learning' && (
                      <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                        Ôn lại • Chưa nhớ trước đó
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleStar(activeCard)}
                      aria-pressed={activeCard.is_starred}
                      aria-label="Đánh dấu sao"
                      className={`rounded-lg p-2 ${
                        activeCard.is_starred ? 'text-amber-400' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <Star
                        className={`h-4 w-4 ${activeCard.is_starred ? 'fill-amber-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakVocabText(activeCard.term, 'en-US')}
                      aria-label={`Phát âm ${activeCard.term}`}
                      className="rounded-lg p-2 opacity-75 hover:opacity-100"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                    {effectiveCanEdit && (
                      <button
                        type="button"
                        disabled={deletingCardId === activeCard.id}
                        onClick={() => void handleDeleteActiveCard()}
                        title="Xóa thẻ từ này"
                        aria-label={`Xóa thẻ ${activeCard.term}`}
                        className="rounded-lg p-2 opacity-70 transition hover:bg-rose-500/20 hover:text-rose-400 hover:opacity-100 disabled:opacity-40"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="my-6">
                  <p className="text-2xl font-bold sm:text-3xl">{promptText}</p>
                  {answerLang === 'vi' && activeCard.phonetic && (() => {
                    const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(
                      activeCard.phonetic
                    );
                    return (
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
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
                          <span className="font-mono text-sm opacity-75">
                            {ipa}
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-wide opacity-75">
                  Chọn đáp án đúng ({answerLang === 'vi' ? 'Tiếng Việt' : 'Tiếng Anh'})
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {mcChoices.map((choice, idx) => {
                    let stateClasses = darkStudyTheme
                      ? 'border-white/15 bg-[#1e2640] hover:border-indigo-400 text-white'
                      : 'border-slate-200 bg-slate-50 hover:border-teal-500 text-slate-900';

                    if (answerFeedback) {
                      if (choice.isCorrect) {
                        stateClasses =
                          'border-emerald-500 bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500';
                        if (!darkStudyTheme) {
                          stateClasses =
                            'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                        }
                      } else if (selectedChoiceId === choice.cardId) {
                        stateClasses = darkStudyTheme
                          ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                          : 'border-rose-500 bg-rose-50 text-rose-950';
                      } else {
                        stateClasses = 'opacity-50 border-white/10';
                      }
                    }

                    return (
                      <button
                        key={choice.cardId}
                        type="button"
                        disabled={Boolean(answerFeedback)}
                        onClick={() => handleSelectMultipleChoice(choice)}
                        className={`flex items-start gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${stateClasses}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            darkStudyTheme
                              ? 'bg-white/10 text-slate-200'
                              : 'bg-white text-slate-700 ring-1 ring-slate-200'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{choice.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                  {!answerFeedback ? (
                    <button
                      type="button"
                      onClick={handleSkipDontKnow}
                      className="text-xs font-bold opacity-75 hover:underline"
                    >
                      Bạn không biết?
                    </button>
                  ) : (
                    <>
                      <div className="space-y-1">
                        <p
                          className={`text-sm font-bold ${
                            answerFeedback.correct
                              ? 'text-emerald-400'
                              : 'text-amber-400'
                          }`}
                        >
                          {answerFeedback.correct
                            ? 'Chính xác! Rất tốt.'
                            : `Chưa đúng — Đáp án: ${answerFeedback.expectedText}`}
                        </p>
                        {answerLang === 'en' && activeCard.phonetic && (
                          <p className="font-mono text-xs opacity-75">
                            {activeCard.phonetic}
                          </p>
                        )}
                        {activeCard.example && (
                          <p className="text-xs italic opacity-85">
                            “{activeCard.example}”
                          </p>
                        )}
                        {activeCard.example && (
                          <ContextTranslation key={activeCard.id} term={activeCard.term} example={activeCard.example} />
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={advanceQuestion}
                        className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                      >
                        Tiếp tục
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* TYPE 3: Written (Tự luận) */}
            {questionKind === 'written' && (
              <div
                key={`wr-${activeCard.id}-${stepIndex}`}
                className={`rounded-2xl border p-5 shadow-lg animate-fade-up sm:p-7 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                      Tự luận • Gõ đáp án ({stepIndex + 1}/{roundCardIds.length})
                    </span>
                    {activeCard.learn_status === 'learning' && (
                      <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                        Ôn lại • Chưa nhớ trước đó
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleStar(activeCard)}
                      aria-pressed={activeCard.is_starred}
                      aria-label="Đánh dấu sao"
                      className={`rounded-lg p-2 ${
                        activeCard.is_starred ? 'text-amber-400' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <Star
                        className={`h-4 w-4 ${activeCard.is_starred ? 'fill-amber-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakVocabText(activeCard.term, 'en-US')}
                      aria-label={`Phát âm ${activeCard.term}`}
                      className="rounded-lg p-2 opacity-75 hover:opacity-100"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                    {effectiveCanEdit && (
                      <button
                        type="button"
                        disabled={deletingCardId === activeCard.id}
                        onClick={() => void handleDeleteActiveCard()}
                        title="Xóa thẻ từ này"
                        aria-label={`Xóa thẻ ${activeCard.term}`}
                        className="rounded-lg p-2 opacity-70 transition hover:bg-rose-500/20 hover:text-rose-400 hover:opacity-100 disabled:opacity-40"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="my-6">
                  <p className="text-2xl font-bold sm:text-3xl">{promptText}</p>
                  {answerLang === 'vi' && activeCard.phonetic && (() => {
                    const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(
                      activeCard.phonetic
                    );
                    return (
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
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
                          <span className="font-mono text-sm opacity-75">
                            {ipa}
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <form onSubmit={handleWrittenSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="learn-written-input"
                      className="block text-xs font-bold uppercase tracking-wide opacity-80"
                    >
                      Đáp án của bạn ({answerLang === 'vi' ? 'Tiếng Việt' : 'Tiếng Anh'})
                    </label>
                    <input
                      id="learn-written-input"
                      type="text"
                      autoFocus
                      disabled={Boolean(answerFeedback)}
                      value={writtenInput}
                      onChange={(e) => setWrittenInput(e.target.value)}
                      placeholder={
                        answerLang === 'vi'
                          ? 'Nhập nghĩa tiếng Việt...'
                          : 'Type the English term...'
                      }
                      className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base font-medium ${
                        darkStudyTheme
                          ? 'border-white/20 bg-[#1a2038] text-white placeholder:text-slate-400'
                          : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>

                  {!answerFeedback ? (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleSkipDontKnow}
                        className="text-xs font-bold opacity-75 hover:underline"
                      >
                        Bạn không biết?
                      </button>
                      <button
                        type="submit"
                        disabled={!writtenInput.trim()}
                        className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                      >
                        Trả lời
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`rounded-xl border p-4 ${
                        answerFeedback.correct
                          ? 'border-emerald-500/50 bg-emerald-500/15'
                          : 'border-rose-500/50 bg-rose-500/15'
                      }`}
                    >
                      <p className="text-sm font-bold">
                        {answerFeedback.correct
                          ? 'Chính xác!'
                          : 'Chưa khớp với đáp án chuẩn'}
                      </p>
                      <p className="mt-1 text-sm">
                        Đáp án đúng:{' '}
                        <strong className="text-emerald-400">
                          {answerFeedback.expectedText}
                        </strong>
                      </p>
                      {answerLang === 'en' && activeCard.phonetic && (
                        <p className="mt-1 font-mono text-xs opacity-80">
                          {activeCard.phonetic}
                        </p>
                      )}
                      {activeCard.example && (
                        <p className="mt-1.5 text-xs italic opacity-85">
                          “{activeCard.example}”
                        </p>
                      )}
                      {activeCard.example && (
                        <ContextTranslation key={activeCard.id} term={activeCard.term} example={activeCard.example} />
                      )}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        {answerFeedback.canOverride ? (
                          <button
                            type="button"
                            onClick={handleOverrideCorrect}
                            className="text-xs font-bold underline opacity-90 hover:opacity-100"
                          >
                            Ghi đè: Tôi đã trả lời đúng
                          </button>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={advanceQuestion}
                          className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                        >
                          Tiếp tục
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        ) : (
          /* Round Checkpoint / Completion Screen (Matching Screenshot 3) */
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between space-y-6 pb-8">
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold sm:text-3xl">
                  {masteredCount >= totalPoolCount && totalPoolCount > 0
                    ? 'Xuất sắc! Bạn đã thuộc hết tất cả thuật ngữ!'
                    : 'Bạn sẽ làm được, tiếp tục cố gắng nhé!'}
                </h1>

                <div className="mt-4">
                  <p className="text-xs font-bold sm:text-sm">
                    Tiến trình tổng thể:{' '}
                    <span className="text-emerald-400">{overallPercent}%</span>
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <div
                      className={`relative flex h-3 flex-1 overflow-hidden rounded-full ${
                        darkStudyTheme ? 'bg-slate-700' : 'bg-slate-200'
                      }`}
                    >
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${overallPercent}%` }}
                      />
                      {learningPercent > 0 && (
                        <div
                          className="h-full bg-amber-400 transition-all duration-300"
                          style={{ width: `${learningPercent}%` }}
                        />
                      )}
                    </div>
                    <span
                      className={`inline-flex h-7 min-w-8 items-center justify-center rounded-full px-2 text-xs font-extrabold ${
                        darkStudyTheme
                          ? 'bg-slate-700 text-white'
                          : 'bg-slate-200 text-slate-900'
                      }`}
                    >
                      {totalPoolCount}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400">
                        Đã biết ({masteredCount})
                      </span>
                      {learningCount > 0 && (
                        <span className="text-amber-400">
                          Chưa nhớ ({learningCount})
                        </span>
                      )}
                    </div>
                    <span className="opacity-70">Tổng số câu hỏi</span>
                  </div>
                </div>
              </div>

              {/* Terms studied in this round */}
              {roundCardsForSummary.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-sm font-bold opacity-85">
                    Thuật ngữ đã học trong vòng này
                  </h2>
                  <div className="space-y-2.5">
                    {roundCardsForSummary.map(({ card, correct }) => (
                      <div
                        key={card.id}
                        className={`flex flex-col justify-between gap-2 rounded-xl border p-4 sm:flex-row sm:items-center ${
                          darkStudyTheme
                            ? 'border-white/10 bg-[#1a2038]'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="grid flex-1 gap-2 sm:grid-cols-12 sm:items-center">
                          <div className="flex items-center gap-2 sm:col-span-4 sm:border-r sm:border-current/15 sm:pr-4">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                correct ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="font-bold">{card.term}</span>
                          </div>
                          <div className="text-sm opacity-90 sm:col-span-8">
                            {card.definition}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleStar(card)}
                            aria-pressed={card.is_starred}
                            aria-label={`Gắn sao ${card.term}`}
                            className={`rounded-lg p-2 ${
                              card.is_starred
                                ? 'text-amber-400'
                                : 'opacity-65 hover:opacity-100'
                            }`}
                          >
                            <Star
                              className={`h-4 w-4 ${
                                card.is_starred ? 'fill-amber-400' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakVocabText(card.term, 'en-US')}
                            aria-label={`Nghe phát âm ${card.term}`}
                            className="rounded-lg p-2 opacity-75 hover:opacity-100"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Bottom Continue Bar (Matching Screenshot 3) */}
            <div
              className={`flex flex-col items-center justify-between gap-3 rounded-2xl border p-4 sm:flex-row ${
                darkStudyTheme
                  ? 'border-white/10 bg-[#151a33]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className="text-xs font-semibold opacity-75 sm:text-sm">
                {masteredCount < totalPoolCount
                  ? 'Nhấn phím bất kỳ để tiếp tục vòng học mới'
                  : 'Bạn đã hoàn thành 100% bộ thuật ngữ đang chọn!'}
              </span>

              {masteredCount < totalPoolCount ? (
                <button
                  type="button"
                  onClick={() => startNextRound()}
                  className="w-full rounded-full bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto"
                >
                  Tiếp tục
                </button>
              ) : (
                <div className="flex w-full gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => void handleRestartLearn()}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 sm:flex-none"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Học lại từ đầu
                  </button>
                  <Link
                    href={`/vocab/${deck.slug}`}
                    className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-bold ${controlBtn}`}
                  >
                    Về bộ từ
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal "Tùy chọn" (Faithfully Matching Screenshot 4) */}
      {showOptionsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="learn-options-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowOptionsModal(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            className={`max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border p-6 shadow-2xl animate-modal-in ${
              darkStudyTheme
                ? 'border-white/15 bg-[#1b213b] text-white'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <h2 id="learn-options-title" className="text-2xl font-extrabold">
              Tùy chọn
            </h2>

            {/* Top 3 Pill Toggles */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  setDraftOptions((o) => ({ ...o, shuffle: !o.shuffle }))
                }
                aria-pressed={draftOptions.shuffle}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition ${
                  draftOptions.shuffle
                    ? 'border-indigo-400 bg-indigo-600/35 text-indigo-100'
                    : controlBtn
                }`}
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Trộn thẻ</span>
              </button>

              <button
                type="button"
                disabled={starredCount === 0}
                onClick={() =>
                  setDraftOptions((o) => ({
                    ...o,
                    starredOnly: !o.starredOnly,
                  }))
                }
                aria-pressed={draftOptions.starredOnly}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition disabled:opacity-40 ${
                  draftOptions.starredOnly
                    ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                    : controlBtn
                }`}
              >
                <Star className="h-4 w-4" aria-hidden="true" />
                <span>Học thuật ngữ gắn sao ({starredCount})</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setDraftOptions((o) => ({
                    ...o,
                    soundEffects: !o.soundEffects,
                  }))
                }
                aria-pressed={draftOptions.soundEffects}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition ${
                  draftOptions.soundEffects
                    ? 'border-indigo-400 bg-indigo-600/35 text-indigo-100'
                    : controlBtn
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Hiệu ứng âm thanh</span>
              </button>
            </div>

            {/* Section: Loại câu hỏi */}
            <div
              className={`mt-5 space-y-3 rounded-2xl border p-4 ${
                darkStudyTheme
                  ? 'border-white/10 bg-[#262f4d]'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <h3 className="text-xs font-bold uppercase tracking-wide opacity-80">
                Loại câu hỏi
              </h3>

              {(
                [
                  ['multipleChoice', 'Trắc nghiệm', ListChecks],
                  ['written', 'Tự luận', PenLine],
                  ['flashcard', 'Thẻ ghi nhớ', Layers],
                ] as const
              ).map(([key, label, Icon]) => {
                const checked = draftOptions.questionTypes[key];
                const activeCount = Object.values(
                  draftOptions.questionTypes
                ).filter(Boolean).length;

                return (
                  <label
                    key={key}
                    htmlFor={`opt-qt-${key}`}
                    className="flex cursor-pointer items-center justify-between py-1 text-sm font-semibold"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 opacity-80" aria-hidden="true" />
                      {label}
                    </span>
                    <input
                      id={`opt-qt-${key}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        if (checked && activeCount <= 1) return;
                        setDraftOptions((o) => ({
                          ...o,
                          questionTypes: {
                            ...o.questionTypes,
                            [key]: !checked,
                          },
                        }));
                      }}
                      className="h-4 w-4 accent-indigo-500"
                    />
                  </label>
                );
              })}
            </div>

            {/* Section: Trả lời bằng */}
            <div
              className={`mt-4 space-y-3 rounded-2xl border p-4 ${
                darkStudyTheme
                  ? 'border-white/10 bg-[#262f4d]'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <h3 className="text-xs font-bold uppercase tracking-wide opacity-80">
                Trả lời bằng
              </h3>

              {(
                [
                  ['english', 'Tiếng Anh'],
                  ['vietnamese', 'Tiếng Việt'],
                ] as const
              ).map(([key, label]) => {
                const checked = draftOptions.answerWith[key];
                const bothOn =
                  draftOptions.answerWith.english &&
                  draftOptions.answerWith.vietnamese;
                return (
                  <label
                    key={key}
                    htmlFor={`opt-lang-${key}`}
                    className="flex cursor-pointer items-center justify-between py-1 text-sm font-semibold"
                  >
                    <span>{label}</span>
                    <input
                      id={`opt-lang-${key}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        if (checked && !bothOn) return;
                        setDraftOptions((o) => ({
                          ...o,
                          answerWith: {
                            ...o.answerWith,
                            [key]: !checked,
                          },
                        }));
                      }}
                      className="h-4 w-4 accent-indigo-500"
                    />
                  </label>
                );
              })}
            </div>

            {/* Footer: Khởi động lại Học / Hủy / Lưu */}
            <div className="mt-6 flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => void handleRestartLearn()}
                className="text-xs font-bold text-rose-400 hover:underline sm:text-sm"
              >
                Khởi động lại Học
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowOptionsModal(false)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold sm:text-sm ${controlBtn}`}
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={saveOptions}
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700 sm:text-sm"
                >
                  Lưu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
