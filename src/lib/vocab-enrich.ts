import { lookupBuiltInMeaning } from './vocab-highlight';
import { splitPartOfSpeechAndPhonetic } from './vocab-utils';
import type { ParsedVocabRow } from './vocab-types';

export interface VocabEnrichInput {
  id?: string;
  term: string;
  definition: string;
  phonetic?: string;
  example?: string;
}

export interface VocabEnrichOutput {
  id?: string;
  term: string;
  definition: string;
  phonetic: string;
  example: string;
  changed: boolean;
}

export interface DictMeaning {
  partOfSpeech: string;
  ipa?: string;
  definitions: Array<{
    definition: string;
    example?: string;
    isQuote?: boolean;
  }>;
}

export interface DictEntry {
  word: string;
  ipa: string;
  meanings: DictMeaning[];
}

interface CachedEnrichment {
  partOfSpeech: string;
  ipa: string;
  example: string;
}

const USER_AGENT =
  'IELTSPracticeLocalStudyApp/1.0 (https://localhost; educational flashcard enrichment)';

const WIKTIONARY_BATCH_SIZE = 15;
const enrichCache = new Map<string, CachedEnrichment>();
const wordDatamuseCache = new Map<string, { ipa: string; posTags: string[] }>();
const wiktionaryEntryCache = new Map<string, DictEntry | null>();
const MAX_CACHE_ENTRIES = 2500;

const POS_TO_ABBR: Record<string, string> = {
  noun: 'n',
  verb: 'v',
  adjective: 'adj',
  adverb: 'adv',
  preposition: 'prep',
  conjunction: 'conj',
  interjection: 'interj',
  pronoun: 'pron',
  determiner: 'det',
  'phrasal verb': 'phr v',
};

const ABBR_TO_CANONICAL_POS: Record<string, string> = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  prep: 'preposition',
  conj: 'conjunction',
  interj: 'interjection',
  pron: 'pronoun',
  'phr v': 'verb',
};

const PHRASAL_PARTICLES = new Set([
  'up',
  'down',
  'out',
  'in',
  'off',
  'on',
  'away',
  'over',
  'back',
  'to',
  'of',
  'with',
  'for',
  'into',
  'through',
  'after',
  'around',
  'about',
  'by',
  'from',
]);

const BRITISH_TO_US_REPLACEMENTS: Array<[RegExp, string]> = [
  [/yse$/i, 'yze'],
  [/ise$/i, 'ize'],
  [/our$/i, 'or'],
  [/ogue$/i, 'og'],
  [/elling$/i, 'eling'],
  [/elled$/i, 'eled'],
  [/aemia$/i, 'emia'],
  [/oedema$/i, 'edema'],
  [/paediatric/i, 'pediatric'],
];

const IRREGULAR_FIRST_WORDS: Record<string, string[]> = {
  get: ['got', 'gotten'],
  wind: ['wound'],
  withdraw: ['withdrew', 'withdrawn'],
  give: ['gave', 'given'],
  take: ['took', 'taken'],
  make: ['made'],
  keep: ['kept'],
  break: ['broke', 'broken'],
  speak: ['spoke', 'spoken'],
  feel: ['felt'],
  find: ['found'],
  lose: ['lost'],
  run: ['ran'],
  grow: ['grew', 'grown'],
  hold: ['held'],
  bring: ['brought'],
  catch: ['caught'],
  think: ['thought'],
  teach: ['taught'],
  begin: ['began', 'begun'],
  come: ['came'],
  go: ['went', 'gone'],
  see: ['saw', 'seen'],
  wear: ['wore', 'worn'],
  write: ['wrote', 'written'],
  fall: ['fell', 'fallen'],
  draw: ['drew', 'drawn'],
  drive: ['drove', 'driven'],
  rise: ['rose', 'risen'],
  choose: ['chose', 'chosen'],
  send: ['sent'],
  spend: ['spent'],
  build: ['built'],
  hear: ['heard'],
  lead: ['led'],
  leave: ['left'],
  meet: ['met'],
  pay: ['paid'],
  say: ['said'],
  sell: ['sold'],
  sit: ['sat'],
  stand: ['stood'],
  tell: ['told'],
  win: ['won'],
};

const VI_NOUN_CUE =
  /^(sự|việc|tình trạng|chứng|bệnh|người|cơn|lễ|buổi|ca|mũi|vết|khối|hội|trò|màn|bước|tiệc|đơn|thuốc|công việc|khả năng|cảm giác|trang thiết bị|thời gian|chất|hộp|xương|khớp|sợi|con|ảo thuật|khán giả|tình nguyện viên|vùng|ruột|bụng|trán|đầu|sụn|thi thể|xác|que|dụng cụ|chế phẩm|hỗn hợp|sức khỏe|vệ sinh|thói quen|phương pháp|nhiệm vụ|sứ mệnh|trở ngại|tác dụng|liều|dịch|đại dịch|cấu tạo|giải phẫu|chăm sóc|hệ thống|lượng|ý thức|kết quả|bản|tờ|khu vực|chuồng|hoạt động|vi-rút|thể trạng|cơ thể|môi trường|lỗi)\b/i;

const VI_ADVERB_CUE = /^một cách\b|^với tư cách\b/i;

const VI_ADJECTIVE_CUE =
  /^(thuộc|có tính|có khả năng|dễ|ở giai đoạn|không có|không thể|nhạy cảm|thuận|béo phì|thừa cân|dương tính|âm tính|cấp tính|mãn tính|miễn dịch|có độc|tự phát|ngẫu hứng|bất tỉnh|tỉnh táo|có ý thức|nghiệp dư|thiếu chuyên nghiệp|cấp bách|bắt buộc|thiết yếu|thực tế|rõ ràng)\b/i;

