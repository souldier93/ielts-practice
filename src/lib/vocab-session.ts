import { DEFAULT_LEARN_OPTIONS, selectNextLearnRound } from './vocab-utils';
import type {
  FlashcardStatus,
  LearnOptions,
  LearnStatus,
  VocabCardProgress,
  VocabCardWithProgress,
  VocabDeckSummary,
} from './vocab-types';

const PROGRESS_PREFIX = 'ielts_vocab_progress_v1';
const FLASHCARD_SESSION_PREFIX = 'ielts_vocab_fc_session_v1';
const LEARN_SESSION_PREFIX = 'ielts_vocab_learn_session_v1';

export interface LocalCardProgressOverride {
  is_starred?: boolean;
  flashcard_status?: FlashcardStatus;
  learn_status?: LearnStatus;
  correct_count?: number;
  wrong_count?: number;
  updatedAt: number;
}

export interface LocalDeckProgressStore {
  cards: Record<string, LocalCardProgressOverride>;
  flashcardsResetAt?: number;
  learnResetAt?: number;
}

export interface FlashcardSessionSnapshot {
  queueIds: string[];
  currentIndex: number;
  shuffled: boolean;
  frontLang: 'en' | 'vi';
  trackProgress: boolean;
  reviewOnlyLearning: boolean;
  subRoundResults?: Record<string, 'learning' | 'known'>;
  updatedAt: number;
}

export interface LearnRoundOutcome {
  cardId: string;
  correct: boolean;
}

export interface LearnSessionSnapshot {
  roundCardIds: string[];
  stepIndex: number;
  roundNumber: number;
  phase: 'question' | 'checkpoint';
  roundOutcomes: LearnRoundOutcome[];
  options: LearnOptions;
  updatedAt: number;
}

export function getVocabStorageUserKey(userId?: string | null): string {
  return userId && userId.trim() ? userId.trim() : 'guest';
}

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function readLocalDeckProgress(
  userKey: string,
  deckId: string
): LocalDeckProgressStore {
  if (typeof window === 'undefined') return { cards: {} };
  const key = `${PROGRESS_PREFIX}:${userKey}:${deckId}`;
  const parsed = safeParseJson<LocalDeckProgressStore>(
    window.localStorage.getItem(key)
  );
  if (!parsed || typeof parsed !== 'object' || !parsed.cards) {
    return { cards: {} };
  }
  return parsed;
}

export function writeLocalCardProgressPatch(
  userKey: string,
  deckId: string,
  cardId: string,
  patch: Partial<Omit<LocalCardProgressOverride, 'updatedAt'>>
): void {
  if (typeof window === 'undefined') return;
  const key = `${PROGRESS_PREFIX}:${userKey}:${deckId}`;
  const current = readLocalDeckProgress(userKey, deckId);
  const prev = current.cards[cardId];
  current.cards[cardId] = {
    ...prev,
    ...patch,
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(key, JSON.stringify(current));
  } catch {
    // Ignore quota errors
  }
}

export function clearLocalDeckModeProgress(
  userKey: string,
  deckId: string,
  mode: 'flashcards' | 'learn'
): void {
  if (typeof window === 'undefined') return;
  const key = `${PROGRESS_PREFIX}:${userKey}:${deckId}`;
  const current = readLocalDeckProgress(userKey, deckId);
  const now = Date.now();
  const nextCards: Record<string, LocalCardProgressOverride> = {};

  for (const [cid, entry] of Object.entries(current.cards)) {
    nextCards[cid] = {
      ...entry,
      ...(mode === 'flashcards'
        ? { flashcard_status: 'unseen' }
        : { learn_status: 'unseen' }),
      updatedAt: now,
    };
  }

  const nextStore: LocalDeckProgressStore = {
    ...current,
    cards: nextCards,
    ...(mode === 'flashcards' ? { flashcardsResetAt: now } : { learnResetAt: now }),
  };

  try {
    window.localStorage.setItem(key, JSON.stringify(nextStore));
  } catch {
    // Ignore quota errors
  }
}

