import { describe, expect, it } from 'vitest';
import {
  buildCardHint,
  buildMultipleChoiceOptions,
  computeLearnProgressSegments,
  exportVocabToCsv,
  getDeckCompletionState,
  isWrittenVocabAnswerCorrect,
  parseVocabImportText,
  selectNextLearnRound,
  sortVocabDecks,
  splitPartOfSpeechAndPhonetic,
} from './vocab-utils';
import type { VocabCardWithProgress, VocabDeckSummary } from './vocab-types';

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

  it('fills each Learn progress bar segment strictly with 7 words per segment', () => {
    // 242 cards, 4 mastered + 3 learning = 7 words -> Segment 1 is 100% full (4/7 green + 3/7 yellow)
    const stage1 = computeLearnProgressSegments(4, 3, 242, 7, 6);
    expect(stage1.totalStages).toBe(6);
    expect(stage1.stageIndex).toBe(0);
    expect(stage1.stageEndCount).toBe(42);
    expect(stage1.segments).toHaveLength(6);
    expect(stage1.segments[0].capacity).toBe(7);
    expect(stage1.segments[0].masteredInSeg).toBe(4);
    expect(stage1.segments[0].learningInSeg).toBe(3);
    expect(
      Math.round(stage1.segments[0].masteredPct + stage1.segments[0].learningPct)
    ).toBe(100);
    expect(stage1.segments[1].masteredInSeg).toBe(0);

    // After finishing stage 1 (42 mastered), advances to stage 2 (42..84)
    const stage2 = computeLearnProgressSegments(42, 2, 242, 7, 6);
    expect(stage2.stageIndex).toBe(1);
    expect(stage2.stageStartCount).toBe(42);
    expect(stage2.stageEndCount).toBe(84);
    expect(stage2.segments[0].learningInSeg).toBe(2);

    // Final stage when fully mastered (242/242) shows all remaining segments 100% mastered
    const finalStage = computeLearnProgressSegments(242, 0, 242, 7, 6);
    expect(finalStage.stageIndex).toBe(5);
    expect(finalStage.stageEndCount).toBe(242);
    expect(finalStage.segments.map((s) => s.capacity)).toEqual([7, 7, 7, 7, 4]);
    expect(finalStage.segments.every((s) => s.masteredPct === 100)).toBe(true);
  });

  it('detects auto/manual deck completion and keeps pinned decks on top across sort modes', () => {
    const baseDeck = (
      overrides: Partial<VocabDeckSummary>
    ): VocabDeckSummary => ({
      id: 'd-base',
      user_id: 'u1',
      slug: 'slug',
      title: 'Deck',
      description: '',
      source_lang: 'en',
      target_lang: 'vi',
      is_system: false,
      cardCount: 20,
      starredCount: 0,
      knownCount: 0,
      masteredCount: 0,
      learnedCount: 0,
      learningCount: 0,
      updated_at: '2026-12-01T00:00:00Z',
      ...overrides,
    });

    const dAutoDone = baseDeck({
      id: 'd1',
      title: '02. Giải phẫu',
      cardCount: 10,
      learnedCount: 10,
      masteredCount: 10,
    });
    const dManualDone = baseDeck({
      id: 'd2',
      title: '10. Công nghệ',
      cardCount: 30,
      learnedCount: 5,
      isCompletedManual: true,
    });
    const dPinned = baseDeck({
      id: 'd3',
      title: '03. Động vật',
      cardCount: 50,
      learnedCount: 10,
      isPinned: true,
      pinnedAt: '2026-12-02T01:00:00Z',
    });
    const dInProg = baseDeck({
      id: 'd4',
      title: '01. Sở thích',
      cardCount: 40,
      learnedCount: 20,
    });

    expect(getDeckCompletionState(dAutoDone).isAutoCompleted).toBe(true);
    expect(getDeckCompletionState(dAutoDone).isCompleted).toBe(true);
    expect(getDeckCompletionState(dManualDone).isAutoCompleted).toBe(false);
    expect(getDeckCompletionState(dManualDone).isCompleted).toBe(true);
    expect(getDeckCompletionState(dInProg).status).toBe('in_progress');

    // Title A-Z keeps pinned first, then natural numeric order 01 -> 02 -> 10
    const byTitle = sortVocabDecks(
      [dManualDone, dAutoDone, dInProg, dPinned],
      'title_asc'
    );
    expect(byTitle.map((d) => d.id)).toEqual(['d3', 'd4', 'd1', 'd2']);

    // Completed-bottom keeps pinned first, then in-progress before completed decks
    const byNotDone = sortVocabDecks(
      [dAutoDone, dManualDone, dInProg, dPinned],
      'completed_bottom'
    );
    expect(byNotDone[0].id).toBe('d3');
    expect(byNotDone[1].id).toBe('d4');
  });
});
