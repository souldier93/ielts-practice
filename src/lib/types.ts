export type SkillType = 'listening' | 'speaking' | 'reading' | 'writing';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export interface QuestionOption {
  value: string;
  label: string;
}

export interface ListeningTranscriptTurn {
  speaker: string;
  time: string;
  text: string;
}

export interface ListeningQuestion {
  id: string;
  number: number;
  type: 'multiple_choice' | 'fill_blank';
  prompt: string;
  instruction?: string;
  options?: QuestionOption[];
  acceptedAnswers: string[];
  explanation: string;
}

export interface ListeningContent {
  kind: 'listening';
  audioUrl: string;
  context: string;
  sectionLabel: string;
  transcript: ListeningTranscriptTurn[];
  questions: ListeningQuestion[];
}

export interface ReadingParagraph {
  id: string;
  heading?: string;
  text: string;
}

export interface ReadingQuestion {
  id: string;
  number: number;
  type: 'multiple_choice' | 'tfng' | 'fill_blank';
  prompt: string;
  instruction?: string;
  options?: QuestionOption[];
  acceptedAnswers: string[];
  explanation: string;
  evidenceParagraphId: string;
  evidenceQuote: string;
}

export interface ReadingContent {
  kind: 'reading';
  passageTitle: string;
  passageSubtitle: string;
  paragraphs: ReadingParagraph[];
  questions: ReadingQuestion[];
}

export interface SpeakingCueCard {
  topicLine: string;
  bullets: string[];
  followUp: string;
}

export interface SpeakingPart {
  partNumber: 1 | 2 | 3;
  title: string;
  instructions: string;
  prepSeconds: number;
  speakSeconds: number;
  cueCard?: SpeakingCueCard;
  questions: string[];
}

export interface RubricCriterion {
  id: string;
  criterion: string;
  description: string;
  checklist: string[];
}

export interface SpeakingContent {
  kind: 'speaking';
  topic: string;
  parts: SpeakingPart[];
  rubric: RubricCriterion[];
}

export interface WritingChartSeries {
  name: string;
  color: string;
  values: number[];
}

export interface WritingChartData {
  chartType: 'bar' | 'line';
  title: string;
  subtitle: string;
  unit: string;
  categories: string[];
  maxValue: number;
  series: WritingChartSeries[];
  tableTitle?: string;
  tableHeaders: string[];
  tableRows: (string | number)[][];
}

export interface WritingContent {
  kind: 'writing';
  taskType: 'task1' | 'task2';
  minWords: number;
  recommendedMinutes: number;
  prompt: string;
  instruction: string;
  chartData?: WritingChartData;
  sampleEssay: {
    band: string;
    paragraphs: string[];
    keyFeatures: string[];
  };
  rubric: RubricCriterion[];
}

export type ExerciseContent =
  | ListeningContent
  | ReadingContent
  | SpeakingContent
  | WritingContent;

export interface Exercise {
  id: string;
  slug: string;
  skill: SkillType;
  title: string;
  subtitle: string;
  description: string;
  duration_minutes: number;
  difficulty: string;
  is_sample: boolean;
  order_index: number;
  content: ExerciseContent;
  created_at?: string;
}

export interface DraftData {
  answers?: Record<string, string>;
  flaggedQuestions?: string[];
  essayText?: string;
  elapsedSeconds?: number;
  currentPart?: 1 | 2 | 3;
  micPermissionDenied?: boolean;
  selfChecks?: Record<string, boolean>;
  selfBandRatings?: Record<string, number>;
  selfNotes?: string;
}

export interface GradedQuestionItem {
  questionId: string;
  number: number;
  userAnswer: string;
  isCorrect: boolean;
  primaryAnswer: string;
  acceptedAnswers: string[];
}

export interface AttemptResultData {
  kind: SkillType;
  totalQuestions?: number;
  correctCount?: number;
  accuracyPercent?: number;
  estimatedBand?: string;
  items?: Record<string, GradedQuestionItem>;
  wordCount?: number;
  minWords?: number;
  submittedEssay?: string;
  completedParts?: number[];
  recordedParts?: number[];
  elapsedSeconds?: number;
  selfChecks?: Record<string, boolean>;
  selfBandRatings?: Record<string, number>;
  selfNotes?: string;
}

export interface AttemptRecord {
  id: string;
  user_id: string;
  exercise_id: string;
  status: 'in_progress' | 'submitted';
  draft_data: DraftData;
  result_data: AttemptResultData | null;
  score: number | null;
  max_score: number | null;
  started_at: string;
  updated_at: string;
  submitted_at: string | null;
  exercise?: Exercise;
}

export interface SpeakingRecordingRecord {
  id: string;
  attempt_id: string;
  user_id: string;
  part_number: 1 | 2 | 3;
  storage_path: string;
  mime_type: string;
  duration_seconds: number;
  created_at: string;
  updated_at: string;
}