export function readFlashcardSession(
  userKey: string,
  deckId: string,
  starredOnly: boolean
): FlashcardSessionSnapshot | null {
  if (typeof window === 'undefined') return null;
  const key = `${FLASHCARD_SESSION_PREFIX}:${userKey}:${deckId}:${
    starredOnly ? 'starred' : 'all'
  }`;
  const parsed = safeParseJson<FlashcardSessionSnapshot>(
    window.localStorage.getItem(key)
  );
  if (!parsed || !Array.isArray(parsed.queueIds)) return null;
  return parsed;
}

export function writeFlashcardSession(
  userKey: string,
  deckId: string,
  starredOnly: boolean,
  snapshot: Omit<FlashcardSessionSnapshot, 'updatedAt'>
): void {
  if (typeof window === 'undefined') return;
  const key = `${FLASHCARD_SESSION_PREFIX}:${userKey}:${deckId}:${
    starredOnly ? 'starred' : 'all'
  }`;
  try {
    window.localStorage.setItem(
      key,
      JSON.stringify({ ...snapshot, updatedAt: Date.now() })
    );
  } catch {
    // Ignore quota errors
  }
}

export function clearFlashcardSession(
  userKey: string,
  deckId: string,
  starredOnly?: boolean
): void {
  if (typeof window === 'undefined') return;
  const suffixes =
    typeof starredOnly === 'boolean'
      ? [starredOnly ? 'starred' : 'all']
      : ['all', 'starred'];
  try {
    for (const suffix of suffixes) {
      window.localStorage.removeItem(
        `${FLASHCARD_SESSION_PREFIX}:${userKey}:${deckId}:${suffix}`
      );
    }
  } catch {
    // Ignore
  }
}

export function readLearnSession(
  userKey: string,
  deckId: string,
  starredOnly: boolean
): LearnSessionSnapshot | null {
  if (typeof window === 'undefined') return null;
  const key = `${LEARN_SESSION_PREFIX}:${userKey}:${deckId}:${
    starredOnly ? 'starred' : 'all'
  }`;
  const parsed = safeParseJson<LearnSessionSnapshot>(
    window.localStorage.getItem(key)
  );
  if (!parsed || !Array.isArray(parsed.roundCardIds)) return null;
  return parsed;
}

export function writeLearnSession(
  userKey: string,
  deckId: string,
  starredOnly: boolean,
  snapshot: Omit<LearnSessionSnapshot, 'updatedAt'>
): void {
  if (typeof window === 'undefined') return;
  const key = `${LEARN_SESSION_PREFIX}:${userKey}:${deckId}:${
    starredOnly ? 'starred' : 'all'
  }`;
  try {
    window.localStorage.setItem(
      key,
      JSON.stringify({ ...snapshot, updatedAt: Date.now() })
    );
  } catch {
    // Ignore quota errors
  }
}

export function clearLearnSession(
  userKey: string,
  deckId: string,
  starredOnly?: boolean
): void {
  if (typeof window === 'undefined') return;
  const suffixes =
    typeof starredOnly === 'boolean'
      ? [starredOnly ? 'starred' : 'all']
      : ['all', 'starred'];
  try {
    for (const suffix of suffixes) {
      window.localStorage.removeItem(
        `${LEARN_SESSION_PREFIX}:${userKey}:${deckId}:${suffix}`
      );
    }
  } catch {
    // Ignore
  }
}

/**
 * Merges base cards with fresh remote DB progress rows AND localStorage overrides.
 * When both exist for a card, the more recent timestamp wins (so an in-flight write
 * or guest progress is never clobbered by stale props, while cross-device DB updates still win).
 */
