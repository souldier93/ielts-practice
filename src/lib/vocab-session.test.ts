import { describe, expect, it } from 'vitest';
import {
  computeFlashcardResumeState,
  computeLearnResumeState,
  mergeDeckSummariesWithLocalProgress,
  mergeRemoteAndLocalCardProgress,
} from './vocab-session';
import { DEFAULT_LEARN_OPTIONS } from './vocab-utils';
import type { VocabCardWithProgress, VocabDeckSummary } from './vocab-types';

function makeCard(
  id: string,
  order: number,
  overrides: Partial<VocabCardWithProgress> = {}
): VocabCardWithProgress {
  return {
    id,
    deck_id: 'deck-1',
    term: `term-${id}`,
    definition: `nghia-${id}`,
    phonetic: '',
    example: '',
    order_index: order,
    is_starred: false,
    flashcard_status: 'unseen',
    learn_status: 'unseen',
    correct_count: 0,
    wrong_count: 0,
    ...overrides,
  };
}

describe('computeFlashcardResumeState', () => {
  it('resumes at the first unseen card and preserves Đã biết & Đang học counts even without localStorage (cross-device)', () => {
    const cards = [
      makeCard('c1', 1, { flashcard_status: 'known' }),
      makeCard('c2', 2, { flashcard_status: 'learning' }),
      makeCard('c3', 3, { flashcard_status: 'known' }),
      makeCard('c4', 4, { flashcard_status: 'unseen' }),
      makeCard('c5', 5, { flashcard_status: 'unseen' }),
    ];

    const resumed = computeFlashcardResumeState(cards, { starredOnly: false });
    expect(resumed.queueIds).toEqual(['c1', 'c2', 'c3', 'c4', 'c5']);
    expect(resumed.currentIndex).toBe(3); // Resumes right at c4 (4/5), NOT 0!
    expect(resumed.sessionResults).toEqual({
      c1: 'known',
      c2: 'learning',
      c3: 'known',
    });
  });

  it('lands on completion summary when all cards have already been marked known or learning', () => {
    const cards = [
      makeCard('c1', 1, { flashcard_status: 'known' }),
      makeCard('c2', 2, { flashcard_status: 'learning' }),
    ];

    const resumed = computeFlashcardResumeState(cards, { starredOnly: false });
    expect(resumed.currentIndex).toBe(2);
    expect(resumed.sessionResults).toEqual({ c1: 'known', c2: 'learning' });
  });

  it('restores exact shuffled order, index, frontLang, and sub-round review from snapshot', () => {
    const cards = [
      makeCard('c1', 1, { flashcard_status: 'known' }),
      makeCard('c2', 2, { flashcard_status: 'learning' }),
      makeCard('c3', 3, { flashcard_status: 'unseen' }),
      makeCard('c4', 4, { flashcard_status: 'unseen' }),
    ];

    const resumed = computeFlashcardResumeState(cards, {
      starredOnly: false,
      snapshot: {
        queueIds: ['c1', 'c2', 'c4', 'c3'],
        currentIndex: 2,
        shuffled: true,
        frontLang: 'vi',
        trackProgress: true,
        reviewOnlyLearning: false,
        updatedAt: Date.now(),
      },
    });

    expect(resumed.queueIds).toEqual(['c1', 'c2', 'c4', 'c3']);
    expect(resumed.currentIndex).toBe(2); // Right at c4
    expect(resumed.shuffled).toBe(true);
    expect(resumed.frontLang).toBe('vi');
    expect(resumed.sessionResults).toEqual({ c1: 'known', c2: 'learning' });
  });
});

describe('computeLearnResumeState', () => {
  it('resumes mid-round at exact stepIndex with both Đã biết and Không biết outcomes preserved', () => {
    const cards = [
      makeCard('c1', 1, { learn_status: 'mastered' }),
      makeCard('c2', 2, { learn_status: 'learning' }),
      makeCard('c3', 3, { learn_status: 'mastered' }),
      makeCard('c4', 4, { learn_status: 'unseen' }),
      makeCard('c5', 5, { learn_status: 'unseen' }),
    ];

    const resumed = computeLearnResumeState(cards, {
      initialStarredOnly: false,
      snapshot: {
        roundCardIds: ['c1', 'c2', 'c3', 'c4', 'c5'],
        stepIndex: 3, // Just finished c3, next is c4
        roundNumber: 0,
        phase: 'question',
        roundOutcomes: [
          { cardId: 'c1', correct: true },
          { cardId: 'c2', correct: false },
          { cardId: 'c3', correct: true },
        ],
        options: {
          ...DEFAULT_LEARN_OPTIONS,
          questionTypes: { multipleChoice: false, written: false, flashcard: true },
        },
        updatedAt: Date.now(),
      },
    });

    expect(resumed.phase).toBe('question');
    expect(resumed.stepIndex).toBe(3);
    expect(resumed.roundCardIds[resumed.stepIndex]).toBe('c4');
    expect(resumed.roundOutcomes).toHaveLength(3);
    expect(resumed.options.questionTypes.flashcard).toBe(true);
    expect(resumed.options.questionTypes.multipleChoice).toBe(false);
  });

  it('skips mastered cards automatically on a new device without localStorage', () => {
    const cards = [
      makeCard('c1', 1, { learn_status: 'mastered' }),
      makeCard('c2', 2, { learn_status: 'learning' }),
      makeCard('c3', 3, { learn_status: 'unseen' }),
    ];

    const resumed = computeLearnResumeState(cards, {
      initialStarredOnly: false,
    });
    expect(resumed.roundCardIds).toEqual(['c2', 'c3']);
    expect(resumed.stepIndex).toBe(0);
    expect(resumed.phase).toBe('question');
  });
});