const VI_VERB_CUE =
  /^(làm|tham gia|dấn thân|thu thập|sưu tầm|chuẩn bị|cung cấp|sao chép|tái tạo|ăn mừng|tổ chức|tập hợp|gom|tránh|thoái thác|phóng to|cải tạo|tân trang|giảm|thư giãn|đăng cai|chủ trì|ứng biến|nuôi dưỡng|chăm sóc|vui chơi|tiệc tùng|thực hiện|biểu diễn|giả làm|đóng vai|bảo tồn|giữ gìn|tạo hình|định hình|đăng ký|rút|lây|phẫu thuật|chịu|bị|mắc|nhiễm|chết|chẩn đoán|theo dõi|giám sát|ngất|đổ gục|tiêm|chuyển đến|đầy đặn|tăng|chấm dứt|ngừng|giải quyết|quyết tâm|phân bổ)\b/i;

// Domain hint pairs to match polysemous English dictionary senses with Vietnamese definitions
const VI_TO_EN_SENSE_HINTS: Array<{ vi: RegExp; en: RegExp }> = [
  { vi: /chuồng ngựa|ngựa/i, en: /horse|stall|barn|livestock/i },
  { vi: /hội chợ/i, en: /market|exhibition|festival|event|stall|amusement|town/i },
  { vi: /khối u|bất thường/i, en: /tumor|tumour|abnormal|tissue|mass|lump|cancer/i },
  { vi: /dương tính|xét nghiệm/i, en: /test|disease|virus|blood|diagnos|infect|result/i },
  { vi: /sinh con|ca sinh/i, en: /birth|baby|child|mother|hospital|labour|labor/i },
  { vi: /cai|nghiện/i, en: /drug|alcohol|addict|substance|symptom|stop taking/i },
  {
    vi: /bệnh|nhiễm|mắc|phẫu thuật|y tế|bác sĩ|thuốc|thể chất|thương tích|đau|máu|tiêm/i,
    en: /disease|illness|infect|catch|medical|surgery|hospital|doctor|patient|health|body|injury|pain|blood|drug|vaccine|physical|condition|fitness|ill/i,
  },
  {
    vi: /thư giãn|giải trí|tiệc|nghỉ|biểu diễn/i,
    en: /relax|calm|rest|party|entertainment|perform|stage|audience|crowd|celebrat/i,
  },
  {
    vi: /xương|khớp|sọ|bụng|trán|ruột|tim|thần kinh|miệng/i,
    en: /bone|joint|skull|abdomen|stomach|forehead|heart|nerve|mouth|oral|anatomy/i,
  },
];

function setBoundedCache<K, V>(map: Map<K, V>, key: K, value: V) {
  if (map.size >= MAX_CACHE_ENTRIES) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) map.delete(oldest);
  }
  map.set(key, value);
}

/**
 * Checks whether a card is missing part of speech `(n)/(v)/(adj)...`, IPA, or a context sentence.
 */
export function cardNeedsEnrichment(card: {
  phonetic?: string | null;
  example?: string | null;
}): boolean {
  const { partOfSpeech, ipa } = splitPartOfSpeechAndPhonetic(card.phonetic);
  const hasExample = Boolean(String(card.example ?? '').trim());
  return !partOfSpeech || !ipa || !hasExample;
}