export function mergeRemoteAndLocalCardProgress(
  baseCards: VocabCardWithProgress[],
  remoteRows: VocabCardProgress[] | null,
  localStore: LocalDeckProgressStore | null
): VocabCardWithProgress[] {
  const remoteMap = new Map<string, VocabCardProgress>();
  for (const row of remoteRows ?? []) {
    remoteMap.set(row.card_id, row);
  }

  return baseCards.map((card) => {
    const remote = remoteMap.get(card.id);
    const local = localStore?.cards?.[card.id];

    let is_starred = remote ? remote.is_starred : card.is_starred;
    let flashcard_status = remote ? remote.flashcard_status : card.flashcard_status;
    let learn_status = remote ? remote.learn_status : card.learn_status;
    let correct_count = remote ? remote.correct_count : card.correct_count;
    let wrong_count = remote ? remote.wrong_count : card.wrong_count;

    const remoteTs = remote?.updated_at ? Date.parse(remote.updated_at) : 0;

    // If user reset locally more recently than remote updated_at, honor reset
    if (
      localStore?.flashcardsResetAt &&
      localStore.flashcardsResetAt > remoteTs
    ) {
      flashcard_status = 'unseen';
    }
    if (localStore?.learnResetAt && localStore.learnResetAt > remoteTs) {
      learn_status = 'unseen';
    }

    // If local has a newer per-card update than DB (e.g. guest mode or fast navigation), apply it
    if (local && (!remote || local.updatedAt > remoteTs)) {
      if (typeof local.is_starred === 'boolean') is_starred = local.is_starred;
      if (local.flashcard_status) flashcard_status = local.flashcard_status;
      if (local.learn_status) learn_status = local.learn_status;
      if (typeof local.correct_count === 'number') {
        correct_count = Math.max(correct_count, local.correct_count);
      }
      if (typeof local.wrong_count === 'number') {
        wrong_count = Math.max(wrong_count, local.wrong_count);
      }
    }

    return {
      ...card,
      is_starred,
      flashcard_status,
      learn_status,
      correct_count,
      wrong_count,
    };
  });
}

/**
 * Builds the resumed Flashcards state (queueIds, currentIndex, sessionResults, reviewOnlyLearning)
 * from each card's persisted `flashcard_status` and optional local session snapshot.
 *
 * - Never resets already-marked `known` / `learning` cards back to 0.
 * - Resumes at the exact saved card index (or first `unseen` card on a new device).
 * - If all cards are already marked (`known` or `learning`), opens on the summary so the
 *   learner sees exact counts and can immediately review `Đang học` cards or restart.
 */
