import { countWords, normalizeAnswer } from '../grading';
import type {
  MockDraft,
  MockItemResult,
  MockQuestion,
  MockResult,
  MockSection,
  MockTest,
  PublicMockQuestionGroup,
  PublicMockTest,
} from './types';

/**
 * Official IELTS Listening raw score (out of 40) -> Band score table.
 */
export function rawListeningToBand(raw: number, total = 40): number {
  if (total <= 0) return 0;
  const scaled = total === 40 ? raw : Math.round((raw / total) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 32) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 26) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 18) return 5.5;
  if (scaled >= 16) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 6) return 3.5;
  if (scaled >= 4) return 3.0;
  if (scaled >= 1) return 2.5;
  return 0;
}

/**
 * Official IELTS Academic Reading raw score (out of 40) -> Band score table.
 */
export function rawReadingToBand(raw: number, total = 40): number {
  if (total <= 0) return 0;
  const scaled = total === 40 ? raw : Math.round((raw / total) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 33) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 27) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 19) return 5.5;
  if (scaled >= 15) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 8) return 3.5;
  if (scaled >= 6) return 3.0;
  if (scaled >= 4) return 2.5;
  if (scaled >= 1) return 2.0;
  return 0;
}

/**
 * Official IELTS band rounding to nearest 0.5:
 * .25 rounds up to .5; .75 rounds up to the next whole band.
 */
export function roundIeltsBand(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  const clamped = Math.min(9.0, Math.max(0, value));
  return Math.round(clamped * 2) / 2;
}

/**
 * Computes IELTS Writing band from Task 1 (1/3 weight) and Task 2 (2/3 weight).
 */
export function computeWritingBand(
  task1Band: number | null,
  task2Band: number | null
): number | null {
  if (task1Band === null && task2Band === null) return null;
  if (task1Band !== null && task2Band !== null) {
    return roundIeltsBand((task1Band + task2Band * 2) / 3);
  }
  return roundIeltsBand((task1Band ?? task2Band) as number);
}

/**
 * Computes Overall Band across available bands (Listening, Reading, and optional Writing).
 */
export function computeOverallBand(bands: Array<number | null | undefined>): number {
  const valid = bands.filter(
    (b): b is number => typeof b === 'number' && Number.isFinite(b) && b > 0
  );
  if (valid.length === 0) return 0;
  const avg = valid.reduce((sum, b) => sum + b, 0) / valid.length;
  return roundIeltsBand(avg);
}

function normalizeForMock(raw: string, ignoreSpaces?: boolean): string {
  const base = normalizeAnswer(raw).replace(/^£\s*/g, '').replace(/\s*£$/g, '');
  return ignoreSpaces ? base.replace(/\s+/g, '') : base;
}

export function isMockQuestionCorrect(
  userAnswer: string | undefined | null,
  question: MockQuestion
): boolean {
  const normalizedUser = normalizeForMock(userAnswer ?? '', question.ignoreSpaces);
  if (!normalizedUser) return false;

  const acceptedList = [question.answer, ...(question.accepted ?? [])];
  return acceptedList.some(
    (candidate) =>
      normalizeForMock(candidate, question.ignoreSpaces) === normalizedUser
  );
}

export function getAllListeningQuestions(test: MockTest): MockQuestion[] {
  return test.listening.parts.flatMap((p) => p.groups.flatMap((g) => g.questions));
}

export function getAllReadingQuestions(test: MockTest): MockQuestion[] {
  return test.reading.passages.flatMap((p) => p.groups.flatMap((g) => g.questions));
}

export function createInitialMockDraft(test: MockTest): MockDraft {
  return {
    answers: {},
    flagged: [],
    essays: { task1: '', task2: '' },
    remaining: {
      listening: test.listening.minutes * 60,
      reading: test.reading.minutes * 60,
      writing: test.writing.minutes * 60,
    },
    played: [],
    allowReplay: false,
  };
}

export function mergeMockDraft(base: MockDraft, patch?: Partial<MockDraft>): MockDraft {
  if (!patch) return base;
  return {
    answers: patch.answers ? { ...base.answers, ...patch.answers } : base.answers,
    flagged: Array.isArray(patch.flagged) ? patch.flagged : base.flagged,
    essays: patch.essays
      ? {
          task1:
            typeof patch.essays.task1 === 'string'
              ? patch.essays.task1
              : base.essays.task1,
          task2:
            typeof patch.essays.task2 === 'string'
              ? patch.essays.task2
              : base.essays.task2,
        }
      : base.essays,
    remaining: patch.remaining
      ? {
          listening:
            typeof patch.remaining.listening === 'number'
              ? Math.max(0, Math.round(patch.remaining.listening))
              : base.remaining.listening,
          reading:
            typeof patch.remaining.reading === 'number'
              ? Math.max(0, Math.round(patch.remaining.reading))
              : base.remaining.reading,
          writing:
            typeof patch.remaining.writing === 'number'
              ? Math.max(0, Math.round(patch.remaining.writing))
              : base.remaining.writing,
        }
      : base.remaining,
    played: Array.isArray(patch.played) ? patch.played : base.played,
    allowReplay:
      typeof patch.allowReplay === 'boolean'
        ? patch.allowReplay
        : base.allowReplay,
  };
}