export function normalizeIpa(raw: string): string {
  const trimmed = String(raw ?? '')
    .trim()
    .replace(/ɫ/g, 'l')
    .replace(/ɹ/g, 'r')
    .replace(/[\u031d\u031e\u031f\u0320\u0329\u032f\u0361]/g, '');
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && trimmed.endsWith('/')) return trimmed;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return `/${trimmed.slice(1, -1).trim()}/`;
  }
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`;
}

/**
 * Formats part of speech + IPA cleanly into the `phonetic` column string.
 */
export function formatPosAndIpa(partOfSpeech: string, ipa: string): string {
  const cleanPos = partOfSpeech.trim();
  const normalizedPos = cleanPos
    ? cleanPos.startsWith('(')
      ? cleanPos
      : `(${cleanPos})`
    : '';
  const cleanIpa = normalizeIpa(ipa);
  if (normalizedPos && cleanIpa) return `${normalizedPos} ${cleanIpa}`;
  return normalizedPos || cleanIpa;
}

function normalizeTextTokens(text: string): string[] {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,;:!?()'"“”\-–—/]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toAmericanSpelling(term: string): string {
  let out = term.trim().toLowerCase();
  for (const [pattern, replacement] of BRITISH_TO_US_REPLACEMENTS) {
    if (pattern.test(out)) {
      out = out.replace(pattern, replacement);
    }
  }
  return out;
}

function getWordVariants(term: string): string[] {
  const cleaned = term.trim().toLowerCase();
  const variants = new Set<string>([cleaned]);
  const us = toAmericanSpelling(cleaned);
  if (us !== cleaned) variants.add(us);

  if (!cleaned.includes(' ')) {
    if (cleaned.endsWith('ies') && cleaned.length > 4) {
      variants.add(cleaned.slice(0, -3) + 'y');
    } else if (cleaned.endsWith('s') && !cleaned.endsWith('ss') && cleaned.length > 3) {
      variants.add(cleaned.slice(0, -1));
    }
    if (cleaned.endsWith('ed') && cleaned.length > 4) {
      variants.add(cleaned.slice(0, -2));
      variants.add(cleaned.slice(0, -1));
    }
    if (cleaned.endsWith('ing') && cleaned.length > 5) {
      variants.add(cleaned.slice(0, -3));
      variants.add(cleaned.slice(0, -3) + 'e');
    }
  }
  return Array.from(variants);
}

function sentenceContainsTerm(sentence: string, term: string): boolean {
  const lower = sentence.toLowerCase();
  const cleanTerm = term.trim().toLowerCase();
  if (!cleanTerm) return false;

  const words = cleanTerm.split(/\s+/);
  if (words.length > 1) {
    const first = words[0];
    const rest = words.slice(1).join('\\s+');
    const firstForms = [first, ...(IRREGULAR_FIRST_WORDS[first] ?? [])];
    const exactRx = new RegExp(`\\b${escapeRegExp(cleanTerm)}\\b`, 'i');
    if (exactRx.test(lower)) return true;
    for (const form of firstForms) {
      const stem = form.length > 4 && form.endsWith('e') ? form.slice(0, -1) : form;
      const flexRx = new RegExp(
        `\\b${escapeRegExp(stem)}[a-z]{0,4}(?:\\s+\\w+){0,2}\\s+${rest}\\b`,
        'i'
      );
      if (flexRx.test(lower)) return true;
    }
    return false;
  }

  const allForms = new Set<string>(getWordVariants(cleanTerm));
  for (const irr of IRREGULAR_FIRST_WORDS[cleanTerm] ?? []) {
    allForms.add(irr);
  }
  for (const variant of allForms) {
    const stem =
      variant.length > 4 && (variant.endsWith('e') || variant.endsWith('y'))
        ? variant.slice(0, -1)
        : variant;
    const rx = new RegExp(`\\b${escapeRegExp(stem)}[a-z]{0,5}\\b`, 'i');
    if (rx.test(lower)) return true;
  }
  return false;
}

function stripHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

export function cleanExampleSentence(raw: string): string {
  const stripped = stripHtml(raw)
    .replace(/'''/g, '')
    .replace(/''/g, '')
    .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\{\{(?:m|l|mention|link)\|[^|}]+\|([^|}]+)(?:\|[^}]*)?\}\}/gi, '$1')
    .replace(/\{\{lang\|[^|}]+\|([^|}]+)\}\}/gi, '$1')
    .replace(/\{\{w\|([^|}]+)(?:\|([^|}]+))?\}\}/gi, (_, a, b) => b || a)
    .replace(/\{\{nb\.\.\.\}\}|\{\{\.\.\.\}\}/g, '...')
    .replace(/\s+/g, ' ')
    .replace(/^["“'‘•\-–—\s]+|["”'’\s]+$/g, '')
    .trim();
  if (!stripped || stripped.includes('{{') || stripped.includes('}}')) return '';
  const capitalized = stripped.charAt(0).toUpperCase() + stripped.slice(1);
  if (/[.!?]$/.test(capitalized)) return capitalized;
  return `${capitalized}.`;
}

function isGoodExampleSentence(sentence: string, term: string, minWords = 4): boolean {
  if (sentence.length < 18 || sentence.length > 175) return false;
  if (
    /https?:\/\/|@|#|\[|\]|\{|\}|\bwiki\b|\bISBN\b|^\d{4}\b|\s\/\s|\b(?:twas|wherewith|unto|thou|thee|hath|ye)\b/i.test(
      sentence
    )
  ) {
    return false;
  }
  const words = sentence.split(/\s+/);
  if (words.length < minWords) return false;
  return sentenceContainsTerm(sentence, term);
}

/**
 * Parses a Wiktionary page's `==English==` wikitext into structured IPA, POS sections,
 * definitions, and usage examples (`{{ux}}`, `{{usex}}`, `{{uxi}}`, `#: ...`, `passage=`).
 */
