import { describe, expect, it } from 'vitest';
import { MOCK_TEST_1 } from './index';
import {
  computeOverallBand,
  computeWritingBand,
  createInitialMockDraft,
  getAllListeningQuestions,
  getAllReadingQuestions,
  gradeMockTest,
  isMockQuestionCorrect,
  rawListeningToBand,
  rawReadingToBand,
  roundIeltsBand,
  toPublicMockTest,
} from './scoring';
import type { MockQuestion } from './types';

describe('IELTS Academic Band Conversion & Overall Rounding', () => {
  it('converts Listening raw scores (out of 40) to official IELTS bands', () => {
    expect(rawListeningToBand(40)).toBe(9.0);
    expect(rawListeningToBand(39)).toBe(9.0);
    expect(rawListeningToBand(35)).toBe(8.0);
    expect(rawListeningToBand(30)).toBe(7.0);
    expect(rawListeningToBand(26)).toBe(6.5);
    expect(rawListeningToBand(23)).toBe(6.0);
    expect(rawListeningToBand(18)).toBe(5.5);
    expect(rawListeningToBand(16)).toBe(5.0);
    expect(rawListeningToBand(0)).toBe(0);
  });

  it('converts Academic Reading raw scores (out of 40) to official IELTS bands', () => {
    expect(rawReadingToBand(39)).toBe(9.0);
    expect(rawReadingToBand(35)).toBe(8.0);
    expect(rawReadingToBand(33)).toBe(7.5);
    expect(rawReadingToBand(30)).toBe(7.0);
    expect(rawReadingToBand(27)).toBe(6.5);
    expect(rawReadingToBand(23)).toBe(6.0);
    expect(rawReadingToBand(19)).toBe(5.5);
    expect(rawReadingToBand(15)).toBe(5.0);
  });

  it('rounds IELTS averages to nearest 0.5 (.25 -> .5, .75 -> next integer)', () => {
    expect(roundIeltsBand(6.25)).toBe(6.5);
    expect(roundIeltsBand(6.75)).toBe(7.0);
    expect(roundIeltsBand(6.125)).toBe(6.0);
    expect(roundIeltsBand(6.625)).toBe(6.5);
    expect(computeWritingBand(6.5, 7.0)).toBe(7.0);
    expect(computeOverallBand([7.5, 7.0, 6.5])).toBe(7.0);
    expect(computeOverallBand([7.0, 6.5])).toBe(7.0);
  });
});

describe('isMockQuestionCorrect', () => {
  it('handles ignoreSpaces for UK postcodes and strips currency symbols', () => {
    const postcodeQ: MockQuestion = {
      id: 'l-2',
      number: 2,
      prompt: 'Postcode',
      answer: 'BS7 4QR',
      ignoreSpaces: true,
      explanation: 'Caller spells BS7 4QR.',
      evidence: { ref: '5', quote: 'BS7 4QR' },
    };
    expect(isMockQuestionCorrect('bs74qr', postcodeQ)).toBe(true);
    expect(isMockQuestionCorrect('  BS7   4QR ', postcodeQ)).toBe(true);
    expect(isMockQuestionCorrect('BS8 4QR', postcodeQ)).toBe(false);

    const priceQ: MockQuestion = {
      id: 'l-4',
      number: 4,
      prompt: 'Early-bird fee',
      answer: '85',
      accepted: ['85 pounds', 'eighty-five', '£85'],
      explanation: 'Reduced to 85 pounds.',
      evidence: { ref: '8', quote: '85 pounds' },
    };
    expect(isMockQuestionCorrect('£85', priceQ)).toBe(true);
    expect(isMockQuestionCorrect(' 85 pounds ', priceQ)).toBe(true);
    expect(isMockQuestionCorrect('95', priceQ)).toBe(false);
  });
});

describe('MOCK_TEST_1 Content Integrity & Public Stripping', () => {
  it('contains 40 Listening Qs (1..40), 40 Reading Qs (1..40), and 2 Writing tasks with valid evidence quotes', () => {
    const lQs = getAllListeningQuestions(MOCK_TEST_1);
    const rQs = getAllReadingQuestions(MOCK_TEST_1);

    expect(lQs).toHaveLength(40);
    expect(lQs.map((q) => q.number)).toEqual(
      Array.from({ length: 40 }, (_, i) => i + 1)
    );
    expect(rQs).toHaveLength(40);
    expect(rQs.map((q) => q.number)).toEqual(
      Array.from({ length: 40 }, (_, i) => i + 1)
    );
    expect(MOCK_TEST_1.writing.tasks).toHaveLength(2);

    // Every Listening evidence quote must exist in its referenced transcript turn
    for (const part of MOCK_TEST_1.listening.parts) {
      for (const group of part.groups) {
        for (const q of group.questions) {
          const turn = part.transcript[Number(q.evidence.ref)];
          expect(turn, `Missing transcript turn for ${q.id}`).toBeDefined();
          expect(
            turn.text,
            `Quote mismatch on ${q.id} turn ${q.evidence.ref}`
          ).toContain(q.evidence.quote);
        }
      }
    }

    // Every Reading evidence quote must reference a valid paragraph ID
    for (const passage of MOCK_TEST_1.reading.passages) {
      const paraMap = new Map(passage.paragraphs.map((p) => [p.id, p.text]));
      for (const group of passage.groups) {
        for (const q of group.questions) {
          const paraText = paraMap.get(q.evidence.ref);
          expect(paraText, `Missing paragraph ${q.evidence.ref} for ${q.id}`).toBeDefined();
          // Support "..." ellipsis segments inside long quotes
          const segments = q.evidence.quote.split('...').map((s) => s.trim()).filter(Boolean);
          for (const seg of segments) {
            expect(paraText, `Quote segment missing for ${q.id}`).toContain(seg);
          }
        }
      }
    }
  });

  it('grades a perfect mock attempt as Band 9.0 and strips answers in toPublicMockTest', () => {
    const draft = createInitialMockDraft(MOCK_TEST_1);
    for (const q of [
      ...getAllListeningQuestions(MOCK_TEST_1),
      ...getAllReadingQuestions(MOCK_TEST_1),
    ]) {
      draft.answers[q.id] = q.answer;
    }
    draft.essays.task1 = 'The chart shows transport trends across four cities.';
    draft.essays.task2 = 'Smaller households have become increasingly common worldwide.';

    const result = gradeMockTest(MOCK_TEST_1, draft, {
      selfTask1: 7.5,
      selfTask2: 8.0,
    });
    expect(result.listening.raw).toBe(40);
    expect(result.listening.band).toBe(9.0);
    expect(result.reading.raw).toBe(40);
    expect(result.reading.band).toBe(9.0);
    expect(result.writing.band).toBe(8.0);
    expect(result.overall).toBe(8.5);

    const pub = toPublicMockTest(MOCK_TEST_1);
    const serialized = JSON.stringify(pub);
    expect(serialized).not.toContain('Whitmore');
    expect(serialized).not.toContain('Sample Report');
    expect(serialized).not.toContain('"explanation":');
    expect(serialized).not.toContain('"answer":');
  });
});
