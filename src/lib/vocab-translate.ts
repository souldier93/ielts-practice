import { cleanSelectedPhrase, lookupBuiltInMeaning } from './vocab-highlight';

export interface VocabTranslationResult {
  term: string;
  definition: string;
  phonetic: string;
  alternatives: string[];
  contextTranslation: string;
  source: 'glossary' | 'gemini' | 'context_translate' | 'translate';
}

const translationCache = new Map<string, VocabTranslationResult>();
const MAX_CACHE_SIZE = 400;

function setCache(key: string, value: VocabTranslationResult) {
  if (translationCache.size >= MAX_CACHE_SIZE) {
    const oldest = translationCache.keys().next().value;
    if (oldest) translationCache.delete(oldest);
  }
  translationCache.set(key, value);
}

/**
 * Extracts the translated phrase wrapped in `«...»` or `"..."` when we bracketed the target
 * inside the English context sentence before translating.
 */
export function extractMarkedContextualTranslation(
  translatedSentence: string,
  originalHadQuotes: boolean
): string | null {
  if (!translatedSentence) return null;

  const guillemet = translatedSentence.match(/«([^»]{1,90})»/);
  if (guillemet?.[1]) {
    const candidate = guillemet[1].trim().replace(/^[.,;:!?]+|[.,;:!?]+$/g, '');
    if (candidate.length >= 1 && candidate.length <= 80) return candidate;
  }

  if (!originalHadQuotes) {
    const quoted = translatedSentence.match(/["“]([^"”]{1,90})["”]/);
    if (quoted?.[1]) {
      const candidate = quoted[1].trim().replace(/^[.,;:!?]+|[.,;:!?]+$/g, '');
      if (candidate.length >= 1 && candidate.length <= 80) return candidate;
    }
  }

  return null;
}

/**
 * Parses Google Translate `dt=t&dt=bd` JSON payload into main translation + dictionary senses.
 */
export function parseGoogleTranslatePayload(payload: unknown): {
  translation: string;
  alternatives: string[];
} {
  if (!Array.isArray(payload)) {
    return { translation: '', alternatives: [] };
  }

  const segments = Array.isArray(payload[0]) ? payload[0] : [];
  const translation = segments
    .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
    .join('')
    .normalize('NFC')
    .trim();

  const altSet = new Set<string>();
  const dictGroups = Array.isArray(payload[1]) ? payload[1] : [];
  for (const group of dictGroups) {
    if (!Array.isArray(group)) continue;
    const terms = Array.isArray(group[1]) ? group[1] : [];
    for (const term of terms.slice(0, 4)) {
      if (typeof term === 'string') {
        const cleaned = term.normalize('NFC').trim();
        if (cleaned) altSet.add(cleaned);
      }
    }
  }

  return {
    translation,
    alternatives: Array.from(altSet).slice(0, 6),
  };
}

async function fetchGoogleTranslate(
  text: string,
  includeDict: boolean
): Promise<{ translation: string; alternatives: string[] }> {
  const params = new URLSearchParams({
    client: 'gtx',
    sl: 'en',
    tl: 'vi',
    dt: 't',
    q: text,
  });
  const url = `https://translate.googleapis.com/translate_a/single?${params.toString()}${
    includeDict ? '&dt=bd' : ''
  }`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0' },
      cache: 'no-store',
    });
    if (!res.ok) return { translation: '', alternatives: [] };
    const json = await res.json();
    return parseGoogleTranslatePayload(json);
  } catch {
    return { translation: '', alternatives: [] };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchMyMemoryFallback(text: string): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=en|vi`;
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) return '';
    const json = await res.json();
    return String(json?.responseData?.translatedText ?? '').trim();
  } catch {
    return '';
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchEnglishIpa(phrase: string): Promise<string> {
  const words = phrase.trim().split(/\s+/);
  if (words.length !== 1) return '';
  const word = words[0].toLowerCase().replace(/[^a-z'-]/g, '');
  if (!word) return '';

  const candidates = [word];
  if (word.endsWith('s') && word.length > 3) candidates.push(word.slice(0, -1));
  if (word.endsWith('ed') && word.length > 4) candidates.push(word.slice(0, -2));
  if (word.endsWith('ing') && word.length > 5) candidates.push(word.slice(0, -3));

  for (const cand of candidates) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2200);
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cand)}`,
        { signal: controller.signal, cache: 'force-cache' }
      );
      if (!res.ok) continue;
      const data = await res.json();
      if (Array.isArray(data) && data[0]) {
        const entry = data[0];
        if (typeof entry.phonetic === 'string' && entry.phonetic.trim()) {
          return entry.phonetic.trim();
        }
        if (Array.isArray(entry.phonetics)) {
          const found = entry.phonetics.find(
            (p: { text?: string }) => typeof p?.text === 'string' && p.text.trim()
          );
          if (found?.text) return found.text.trim();
        }
      }
    } catch {
      // Non-fatal; IPA is optional enrichment
    } finally {
      clearTimeout(timeout);
    }
  }
  return '';
}