export function computeFlashcardResumeState(
  cards: VocabCardWithProgress[],
  opts: {
    starredOnly: boolean;
    snapshot?: FlashcardSessionSnapshot | null;
  }
): {
  queueIds: string[];
  currentIndex: number;
  sessionResults: Record<string, 'learning' | 'known'>;
  shuffled: boolean;
  frontLang: 'en' | 'vi';
  trackProgress: boolean;
  reviewOnlyLearning: boolean;
} {
  const eligible =
    opts.starredOnly && cards.some((c) => c.is_starred)
      ? cards.filter((c) => c.is_starred)
      : cards;
  const eligibleMap = new Map(eligible.map((c) => [c.id, c]));
  const eligibleIdSet = new Set(eligible.map((c) => c.id));

  const buildResultsFromCards = (ids: string[]) => {
    const results: Record<string, 'learning' | 'known'> = {};
    for (const id of ids) {
      const status = eligibleMap.get(id)?.flashcard_status;
      if (status === 'known' || status === 'learning') {
        results[id] = status;
      }
    }
    return results;
  };

  const snap = opts.snapshot;
  if (snap && snap.queueIds.length > 0) {
    const validSnapIds = snap.queueIds.filter((id) => eligibleIdSet.has(id));

    if (validSnapIds.length > 0) {
      // Sub-round reviewing only "Đang học" cards
      if (snap.reviewOnlyLearning) {
        const subResults: Record<string, 'learning' | 'known'> = {};
        for (const id of validSnapIds) {
          const fromSub = snap.subRoundResults?.[id];
          if (fromSub === 'known' || fromSub === 'learning') {
            subResults[id] = fromSub;
          } else if (eligibleMap.get(id)?.flashcard_status === 'known') {
            subResults[id] = 'known';
          }
        }
        const safeIdx = Math.max(0, Math.min(validSnapIds.length, snap.currentIndex));
        return {
          queueIds: validSnapIds,
          currentIndex: safeIdx,
          sessionResults: subResults,
          shuffled: Boolean(snap.shuffled),
          frontLang: snap.frontLang === 'vi' ? 'vi' : 'en',
          trackProgress: snap.trackProgress !== false,
          reviewOnlyLearning: true,
        };
      }

      // Full-pool / starred-pool session: keep saved order + append any newly added cards
      const snapSet = new Set(validSnapIds);
      const addedIds = eligible.map((c) => c.id).filter((id) => !snapSet.has(id));
      const mergedQueue = [...validSnapIds, ...addedIds];
      const results = buildResultsFromCards(mergedQueue);

      let resumeIdx = Math.max(0, Math.min(mergedQueue.length, snap.currentIndex));
      const trackProgress = snap.trackProgress !== false;

      // If tracking progress and the card at resumeIdx was already answered (e.g. progressed on another device),
      // advance to the next unseen card so we never make the user redo answered cards.
      if (trackProgress && resumeIdx < mergedQueue.length && results[mergedQueue[resumeIdx]]) {
        const nextUnseenAfter = mergedQueue.findIndex(
          (id, idx) => idx >= resumeIdx && !results[id]
        );
        if (nextUnseenAfter !== -1) {
          resumeIdx = nextUnseenAfter;
        } else {
          const anyUnseen = mergedQueue.findIndex((id) => !results[id]);
          resumeIdx = anyUnseen !== -1 ? anyUnseen : mergedQueue.length;
        }
      }

      return {
        queueIds: mergedQueue,
        currentIndex: resumeIdx,
        sessionResults: results,
        shuffled: Boolean(snap.shuffled),
        frontLang: snap.frontLang === 'vi' ? 'vi' : 'en',
        trackProgress,
        reviewOnlyLearning: false,
      };
    }
  }

  // No local snapshot (first visit or cross-device): derive exact resume position from DB flashcard_status
  const queueIds = eligible.map((c) => c.id);
  const sessionResults = buildResultsFromCards(queueIds);
  const firstUnseenIdx = queueIds.findIndex((id) => !sessionResults[id]);
  const currentIndex =
    queueIds.length === 0
      ? 0
      : firstUnseenIdx === -1
      ? queueIds.length
      : firstUnseenIdx;

  return {
    queueIds,
    currentIndex,
    sessionResults,
    shuffled: false,
    frontLang: 'en',
    trackProgress: true,
    reviewOnlyLearning: false,
  };
}

/**
 * Builds the resumed Learn Mode state from saved per-card `learn_status` and optional
 * mid-round session snapshot so leaving mid-round and returning resumes at the exact next card.
 */
