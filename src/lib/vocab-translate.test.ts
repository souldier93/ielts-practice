import { afterEach, expect, it, vi } from 'vitest';
import { translatePhraseInContext } from './vocab-translate';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it('uses the example rather than forcing the built-in entry in study mode', async () => {
  vi.stubEnv('GEMINI_API_KEY', 'test-key');
  const mockFetch = vi.fn(async (url: string) => {
    if (!url.includes('generateContent')) return Response.json([]);
    return Response.json({ candidates: [{ content: { parts: [{
      text: JSON.stringify({
        definition: 'lượng thông tin nhớ tạm thời',
        phonetic: '/test/',
        contextTranslation: 'Trí nhớ làm việc giúp chúng ta làm theo chỉ dẫn.',
      }),
    }] } }] });
  });
  vi.stubGlobal('fetch', mockFetch);
  const phrase = 'working memory';
  const context = 'Working memory helps us follow instructions.';
  const regular = await translatePhraseInContext({ phrase, context });
  const contextual = await translatePhraseInContext({ phrase, context, preferContext: true });
  expect(regular?.source).toBe('glossary');
  expect(contextual).toMatchObject({
    definition: 'lượng thông tin nhớ tạm thời',
    source: 'gemini',
    contextTranslation: 'Trí nhớ làm việc giúp chúng ta làm theo chỉ dẫn.',
  });
});

it('does not treat a substring of another word as an exact example match', async () => {
  vi.stubEnv('GEMINI_API_KEY', '');
  const mockFetch = vi.fn(async (url: string) => {
    if (!url.includes('translate_a')) return Response.json([]);
    const query = new URL(url).searchParams.get('q') ?? '';
    return Response.json([[[query === 'art' ? 'nghệ thuật' : 'Họ cần một đối tác.']]]);
  });
  vi.stubGlobal('fetch', mockFetch);
  const context = 'They need a partner.';
  const result = await translatePhraseInContext({ phrase: 'art', context, preferContext: true });
  expect(result?.source).toBe('translate');
  expect(result?.contextTranslation).toBe('Họ cần một đối tác.');
  expect(mockFetch.mock.calls.some(([url]) => new URL(url).searchParams.get('q') === context)).toBe(true);
});