async function tryGeminiContextTranslate(
  phrase: string,
  context: string
): Promise<VocabTranslationResult | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const prompt = [
      'You are an IELTS Academic English-Vietnamese dictionary assistant.',
      `Target English word/phrase: "${phrase}"`,
      context ? `Context sentence: "${context}"` : '',
      'Return ONLY valid JSON with keys:',
      '- "definition": concise natural Vietnamese meaning of the target phrase IN THIS CONTEXT (2-10 words).',
      '- "phonetic": IPA pronunciation if single word or short phrase, else "".',
      '- "alternatives": array of up to 3 brief alternative Vietnamese nuances/meanings.',
      '- "contextTranslation": natural Vietnamese translation of the context sentence (or "" if no context).',
    ]
      .filter(Boolean)
      .join('\n');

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

    const parsed = JSON.parse(rawText);
    const definition = String(parsed?.definition ?? '').trim();
    if (!definition) return null;

    return {
      term: phrase,
      definition,
      phonetic: String(parsed?.phonetic ?? '').trim(),
      alternatives: Array.isArray(parsed?.alternatives)
        ? parsed.alternatives.map((x: unknown) => String(x).trim()).filter(Boolean).slice(0, 4)
        : [],
      contextTranslation: String(parsed?.contextTranslation ?? '').trim(),
      source: 'gemini',
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findPhraseInContext(phrase: string, context: string): RegExp | null {
  const makeMatcher = (forms: string[]) =>
    new RegExp(`(?<![\\p{L}\\p{N}])(?:${forms.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}])`, 'iu');
  const exact = makeMatcher([phrase]);
  if (exact.test(context)) return exact;

  if (!/^[a-z]{3,}$/i.test(phrase)) return null;
  const word = phrase.toLowerCase();
  const variants = [`${word}s`, `${word}ed`, `${word}ing`];
  if (word.endsWith('e')) variants.push(`${word}d`, `${word.slice(0, -1)}ing`);
  if (/[^aeiou]y$/.test(word)) variants.push(`${word.slice(0, -1)}ies`, `${word.slice(0, -1)}ied`);
  if (/(?:ch|sh|ss|x|z|o)$/.test(word)) variants.push(`${word}es`);
  const inflected = makeMatcher(variants);
  return inflected.test(context) ? inflected : null;
}

/**
 * Translates an English word or phrase into Vietnamese using:
 * 1. Curated built-in IELTS Academic glossary (if matched)
 * 2. Optional Gemini contextual translation (if GEMINI_API_KEY is configured)
 * 3. Live neural contextual translation (bracket-marked context sentence + dictionary senses + IPA)
 * 4. MyMemory fallback
 */
export async function translatePhraseInContext(input: {
  phrase: string;
  context?: string;
  preferContext?: boolean;
}): Promise<VocabTranslationResult | null> {
  const cleanedPhrase = cleanSelectedPhrase(input.phrase);
  if (!cleanedPhrase) return null;

  const cleanContext = (input.context ?? '').replace(/\s+/g, ' ').trim().slice(0, 320);
  const preferContext = Boolean(input.preferContext && cleanContext);
  const cacheKey = `${preferContext ? "context" : "default"}::${cleanedPhrase.toLowerCase()}::${cleanContext.toLowerCase()}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  // 1. Check curated IELTS Academic glossary first
  const builtIn = lookupBuiltInMeaning(cleanedPhrase);
  if (builtIn && !preferContext) {
    let contextTranslation = '';
    if (cleanContext) {
      const ctxRes = await fetchGoogleTranslate(cleanContext, false);
      contextTranslation = ctxRes.translation;
    }
    const result: VocabTranslationResult = {
      term: cleanedPhrase,
      definition: builtIn.definition,
      phonetic: builtIn.phonetic || (await fetchEnglishIpa(cleanedPhrase)),
      alternatives: [],
      contextTranslation,
      source: 'glossary',
    };
    setCache(cacheKey, result);
    return result;
  }

  // 2. Optional Gemini LLM contextual translation (when GEMINI_API_KEY is set)
  const geminiResult = await tryGeminiContextTranslate(cleanedPhrase, cleanContext);
  if (geminiResult) {
    if (!geminiResult.phonetic) {
      geminiResult.phonetic = await fetchEnglishIpa(cleanedPhrase);
    }
    setCache(cacheKey, geminiResult);
    return geminiResult;
  }

  // 3. Zero-key Neural Contextual Translation + Dictionary Senses + IPA in parallel
  const phraseRegex = findPhraseInContext(cleanedPhrase, cleanContext);
  const originalHadQuotes = /["“”«»]/.test(cleanContext);
  const markedContext = phraseRegex
    ? cleanContext.replace(phraseRegex, (m) => `«${m}»`)
    : cleanContext;

  const [standaloneRes, contextRes, ipa] = await Promise.all([
    fetchGoogleTranslate(cleanedPhrase, true),
    markedContext ? fetchGoogleTranslate(markedContext, false) : Promise.resolve({ translation: '', alternatives: [] }),
    fetchEnglishIpa(cleanedPhrase),
  ]);

  const contextualExtracted = phraseRegex
    ? extractMarkedContextualTranslation(contextRes.translation, originalHadQuotes)
    : null;

  let cleanedContextTranslation = contextRes.translation
    .replace(/[«»]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanedContextTranslation && preferContext) {
    cleanedContextTranslation = await fetchMyMemoryFallback(cleanContext);
  }

  let primaryDef = contextualExtracted || standaloneRes.translation || builtIn?.definition;
  if (!primaryDef) {
    primaryDef = await fetchMyMemoryFallback(cleanedPhrase);
  }

  const altPool = new Set<string>();
  if (
    standaloneRes.translation &&
    primaryDef &&
    standaloneRes.translation.toLowerCase() !== primaryDef.toLowerCase()
  ) {
    altPool.add(standaloneRes.translation);
  }
  for (const alt of standaloneRes.alternatives) {
    if (alt.toLowerCase() !== primaryDef.toLowerCase()) {
      altPool.add(alt);
    }
  }

  const result: VocabTranslationResult = {
    term: cleanedPhrase,
    definition: primaryDef,
    phonetic: ipa || builtIn?.phonetic || '',
    alternatives: Array.from(altPool).slice(0, 5),
    contextTranslation: cleanedContextTranslation,
    source: contextualExtracted ? 'context_translate' : 'translate',
  };

  if (result.definition && (!preferContext || result.contextTranslation)) {
    setCache(cacheKey, result);
  }
  return result;
}