export function computeLearnResumeState(
  cards: VocabCardWithProgress[],
  opts: {
    initialStarredOnly: boolean;
    snapshot?: LearnSessionSnapshot | null;
  }
): {
  options: LearnOptions;
  roundCardIds: string[];
  stepIndex: number;
  roundNumber: number;
  phase: 'question' | 'checkpoint';
  roundOutcomes: LearnRoundOutcome[];
} {
  const hasStarred = cards.some((c) => c.is_starred);
  const defaultOptions: LearnOptions = {
    ...DEFAULT_LEARN_OPTIONS,
    starredOnly: opts.initialStarredOnly && hasStarred,
  };

  const snap = opts.snapshot;
  if (snap && snap.options) {
    const restoredOptions: LearnOptions = {
      ...DEFAULT_LEARN_OPTIONS,
      ...snap.options,
      questionTypes: {
        ...DEFAULT_LEARN_OPTIONS.questionTypes,
        ...(snap.options.questionTypes ?? {}),
      },
      answerWith: {
        ...DEFAULT_LEARN_OPTIONS.answerWith,
        ...(snap.options.answerWith ?? {}),
      },
      starredOnly: opts.initialStarredOnly
        ? hasStarred
        : Boolean(snap.options.starredOnly) && hasStarred,
    };

    const eligible = restoredOptions.starredOnly
      ? cards.filter((c) => c.is_starred)
      : cards;
    const eligibleMap = new Map(eligible.map((c) => [c.id, c]));

    const validRoundIds = snap.roundCardIds.filter((id) => eligibleMap.has(id));
    const validOutcomes = (snap.roundOutcomes ?? []).filter((o) =>
      eligibleMap.has(o.cardId)
    );

    if (validRoundIds.length > 0) {
      if (snap.phase === 'checkpoint') {
        return {
          options: restoredOptions,
          roundCardIds: validRoundIds,
          stepIndex: Math.min(snap.stepIndex, validRoundIds.length - 1),
          roundNumber: snap.roundNumber ?? 0,
          phase: 'checkpoint',
          roundOutcomes: validOutcomes,
        };
      }

      // Mid-round question phase: resume at saved stepIndex, skipping any card mastered elsewhere
      let nextIdx = Math.max(0, Math.min(validRoundIds.length, snap.stepIndex));
      while (
        nextIdx < validRoundIds.length &&
        eligibleMap.get(validRoundIds[nextIdx])?.learn_status === 'mastered'
      ) {
        nextIdx++;
      }

      if (nextIdx < validRoundIds.length) {
        return {
          options: restoredOptions,
          roundCardIds: validRoundIds,
          stepIndex: nextIdx,
          roundNumber: snap.roundNumber ?? 0,
          phase: 'question',
          roundOutcomes: validOutcomes,
        };
      }

      // All remaining cards in that round were mastered -> show checkpoint if we have outcomes, else start next round
      if (validOutcomes.length > 0) {
        return {
          options: restoredOptions,
          roundCardIds: validRoundIds,
          stepIndex: validRoundIds.length - 1,
          roundNumber: snap.roundNumber ?? 0,
          phase: 'checkpoint',
          roundOutcomes: validOutcomes,
        };
      }
    }

    // Snapshot existed for options, compute a fresh round using restored options
    const freshRound = selectNextLearnRound(cards, {
      shuffle: restoredOptions.shuffle,
      starredOnly: restoredOptions.starredOnly,
      roundSize: restoredOptions.roundSize,
    });
    return {
      options: restoredOptions,
      roundCardIds: freshRound.map((c) => c.id),
      stepIndex: 0,
      roundNumber: snap.roundNumber ?? 0,
      phase: freshRound.length > 0 ? 'question' : 'checkpoint',
      roundOutcomes: [],
    };
  }

  // No snapshot: select next unmastered round deterministically from DB learn_status
  const nextRound = selectNextLearnRound(cards, {
    shuffle: false,
    starredOnly: defaultOptions.starredOnly,
    roundSize: defaultOptions.roundSize,
  });

  return {
    options: defaultOptions,
    roundCardIds: nextRound.map((c) => c.id),
    stepIndex: 0,
    roundNumber: 0,
    phase: nextRound.length > 0 ? 'question' : 'checkpoint',
    roundOutcomes: [],
  };
}

/**
 * Tallies per-deck progress counts from a localStorage store so guest users (and fast
 * client-side navigations before DB fetches settle) see accurate `%` progress bars on `/vocab`.
 */