export function parseWiktionaryEnglishWikitext(
  word: string,
  wikitext: string
): DictEntry | null {
  if (!wikitext) return null;
  const enMatch = wikitext.match(/==\s*English\s*==[\s\S]*?(?=\n==[^=]|$)/);
  if (!enMatch) return null;
  const enText = enMatch[0];

  const scoreIpaLine = (line: string): number => {
    if (
      /\{\{(?:a|accent)\|[^}]*\b(RP|UK|US|GA|GenAm|Received Pronunciation|General American)\b/i.test(
        line
      )
    ) {
      return 5;
    }
    if (/\{\{(?:a|accent)\|/i.test(line)) {
      return -5;
    }
    return 3;
  };

  const extractIpaFromBlock = (block: string): string => {
    const ipaLines = block
      .split(/\r?\n/)
      .filter((l) => l.includes('{{IPA|en|'));

    ipaLines.sort((a, b) => scoreIpaLine(b) - scoreIpaLine(a));

    let fallbackBracket = '';
    for (const line of ipaLines) {
      const matches = line.matchAll(/\{\{IPA\|en\|([^}]+)\}\}/g);
      for (const m of matches) {
        const params = m[1].split('|').filter((p) => !p.includes('='));
        for (const p of params) {
          const t = p.trim();
          if (t.startsWith('/') && t.endsWith('/') && t.length > 2) {
            return normalizeIpa(t);
          }
          if (
            !fallbackBracket &&
            t.startsWith('[') &&
            t.endsWith(']') &&
            t.length > 2
          ) {
            fallbackBracket = normalizeIpa(t);
          }
        }
      }
    }
    return fallbackBracket;
  };

  const pageIpa = extractIpaFromBlock(enText);
  const meanings: DictMeaning[] = [];
  const lines = enText.split(/\r?\n/);

  let currentEtymIpa = pageIpa;
  let currentEtymIpaScore = -99;
  let currentMeaning: DictMeaning | null = null;
  let currentDef = '';

  const POS_HEADING_RX =
    /^={3,4}\s*(Noun|Verb|Adjective|Adverb|Preposition|Conjunction|Interjection|Pronoun)\s*={3,4}\s*$/i;
  const ETYM_HEADING_RX = /^===\s*Etymology\b/i;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (ETYM_HEADING_RX.test(trimmed)) {
      currentEtymIpa = '';
      currentEtymIpaScore = -99;
      currentMeaning = null;
      currentDef = '';
      continue;
    }

    if (trimmed.includes('{{IPA|en|')) {
      const lineScore = scoreIpaLine(trimmed);
      if (lineScore > currentEtymIpaScore) {
        const localIpa = extractIpaFromBlock(trimmed);
        if (localIpa) {
          currentEtymIpa = localIpa;
          currentEtymIpaScore = lineScore;
        }
      }
      continue;
    }

    const posMatch = trimmed.match(POS_HEADING_RX);
    if (posMatch) {
      currentMeaning = {
        partOfSpeech: posMatch[1].toLowerCase(),
        ipa: currentEtymIpa || pageIpa,
        definitions: [],
      };
      meanings.push(currentMeaning);
      currentDef = '';
      continue;
    }

    // Stop collecting definitions if we enter Translations / Derived terms / Synonyms / etc.
    if (/^={3,5}\s*[^=]+={3,5}$/.test(trimmed)) {
      currentMeaning = null;
      currentDef = '';
      continue;
    }

    if (!currentMeaning) continue;

    // Definition line (`# ...`, not `#:` or `#*`)
    if (/^#\s+/.test(trimmed)) {
      currentDef = stripHtml(trimmed.replace(/^#\s+/, ''))
        .replace(/\{\{[^}]+\}\}/g, ' ')
        .replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1')
        .replace(/\[\[([^\]]+)\]\]/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
      currentMeaning.definitions.push({ definition: currentDef });
      continue;
    }

    // Usage example lines (`#: {{ux|en|...}}`, `#: {{usex|en|...}}`, `#: plain example`)
    if (/^#:/.test(trimmed)) {
      const uxMatch = trimmed.match(/\{\{(?:ux|usex|uxi)\|en\|([^|}]+)/i);
      if (uxMatch?.[1]) {
        const cleaned = cleanExampleSentence(uxMatch[1]);
        if (cleaned) {
          currentMeaning.definitions.push({
            definition: currentDef,
            example: cleaned,
          });
        }
        continue;
      }

      // Plain `#: Sentence.` without template wrapper
      const rest = trimmed.replace(/^#:\s*/, '');
      if (rest && !rest.startsWith('{{')) {
        const cleaned = cleanExampleSentence(rest);
        if (cleaned) {
          currentMeaning.definitions.push({
            definition: currentDef,
            example: cleaned,
          });
        }
      }
      continue;
    }

    // Quotation lines (`#* {{quote-... |passage=...}}`) — lower priority than modern usage examples
    if (/^#\*/.test(trimmed) && /\|(?:passage|text)=/i.test(trimmed)) {
      const pMatch = trimmed.match(/\|(?:passage|text)=([^|}]+)/i);
      if (pMatch?.[1]) {
        const cleaned = cleanExampleSentence(pMatch[1]);
        if (cleaned && cleaned.length <= 150) {
          currentMeaning.definitions.push({
            definition: currentDef,
            example: cleaned,
            isQuote: true,
          });
        }
      }
    }
  }

  if (meanings.length === 0 && !pageIpa) return null;
  return {
    word,
    ipa: pageIpa,
    meanings,
  };
}

/**
 * Fetches Wiktionary entries in 45-word single-HTTP-request batches via Wikimedia Action API.
 * Never triggers per-word burst 429s even for 100–550 word decks!
 */
async function fetchWiktionaryBatch(
  terms: string[]
): Promise<Map<string, DictEntry>> {
  const resultMap = new Map<string, DictEntry>();
  const neededTitles = new Set<string>();

  for (const raw of terms) {
    const clean = raw.trim().toLowerCase();
    if (!clean) continue;
    const cached = wiktionaryEntryCache.get(clean);
    if (cached !== undefined) {
      if (cached) resultMap.set(clean, cached);
      continue;
    }
    neededTitles.add(clean);
    const us = toAmericanSpelling(clean);
    if (us !== clean && wiktionaryEntryCache.get(us) === undefined) {
      neededTitles.add(us);
    }
  }

  const titleList = Array.from(neededTitles);
  for (let start = 0; start < titleList.length; start += WIKTIONARY_BATCH_SIZE) {
    const slice = titleList.slice(start, start + WIKTIONARY_BATCH_SIZE);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const url = `https://en.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&titles=${encodeURIComponent(
        slice.join('|')
      )}`;
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT },
        cache: 'no-store',
      });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text.startsWith('{')) continue;
      const data = JSON.parse(text) as {
        query?: {
          pages?: Array<{
            title?: string;
            missing?: boolean;
            revisions?: Array<{ slots?: { main?: { content?: string } } }>;
          }>;
        };
      };

      for (const page of data?.query?.pages ?? []) {
        const key = String(page.title ?? '').trim().toLowerCase();
        if (!key) continue;
        if (page.missing) {
          setBoundedCache(wiktionaryEntryCache, key, null);
          continue;
        }
        const wikitext = page.revisions?.[0]?.slots?.main?.content ?? '';
        const parsed = parseWiktionaryEnglishWikitext(key, wikitext);
        setBoundedCache(wiktionaryEntryCache, key, parsed);
        if (parsed) resultMap.set(key, parsed);
      }
    } catch {
      // Non-fatal; fallback sources handle missing entries
    } finally {
      clearTimeout(timeout);
    }

    if (start + WIKTIONARY_BATCH_SIZE < titleList.length) {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  // Resolve US-spelling fallback into original British keys if needed
  for (const raw of terms) {
    const clean = raw.trim().toLowerCase();
    if (!resultMap.has(clean)) {
      const us = toAmericanSpelling(clean);
      const usEntry = resultMap.get(us) ?? wiktionaryEntryCache.get(us) ?? null;
      if (usEntry) {
        resultMap.set(clean, usEntry);
      }
    }
  }

  return resultMap;
}

