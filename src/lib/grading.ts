import type {
  AttemptResultData,
  GradedQuestionItem,
  ListeningQuestion,
  ReadingQuestion,
} from './types';

/**
 * Normalizes a learner's text answer for IELTS fill-in-the-blank / choice comparison:
 * - trims outer whitespace
 * - converts smart quotes/apostrophes
 * - collapses multiple whitespace characters into a single space
 * - lowercases all characters
 * - strips trailing periods/commas that learners may accidentally type
 */
export function normalizeAnswer(raw: string | undefined | null): string {
  if (!raw) return '';
  return raw
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .trim()
    .replace(/[.,;]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Checks whether user's answer matches any declared accepted equivalent answer.
 */
export function isAnswerCorrect(
  userAnswer: string | undefined | null,
  acceptedAnswers: string[]
): boolean {
  const normalizedUser = normalizeAnswer(userAnswer);
  if (!normalizedUser) return false;

  return acceptedAnswers.some(
    (candidate) => normalizeAnswer(candidate) === normalizedUser
  );
}

/**
 * Estimates an indicative IELTS Academic band from percentage accuracy on a mini/full set.
 */
export function estimateObjectiveBand(correct: number, total: number): string {
  if (total <= 0) return '0.0';
  const ratio = correct / total;
  if (ratio >= 0.95) return '9.0';
  if (ratio >= 0.85) return '8.0';
  if (ratio >= 0.75) return '7.0';
  if (ratio >= 0.62) return '6.5';
  if (ratio >= 0.5) return '6.0';
  if (ratio >= 0.38) return '5.5';
  if (ratio >= 0.25) return '5.0';
  if (ratio > 0) return '4.5';
  return '4.0';
}

/**
 * Grades objective Listening or Reading questions and produces persisted result data.
 */
export function gradeObjectiveQuestions(
  skill: 'listening' | 'reading',
  questions: (ListeningQuestion | ReadingQuestion)[],
  answers: Record<string, string> = {},
  elapsedSeconds = 0
): AttemptResultData {
  const items: Record<string, GradedQuestionItem> = {};
  let correctCount = 0;

  for (const q of questions) {
    const rawUser = answers[q.id] ?? '';
    const trimmedDisplay = rawUser.trim();
    const correct = isAnswerCorrect(rawUser, q.acceptedAnswers);
    if (correct) correctCount += 1;

    items[q.id] = {
      questionId: q.id,
      number: q.number,
      userAnswer: trimmedDisplay,
      isCorrect: correct,
      primaryAnswer: q.acceptedAnswers[0] ?? '',
      acceptedAnswers: q.acceptedAnswers,
    };
  }

  const totalQuestions = questions.length;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    kind: skill,
    totalQuestions,
    correctCount,
    accuracyPercent,
    estimatedBand: estimateObjectiveBand(correctCount, totalQuestions),
    items,
    elapsedSeconds,
  };
}

/**
 * Counts words in an IELTS Writing response accurately.
 */
export function countWords(text: string | undefined | null): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}