export function computeLocalDeckStats(
  localStore: LocalDeckProgressStore | null,
  cardCount: number
): {
  starredCount: number;
  knownCount: number;
  masteredCount: number;
  learnedCount: number;
  learningCount: number;
  latestUpdatedAt: number;
} {
  let starredCount = 0;
  let knownCount = 0;
  let masteredCount = 0;
  let learnedCount = 0;
  let learningCount = 0;
  let latestUpdatedAt = 0;

  if (localStore?.cards) {
    for (const entry of Object.values(localStore.cards)) {
      if (!entry) continue;
      if (entry.updatedAt > latestUpdatedAt) latestUpdatedAt = entry.updatedAt;
      const isKnown = entry.flashcard_status === 'known';
      const isMastered = entry.learn_status === 'mastered';
      const isLearned = isKnown || isMastered;
      const isLearning =
        !isLearned &&
        (entry.flashcard_status === 'learning' || entry.learn_status === 'learning');

      if (entry.is_starred) starredCount++;
      if (isKnown) knownCount++;
      if (isMastered) masteredCount++;
      if (isLearned) learnedCount++;
      if (isLearning) learningCount++;
    }
  }

  const cap = Math.max(0, cardCount);
  return {
    starredCount: Math.min(cap, starredCount),
    knownCount: Math.min(cap, knownCount),
    masteredCount: Math.min(cap, masteredCount),
    learnedCount: Math.min(cap, learnedCount),
    learningCount: Math.min(cap, learningCount),
    latestUpdatedAt,
  };
}

/**
 * Merges `/vocab` deck summaries with localStorage progress overrides.
 * - For guests (`isLoggedIn = false`), localStorage is the source of truth so `%` progress persists!
 * - For logged-in users, DB stats from `GET /api/vocab/decks` are authoritative; local stats fill in
 *   instantly before the fresh DB response arrives (or within a short grace window after a fast click).
 */
export function mergeDeckSummariesWithLocalProgress(
  decks: VocabDeckSummary[],
  localStoresByDeckId: Record<string, LocalDeckProgressStore | null>,
  opts: { isLoggedIn: boolean; fromFreshRemote: boolean; nowMs?: number }
): VocabDeckSummary[] {
  const now = opts.nowMs ?? Date.now();

  return decks.map((deck) => {
    const localStore = localStoresByDeckId[deck.id] ?? null;
    const local = computeLocalDeckStats(localStore, deck.cardCount);
    const dbLearned =
      deck.learnedCount ?? Math.max(deck.masteredCount, deck.knownCount);
    const dbLearning = deck.learningCount ?? 0;

    if (!opts.isLoggedIn) {
      return {
        ...deck,
        starredCount: local.starredCount,
        knownCount: local.knownCount,
        masteredCount: local.masteredCount,
        learnedCount: local.learnedCount,
        learningCount: local.learningCount,
      };
    }

    // Logged-in user: if we have fresh DB stats and no very recent (< 4s) local write ahead of DB, trust DB
    const hasFreshLocalWrite =
      local.latestUpdatedAt > 0 && now - local.latestUpdatedAt < 4000;
    if (opts.fromFreshRemote && !hasFreshLocalWrite) {
      return {
        ...deck,
        learnedCount: dbLearned,
        learningCount: dbLearning,
      };
    }

    // Before fresh DB settles (or within 4s grace window of an in-flight write), honor local resets or newer progress
    const recentLearnReset =
      Boolean(localStore?.learnResetAt) &&
      localStore!.learnResetAt! >= local.latestUpdatedAt;
    const recentFcReset =
      Boolean(localStore?.flashcardsResetAt) &&
      localStore!.flashcardsResetAt! >= local.latestUpdatedAt;

    const mergedMastered = recentLearnReset
      ? local.masteredCount
      : Math.max(deck.masteredCount, local.masteredCount);
    const mergedKnown = recentFcReset
      ? local.knownCount
      : Math.max(deck.knownCount, local.knownCount);
    const mergedLearned =
      recentLearnReset && recentFcReset
        ? local.learnedCount
        : Math.max(dbLearned, local.learnedCount, mergedMastered, mergedKnown);
    const mergedLearning = Math.min(
      Math.max(0, deck.cardCount - mergedLearned),
      Math.max(dbLearning, local.learningCount)
    );

    return {
      ...deck,
      starredCount: Math.max(deck.starredCount, local.starredCount),
      knownCount: mergedKnown,
      masteredCount: mergedMastered,
      learnedCount: mergedLearned,
      learningCount: mergedLearning,
    };
  });
}
