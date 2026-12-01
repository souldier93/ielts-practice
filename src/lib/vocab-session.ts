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
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface LocalCardProgressOverride {
  is_starred?: boolean;
  flashcard_status?: FlashcardStatus;
  learn_status?: LearnStatus;
  correct_count?: number;
  wrong_count?: number;
  updatedAt: number;
  flashcardUpdatedAt?: number;
  learnUpdatedAt?: number;
  starredUpdatedAt?: number;
  /** True while this local write has not yet been confirmed persisted by the server */
  pendingSync?: boolean;
}

export interface LocalDeckProgressStore {
  cards: Record<string, LocalCardProgressOverride>;
  flashcardsResetAt?: number;
  learnResetAt?: number;
  flashcardsResetPendingSync?: boolean;
  learnResetPendingSync?: boolean;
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

export interface VocabProgressSyncItem {
  cardId: string;
  deckId: string;
  is_starred?: boolean;
  flashcard_status?: FlashcardStatus;
  learn_status?: LearnStatus;
  correct_count?: number;
  wrong_count?: number;
  updatedAt: number;
  source: 'guest' | 'user';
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

export function hasMeaningfulCardProgress(
  entry?: Partial<LocalCardProgressOverride> | null
): boolean {
  if (!entry) return false;
  return Boolean(
    entry.is_starred === true ||
      (entry.flashcard_status && entry.flashcard_status !== 'unseen') ||
      (entry.learn_status && entry.learn_status !== 'unseen') ||
      (typeof entry.correct_count === 'number' && entry.correct_count > 0) ||
      (typeof entry.wrong_count === 'number' && entry.wrong_count > 0)
  );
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

function saveLocalDeckProgress(
  userKey: string,
  deckId: string,
  store: LocalDeckProgressStore
): void {
  if (typeof window === 'undefined') return;
  const key = `${PROGRESS_PREFIX}:${userKey}:${deckId}`;
  try {
    window.localStorage.setItem(key, JSON.stringify(store));
  } catch {
    // Ignore quota errors
  }
}

export function listLocalProgressDeckIds(userKey: string): string[] {
  if (typeof window === 'undefined') return [];
  const prefix = `${PROGRESS_PREFIX}:${userKey}:`;
  const deckIds: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        const deckId = key.slice(prefix.length).trim();
        if (deckId) deckIds.push(deckId);
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return deckIds;
}

export function writeLocalCardProgressPatch(
  userKey: string,
  deckId: string,
  cardId: string,
  patch: Partial<
    Omit<
      LocalCardProgressOverride,
      'updatedAt' | 'flashcardUpdatedAt' | 'learnUpdatedAt' | 'starredUpdatedAt'
    >
  >,
  opts?: { pendingSync?: boolean; nowMs?: number }
): number {
  const now = opts?.nowMs ?? Date.now();
  if (typeof window === 'undefined') return now;
  const current = readLocalDeckProgress(userKey, deckId);
  const prev = current.cards[cardId];
  const nextPendingSync =
    typeof opts?.pendingSync === 'boolean'
      ? opts.pendingSync
      : typeof patch.pendingSync === 'boolean'
      ? patch.pendingSync
      : true;

  current.cards[cardId] = {
    ...prev,
    ...patch,
    updatedAt: now,
    ...(typeof patch.flashcard_status === 'string'
      ? { flashcardUpdatedAt: now }
      : {}),
    ...(typeof patch.learn_status === 'string' ? { learnUpdatedAt: now } : {}),
    ...(typeof patch.is_starred === 'boolean' ? { starredUpdatedAt: now } : {}),
    pendingSync: nextPendingSync,
  };

  saveLocalDeckProgress(userKey, deckId, current);
  return now;
}

export function markLocalCardsSynced(
  userKey: string,
  deckId: string,
  cardIds: string[],
  syncedAtMs: number
): void {
  if (typeof window === 'undefined' || cardIds.length === 0) return;
  const current = readLocalDeckProgress(userKey, deckId);
  let changed = false;

  for (const cardId of cardIds) {
    const entry = current.cards[cardId];
    if (!entry) continue;
    if (entry.updatedAt <= syncedAtMs && entry.pendingSync !== false) {
      current.cards[cardId] = {
        ...entry,
        pendingSync: false,
      };
      changed = true;
    }
  }

  if (changed) {
    saveLocalDeckProgress(userKey, deckId, current);
  }
}

export function clearLocalDeckModeProgress(
  userKey: string,
  deckId: string,
  mode: 'flashcards' | 'learn',
  opts?: { pendingSync?: boolean; nowMs?: number }
): number {
  const now = opts?.nowMs ?? Date.now();
  if (typeof window === 'undefined') return now;
  const current = readLocalDeckProgress(userKey, deckId);
  const nextCards: Record<string, LocalCardProgressOverride> = {};

  for (const [cid, entry] of Object.entries(current.cards)) {
    // Only touch the reset mode's status & per-mode timestamp so we never clobber the other mode!
    if (mode === 'flashcards') {
      nextCards[cid] = {
        ...entry,
        flashcard_status: 'unseen',
        flashcardUpdatedAt: now,
      };
    } else {
      nextCards[cid] = {
        ...entry,
        learn_status: 'unseen',
        learnUpdatedAt: now,
      };
    }
  }

  const nextStore: LocalDeckProgressStore = {
    ...current,
    cards: nextCards,
    ...(mode === 'flashcards'
      ? {
          flashcardsResetAt: now,
          flashcardsResetPendingSync: opts?.pendingSync ?? true,
        }
      : {
          learnResetAt: now,
          learnResetPendingSync: opts?.pendingSync ?? true,
        }),
  };

  saveLocalDeckProgress(userKey, deckId, nextStore);
  return now;
}

export function markLocalDeckResetSynced(
  userKey: string,
  deckId: string,
  mode: 'flashcards' | 'learn',
  resetAtMs: number
): void {
  if (typeof window === 'undefined') return;
  const current = readLocalDeckProgress(userKey, deckId);
  let changed = false;

  if (
    mode === 'flashcards' &&
    current.flashcardsResetPendingSync &&
    (current.flashcardsResetAt ?? 0) <= resetAtMs
  ) {
    current.flashcardsResetPendingSync = false;
    changed = true;
  } else if (
    mode === 'learn' &&
    current.learnResetPendingSync &&
    (current.learnResetAt ?? 0) <= resetAtMs
  ) {
    current.learnResetPendingSync = false;
    changed = true;
  }

  if (changed) {
    saveLocalDeckProgress(userKey, deckId, current);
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
 * Merges a user's local progress store with any pending anonymous `guest` store on the
 * same browser so progress studied before logging in (or while local DB was waking up)
 * is immediately visible instead of vanishing.
 */
export function combineUserAndGuestLocalStores(
  userStore: LocalDeckProgressStore | null,
  guestStore: LocalDeckProgressStore | null
): LocalDeckProgressStore {
  const mergedCards: Record<string, LocalCardProgressOverride> = {};

  if (guestStore?.cards) {
    for (const [cardId, guestEntry] of Object.entries(guestStore.cards)) {
      if (!guestEntry || !hasMeaningfulCardProgress(guestEntry)) continue;
      mergedCards[cardId] = {
        ...guestEntry,
        pendingSync: true,
      };
    }
  }

  if (userStore?.cards) {
    for (const [cardId, userEntry] of Object.entries(userStore.cards)) {
      if (!userEntry) continue;
      const existing = mergedCards[cardId];
      if (!existing) {
        mergedCards[cardId] = userEntry;
        continue;
      }

      const guestFcTs = existing.flashcardUpdatedAt ?? existing.updatedAt;
      const userFcTs = userEntry.flashcardUpdatedAt ?? userEntry.updatedAt;
      const guestLearnTs = existing.learnUpdatedAt ?? existing.updatedAt;
      const userLearnTs = userEntry.learnUpdatedAt ?? userEntry.updatedAt;
      const guestStarTs = existing.starredUpdatedAt ?? existing.updatedAt;
      const userStarTs = userEntry.starredUpdatedAt ?? userEntry.updatedAt;

      mergedCards[cardId] = {
        ...existing,
        ...userEntry,
        flashcard_status:
          userEntry.flashcard_status && userFcTs >= guestFcTs
            ? userEntry.flashcard_status
            : existing.flashcard_status ?? userEntry.flashcard_status,
        learn_status:
          userEntry.learn_status && userLearnTs >= guestLearnTs
            ? userEntry.learn_status
            : existing.learn_status ?? userEntry.learn_status,
        is_starred:
          typeof userEntry.is_starred === 'boolean' && userStarTs >= guestStarTs
            ? userEntry.is_starred
            : typeof existing.is_starred === 'boolean'
            ? existing.is_starred
            : userEntry.is_starred,
        correct_count: Math.max(
          existing.correct_count ?? 0,
          userEntry.correct_count ?? 0
        ),
        wrong_count: Math.max(
          existing.wrong_count ?? 0,
          userEntry.wrong_count ?? 0
        ),
        updatedAt: Math.max(existing.updatedAt, userEntry.updatedAt),
        flashcardUpdatedAt: Math.max(guestFcTs, userFcTs),
        learnUpdatedAt: Math.max(guestLearnTs, userLearnTs),
        starredUpdatedAt: Math.max(guestStarTs, userStarTs),
        pendingSync: Boolean(existing.pendingSync || userEntry.pendingSync),
      };
    }
  }

  return {
    cards: mergedCards,
    flashcardsResetAt: userStore?.flashcardsResetAt,
    learnResetAt: userStore?.learnResetAt,
    flashcardsResetPendingSync: userStore?.flashcardsResetPendingSync,
    learnResetPendingSync: userStore?.learnResetPendingSync,
  };
}

/**
 * Pure helper to collect all cards from `guest` and `user` local stores that have not
 * yet been persisted in the remote database.
 */
export function collectUnsyncedVocabProgressItems(params: {
  userStoresByDeckId: Record<string, LocalDeckProgressStore | null>;
  guestStoresByDeckId?: Record<string, LocalDeckProgressStore | null>;
  remoteRowsByDeckId?: Record<string, VocabCardProgress[]>;
}): VocabProgressSyncItem[] {
  const { userStoresByDeckId, guestStoresByDeckId = {}, remoteRowsByDeckId = {} } =
    params;

  const deckIds = new Set<string>([
    ...Object.keys(userStoresByDeckId),
    ...Object.keys(guestStoresByDeckId),
  ]);

  const itemsByCard = new Map<string, VocabProgressSyncItem>();

  for (const deckId of deckIds) {
    if (!UUID_RE.test(deckId)) continue;

    const remoteMap = new Map<string, VocabCardProgress>();
    for (const row of remoteRowsByDeckId[deckId] ?? []) {
      remoteMap.set(row.card_id, row);
    }

    const guestStore = guestStoresByDeckId[deckId];
    if (guestStore?.cards) {
      for (const [cardId, entry] of Object.entries(guestStore.cards)) {
        if (!UUID_RE.test(cardId) || !hasMeaningfulCardProgress(entry)) continue;
        itemsByCard.set(cardId, {
          cardId,
          deckId,
          ...(typeof entry.is_starred === 'boolean'
            ? { is_starred: entry.is_starred }
            : {}),
          ...(entry.flashcard_status
            ? { flashcard_status: entry.flashcard_status }
            : {}),
          ...(entry.learn_status ? { learn_status: entry.learn_status } : {}),
          ...(typeof entry.correct_count === 'number'
            ? { correct_count: entry.correct_count }
            : {}),
          ...(typeof entry.wrong_count === 'number'
            ? { wrong_count: entry.wrong_count }
            : {}),
          updatedAt: entry.updatedAt || Date.now(),
          source: 'guest',
        });
      }
    }

    const userStore = userStoresByDeckId[deckId];
    if (userStore?.cards) {
      for (const [cardId, entry] of Object.entries(userStore.cards)) {
        if (!UUID_RE.test(cardId) || !entry) continue;
        const remote = remoteMap.get(cardId);
        const remoteTs = remote?.updated_at ? Date.parse(remote.updated_at) : 0;

        const isExplicitPending = entry.pendingSync === true;
        // Legacy entries created before `pendingSync` existed: if DB has no row (or is older) and local has real progress, sync them!
        const isLegacyUnsynced =
          entry.pendingSync === undefined &&
          hasMeaningfulCardProgress(entry) &&
          (!remote || entry.updatedAt > remoteTs);

        if (!isExplicitPending && !isLegacyUnsynced) continue;

        const prev = itemsByCard.get(cardId);
        if (!prev) {
          itemsByCard.set(cardId, {
            cardId,
            deckId,
            ...(typeof entry.is_starred === 'boolean'
              ? { is_starred: entry.is_starred }
              : {}),
            ...(entry.flashcard_status
              ? { flashcard_status: entry.flashcard_status }
              : {}),
            ...(entry.learn_status ? { learn_status: entry.learn_status } : {}),
            ...(typeof entry.correct_count === 'number'
              ? { correct_count: entry.correct_count }
              : {}),
            ...(typeof entry.wrong_count === 'number'
              ? { wrong_count: entry.wrong_count }
              : {}),
            updatedAt: entry.updatedAt || Date.now(),
            source: 'user',
          });
        } else {
          itemsByCard.set(cardId, {
            ...prev,
            is_starred:
              typeof entry.is_starred === 'boolean'
                ? entry.is_starred
                : prev.is_starred,
            flashcard_status:
              entry.flashcard_status && entry.updatedAt >= prev.updatedAt
                ? entry.flashcard_status
                : prev.flashcard_status ?? entry.flashcard_status,
            learn_status:
              entry.learn_status && entry.updatedAt >= prev.updatedAt
                ? entry.learn_status
                : prev.learn_status ?? entry.learn_status,
            correct_count: Math.max(
              prev.correct_count ?? 0,
              entry.correct_count ?? 0
            ),
            wrong_count: Math.max(prev.wrong_count ?? 0, entry.wrong_count ?? 0),
            updatedAt: Math.max(prev.updatedAt, entry.updatedAt || 0),
            source: 'user',
          });
        }
      }
    }
  }

  return Array.from(itemsByCard.values());
}

/**
 * Merges base cards with fresh remote DB progress rows AND localStorage overrides.
 * Uses per-field timestamps so resetting or updating one mode never clobbers another mode.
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
    let flashcard_status = remote
      ? remote.flashcard_status
      : card.flashcard_status;
    let learn_status = remote ? remote.learn_status : card.learn_status;
    let correct_count = remote ? remote.correct_count : card.correct_count;
    let wrong_count = remote ? remote.wrong_count : card.wrong_count;

    const remoteTs = remote?.updated_at ? Date.parse(remote.updated_at) : 0;

    // If user reset a mode locally more recently than remote updated_at, honor reset for THAT mode only
    if (
      localStore?.flashcardsResetAt &&
      localStore.flashcardsResetAt > remoteTs
    ) {
      flashcard_status = 'unseen';
    }
    if (localStore?.learnResetAt && localStore.learnResetAt > remoteTs) {
      learn_status = 'unseen';
    }

    if (local) {
      const localStarTs = local.starredUpdatedAt ?? local.updatedAt;
      const localFcTs = local.flashcardUpdatedAt ?? local.updatedAt;
      const localLearnTs = local.learnUpdatedAt ?? local.updatedAt;
      const forcePending = local.pendingSync === true;

      if (
        typeof local.is_starred === 'boolean' &&
        (!remote ||
          localStarTs > remoteTs ||
          (forcePending && localStarTs >= remoteTs))
      ) {
        is_starred = local.is_starred;
      }

      if (
        local.flashcard_status &&
        (!remote ||
          localFcTs > remoteTs ||
          (forcePending && localFcTs >= remoteTs)) &&
        (!localStore?.flashcardsResetAt ||
          localFcTs >= localStore.flashcardsResetAt)
      ) {
        flashcard_status = local.flashcard_status;
      }

      if (
        local.learn_status &&
        (!remote ||
          localLearnTs > remoteTs ||
          (forcePending && localLearnTs >= remoteTs)) &&
        (!localStore?.learnResetAt || localLearnTs >= localStore.learnResetAt)
      ) {
        learn_status = local.learn_status;
      }

      if (
        typeof local.correct_count === 'number' &&
        (!remote || local.updatedAt > remoteTs || forcePending)
      ) {
        correct_count = Math.max(correct_count, local.correct_count);
      }
      if (
        typeof local.wrong_count === 'number' &&
        (!remote || local.updatedAt > remoteTs || forcePending)
      ) {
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
        const safeIdx = Math.max(
          0,
          Math.min(validSnapIds.length, snap.currentIndex)
        );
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

      const snapSet = new Set(validSnapIds);
      const addedIds = eligible
        .map((c) => c.id)
        .filter((id) => !snapSet.has(id));
      const mergedQueue = [...validSnapIds, ...addedIds];
      const results = buildResultsFromCards(mergedQueue);

      let resumeIdx = Math.max(
        0,
        Math.min(mergedQueue.length, snap.currentIndex)
      );
      const trackProgress = snap.trackProgress !== false;

      if (
        trackProgress &&
        resumeIdx < mergedQueue.length &&
        results[mergedQueue[resumeIdx]]
      ) {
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
 * Tallies per-deck progress counts from a localStorage store so guest users, pending
 * offline/unsynced writes, and fast client-side navigations always display accurate `%` bars.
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
  hasPendingSync: boolean;
} {
  let starredCount = 0;
  let knownCount = 0;
  let masteredCount = 0;
  let learnedCount = 0;
  let learningCount = 0;
  let latestUpdatedAt = 0;
  let hasPendingSync = Boolean(
    localStore?.flashcardsResetPendingSync || localStore?.learnResetPendingSync
  );

  if (localStore?.cards) {
    for (const entry of Object.values(localStore.cards)) {
      if (!entry) continue;
      if (entry.updatedAt > latestUpdatedAt) latestUpdatedAt = entry.updatedAt;
      if (entry.pendingSync === true) hasPendingSync = true;

      const isKnown = entry.flashcard_status === 'known';
      const isMastered = entry.learn_status === 'mastered';
      const isLearned = isKnown || isMastered;
      const isLearning =
        !isLearned &&
        (entry.flashcard_status === 'learning' ||
          entry.learn_status === 'learning');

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
    hasPendingSync,
  };
}

/**
 * Merges `/vocab` deck summaries with localStorage progress overrides.
 * - For guests (`isLoggedIn = false`), localStorage is the source of truth so `%` progress persists.
 * - For logged-in users, DB stats from `GET /api/vocab/decks` are authoritative once confirmed,
 *   EXCEPT when there are unsynced/pending local writes (e.g., failed POST, guest progress being
 *   migrated, or in-flight writes within a short grace window) — never silently drop unsynced progress!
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

    const hasFreshLocalWrite =
      local.latestUpdatedAt > 0 && now - local.latestUpdatedAt < 4000;
    const hasUnsyncedLocalProgress = local.hasPendingSync || hasFreshLocalWrite;

    if (opts.fromFreshRemote && !hasUnsyncedLocalProgress) {
      return {
        ...deck,
        learnedCount: dbLearned,
        learningCount: dbLearning,
      };
    }

    const recentLearnReset =
      Boolean(localStore?.learnResetAt) &&
      (localStore?.learnResetPendingSync ||
        localStore!.learnResetAt! >= local.latestUpdatedAt);
    const recentFcReset =
      Boolean(localStore?.flashcardsResetAt) &&
      (localStore?.flashcardsResetPendingSync ||
        localStore!.flashcardsResetAt! >= local.latestUpdatedAt);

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

// ============================================================================
// Client-side Durable Persistence & Auto-Sync Helpers (Browser Only)
// ============================================================================

const perCardWriteChains = new Map<string, Promise<boolean>>();
const inFlightSyncByScope = new Map<
  string,
  Promise<{ syncedCount: number; migratedGuest: boolean; failed: boolean }>
>();

/**
 * Writes a card progress change locally (marked `pendingSync: true`), then serializes
 * the network POST per cardId so rapid clicks (e.g. star + known, wrong + override)
 * never race on the server. Clears `pendingSync` ONLY on confirmed HTTP 2xx.
 */
export async function persistVocabCardProgress(params: {
  userKey: string;
  isLoggedIn: boolean;
  deckId: string;
  cardId: string;
  patch: {
    is_starred?: boolean;
    flashcard_status?: FlashcardStatus;
    learn_status?: LearnStatus;
    incrementCorrect?: boolean;
    incrementWrong?: boolean;
  };
  localCounts?: { correct_count?: number; wrong_count?: number };
}): Promise<{ ok: boolean }> {
  const { userKey, isLoggedIn, deckId, cardId, patch, localCounts } = params;

  const writtenAt = writeLocalCardProgressPatch(
    userKey,
    deckId,
    cardId,
    {
      ...(typeof patch.is_starred === 'boolean'
        ? { is_starred: patch.is_starred }
        : {}),
      ...(patch.flashcard_status
        ? { flashcard_status: patch.flashcard_status }
        : {}),
      ...(patch.learn_status ? { learn_status: patch.learn_status } : {}),
      ...(typeof localCounts?.correct_count === 'number'
        ? { correct_count: localCounts.correct_count }
        : {}),
      ...(typeof localCounts?.wrong_count === 'number'
        ? { wrong_count: localCounts.wrong_count }
        : {}),
    },
    { pendingSync: true }
  );

  if (!isLoggedIn || typeof window === 'undefined') {
    return { ok: true };
  }

  const chainKey = `${userKey}:${cardId}`;
  const prevChain = perCardWriteChains.get(chainKey) ?? Promise.resolve(true);

  const nextTask = prevChain.catch(() => false).then(async () => {
    try {
      const res = await fetch('/api/vocab/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          cardId,
          deckId,
          ...patch,
        }),
      });
      if (!res.ok) {
        return false;
      }
      markLocalCardsSynced(userKey, deckId, [cardId], writtenAt);
      return true;
    } catch {
      return false;
    }
  });

  perCardWriteChains.set(chainKey, nextTask);
  const ok = await nextTask;
  if (perCardWriteChains.get(chainKey) === nextTask) {
    perCardWriteChains.delete(chainKey);
  }
  return { ok };
}

function clearGuestDeckStorage(deckId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${PROGRESS_PREFIX}:guest:${deckId}`);
  } catch {
    // Ignore
  }
  clearFlashcardSession('guest', deckId);
  clearLearnSession('guest', deckId);
}

function migrateGuestSessionsToUser(userId: string, deckId: string): void {
  if (typeof window === 'undefined') return;
  for (const starredOnly of [false, true]) {
    const guestFc = readFlashcardSession('guest', deckId, starredOnly);
    const userFc = readFlashcardSession(userId, deckId, starredOnly);
    if (guestFc && !userFc) {
      const { updatedAt: _ts, ...rest } = guestFc;
      void _ts;
      writeFlashcardSession(userId, deckId, starredOnly, rest);
    }

    const guestLearn = readLearnSession('guest', deckId, starredOnly);
    const userLearn = readLearnSession(userId, deckId, starredOnly);
    if (guestLearn && !userLearn) {
      const { updatedAt: _ts, ...rest } = guestLearn;
      void _ts;
      writeLearnSession(userId, deckId, starredOnly, rest);
    }
  }
}

/**
 * Pushes any anonymous `guest` localStorage vocab progress AND any unsynced/failed
 * `userId` local writes to `/api/vocab/progress` in a batch, then clears guest keys
 * once confirmed by the server so multi-account isolation is preserved.
 */
export async function syncLocalVocabProgressToServer(
  userId: string,
  opts?: {
    deckId?: string;
    remoteRows?: VocabCardProgress[];
  }
): Promise<{ syncedCount: number; migratedGuest: boolean; failed: boolean }> {
  if (typeof window === 'undefined' || !userId || userId === 'guest') {
    return { syncedCount: 0, migratedGuest: false, failed: false };
  }

  const scopeKey = `${userId}:${opts?.deckId ?? '__all__'}`;
  const existingInFlight = inFlightSyncByScope.get(scopeKey);
  if (existingInFlight) {
    return existingInFlight;
  }

  const runSync = async () => {
    const snapshotNow = Date.now();
    const targetDeckIds = opts?.deckId
      ? [opts.deckId]
      : Array.from(
          new Set([
            ...listLocalProgressDeckIds(userId),
            ...listLocalProgressDeckIds('guest'),
          ])
        );

    if (targetDeckIds.length === 0) {
      return { syncedCount: 0, migratedGuest: false, failed: false };
    }

    const userStoresByDeckId: Record<string, LocalDeckProgressStore | null> = {};
    const guestStoresByDeckId: Record<string, LocalDeckProgressStore | null> =
      {};
    let hadFailure = false;

    for (const deckId of targetDeckIds) {
      const userStore = readLocalDeckProgress(userId, deckId);
      const guestStore = readLocalDeckProgress('guest', deckId);
      userStoresByDeckId[deckId] = userStore;
      guestStoresByDeckId[deckId] = guestStore;

      // 1. Flush pending mode resets first so subsequent card updates aren't undone
      for (const mode of ['flashcards', 'learn'] as const) {
        const isPendingReset =
          mode === 'flashcards'
            ? userStore.flashcardsResetPendingSync
            : userStore.learnResetPendingSync;
        const resetAt =
          mode === 'flashcards'
            ? userStore.flashcardsResetAt
            : userStore.learnResetAt;

        if (isPendingReset && resetAt && UUID_RE.test(deckId)) {
          try {
            const res = await fetch(
              `/api/vocab/progress?deckId=${encodeURIComponent(
                deckId
              )}&mode=${mode}`,
              { method: 'DELETE', keepalive: true }
            );
            if (res.ok) {
              markLocalDeckResetSynced(userId, deckId, mode, resetAt);
            } else {
              hadFailure = true;
            }
          } catch {
            hadFailure = true;
          }
        }
      }
    }

    const remoteRowsByDeckId: Record<string, VocabCardProgress[]> =
      opts?.deckId && opts?.remoteRows
        ? { [opts.deckId]: opts.remoteRows }
        : {};

    const items = collectUnsyncedVocabProgressItems({
      userStoresByDeckId,
      guestStoresByDeckId,
      remoteRowsByDeckId,
    });

    if (items.length === 0) {
      return { syncedCount: 0, migratedGuest: false, failed: hadFailure };
    }

    try {
      const res = await fetch('/api/vocab/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          items: items.map((item) => ({
            cardId: item.cardId,
            deckId: item.deckId,
            ...(typeof item.is_starred === 'boolean'
              ? { is_starred: item.is_starred }
              : {}),
            ...(item.flashcard_status
              ? { flashcard_status: item.flashcard_status }
              : {}),
            ...(item.learn_status ? { learn_status: item.learn_status } : {}),
            ...(typeof item.correct_count === 'number'
              ? { correct_count: item.correct_count }
              : {}),
            ...(typeof item.wrong_count === 'number'
              ? { wrong_count: item.wrong_count }
              : {}),
            mergeStrategy: item.source === 'guest' ? 'preserve_higher' : 'overwrite',
          })),
        }),
      });

      if (!res.ok) {
        return { syncedCount: 0, migratedGuest: false, failed: true };
      }

      const payload = (await res.json().catch(() => null)) as
        | { syncedCount?: number }
        | null;

      // Mark synced in user's local store & migrate/clean up guest keys
      const syncedByDeck = new Map<string, string[]>();
      const guestDecksMigrated = new Set<string>();

      for (const [deckId, guestStore] of Object.entries(guestStoresByDeckId)) {
        if (!guestStore?.cards || !UUID_RE.test(deckId)) continue;
        const meaningfulGuestEntries = Object.entries(guestStore.cards).filter(
          ([cardId, entry]) =>
            UUID_RE.test(cardId) && hasMeaningfulCardProgress(entry)
        );
        if (meaningfulGuestEntries.length === 0) continue;

        guestDecksMigrated.add(deckId);
        const existingUserStore = readLocalDeckProgress(userId, deckId);
        for (const [cardId, entry] of meaningfulGuestEntries) {
          const userExisting = existingUserStore.cards[cardId];
          if (!userExisting || entry.updatedAt > userExisting.updatedAt) {
            writeLocalCardProgressPatch(
              userId,
              deckId,
              cardId,
              {
                ...(typeof entry.is_starred === 'boolean'
                  ? { is_starred: entry.is_starred }
                  : {}),
                ...(entry.flashcard_status
                  ? { flashcard_status: entry.flashcard_status }
                  : {}),
                ...(entry.learn_status
                  ? { learn_status: entry.learn_status }
                  : {}),
                ...(typeof entry.correct_count === 'number'
                  ? { correct_count: entry.correct_count }
                  : {}),
                ...(typeof entry.wrong_count === 'number'
                  ? { wrong_count: entry.wrong_count }
                  : {}),
              },
              { pendingSync: false, nowMs: entry.updatedAt }
            );
          }
        }
      }

      for (const item of items) {
        const list = syncedByDeck.get(item.deckId) ?? [];
        list.push(item.cardId);
        syncedByDeck.set(item.deckId, list);
      }

      for (const [deckId, cardIds] of syncedByDeck.entries()) {
        markLocalCardsSynced(userId, deckId, cardIds, snapshotNow);
      }

      for (const deckId of guestDecksMigrated) {
        migrateGuestSessionsToUser(userId, deckId);
        clearGuestDeckStorage(deckId);
      }

      return {
        syncedCount: payload?.syncedCount ?? items.length,
        migratedGuest: guestDecksMigrated.size > 0,
        failed: hadFailure,
      };
    } catch {
      return { syncedCount: 0, migratedGuest: false, failed: true };
    }
  };

  const promise = runSync().finally(() => {
    if (inFlightSyncByScope.get(scopeKey) === promise) {
      inFlightSyncByScope.delete(scopeKey);
    }
  });

  inFlightSyncByScope.set(scopeKey, promise);
  return promise;
}