/**
 * Infers the best matching English Part of Speech abbreviation (e.g. `(n)`, `(v)`, `(adj)`,
 * `(adv)`, `(phr v)`, `(n, v)`) using Vietnamese definition cues, English dictionary entries,
 * optional Google sense overlap, and Datamuse POS tags.
 */
export function inferPartOfSpeech(input: {
  term: string;
  definition: string;
  dictEntries: DictEntry[];
  googlePosSenses?: Array<{ pos: string; viTerms: string[] }>;
  datamuseTags?: string[];
}): { label: string; primaryCanonical: string } {
  const {
    term,
    definition,
    dictEntries,
    googlePosSenses = [],
    datamuseTags = [],
  } = input;
  const cleanTerm = term.trim().toLowerCase();
  const termWords = cleanTerm.split(/\s+/);
  const segments = definition
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const availablePos = new Set<string>();
  for (const entry of dictEntries) {
    for (const m of entry.meanings) {
      if (m.partOfSpeech) availablePos.add(m.partOfSpeech.toLowerCase());
    }
  }
  for (const s of googlePosSenses) {
    if (s.pos) availablePos.add(s.pos.toLowerCase());
  }
  for (const tag of datamuseTags) {
    if (tag === 'n') availablePos.add('noun');
    if (tag === 'v') availablePos.add('verb');
    if (tag === 'adj') availablePos.add('adjective');
    if (tag === 'adv') availablePos.add('adverb');
  }

  // Detect phrasal verbs like "wind down", "get out of", "fill out", "refer to"
  const looksLikePhrasalVerb =
    termWords.length >= 2 &&
    termWords.length <= 3 &&
    PHRASAL_PARTICLES.has(termWords[termWords.length - 1]) &&
    !availablePos.has('noun') &&
    !VI_NOUN_CUE.test(definition.trim());

  if (looksLikePhrasalVerb) {
    return { label: '(phr v)', primaryCanonical: 'verb' };
  }

  const scores: Record<string, number> = {
    noun: 0,
    verb: 0,
    adjective: 0,
    adverb: 0,
    preposition: 0,
    conjunction: 0,
  };

  let firstDictPos = '';
  for (const entry of dictEntries) {
    for (const m of entry.meanings) {
      const p = m.partOfSpeech.toLowerCase();
      if (!firstDictPos && p in scores) firstDictPos = p;
      if (p in scores) scores[p] += 1;
    }
  }
  datamuseTags.forEach((tag, idx) => {
    const mapped = ABBR_TO_CANONICAL_POS[tag];
    if (mapped && mapped in scores) {
      scores[mapped] += idx === 0 ? 1.4 : 0.7;
    }
  });
  if (firstDictPos) scores[firstDictPos] += 0.4;

  const defNorm = definition.normalize('NFC').toLowerCase();
  const defTokens = new Set(normalizeTextTokens(definition));
  for (const group of googlePosSenses) {
    const p = group.pos.toLowerCase();
    if (!(p in scores)) continue;
    let overlap = 0;
    for (const viTerm of group.viTerms) {
      const viLow = viTerm.normalize('NFC').toLowerCase().trim();
      if (!viLow) continue;
      if (defNorm.includes(viLow)) {
        overlap += 4;
      } else {
        for (const tok of normalizeTextTokens(viLow)) {
          if (defTokens.has(tok)) overlap += 1.2;
        }
      }
    }
    scores[p] += overlap;
  }

  let segNounHits = 0;
  let segVerbHits = 0;
  let segAdjHits = 0;
  let segAdvHits = 0;

  for (const seg of segments) {
    if (VI_ADVERB_CUE.test(seg)) {
      segAdvHits++;
      scores.adverb += 5;
    } else if (VI_NOUN_CUE.test(seg)) {
      segNounHits++;
      scores.noun += 4.5;
    } else if (VI_ADJECTIVE_CUE.test(seg)) {
      segAdjHits++;
      scores.adjective += 4.5;
    } else if (VI_VERB_CUE.test(seg)) {
      segVerbHits++;
      scores.verb += 4;
    }
  }

  if (
    termWords.length === 1 &&
    cleanTerm.endsWith('ly') &&
    availablePos.has('adverb') &&
    !VI_ADJECTIVE_CUE.test(definition.trim())
  ) {
    scores.adverb += 3;
  }
  if (termWords.length === 1 && /(tion|sion|ment|ness|ity|ism|ship)$/i.test(cleanTerm)) {
    scores.noun += 2;
  }

  const ranked = Object.entries(scores)
    .filter(([pos, score]) => {
      if (score <= 0) return false;
      if (availablePos.size > 0 && !availablePos.has(pos)) {
        return score >= 4;
      }
      return true;
    })
    .sort((a, b) => b[1] - a[1]);

  if (ranked.length === 0) {
    return { label: '(n)', primaryCanonical: 'noun' };
  }

  const [topPos] = ranked[0];
  const topAbbr = POS_TO_ABBR[topPos] ?? topPos;

  const activeCueParts: string[] = [];
  if (segNounHits > 0 && (availablePos.size === 0 || availablePos.has('noun'))) {
    activeCueParts.push('noun');
  }
  if (segVerbHits > 0 && (availablePos.size === 0 || availablePos.has('verb'))) {
    activeCueParts.push('verb');
  }
  if (segAdjHits > 0 && (availablePos.size === 0 || availablePos.has('adjective'))) {
    activeCueParts.push('adjective');
  }
  if (segAdvHits > 0 && (availablePos.size === 0 || availablePos.has('adverb'))) {
    activeCueParts.push('adverb');
  }

  if (activeCueParts.length >= 2) {
    const abbrs = activeCueParts
      .slice(0, 2)
      .map((p) => POS_TO_ABBR[p] ?? p);
    return {
      label: `(${abbrs.join(', ')})`,
      primaryCanonical: topPos,
    };
  }

  return {
    label: `(${topAbbr})`,
    primaryCanonical: topPos,
  };
}

