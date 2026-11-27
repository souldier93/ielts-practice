import { describe, expect, it } from 'vitest';
import {
  countWords,
  gradeObjectiveQuestions,
  isAnswerCorrect,
  normalizeAnswer,
} from './grading';
import type { ListeningQuestion } from './types';

describe('normalizeAnswer & isAnswerCorrect', () => {
  it('handles leading/trailing spaces, multiple internal spaces, and letter case', () => {
    expect(normalizeAnswer('   North   WING  ')).toBe('north wing');
    expect(isAnswerCorrect('  north   wing ', ['North Wing', 'the North Wing'])).toBe(true);
    expect(isAnswerCorrect('THE NORTH WING.', ['North Wing', 'the North Wing'])).toBe(true);
  });

  it('matches declared equivalent numeric and word answers', () => {
    const equivalents = ['18', 'eighteen', '18 books', 'eighteen books'];
    expect(isAnswerCorrect('18', equivalents)).toBe(true);
    expect(isAnswerCorrect('Eighteen', equivalents)).toBe(true);
    expect(isAnswerCorrect('19', equivalents)).toBe(false);
    expect(isAnswerCorrect('   ', equivalents)).toBe(false);
  });

  it('handles time variants in Listening fill-in-the-blank', () => {
    const timeEquivalents = ['9:30', '9:30 am', '9.30', '9.30 am', 'nine thirty'];
    expect(isAnswerCorrect('9.30 AM', timeEquivalents)).toBe(true);
    expect(isAnswerCorrect(' nine   thirty ', timeEquivalents)).toBe(true);
    expect(isAnswerCorrect('8:30', timeEquivalents)).toBe(false);
  });
});

describe('gradeObjectiveQuestions', () => {
  const sampleQuestions: ListeningQuestion[] = [
    {
      id: 'q1',
      number: 1,
      type: 'fill_blank',
      prompt: 'Max books:',
      acceptedAnswers: ['18', 'eighteen'],
      explanation: 'Postgraduates can borrow 18 books.',
    },
    {
      id: 'q2',
      number: 2,
      type: 'multiple_choice',
      prompt: 'Booking method:',
      options: [
        { value: 'A', label: 'By phone' },
        { value: 'B', label: 'Online portal' },
      ],
      acceptedAnswers: ['B'],
      explanation: 'Use the online portal 24h in advance.',
    },
  ];

  it('calculates score, accuracy, and per-item correctness accurately', () => {
    const result = gradeObjectiveQuestions(
      'listening',
      sampleQuestions,
      { q1: '  Eighteen ', q2: 'A' },
      95
    );

    expect(result.correctCount).toBe(1);
    expect(result.totalQuestions).toBe(2);
    expect(result.accuracyPercent).toBe(50);
    expect(result.items?.q1.isCorrect).toBe(true);
    expect(result.items?.q2.isCorrect).toBe(false);
    expect(result.items?.q2.primaryAnswer).toBe('B');
  });
});

describe('countWords', () => {
  it('returns 0 for empty or whitespace-only text and counts words accurately', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   \n\t  ')).toBe(0);
    expect(
      countWords('The bar chart illustrates renewable energy generation across four countries.')
    ).toBe(10);
  });
});
