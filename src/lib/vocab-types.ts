export type FlashcardStatus = 'unseen' | 'learning' | 'known';
export type LearnStatus = 'unseen' | 'learning' | 'mastered';

export interface VocabFolder {
  id: string;
  user_id: string;
  name: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export interface VocabDeck {
  id: string;
  user_id: string | null;
  folder_id?: string | null;
  slug: string;
  title: string;
  description: string;
  source_lang: string;
  target_lang: string;
  is_system: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface VocabCard {
  id: string;
  deck_id: string;
  term: string;
  definition: string;
  phonetic: string;
  example: string;
  order_index: number;
  created_at?: string;
}

export interface VocabCardProgress {
  card_id: string;
  deck_id: string;
  is_starred: boolean;
  flashcard_status: FlashcardStatus;
  learn_status: LearnStatus;
  correct_count: number;
  wrong_count: number;
  updated_at?: string;
}

export interface VocabCardWithProgress extends VocabCard {
  is_starred: boolean;
  flashcard_status: FlashcardStatus;
  learn_status: LearnStatus;
  correct_count: number;
  wrong_count: number;
}

export interface VocabDeckSummary extends VocabDeck {
  cardCount: number;
  starredCount: number;
  knownCount: number;
  masteredCount: number;
  learnedCount?: number;
  learningCount?: number;
}

export interface LearnOptions {
  shuffle: boolean;
  starredOnly: boolean;
  soundEffects: boolean;
  questionTypes: {
    multipleChoice: boolean;
    written: boolean;
    flashcard: boolean;
  };
  answerWith: {
    english: boolean;
    vietnamese: boolean;
  };
  roundSize: number;
}

export type LearnQuestionKind = 'multiple_choice' | 'written' | 'flashcard';
export type AnswerLanguage = 'en' | 'vi';

export interface ParsedVocabRow {
  term: string;
  definition: string;
  phonetic?: string;
  example?: string;
}
