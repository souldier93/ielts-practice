import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOCK_TEST_1, MOCK_TESTS } from './index';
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

describe('All MOCK_TESTS Content Integrity, Audio Assets & Public Stripping', () => {
  it('has unique IDs and slugs across all registered full mock tests', () => {
    expect(MOCK_TESTS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(MOCK_TESTS.map((t) => t.id)).size).toBe(MOCK_TESTS.length);
    expect(new Set(MOCK_TESTS.map((t) => t.slug)).size).toBe(MOCK_TESTS.length);
  });

  for (const test of MOCK_TESTS) {
    it(`${test.shortTitle} contains 40 Listening Qs (1..40), 40 Reading Qs (1..40), 2 Writing tasks, real audio files, and valid evidence quotes`, () => {
      const lQs = getAllListeningQuestions(test);
      const rQs = getAllReadingQuestions(test);

      expect(lQs).toHaveLength(40);
      expect(lQs.map((q) => q.number)).toEqual(
        Array.from({ length: 40 }, (_, i) => i + 1)
      );
      expect(new Set(lQs.map((q) => q.id)).size).toBe(40);

      expect(rQs).toHaveLength(40);
      expect(rQs.map((q) => q.number)).toEqual(
        Array.from({ length: 40 }, (_, i) => i + 1)
      );
      expect(new Set(rQs.map((q) => q.id)).size).toBe(40);

      expect(test.writing.tasks).toHaveLength(2);

      // Every Listening part must have an existing WAV/MP3 asset and valid evidence quotes
      for (const part of test.listening.parts) {
        const audioDiskPath = path.join(
          process.cwd(),
          'public',
          part.audioUrl.replace(/^\//, '')
        );
        expect(
          fs.existsSync(audioDiskPath),
          `Missing audio file on disk: ${audioDiskPath}`
        ).toBe(true);

        for (const group of part.groups) {
          for (const q of group.questions) {
            const turn = part.transcript[Number(q.evidence.ref)];
            expect(turn, `Missing transcript turn for ${test.slug} ${q.id}`).toBeDefined();
            expect(
              turn.text,
              `Quote mismatch on ${test.slug} ${q.id} turn ${q.evidence.ref}`
            ).toContain(q.evidence.quote);

            if (group.type === 'select' && group.options) {
              expect(
                group.options.some((o) => o.value === q.answer),
                `Select answer "${q.answer}" missing in options for ${test.slug} ${q.id}`
              ).toBe(true);
            }
            if (group.type === 'radio' && q.options) {
              expect(
                q.options.some((o) => o.value === q.answer),
                `Radio answer "${q.answer}" missing in options for ${test.slug} ${q.id}`
              ).toBe(true);
            }
          }
        }
      }

      // Every Reading evidence quote must reference a valid paragraph ID and valid options
      for (const passage of test.reading.passages) {
        const paraMap = new Map(passage.paragraphs.map((p) => [p.id, p.text]));
        for (const group of passage.groups) {
          for (const q of group.questions) {
            const paraText = paraMap.get(q.evidence.ref);
            expect(
              paraText,
              `Missing paragraph ${q.evidence.ref} for ${test.slug} ${q.id}`
            ).toBeDefined();
            const segments = q.evidence.quote
              .split('...')
              .map((s) => s.trim())
              .filter(Boolean);
            for (const seg of segments) {
              expect(
                paraText,
                `Quote segment missing for ${test.slug} ${q.id}`
              ).toContain(seg);
            }

            if (group.type === 'select' && group.options) {
              expect(
                group.options.some((o) => o.value === q.answer),
                `Select answer "${q.answer}" missing in options for ${test.slug} ${q.id}`
              ).toBe(true);
            }
            if (group.type === 'radio' && q.options) {
              expect(
                q.options.some((o) => o.value === q.answer),
                `Radio answer "${q.answer}" missing in options for ${test.slug} ${q.id}`
              ).toBe(true);
            }
          }
        }
      }

      // Perfect score grades to 9.0 / 9.0 and toPublicMockTest strips solutions
      const draft = createInitialMockDraft(test);
      for (const q of [...lQs, ...rQs]) {
        draft.answers[q.id] = q.answer;
      }
      draft.essays.task1 = 'The chart illustrates clear comparative trends across the given period.';
      draft.essays.task2 = 'Both perspectives carry valid arguments regarding long-term policy impact.';

      const result = gradeMockTest(test, draft, {
        selfTask1: 7.5,
        selfTask2: 8.0,
      });
      expect(result.listening.raw).toBe(40);
      expect(result.listening.band).toBe(9.0);
      expect(result.reading.raw).toBe(40);
      expect(result.reading.band).toBe(9.0);
      expect(result.writing.band).toBe(8.0);
      expect(result.overall).toBe(8.5);

      const pub = toPublicMockTest(test);
      const serialized = JSON.stringify(pub);
      expect(serialized).not.toContain('Sample Report');
      expect(serialized).not.toContain('"explanation":');
      expect(serialized).not.toContain('"answer":');
    });
  }

  it('strips MOCK_TEST_1 specific answer string from public test payload', () => {
    const pub = toPublicMockTest(MOCK_TEST_1);
    expect(JSON.stringify(pub)).not.toContain('Whitmore');
  });
});