/**
 * Grades a full mock test attempt (Listening + Reading auto-graded, Writing word counts & optional self-band).
 */
export function gradeMockTest(
  test: MockTest,
  draft: MockDraft,
  selfWriting?: { selfTask1?: number | null; selfTask2?: number | null }
): MockResult {
  const listeningQs = getAllListeningQuestions(test);
  const readingQs = getAllReadingQuestions(test);
  const items: Record<string, MockItemResult> = {};

  let listeningRaw = 0;
  for (const q of listeningQs) {
    const rawUser = (draft.answers[q.id] ?? '').trim();
    const correct = isMockQuestionCorrect(rawUser, q);
    if (correct) listeningRaw += 1;
    items[q.id] = { user: rawUser, correct };
  }

  let readingRaw = 0;
  for (const q of readingQs) {
    const rawUser = (draft.answers[q.id] ?? '').trim();
    const correct = isMockQuestionCorrect(rawUser, q);
    if (correct) readingRaw += 1;
    items[q.id] = { user: rawUser, correct };
  }

  const listeningBand = rawListeningToBand(listeningRaw, listeningQs.length);
  const readingBand = rawReadingToBand(readingRaw, readingQs.length);

  const selfTask1 = selfWriting?.selfTask1 ?? null;
  const selfTask2 = selfWriting?.selfTask2 ?? null;
  const writingBand = computeWritingBand(selfTask1, selfTask2);

  const overall = computeOverallBand(
    writingBand !== null
      ? [listeningBand, readingBand, writingBand]
      : [listeningBand, readingBand]
  );

  return {
    listening: {
      raw: listeningRaw,
      total: listeningQs.length,
      band: listeningBand,
    },
    reading: {
      raw: readingRaw,
      total: readingQs.length,
      band: readingBand,
    },
    items,
    writing: {
      task1Words: countWords(draft.essays.task1),
      task2Words: countWords(draft.essays.task2),
      selfTask1,
      selfTask2,
      band: writingBand,
    },
    overall,
    overallIncludesWriting: writingBand !== null,
  };
}

function stripGroup(g: MockTest['listening']['parts'][number]['groups'][number]): PublicMockQuestionGroup {
  return {
    id: g.id,
    type: g.type,
    title: g.title,
    instructions: g.instructions,
    ...(g.options ? { options: g.options } : {}),
    ...(g.optionsTitle ? { optionsTitle: g.optionsTitle } : {}),
    questions: g.questions.map((q) => ({
      id: q.id,
      number: q.number,
      prompt: q.prompt,
      ...(q.options ? { options: q.options } : {}),
    })),
  };
}

/**
 * Strips answers, explanations, transcripts, and sample essays for the live exam room.
 */
export function toPublicMockTest(test: MockTest): PublicMockTest {
  return {
    id: test.id,
    slug: test.slug,
    title: test.title,
    shortTitle: test.shortTitle,
    listening: {
      minutes: test.listening.minutes,
      parts: test.listening.parts.map((p) => ({
        partNumber: p.partNumber,
        title: p.title,
        context: p.context,
        audioUrl: p.audioUrl,
        groups: p.groups.map(stripGroup),
      })),
    },
    reading: {
      minutes: test.reading.minutes,
      passages: test.reading.passages.map((p) => ({
        passageNumber: p.passageNumber,
        title: p.title,
        subtitle: p.subtitle,
        paragraphs: p.paragraphs,
        groups: p.groups.map(stripGroup),
      })),
    },
    writing: {
      minutes: test.writing.minutes,
      tasks: test.writing.tasks.map((t) => ({
        taskNumber: t.taskNumber,
        minWords: t.minWords,
        suggestedMinutes: t.suggestedMinutes,
        prompt: t.prompt,
        instruction: t.instruction,
        ...(t.chart ? { chart: t.chart } : {}),
      })),
    },
  };
}

export function getNextMockStage(current: MockSection): MockSection | 'completed' {
  if (current === 'listening') return 'reading';
  if (current === 'reading') return 'writing';
  return 'completed';
}