describe('mergeRemoteAndLocalCardProgress', () => {
  it('prefers newer local write over stale props, and prefers newer remote DB row over older local cache', () => {
    const baseCards = [
      makeCard('c1', 1),
      makeCard('c2', 2),
    ];

    const merged = mergeRemoteAndLocalCardProgress(
      baseCards,
      [
        {
          card_id: 'c1',
          deck_id: 'deck-1',
          is_starred: false,
          flashcard_status: 'unseen',
          learn_status: 'unseen',
          correct_count: 0,
          wrong_count: 0,
          updated_at: '2026-11-27T08:00:00.000Z',
        },
        {
          card_id: 'c2',
          deck_id: 'deck-1',
          is_starred: true,
          flashcard_status: 'known',
          learn_status: 'mastered',
          correct_count: 1,
          wrong_count: 0,
          updated_at: '2026-11-27T08:10:00.000Z',
        },
      ],
      {
        cards: {
          c1: {
            flashcard_status: 'known',
            learn_status: 'mastered',
            updatedAt: Date.parse('2026-11-27T08:05:00.000Z'), // Newer than c1 remote
          },
          c2: {
            flashcard_status: 'learning',
            learn_status: 'learning',
            updatedAt: Date.parse('2026-11-27T08:02:00.000Z'), // Older than c2 remote
          },
        },
      }
    );

    expect(merged[0].flashcard_status).toBe('known');
    expect(merged[0].learn_status).toBe('mastered');
    expect(merged[1].flashcard_status).toBe('known');
    expect(merged[1].learn_status).toBe('mastered');
    expect(merged[1].is_starred).toBe(true);
  });
});

describe('mergeDeckSummariesWithLocalProgress', () => {
  const sampleDeck: VocabDeckSummary = {
    id: 'deck-1',
    user_id: null,
    slug: 'ielts-unit-1',
    title: 'IELTS Unit 1',
    description: '',
    source_lang: 'en',
    target_lang: 'vi',
    is_system: true,
    cardCount: 10,
    starredCount: 0,
    knownCount: 0,
    masteredCount: 0,
  };

  it('computes accurate guest % progress from localStorage for both Learn (Đã biết/Không biết) and Flashcards', () => {
    const now = Date.now();
    const result = mergeDeckSummariesWithLocalProgress(
      [sampleDeck],
      {
        'deck-1': {
          cards: {
            c1: { learn_status: 'mastered', updatedAt: now },
            c2: { flashcard_status: 'known', updatedAt: now },
            c3: { learn_status: 'learning', is_starred: true, updatedAt: now },
          },
        },
      },
      { isLoggedIn: false, fromFreshRemote: false, nowMs: now }
    );

    expect(result[0].masteredCount).toBe(1);
    expect(result[0].knownCount).toBe(1);
    expect(result[0].learnedCount).toBe(2); // 20%
    expect(result[0].learningCount).toBe(1); // 10%
    expect(result[0].starredCount).toBe(1);
  });

  it('trusts fresh remote DB counts for logged-in users after local write grace window expires', () => {
    const now = Date.now();
    const remoteDeck: VocabDeckSummary = {
      ...sampleDeck,
      masteredCount: 4,
      knownCount: 3,
      learnedCount: 5,
      learningCount: 2,
    };

    const result = mergeDeckSummariesWithLocalProgress(
      [remoteDeck],
      {
        'deck-1': {
          cards: {
            c1: { learn_status: 'mastered', updatedAt: now - 60_000 },
          },
        },
      },
      { isLoggedIn: true, fromFreshRemote: true, nowMs: now }
    );

    expect(result[0].learnedCount).toBe(5);
    expect(result[0].learningCount).toBe(2);
  });
});