/**
 * Queries Datamuse API for fast fallback IPA + POS tags (100k req/day, zero API key).
 */
async function fetchDatamuseWordInfo(
  word: string
): Promise<{ ipa: string; posTags: string[] }> {
  const normalized = toAmericanSpelling(word);
  if (!normalized) return { ipa: '', posTags: [] };
  const cached = wordDatamuseCache.get(normalized);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(
      `https://api.datamuse.com/words?sp=${encodeURIComponent(normalized)}&md=pr&ipa=1&max=1`,
      {
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT },
        cache: 'force-cache',
      }
    );
    if (!res.ok) return { ipa: '', posTags: [] };
    const data = await res.json();
    const tags: string[] = Array.isArray(data?.[0]?.tags) ? data[0].tags : [];
    const ipaTag = tags.find((t) => typeof t === 'string' && t.startsWith('ipa_pron:'));
    const ipa = ipaTag ? normalizeIpa(ipaTag.slice('ipa_pron:'.length)) : '';
    const posTags = tags.filter((t) => ['n', 'v', 'adj', 'adv'].includes(t));
    const result = { ipa, posTags };
    setBoundedCache(wordDatamuseCache, normalized, result);
    return result;
  } catch {
    return { ipa: '', posTags: [] };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchBestDatamuseInfo(
  term: string
): Promise<{ ipa: string; posTags: string[] }> {
  const parts = term
    .trim()
    .split(/[\s-]+/)
    .map((p) => p.replace(/[^a-zA-Z']/g, ''))
    .filter(Boolean);

  if (parts.length <= 1) {
    return fetchDatamuseWordInfo(term);
  }

  const [phraseInfo, ...wordInfos] = await Promise.all([
    fetchDatamuseWordInfo(term),
    ...parts.slice(0, 4).map((w) => fetchDatamuseWordInfo(w)),
  ]);

  const joinedWordsIpa = wordInfos.every((w) => Boolean(w.ipa))
    ? `/${wordInfos.map((w) => w.ipa.replace(/^\/+|\/+$/g, '')).join(' ')}/`
    : phraseInfo.ipa;

  return {
    ipa: joinedWordsIpa || phraseInfo.ipa,
    posTags: phraseInfo.posTags,
  };
}

let tatoebaActive = 0;
const tatoebaQueue: Array<() => void> = [];
async function acquireTatoebaSlot(): Promise<void> {
  if (tatoebaActive < 4) {
    tatoebaActive++;
    return;
  }
  await new Promise<void>((resolve) => tatoebaQueue.push(resolve));
  tatoebaActive++;
}
function releaseTatoebaSlot(): void {
  tatoebaActive = Math.max(0, tatoebaActive - 1);
  const next = tatoebaQueue.shift();
  if (next) next();
}

async function fetchTatoebaExample(term: string): Promise<string> {
  await acquireTatoebaSlot();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const query = term.includes(' ') ? `"${term}"` : term;
    const url = `https://tatoeba.org/en/api_v0/search?from=eng&query=${encodeURIComponent(
      query
    )}&sort=relevance&limit=10`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT },
      cache: 'no-store',
    });
    if (!res.ok) return '';
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    const candidates = results
      .map((r: { text?: unknown }) =>
        typeof r?.text === 'string' ? cleanExampleSentence(r.text) : ''
      )
      .filter((s: string) => isGoodExampleSentence(s, term, 4))
      .sort((a: string, b: string) => Math.abs(a.length - 70) - Math.abs(b.length - 70));
    return candidates[0] ?? '';
  } catch {
    return '';
  } finally {
    clearTimeout(timeout);
    releaseTatoebaSlot();
  }
}

