import type {
  AnswerLanguage,
  LearnOptions,
  LearnQuestionKind,
  ParsedVocabRow,
  VocabCardWithProgress,
  VocabDeckSortOption,
  VocabDeckSummary,
} from './vocab-types';

export const DEFAULT_LEARN_OPTIONS: LearnOptions = {
  shuffle: false,
  starredOnly: false,
  soundEffects: true,
  questionTypes: {
    multipleChoice: true,
    written: true,
    flashcard: true,
  },
  answerWith: {
    english: false,
    vietnamese: true,
  },
  roundSize: 7,
};

/**
 * Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Parses a single CSV/delimited line honoring double-quoted cells (e.g., `"cease", "chấm dứt, ngừng"`).
 */
function parseDelimitedLine(line: string, delimiter: string): string[] {
  if (delimiter.length > 1) {
    return line.split(delimiter).map((part) => part.trim());
  }

  const cells: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export type TermDelimiterMode = 'auto' | 'tab' | 'comma' | 'semicolon' | 'dash' | 'custom';

/**
 * Auto-detects the most likely term/definition separator from pasted or uploaded file content.
 */
export function detectDelimiter(sampleText: string): string {
  const firstNonEmpty =
    sampleText
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.length > 0) ?? '';

  if (firstNonEmpty.includes('\t')) return '\t';
  if (firstNonEmpty.includes(';')) return ';';
  if (firstNonEmpty.includes(' - ')) return ' - ';
  if (firstNonEmpty.includes(',')) return ',';
  return '\t';
}

/**
 * Parses bulk vocabulary text or uploaded .csv/.tsv/.txt file content into structured cards.
 * Supports optional 3rd column (phonetic) and 4th column (example), skips header row if detected.
 */
export function parseVocabImportText(
  rawText: string,
  options?: {
    delimiterMode?: TermDelimiterMode;
    customDelimiter?: string;
    cardSeparator?: 'newline' | 'semicolon';
  }
): {
  rows: ParsedVocabRow[];
  skippedLines: number;
  detectedDelimiter: string;
} {
  const cleaned = rawText.replace(/^\uFEFF/, '').trim();
  if (!cleaned) {
    return { rows: [], skippedLines: 0, detectedDelimiter: '\t' };
  }

  const delimiterMode = options?.delimiterMode ?? 'auto';
  const cardSeparator = options?.cardSeparator ?? 'newline';

  let delimiter = '\t';
  if (delimiterMode === 'auto') {
    delimiter = detectDelimiter(cleaned);
  } else if (delimiterMode === 'tab') {
    delimiter = '\t';
  } else if (delimiterMode === 'comma') {
    delimiter = ',';
  } else if (delimiterMode === 'semicolon') {
    delimiter = ';';
  } else if (delimiterMode === 'dash') {
    delimiter = ' - ';
  } else if (delimiterMode === 'custom') {
    delimiter = options?.customDelimiter || '\t';
  }

  const rawRecords =
    cardSeparator === 'semicolon'
      ? cleaned.split(/;\s*(?=\S)/)
      : cleaned.split(/\r?\n/);

  const rows: ParsedVocabRow[] = [];
  let skippedLines = 0;

  for (let idx = 0; idx < rawRecords.length; idx++) {
    const line = rawRecords[idx].trim();
    if (!line) continue;

    const parts = parseDelimitedLine(line, delimiter);
    const term = (parts[0] ?? '').trim();
    const definition = (parts[1] ?? '').trim();
    const phonetic = (parts[2] ?? '').trim();
    const example = (parts[3] ?? '').trim();

    // Skip common CSV header row on line 0
    if (
      idx === 0 &&
      /^(term|word|english|thuật ngữ|từ vựng)$/i.test(term) &&
      /^(definition|meaning|vietnamese|định nghĩa|nghĩa)$/i.test(definition)
    ) {
      continue;
    }

    if (!term || !definition) {
      skippedLines++;
      continue;
    }

    rows.push({
      term,
      definition,
      ...(phonetic ? { phonetic } : {}),
      ...(example ? { example } : {}),
    });
  }

  return { rows, skippedLines, detectedDelimiter: delimiter };
}

