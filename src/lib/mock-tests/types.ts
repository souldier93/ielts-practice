import type { WritingChartData } from '../types';

export type MockSection = 'listening' | 'reading' | 'writing';
export type MockStage = MockSection | 'completed';
export type MockQuestionType = 'radio' | 'select' | 'fill';

export const MOCK_SECTION_ORDER: MockSection[] = ['listening', 'reading', 'writing'];

export const MOCK_SECTION_LABEL: Record<MockSection, string> = {
  listening: 'Listening',
  reading: 'Reading',
  writing: 'Writing',
};

export interface MockOption {
  value: string;
  label: string;
}

export interface MockQuestion {
  id: string;
  number: number;
  prompt: string;
  /** Options for radio (multiple choice) questions */
  options?: MockOption[];
  answer: string;
  /** Extra accepted equivalents for fill-in questions */
  accepted?: string[];
  /** Compare ignoring all spaces (postcodes, phone numbers) */
  ignoreSpaces?: boolean;
  explanation: string;
  keywords?: string[];
  /** [wording in question, wording in passage/recording] */
  paraphrase?: Array<[string, string]>;
  trap?: string;
  /** ref = paragraph letter (Reading) or transcript turn index (Listening) */
  evidence: { ref: string; quote: string };
}

export interface MockQuestionGroup {
  id: string;
  type: MockQuestionType;
  title: string;
  instructions: string;
  /** Strategy tip shown only on the solutions page */
  tip: string;
  /** Shared options for select groups (TFNG, headings, names, word list) */
  options?: MockOption[];
  optionsTitle?: string;
  questions: MockQuestion[];
}

export interface MockVocabItem {
  term: string;
  definition: string;
  phonetic?: string;
  example?: string;
}

export interface MockTranscriptTurn {
  speaker: string;
  time: string;
  seconds: number;
  text: string;
}

export interface MockListeningPart {
  partNumber: number;
  title: string;
  context: string;
  audioUrl: string;
  transcript: MockTranscriptTurn[];
  groups: MockQuestionGroup[];
  vocabulary: MockVocabItem[];
}

export interface MockParagraph {
  id: string;
  text: string;
}

export interface MockReadingPassage {
  passageNumber: number;
  title: string;
  subtitle: string;
  paragraphs: MockParagraph[];
  groups: MockQuestionGroup[];
  vocabulary: MockVocabItem[];
}

export interface MockWritingTask {
  taskNumber: 1 | 2;
  minWords: number;
  suggestedMinutes: number;
  prompt: string;
  instruction: string;
  chart?: WritingChartData;
  outline: Array<{ heading: string; points: string[] }>;
  sample: { band: string; paragraphs: string[] };
  analysis: Array<{ criterion: string; comment: string }>;
  phrases: Array<{ phrase: string; meaning: string }>;
}

export interface MockTestSource {
  name: string;
  license: string;
  url: string;
}

export interface MockTest {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  level?: string;
  topics?: string[];
  source?: MockTestSource;
  listening: { minutes: number; parts: MockListeningPart[] };
  reading: { minutes: number; passages: MockReadingPassage[] };
  writing: { minutes: number; tasks: MockWritingTask[] };
}

export interface MockDraft {
  answers: Record<string, string>;
  flagged: string[];
  essays: { task1: string; task2: string };
  remaining: Record<MockSection, number>;
  played: number[];
  allowReplay: boolean;
}

export interface MockItemResult {
  user: string;
  correct: boolean;
}

export interface MockSkillScore {
  raw: number;
  total: number;
  band: number;
}

export interface MockResult {
  listening: MockSkillScore;
  reading: MockSkillScore;
  items: Record<string, MockItemResult>;
  writing: {
    task1Words: number;
    task2Words: number;
    selfTask1: number | null;
    selfTask2: number | null;
    band: number | null;
  };
  overall: number;
  overallIncludesWriting: boolean;
}

export interface MockAttemptRow {
  id: string;
  user_id: string;
  test_slug: string;
  status: 'in_progress' | 'submitted';
  current_section: MockStage;
  draft: MockDraft;
  result: MockResult | null;
  listening_band: number | null;
  reading_band: number | null;
  writing_band: number | null;
  overall_band: number | null;
  started_at: string;
  updated_at: string;
  submitted_at: string | null;
}

/* ---------- Public (answer-free) shapes sent to the browser during the exam ---------- */

export interface PublicMockQuestion {
  id: string;
  number: number;
  prompt: string;
  options?: MockOption[];
}

export interface PublicMockQuestionGroup {
  id: string;
  type: MockQuestionType;
  title: string;
  instructions: string;
  options?: MockOption[];
  optionsTitle?: string;
  questions: PublicMockQuestion[];
}

export interface PublicMockTest {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  listening: {
    minutes: number;
    parts: Array<{
      partNumber: number;
      title: string;
      context: string;
      audioUrl: string;
      groups: PublicMockQuestionGroup[];
    }>;
  };
  reading: {
    minutes: number;
    passages: Array<{
      passageNumber: number;
      title: string;
      subtitle: string;
      paragraphs: MockParagraph[];
      groups: PublicMockQuestionGroup[];
    }>;
  };
  writing: {
    minutes: number;
    tasks: Array<{
      taskNumber: 1 | 2;
      minWords: number;
      suggestedMinutes: number;
      prompt: string;
      instruction: string;
      chart?: WritingChartData;
    }>;
  };
}