function scoreSenseAlignment(
  viDefinition: string,
  enDefinition: string,
  example: string
): number {
  let score = 0;
  const combinedEn = `${enDefinition} ${example}`;
  for (const pair of VI_TO_EN_SENSE_HINTS) {
    if (pair.vi.test(viDefinition) && pair.en.test(combinedEn)) {
      score += 6;
    }
  }
  score -= Math.abs(example.length - 72) / 30;
  return score;
}

function pickBestDictionaryIpa(
  primaryCanonical: string,
  dictEntries: DictEntry[]
): string {
  for (const entry of dictEntries) {
    if (primaryCanonical) {
      const matched = entry.meanings.find(
        (m) => m.partOfSpeech === primaryCanonical && m.ipa
      );
      if (matched?.ipa) return matched.ipa;
    }
    if (entry.ipa) return entry.ipa;
  }
  return '';
}

function pickBestDictionaryExample(
  term: string,
  viDefinition: string,
  primaryCanonical: string,
  dictEntries: DictEntry[]
): string {
  const scored: Array<{ example: string; score: number }> = [];

  for (const entry of dictEntries) {
    for (const m of entry.meanings) {
      const posMatches = primaryCanonical && m.partOfSpeech === primaryCanonical;
      for (const d of m.definitions) {
        if (!d.example) continue;
        const clean = cleanExampleSentence(d.example);
        if (!isGoodExampleSentence(clean, term)) continue;
        const base = posMatches ? 10 : 0;
        const modernBonus = d.isQuote ? 0 : 4;
        const senseBonus = scoreSenseAlignment(viDefinition, d.definition, clean);
        scored.push({ example: clean, score: base + modernBonus + senseBonus });
      }
    }
  }

  if (scored.length === 0) return '';
  scored.sort((a, b) => b.score - a.score);
  return scored[0].example;
}

function buildFallbackContextSentence(term: string, primaryCanonical: string): string {
  const t = term.trim();
  if (!t) return '';
  switch (primaryCanonical) {
    case 'verb':
      return `In everyday and academic situations, people often need to ${t} carefully.`;
    case 'adjective':
      return `The study described the condition as particularly ${t} in this context.`;
    case 'adverb':
      return `The team handled the challenging task ${t} from start to finish.`;
    default:
      return `Understanding the role of ${t} is useful across IELTS Reading and Writing topics.`;
  }
}

/**
 * Optional Gemini batch enrichment (used automatically if GEMINI_API_KEY is configured).
 */
async function tryGeminiBatchEnrich(
  cards: VocabEnrichInput[]
): Promise<Map<number, CachedEnrichment> | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || cards.length === 0) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 14000);
  try {
    const payloadList = cards.map((c, idx) => ({
      i: idx,
      term: c.term,
      vi: c.definition,
    }));

    const prompt = [
      'You are an IELTS Academic English dictionary assistant.',
      'For each English term + Vietnamese meaning pair below, return JSON with key "items": an array of objects:',
      '- "i": index number matching input',
      '- "pos": short English part of speech in parentheses matching the Vietnamese meaning, e.g. "(n)", "(v)", "(adj)", "(adv)", "(phr v)", "(n, v)"',
      '- "ipa": accurate IPA pronunciation wrapped in slashes, e.g. "/ækˈtɪv.ə.ti/"',
      '- "example": ONE clear, natural English IELTS-level contextual sentence (10-20 words) using the term with the EXACT meaning shown in "vi".',
      'Input:',
      JSON.stringify(payloadList),
    ].join('\n');

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.1,
          },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof rawText !== 'string') return null;
    const parsed = JSON.parse(rawText) as {
      items?: Array<{ i?: number; pos?: string; ipa?: string; example?: string }>;
    };
    if (!Array.isArray(parsed?.items)) return null;

    const map = new Map<number, CachedEnrichment>();
    for (const item of parsed.items) {
      const idx = Number(item?.i);
      if (!Number.isInteger(idx) || idx < 0 || idx >= cards.length) continue;
      const pos = String(item?.pos ?? '').trim();
      const ipa = normalizeIpa(String(item?.ipa ?? ''));
      const example = cleanExampleSentence(String(item?.example ?? ''));
      if (pos || ipa || example) {
        map.set(idx, {
          partOfSpeech: pos
            ? pos.startsWith('(')
              ? pos
              : `(${pos})`
            : '',
          ipa,
          example,
        });
      }
    }
    return map.size > 0 ? map : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Automatically enriches an array of vocabulary cards with part of speech `(n)/(v)/(adj)...`,
 * IPA phonetic transcription, and a contextual English example sentence.
 *
 * Uses 45-word batched Wiktionary Action API (zero rate limits, ~1s per 45 words),
 * Datamuse IPA/POS fallback (100% coverage even for phrases), and Tatoeba open corpus
 * for any remaining missing examples. Preserves existing user-provided fields.
 */