/**
 * Exports vocabulary cards to RFC-4180 compliant UTF-8 CSV (with BOM for Excel compatibility).
 */
export function exportVocabToCsv(cards: ParsedVocabRow[]): string {
  const escapeCell = (val: string) => {
    const safe = val.replace(/"/g, '""');
    return /[",\r\n]/.test(safe) ? `"${safe}"` : safe;
  };

  const lines = ['term,definition,phonetic,example'];
  for (const card of cards) {
    lines.push(
      [
        escapeCell(card.term),
        escapeCell(card.definition),
        escapeCell(card.phonetic ?? ''),
        escapeCell(card.example ?? ''),
      ].join(',')
    );
  }
  return '\uFEFF' + lines.join('\r\n');
}

/**
 * Normalizes a learner's written vocabulary response (case, spaces, surrounding punctuation).
 */
export function normalizeVocabText(raw: string): string {
  return raw
    .normalize('NFC')
    .replace(/[\u2018\u2019]/g, "'")
    .trim()
    .replace(/^[.,;:!?\-]+|[.,;:!?\-]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Evaluates a typed answer against a term or definition.
 * Accepts either the full string OR any individual synonym separated by `;`, `,`, or `/`.
 */
export function isWrittenVocabAnswerCorrect(
  userInput: string,
  expectedText: string
): boolean {
  const normalizedInput = normalizeVocabText(userInput);
  if (!normalizedInput) return false;

  const fullExpected = normalizeVocabText(expectedText);
  if (normalizedInput === fullExpected) return true;

  // Strip parenthetical clarifications e.g. "làm giảm bớt (khó khăn)"
  const withoutParens = normalizeVocabText(
    expectedText.replace(/\([^)]*\)/g, '')
  );
  if (withoutParens && normalizedInput === withoutParens) return true;

  // Split multi-meaning entries separated by `;`, `,`, or `/`
  const variants = expectedText
    .replace(/\([^)]*\)/g, '')
    .split(/[;,/]/)
    .map((part) => normalizeVocabText(part))
    .filter((part) => part.length > 0);

  return variants.some((variant) => variant === normalizedInput);
}

/**
 * Deterministic PRNG-based shuffle (SSR & hydration safe — never causes React #418 mismatch).
 */
export function deterministicShuffle<T>(items: readonly T[], seedText: string): T[] {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Builds up to 4 shuffled multiple-choice options (1 correct + up to 3 unique distractors).
 * Uses deterministic seeded shuffle so SSR and client hydration always match cleanly.
 */
export function buildMultipleChoiceOptions(
  targetCard: VocabCardWithProgress,
  allCards: VocabCardWithProgress[],
  answerLang: AnswerLanguage,
  roundSeed = 0
): Array<{ cardId: string; label: string; isCorrect: boolean }> {
  const getText = (c: VocabCardWithProgress) =>
    answerLang === 'en' ? c.term : c.definition;

  const seedBase = `${roundSeed}:${targetCard.id}:${answerLang}`;
  const correctText = getText(targetCard);
  const distractorsPool = deterministicShuffle(
    allCards.filter(
      (c) =>
        c.id !== targetCard.id &&
        normalizeVocabText(getText(c)) !== normalizeVocabText(correctText)
    ),
    `${seedBase}:distractors`
  );

  const chosenDistractors: VocabCardWithProgress[] = [];
  const seenLabels = new Set<string>([normalizeVocabText(correctText)]);

  for (const candidate of distractorsPool) {
    const key = normalizeVocabText(getText(candidate));
    if (!seenLabels.has(key)) {
      seenLabels.add(key);
      chosenDistractors.push(candidate);
    }
    if (chosenDistractors.length === 3) break;
  }

  return deterministicShuffle(
    [
      { cardId: targetCard.id, label: correctText, isCorrect: true },
      ...chosenDistractors.map((c) => ({
        cardId: c.id,
        label: getText(c),
        isCorrect: false,
      })),
    ],
    `${seedBase}:order`
  );
}

/**
 * Selects the next round of cards for Quizlet-style Learn Mode:
 * Prioritizes 'learning' (missed) cards first, then 'unseen' cards, up to `roundSize`.
 */
export function selectNextLearnRound(
  cards: VocabCardWithProgress[],
  options: Pick<LearnOptions, 'shuffle' | 'starredOnly' | 'roundSize'>
): VocabCardWithProgress[] {
  const eligible = options.starredOnly
    ? cards.filter((c) => c.is_starred)
    : cards;

  const notMastered = eligible.filter((c) => c.learn_status !== 'mastered');
  const learningFirst = notMastered.filter((c) => c.learn_status === 'learning');
  const unseenNext = notMastered.filter((c) => c.learn_status === 'unseen');

  const orderedPool = options.shuffle
    ? [...shuffleArray(learningFirst), ...shuffleArray(unseenNext)]
    : [...learningFirst, ...unseenNext];

  return orderedPool.slice(0, Math.max(1, options.roundSize));
}

/**
 * Chooses a question type enabled in LearnOptions (rotates cleanly across enabled types).
 */
export function pickQuestionKind(
  options: LearnOptions,
  cardIndex: number,
  totalDeckSize: number
): LearnQuestionKind {
  const enabled: LearnQuestionKind[] = [];
  if (options.questionTypes.multipleChoice && totalDeckSize >= 2) {
    enabled.push('multiple_choice');
  }
  if (options.questionTypes.written) {
    enabled.push('written');
  }
  if (options.questionTypes.flashcard) {
    enabled.push('flashcard');
  }

  if (enabled.length === 0) return 'flashcard';
  return enabled[cardIndex % enabled.length];
}

export function pickAnswerLanguage(
  options: LearnOptions,
  cardIndex: number
): AnswerLanguage {
  const { english, vietnamese } = options.answerWith;
  if (english && vietnamese) {
    return cardIndex % 2 === 0 ? 'vi' : 'en';
  }
  if (english) return 'en';
  return 'vi';
}

/**
 * Generates a gentle hint for a card (first word/characters with masked remainder).
 */
export function buildCardHint(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (trimmed.length <= 3) return `${trimmed[0]}...`;
  const revealCount = Math.min(3, Math.max(1, Math.floor(trimmed.length * 0.25)));
  return `${trimmed.slice(0, revealCount)}${'•'.repeat(
    Math.min(8, Math.max(2, trimmed.length - revealCount))
  )}`;
}

/**
 * Splits a combined `phonetic` string such as `(adj) /spɒnˈteɪ.ni.əs/` into
 * structured `{ partOfSpeech, ipa }` pieces for clean badge + monospace rendering.
 * Plain IPA strings like `/siːs/` return `{ partOfSpeech: '', ipa: '/siːs/' }`.
 */
export function splitPartOfSpeechAndPhonetic(raw: string | null | undefined): {
  partOfSpeech: string;
  ipa: string;
} {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) {
    return { partOfSpeech: '', ipa: '' };
  }
  const match = trimmed.match(/^\(([a-zA-Z.,/\s-]{1,20})\)\s*(.*)$/);
  if (!match) {
    return { partOfSpeech: '', ipa: trimmed };
  }
  const posInner = match[1].replace(/\s+/g, ' ').trim();
  const rest = match[2].trim();
  return {
    partOfSpeech: posInner ? `(${posInner})` : '',
    ipa: rest,
  };
}

/**
 * Generates a URL-safe slug for a user-created deck.
 */
export function slugifyDeckTitle(title: string): string {
  const base = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || 'bo-tu-vung'}-${suffix}`;
}

export interface LearnProgressSegment {
  /** Global 0-based segment index across the whole pool */
  index: number;
  /** Number of cards represented by this single segment (strictly `segmentSize`, or remainder on last segment) */
  capacity: number;
  masteredInSeg: number;
  learningInSeg: number;
  masteredPct: number;
  learningPct: number;
}

export interface LearnSegmentedProgress {
  segmentSize: number;
  stageIndex: number;
  totalStages: number;
  stageStartCount: number;
  stageEndCount: number;
  segments: LearnProgressSegment[];
}

/**
 * Splits Learn progress into segments where EACH segment represents strictly
 * `segmentSize` words (default 7 — one round), paged cleanly into stages of
 * `maxVisibleSegments` segments (default 6 segments = 42 words per stage) so
 * large decks (e.g., 242 cards) stay crisp on mobile and Segment 1 fills to 100%
 * after the first 7 words.
 */
export function computeLearnProgressSegments(
  masteredCount: number,
  learningCount: number,
  totalPoolCount: number,
  segmentSize = 7,
  maxVisibleSegments = 6
): LearnSegmentedProgress {
  const safeTotal = Math.max(0, Math.floor(totalPoolCount));
  const safeSegSize = Math.max(1, Math.floor(segmentSize));
  const safeMaxVis = Math.max(1, Math.floor(maxVisibleSegments));
  const safeMastered = Math.max(0, Math.min(safeTotal, Math.floor(masteredCount)));
  const safeLearning = Math.max(
    0,
    Math.min(safeTotal - safeMastered, Math.floor(learningCount))
  );

  if (safeTotal === 0) {
    return {
      segmentSize: safeSegSize,
      stageIndex: 0,
      totalStages: 1,
      stageStartCount: 0,
      stageEndCount: 0,
      segments: [
        {
          index: 0,
          capacity: safeSegSize,
          masteredInSeg: 0,
          learningInSeg: 0,
          masteredPct: 0,
          learningPct: 0,
        },
      ],
    };
  }

  const stageCapacity = safeMaxVis * safeSegSize;
  const totalStages = Math.max(1, Math.ceil(safeTotal / stageCapacity));
  const stageIndex = Math.min(
    totalStages - 1,
    Math.floor(safeMastered / stageCapacity)
  );
  const stageStartCount = stageIndex * stageCapacity;
  const stageEndCount = Math.min(safeTotal, stageStartCount + stageCapacity);
  const wordsInStage = stageEndCount - stageStartCount;
  const segCountInStage = Math.max(1, Math.ceil(wordsInStage / safeSegSize));
  const reviewedTotal = safeMastered + safeLearning;

  const segments: LearnProgressSegment[] = [];
  for (let i = 0; i < segCountInStage; i++) {
    const segStart = stageStartCount + i * safeSegSize;
    const segEnd = Math.min(stageEndCount, segStart + safeSegSize);
    const capacity = Math.max(1, segEnd - segStart);
    const masteredInSeg = Math.max(0, Math.min(capacity, safeMastered - segStart));
    const reviewedInSeg = Math.max(
      masteredInSeg,
      Math.min(capacity, reviewedTotal - segStart)
    );
    const learningInSeg = Math.max(0, reviewedInSeg - masteredInSeg);

    segments.push({
      index: stageIndex * safeMaxVis + i,
      capacity,
      masteredInSeg,
      learningInSeg,
      masteredPct: (masteredInSeg / capacity) * 100,
      learningPct: (learningInSeg / capacity) * 100,
    });
  }

  return {
    segmentSize: safeSegSize,
    stageIndex,
    totalStages,
    stageStartCount,
    stageEndCount,
    segments,
  };
}

export interface DeckCompletionState {
  learnedCount: number;
  learningCount: number;
  masteryPct: number;
  isAutoCompleted: boolean;
  isManualCompleted: boolean;
  isCompleted: boolean;
  status: 'completed' | 'in_progress' | 'not_started';
}

/**
 * Determines whether a study set is completed (automatically at 100% progress
 * or via manual user completion toggle), in progress, or not yet started.
 */
export function getDeckCompletionState(
  deck: VocabDeckSummary
): DeckCompletionState {
  const learnedCount =
    deck.learnedCount ?? Math.max(deck.masteredCount, deck.knownCount);
  const learningCount = deck.learningCount ?? 0;
  const masteryPct =
    deck.cardCount > 0
      ? Math.min(100, Math.round((learnedCount / deck.cardCount) * 100))
      : 0;
  const isAutoCompleted = deck.cardCount > 0 && learnedCount >= deck.cardCount;
  const isManualCompleted = Boolean(deck.isCompletedManual);
  const isCompleted = isAutoCompleted || isManualCompleted;

  const status: DeckCompletionState['status'] = isCompleted
    ? 'completed'
    : learnedCount > 0 || learningCount > 0
      ? 'in_progress'
      : 'not_started';

  return {
    learnedCount,
    learningCount,
    masteryPct,
    isAutoCompleted,
    isManualCompleted,
    isCompleted,
    status,
  };
}

/**
 * Sorts study sets with pinned decks always floating to the top, followed by
 * the user's selected sort strategy using natural Vietnamese numeric ordering.
 */
export function sortVocabDecks(
  decks: VocabDeckSummary[],
  sortBy: VocabDeckSortOption
): VocabDeckSummary[] {
  const copy = [...decks];
  const compareTitles = (a: VocabDeckSummary, b: VocabDeckSummary) =>
    a.title.localeCompare(b.title, 'vi', {
      numeric: true,
      sensitivity: 'base',
    });

  const getTimestamp = (iso?: string | null) => {
    if (!iso) return 0;
    const ms = Date.parse(iso);
    return Number.isFinite(ms) ? ms : 0;
  };

  return copy.sort((a, b) => {
    // 1. Pinned decks always appear first
    const pinDiff = Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned));
    if (pinDiff !== 0) return pinDiff;

    // When both are pinned in default mode, show most recently pinned first
    if (sortBy === 'pinned_recent' && a.isPinned && b.isPinned) {
      const pinTimeDiff = getTimestamp(b.pinnedAt) - getTimestamp(a.pinnedAt);
      if (pinTimeDiff !== 0) return pinTimeDiff;
    }

    const stateA = getDeckCompletionState(a);
    const stateB = getDeckCompletionState(b);

    switch (sortBy) {
      case 'title_asc':
        return compareTitles(a, b);
      case 'title_desc':
        return compareTitles(b, a);
      case 'progress_desc': {
        const pDiff = stateB.masteryPct - stateA.masteryPct;
        if (pDiff !== 0) return pDiff;
        return compareTitles(a, b);
      }
      case 'progress_asc': {
        const pDiff = stateA.masteryPct - stateB.masteryPct;
        if (pDiff !== 0) return pDiff;
        return compareTitles(a, b);
      }
      case 'cards_desc': {
        const cDiff = b.cardCount - a.cardCount;
        if (cDiff !== 0) return cDiff;
        return compareTitles(a, b);
      }
      case 'completed_bottom': {
        const doneDiff =
          Number(stateA.isCompleted) - Number(stateB.isCompleted);
        if (doneDiff !== 0) return doneDiff;
        return (
          getTimestamp(b.updated_at) - getTimestamp(a.updated_at) ||
          compareTitles(a, b)
        );
      }
      case 'pinned_recent':
      default: {
        const updDiff =
          getTimestamp(b.updated_at) - getTimestamp(a.updated_at);
        if (updDiff !== 0) return updDiff;
        return compareTitles(a, b);
      }
    }
  });
}
