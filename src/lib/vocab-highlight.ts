import { MOCK_TESTS } from './mock-tests';
import { SAMPLE_VOCAB_BUNDLES } from './vocab-sample';

export interface MarkedPhraseItem {
  id: string;
  term: string;
  definition: string;
  phonetic: string;
  example: string;
  contextTranslation?: string;
  alternatives?: string[];
  translating?: boolean;
  sourceLabel: string;
  sourcePath: string;
  createdAt: string;
  savedToDeckSlug?: string;
}

interface GlossaryEntry {
  term: string;
  definition: string;
  phonetic: string;
  example: string;
}

let cachedGlossary: Map<string, GlossaryEntry> | null = null;

function getBuiltInGlossary(): Map<string, GlossaryEntry> {
  if (cachedGlossary) return cachedGlossary;
  const map = new Map<string, GlossaryEntry>();

  const register = (entry: GlossaryEntry) => {
    const key = entry.term.trim().toLowerCase();
    if (key && !map.has(key)) {
      map.set(key, entry);
    }
  };

  for (const bundle of SAMPLE_VOCAB_BUNDLES) {
    for (const card of bundle.cards) {
      register({
        term: card.term,
        definition: card.definition,
        phonetic: card.phonetic,
        example: card.example,
      });
    }
  }

  for (const test of MOCK_TESTS) {
    for (const part of test.listening.parts) {
      for (const v of part.vocabulary) {
        register({
          term: v.term,
          definition: v.definition,
          phonetic: v.phonetic ?? '',
          example: v.example ?? '',
        });
      }
    }
    for (const passage of test.reading.passages) {
      for (const v of passage.vocabulary) {
        register({
          term: v.term,
          definition: v.definition,
          phonetic: v.phonetic ?? '',
          example: v.example ?? '',
        });
      }
    }
    for (const task of test.writing.tasks) {
      for (const p of task.phrases) {
        register({
          term: p.phrase,
          definition: p.meaning,
          phonetic: '',
          example: '',
        });
      }
    }
  }

  // Common extra IELTS Academic words from lessons & passages
  const extras: GlossaryEntry[] = [
    { term: 'hippocampus', definition: 'hồi hải mã (vùng não xử lý trí nhớ)', phonetic: '/ˌhɪp.əˈkæm.pəs/', example: '' },
    { term: 'neocortex', definition: 'vỏ não mới (nơi lưu trữ trí nhớ dài hạn)', phonetic: '/ˌniː.əʊˈkɔː.teks/', example: '' },
    { term: 'noradrenaline', definition: 'chất dẫn truyền thần kinh liên quan đến sự tỉnh táo/căng thẳng', phonetic: '/ˌnɔː.rəˈdren.əl.ɪn/', example: '' },
    { term: 'synaptic pruning', definition: 'tỉa bớt khớp thần kinh dư thừa trong giấc ngủ', phonetic: '', example: '' },
    { term: 'desalination', definition: 'quá trình khử muối / lọc nước biển thành nước ngọt', phonetic: '/ˌdiː.sæl.ɪˈneɪ.ʃən/', example: '' },
    { term: 'brine', definition: 'nước muối đậm đặc thải ra sau khi khử mặn', phonetic: '/braɪn/', example: '' },
    { term: 'culverting', definition: 'kỹ thuật ngầm hóa sông suối vào cống/đường hầm', phonetic: '/ˈkʌl.və.tɪŋ/', example: '' },
    { term: 'daylighting', definition: 'khơi mở lại sông suối bị chôn ngầm lên mặt đất', phonetic: '/ˈdeɪ.laɪ.tɪŋ/', example: '' },
    { term: 'working memory', definition: 'trí nhớ làm việc (trí nhớ ngắn hạn xử lý thông tin)', phonetic: '', example: '' },
    { term: 'illusion of competence', definition: 'ảo giác thành thạo (tưởng đã hiểu bài nhưng chưa nhớ sâu)', phonetic: '', example: '' },
  ];
  for (const ex of extras) register(ex);

  cachedGlossary = map;
  return map;
}

/**
 * Cleans a user's highlighted text selection into a valid vocabulary term/phrase.
 * Returns null if the selection is empty, purely punctuation/numbers, or too long (>12 words / >110 chars).
 */
export function cleanSelectedPhrase(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["'“”‘’(\[{.,;:!?–—\-]+|["'“”‘’)\]}.,;:!?–—\-]+$/g, '')
    .trim();

  if (cleaned.length < 2 || cleaned.length > 110) return null;
  if (!/[a-zA-Z\u00C0-\u024F\u1E00-\u1EFF]/.test(cleaned)) return null;

  const words = cleaned.split(/\s+/);
  if (words.length > 12) return null;
  return cleaned;
}

/**
 * Extracts the surrounding sentence containing the highlighted phrase for context.
 */
export function extractContextSentence(
  blockText: string | null | undefined,
  phrase: string
): string {
  if (!blockText || !phrase) return '';
  const normalizedBlock = blockText.replace(/\s+/g, ' ').trim();
  const sentences = normalizedBlock.split(/(?<=[.!?])\s+/);
  const target = phrase.toLowerCase();
  const match = sentences.find((s) => s.toLowerCase().includes(target));
  if (!match) {
    return normalizedBlock.length <= 220 ? normalizedBlock : '';
  }
  return match.length > 240 ? `${match.slice(0, 237).trim()}...` : match;
}

/**
 * Looks up a built-in Vietnamese definition & phonetic for known IELTS terms/phrases.
 */
export function lookupBuiltInMeaning(phrase: string): GlossaryEntry | null {
  const glossary = getBuiltInGlossary();
  const lower = phrase.trim().toLowerCase();
  if (glossary.has(lower)) {
    return glossary.get(lower)!;
  }
  // Simple plural/verb-s fallback (e.g. "inundates" -> "inundate", "quarries" -> "quarry")
  if (lower.endsWith('s') && glossary.has(lower.slice(0, -1))) {
    return glossary.get(lower.slice(0, -1))!;
  }
  if (lower.endsWith('es') && glossary.has(lower.slice(0, -2))) {
    return glossary.get(lower.slice(0, -2))!;
  }
  if (lower.endsWith('ed') && glossary.has(lower.slice(0, -2))) {
    return glossary.get(lower.slice(0, -2))!;
  }
  if (lower.endsWith('d') && glossary.has(lower.slice(0, -1))) {
    return glossary.get(lower.slice(0, -1))!;
  }
  return null;
}

/**
 * Returns a human-readable Vietnamese label for the current lesson/test path.
 */
export function describeStudySourcePath(pathname: string): string {
  if (pathname.startsWith('/mock-tests/')) {
    if (pathname.includes('/solutions')) return 'Giải đề Full Test';
    if (pathname.includes('/take')) return 'Đề thi thử Full Test';
    return 'Thi thử & Giải đề';
  }
  if (pathname.startsWith('/practice/reading/')) return 'Bài học Reading';
  if (pathname.startsWith('/practice/listening/')) return 'Bài học Listening';
  if (pathname.startsWith('/practice/writing/')) return 'Bài học Writing';
  if (pathname.startsWith('/practice/speaking/')) return 'Bài học Speaking';
  if (pathname.startsWith('/attempts/')) return 'Xem lại bài làm';
  return 'IELTS Practice';
}