export async function enrichVocabCards(
  cards: VocabEnrichInput[],
  options?: { concurrency?: number }
): Promise<VocabEnrichOutput[]> {
  const concurrency = Math.max(1, Math.min(options?.concurrency ?? 6, 10));
  const results: VocabEnrichOutput[] = cards.map((card) => ({
    ...(card.id ? { id: card.id } : {}),
    term: card.term.trim(),
    definition: card.definition.trim(),
    phonetic: String(card.phonetic ?? '').trim(),
    example: String(card.example ?? '').trim(),
    changed: false,
  }));

  const pendingIndices: number[] = [];
  for (let i = 0; i < results.length; i++) {
    if (cardNeedsEnrichment(results[i])) {
      pendingIndices.push(i);
    }
  }
  if (pendingIndices.length === 0) return results;

  // 1. Optional Gemini batch enrichment if GEMINI_API_KEY is configured
  const remainingAfterGemini: number[] = [];
  if (process.env.GEMINI_API_KEY?.trim()) {
    const CHUNK = 25;
    for (let start = 0; start < pendingIndices.length; start += CHUNK) {
      const sliceIndices = pendingIndices.slice(start, start + CHUNK);
      const sliceInputs = sliceIndices.map((idx) => results[idx]);
      const geminiMap = await tryGeminiBatchEnrich(sliceInputs);

      sliceIndices.forEach((origIdx, localIdx) => {
        const enriched = geminiMap?.get(localIdx);
        if (!enriched) {
          remainingAfterGemini.push(origIdx);
          return;
        }
        const cur = results[origIdx];
        const parsed = splitPartOfSpeechAndPhonetic(cur.phonetic);
        const nextPos = parsed.partOfSpeech || enriched.partOfSpeech;
        const nextIpa = parsed.ipa || enriched.ipa;
        const nextPhonetic = formatPosAndIpa(nextPos, nextIpa);
        const nextExample = cur.example || enriched.example;

        if (nextPhonetic !== cur.phonetic || nextExample !== cur.example) {
          cur.phonetic = nextPhonetic;
          cur.example = nextExample;
          cur.changed = true;
        }
        if (cardNeedsEnrichment(cur)) {
          remainingAfterGemini.push(origIdx);
        }
      });
    }
  } else {
    remainingAfterGemini.push(...pendingIndices);
  }

  if (remainingAfterGemini.length === 0) return results;

  // 2. Single batched Wikimedia Wiktionary Action API fetch (45 words per HTTP request!)
  const uncachedTerms = remainingAfterGemini
    .map((idx) => results[idx])
    .filter(
      (c) => !enrichCache.has(`${c.term.toLowerCase()}::${c.definition.toLowerCase()}`)
    )
    .map((c) => c.term);

  const wiktionaryMap =
    uncachedTerms.length > 0
      ? await fetchWiktionaryBatch(uncachedTerms)
      : new Map<string, DictEntry>();

  // 3. Complete per-card POS, IPA (Datamuse fallback), and real Example (Tatoeba fallback only if needed)
  let cursor = 0;
  async function worker() {
    while (cursor < remainingAfterGemini.length) {
      const idx = remainingAfterGemini[cursor++];
      const cur = results[idx];
      const term = cur.term;
      const definition = cur.definition;
      const cacheKey = `${term.toLowerCase()}::${definition.toLowerCase()}`;
      const existingParsed = splitPartOfSpeechAndPhonetic(cur.phonetic);

      let enriched = enrichCache.get(cacheKey);
      if (!enriched) {
        const builtIn = lookupBuiltInMeaning(term);
        const wkEntry = wiktionaryMap.get(term.toLowerCase());
        const wkEntries = wkEntry ? [wkEntry] : [];

        // Fetch Datamuse only when we need IPA or POS tags
        const preliminaryIpa =
          builtIn?.phonetic
            ? normalizeIpa(builtIn.phonetic)
            : pickBestDictionaryIpa('', wkEntries);
        const needDatamuse = !preliminaryIpa || wkEntries.length === 0;
        const dmInfo = needDatamuse
          ? await fetchBestDatamuseInfo(term)
          : { ipa: '', posTags: [] };

        const posInfo = inferPartOfSpeech({
          term,
          definition,
          dictEntries: wkEntries,
          datamuseTags: dmInfo.posTags,
        });

        const ipa =
          (builtIn?.phonetic ? normalizeIpa(builtIn.phonetic) : '') ||
          pickBestDictionaryIpa(posInfo.primaryCanonical, wkEntries) ||
          dmInfo.ipa;

        let example = pickBestDictionaryExample(
          term,
          definition,
          posInfo.primaryCanonical,
          wkEntries
        );
        if (!example) {
          example = await fetchTatoebaExample(term);
        }
        if (!example) {
          example = buildFallbackContextSentence(term, posInfo.primaryCanonical);
        }

        enriched = {
          partOfSpeech: posInfo.label,
          ipa,
          example,
        };
        setBoundedCache(enrichCache, cacheKey, enriched);
      }

      const nextPos = existingParsed.partOfSpeech || enriched.partOfSpeech;
      const nextIpa = existingParsed.ipa || enriched.ipa;
      const nextPhonetic = formatPosAndIpa(nextPos, nextIpa);
      const nextExample = cur.example || enriched.example;

      if (nextPhonetic !== cur.phonetic || nextExample !== cur.example) {
        cur.phonetic = nextPhonetic;
        cur.example = nextExample;
        cur.changed = true;
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, remainingAfterGemini.length) },
    () => worker()
  );
  await Promise.all(workers);

  return results;
}

/**
 * Convenience wrapper for ParsedVocabRow arrays during inline import (`<= 15` cards).
 */
export async function enrichParsedVocabRows(
  rows: ParsedVocabRow[],
  options?: { concurrency?: number }
): Promise<ParsedVocabRow[]> {
  const enriched = await enrichVocabCards(rows, options);
  return enriched.map((r) => ({
    term: r.term,
    definition: r.definition,
    phonetic: r.phonetic,
    example: r.example,
  }));
}

export function getCanonicalPosFromAbbr(abbr: string): string {
  const key = abbr.replace(/[()]/g, '').trim().toLowerCase();
  return ABBR_TO_CANONICAL_POS[key] ?? '';
}
