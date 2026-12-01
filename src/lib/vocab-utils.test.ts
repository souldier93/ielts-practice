import { describe, expect, it } from 'vitest';
import {
  buildCardHint,
  buildMultipleChoiceOptions,
  exportVocabToCsv,
  isWrittenVocabAnswerCorrect,
  parseVocabImportText,
  selectNextLearnRound,
  splitPartOfSpeechAndPhonetic,
} from './vocab-utils';
import type { VocabCardWithProgress } from './vocab-types';

describe('parseVocabImportText', () => {
  it('parses tab-separated text (Quizlet/Excel format) including optional phonetic and example', () => {
    const raw = [
      'imperative\tcấp bách; bắt buộc\t/ɪmˈper.ə.tɪv/\tIt is imperative to act.',
      'cease\tchấm dứt, ngừng',
      '',
      'invalid-line-without-separator',
    ].join('\n');

    const result = parseVocabImportText(raw, { delimiterMode: 'auto' });
    expect(result.detectedDelimiter).toBe('\t');
    expect(result.rows).toHaveLength(2);
    expect(result.skippedLines).toBe(1);
    expect(result.rows[0]).toEqual({
      term: 'imperative',
      definition: 'cấp bách; bắt buộc',
      phonetic: '/ɪmˈper.ə.tɪv/',
      example: 'It is imperative to act.',
    });
    expect(result.rows[1]).toEqual({
      term: 'cease',
      definition: 'chấm dứt, ngừng',
    });
  });

  it('parses RFC-4180 CSV with quoted commas and skips header row', () => {
    const csv = [
      '\uFEFFterm,definition,phonetic,example',
      'cease,"chấm dứt, ngừng",/siːs/,"The plant had to cease, at least temporarily."',
      'hence,"vì vậy; do đó",/hens/,',
    ].join('\r\n');

    const result = parseVocabImportText(csv, { delimiterMode: 'comma' });
    expect(result.rows).toHaveLength(2);
    expect(result.rows[0].term).toBe('cease');
    expect(result.rows[0].definition).toBe('chấm dứt, ngừng');
    expect(result.rows[0].example).toBe('The plant had to cease, at least temporarily.');
  });

  it('supports custom dash delimiter and round-trips through CSV export', () => {
    const raw = 'resolve - quyết tâm; giải quyết\nmitigate - giảm nhẹ';
    const parsed = parseVocabImportText(raw, { delimiterMode: 'dash' });
    expect(parsed.rows).toHaveLength(2);

    const exported = exportVocabToCsv(parsed.rows);
    const reparsed = parseVocabImportText(exported, { delimiterMode: 'comma' });
    expect(reparsed.rows).toEqual(parsed.rows);
  });
});

describe('isWrittenVocabAnswerCorrect', () => {
  it('accepts full meaning or individual synonym separated by semicolon/comma', () => {
    expect(isWrittenVocabAnswerCorrect('  chấm dứt ', 'chấm dứt, ngừng')).toBe(true);
    expect(isWrittenVocabAnswerCorrect('ngừng', 'chấm dứt, ngừng')).toBe(true);
    expect(isWrittenVocabAnswerCorrect('CHẤM DỨT, NGỪNG.', 'chấm dứt, ngừng')).toBe(true);
    expect(isWrittenVocabAnswerCorrect('bắt buộc', 'cấp bách; bắt buộc')).toBe(true);
    expect(isWrittenVocabAnswerCorrect('làm giảm bớt', 'làm giảm bớt (khó khăn)')).toBe(true);
    expect(isWrittenVocabAnswerCorrect('sai nghĩa', 'chấm dứt, ngừng')).toBe(false);
  });
});

describe('selectNextLearnRound & buildMultipleChoiceOptions', () => {
  const cards: VocabCardWithProgress[] = [
    {
      id: 'c1',
      deck_id: 'd1',
      term: 'cease',
      definition: 'chấm dứt',
      phonetic: '',
      example: '',
      order_index: 1,
      is_starred: true,
      flashcard_status: 'learning',
      learn_status: 'unseen',
      correct_count: 0,
      wrong_count: 0,
    },
    {
      id: 'c2',
      deck_id: 'd1',
      term: 'resolve',
      definition: 'quyết tâm',
      phonetic: '',
      example: '',
      order_index: 2,
      is_starred: true,
      flashcard_status: 'learning',
      learn_status: 'learning',
      correct_count: 0,
      wrong_count: 1,
    },
    {
      id: 'c3',
      deck_id: 'd1',
      term: 'hence',
      definition: 'do đó',
      phonetic: '',
      example: '',
      order_index: 3,
      is_starred: false,
      flashcard_status: 'known',
      learn_status: 'mastered',
      correct_count: 2,
      wrong_count: 0,
    },
    {
      id: 'c4',
      deck_id: 'd1',
      term: 'mitigate',
      definition: 'giảm nhẹ',
      phonetic: '',
      example: '',
      order_index: 4,
      is_starred: false,
      flashcard_status: 'unseen',
      learn_status: 'unseen',
      correct_count: 0,
      wrong_count: 0,
    },
  ];

  it('prioritizes learning cards before unseen cards and respects starredOnly filter', () => {
    const round = selectNextLearnRound(cards, {
      shuffle: false,
      starredOnly: true,
      roundSize: 7,
    });
    expect(round.map((c) => c.id)).toEqual(['c2', 'c1']);
  });

  it('builds 4 unique multiple choice options deterministically for SSR hydration safety', () => {
    const choicesA = buildMultipleChoiceOptions(cards[0], cards, 'vi', 0);
    const choicesB = buildMultipleChoiceOptions(cards[0], cards, 'vi', 0);
    expect(choicesA).toHaveLength(4);
    expect(choicesA.filter((c) => c.isCorrect)).toHaveLength(1);
    expect(choicesA.find((c) => c.isCorrect)?.label).toBe('chấm dứt');
    expect(choicesA).toEqual(choicesB);
  });

  it('builds masked hint cleanly', () => {
    expect(buildCardHint('imperative')).toBe('im••••••••');
  });

  it('splits part of speech prefix and IPA transcription cleanly', () => {
    expect(splitPartOfSpeechAndPhonetic('(adj) /spɒnˈteɪ.ni.əs/')).toEqual({
      partOfSpeech: '(adj)',
      ipa: '/spɒnˈteɪ.ni.əs/',
    });
    expect(splitPartOfSpeechAndPhonetic('(phr v) /waɪnd daʊn/')).toEqual({
      partOfSpeech: '(phr v)',
      ipa: '/waɪnd daʊn/',
    });
    expect(splitPartOfSpeechAndPhonetic('/siːs/')).toEqual({
      partOfSpeech: '',
      ipa: '/siːs/',
    });
    expect(splitPartOfSpeechAndPhonetic('')).toEqual({
      partOfSpeech: '',
      ipa: '',
    });
  });
});
