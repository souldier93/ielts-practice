import { describe, expect, it } from 'vitest';
import {
  buildQuizletBookmarkletCode,
  extractQuizletCardsFromNextData,
  isAllowedQuizletOrigin,
  normalizeDeckTitleKey,
  parseQuizletQuickInput,
} from './quizlet-import';

describe('isAllowedQuizletOrigin', () => {
  it('allows https quizlet.com and subdomains, rejects http and lookalikes', () => {
    expect(isAllowedQuizletOrigin('https://quizlet.com')).toBe(true);
    expect(isAllowedQuizletOrigin('https://www.quizlet.com')).toBe(true);
    expect(isAllowedQuizletOrigin('http://quizlet.com')).toBe(false);
    expect(isAllowedQuizletOrigin('https://evilquizlet.com')).toBe(false);
    expect(isAllowedQuizletOrigin('https://quizlet.com.evil.test')).toBe(false);
    expect(isAllowedQuizletOrigin('not-a-url')).toBe(false);
  });
});

describe('extractQuizletCardsFromNextData', () => {
  it('extracts sorted terms and definitions from Quizlet dehydrated Redux JSON', () => {
    const mockNextData = {
      props: {
        pageProps: {
          dehydratedReduxStateKey: JSON.stringify({
            setPage: {
              set: { title: '03. IELTS Intermediate - Động vật (Anh-Việt)' },
            },
            studyModesCommon: {
              studiableData: {
                studiableItems: [
                  {
                    rank: 2,
                    isDeleted: false,
                    cardSides: [
                      { sideId: 0, label: 'word', media: [{ plainText: 'habitat' }] },
                      { sideId: 1, label: 'definition', media: [{ plainText: 'môi trường sống' }] },
                    ],
                  },
                  {
                    rank: 0,
                    isDeleted: false,
                    cardSides: [
                      { sideId: 0, label: 'word', media: [{ plainText: 'species' }] },
                      { sideId: 1, label: 'definition', media: [{ plainText: 'loài; giống loài' }] },
                    ],
                  },
                  {
                    rank: 1,
                    isDeleted: true,
                    cardSides: [
                      { sideId: 0, label: 'word', media: [{ plainText: 'deleted-term' }] },
                      { sideId: 1, label: 'definition', media: [{ plainText: 'should skip' }] },
                    ],
                  },
                ],
              },
            },
          }),
        },
      },
    };

    const result = extractQuizletCardsFromNextData(mockNextData);
    expect(result.title).toBe('03. IELTS Intermediate - Động vật (Anh-Việt)');
    expect(result.cards).toEqual([
      { term: 'species', definition: 'loài; giống loài' },
      { term: 'habitat', definition: 'môi trường sống' },
    ]);
  });
});

describe('parseQuizletQuickInput', () => {
  it('parses multi-deck JSON bundles exported by the bookmarklet', () => {
    const raw = JSON.stringify({
      decks: [
        {
          title: 'Unit 02',
          cards: [
            { term: 'anatomy', definition: 'giải phẫu' },
            { term: 'empty-def', definition: '   ' },
          ],
        },
        {
          title: 'Unit 03',
          cards: [{ term: 'predator', definition: 'động vật săn mồi' }],
        },
      ],
    });

    const parsed = parseQuizletQuickInput(raw);
    expect(parsed.format).toBe('json');
    expect(parsed.decks).toHaveLength(2);
    expect(parsed.decks[0].cards).toEqual([{ term: 'anatomy', definition: 'giải phẫu' }]);
    expect(parsed.decks[1].cards).toEqual([
      { term: 'predator', definition: 'động vật săn mồi' },
    ]);
  });

  it('parses tab-separated Quizlet export text', () => {
    const raw = 'activity\thoạt động; sự nhộn nhịp\ncollect\tthu thập; sưu tầm';
    const parsed = parseQuizletQuickInput(raw, 'Unit 01');
    expect(parsed.format).toBe('delimited');
    expect(parsed.decks).toHaveLength(1);
    expect(parsed.decks[0].title).toBe('Unit 01');
    expect(parsed.decks[0].cards).toHaveLength(2);
  });

  it('parses direct alternating-line copy-paste from Quizlet pages while filtering UI noise', () => {
    const raw = [
      'Thuật ngữ trong học phần này (2)',
      'Thứ tự gốc',
      'Gắn sao',
      'Âm thanh',
      'accelerate',
      'tăng tốc',
      'Gắn sao',
      'ascent',
      'sự đi lên; sự leo lên',
    ].join('\n');

    const parsed = parseQuizletQuickInput(raw, 'Unit 11-15');
    expect(parsed.format).toBe('alternating');
    expect(parsed.decks).toHaveLength(1);
    expect(parsed.decks[0].cards).toEqual([
      { term: 'accelerate', definition: 'tăng tốc' },
      { term: 'ascent', definition: 'sự đi lên; sự leo lên' },
    ]);
  });
});

describe('buildQuizletBookmarkletCode & normalizeDeckTitleKey', () => {
  it('produces valid JavaScript bookmarklet code free of literal percent signs', () => {
    const code = buildQuizletBookmarkletCode('http://localhost:3000/');
    expect(code.startsWith('javascript:')).toBe(true);
    expect(code).not.toContain('%');
    expect(code).toContain('http://localhost:3000');
    const jsBody = code.slice('javascript:'.length);
    expect(() => new Function(jsBody)).not.toThrow();
  });

  it('normalizes deck titles consistently for duplicate detection', () => {
    expect(normalizeDeckTitleKey('  01. IELTS   Intermediate  ')).toBe(
      normalizeDeckTitleKey('01. ielts intermediate')
    );
  });
});
