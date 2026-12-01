import { describe, expect, it } from 'vitest';
import {
  cardNeedsEnrichment,
  cleanExampleSentence,
  formatPosAndIpa,
  inferPartOfSpeech,
  normalizeIpa,
  parseWiktionaryEnglishWikitext,
} from './vocab-enrich';

describe('vocab-enrich helpers', () => {
  it('detects cards missing part of speech, IPA, or example sentence', () => {
    expect(cardNeedsEnrichment({ phonetic: '', example: '' })).toBe(true);
    expect(cardNeedsEnrichment({ phonetic: '/siːs/', example: 'He ceased talking.' })).toBe(true);
    expect(cardNeedsEnrichment({ phonetic: '(v) /siːs/', example: '' })).toBe(true);
    expect(
      cardNeedsEnrichment({
        phonetic: '(v) /siːs/',
        example: 'The factory had to cease operations.',
      })
    ).toBe(false);
  });

  it('normalizes IPA and formats part of speech + IPA cleanly', () => {
    expect(normalizeIpa('siːs')).toBe('/siːs/');
    expect(normalizeIpa('[ˈsteɪ.bəl]')).toBe('/ˈsteɪ.bəl/');
    expect(formatPosAndIpa('adj', '/spɒnˈteɪ.ni.əs/')).toBe('(adj) /spɒnˈteɪ.ni.əs/');
    expect(formatPosAndIpa('(phr v)', 'waɪnd daʊn')).toBe('(phr v) /waɪnd daʊn/');
  });

  it('cleans HTML tags and punctuation in example sentences', () => {
    expect(cleanExampleSentence('the horse was led from its <b>stable</b>')).toBe(
      'The horse was led from its stable.'
    );
  });

  it('disambiguates polysemous words using Vietnamese definition and Google senses', () => {
    const stableNoun = inferPartOfSpeech({
      term: 'stable',
      definition: 'chuồng ngựa',
      dictEntries: [
        {
          word: 'stable',
          ipa: '/ˈsteɪ.bəl/',
          meanings: [
            { partOfSpeech: 'adjective', definitions: [{ definition: 'steady' }] },
            { partOfSpeech: 'noun', definitions: [{ definition: 'building for horses' }] },
          ],
        },
      ],
      googlePosSenses: [
        { pos: 'noun', viTerms: ['chuồng ngựa', 'chuồng bò'] },
        { pos: 'adjective', viTerms: ['ổn định', 'vững chắc'] },
      ],
    });
    expect(stableNoun.label).toBe('(n)');
    expect(stableNoun.primaryCanonical).toBe('noun');

    const windDown = inferPartOfSpeech({
      term: 'wind down',
      definition: 'giảm nhịp hoạt động; thư giãn sau lúc bận rộn',
      dictEntries: [
        {
          word: 'wind down',
          ipa: '/waɪnd daʊn/',
          meanings: [{ partOfSpeech: 'verb', definitions: [{ definition: 'relax' }] }],
        },
      ],
    });
    expect(windDown.label).toBe('(phr v)');
    expect(windDown.primaryCanonical).toBe('verb');

    const volunteerDual = inferPartOfSpeech({
      term: 'volunteer',
      definition: 'tình nguyện viên; làm tình nguyện',
      dictEntries: [
        {
          word: 'volunteer',
          ipa: '/ˌvɒl.ənˈtɪər/',
          meanings: [
            { partOfSpeech: 'noun', definitions: [{ definition: 'helper' }] },
            { partOfSpeech: 'verb', definitions: [{ definition: 'offer freely' }] },
          ],
        },
      ],
    });
    expect(volunteerDual.label).toBe('(n, v)');
  });

  it('parses Wiktionary English wikitext preferring UK/US IPA and modern usage examples', () => {
    const sampleWikitext = [
      '==English==',
      '===Pronunciation===',
      '* {{a|Australia}} {{IPA|en|/ˈdɐʉs/}}',
      '* {{a|RP}} {{IPA|en|/dəʊs/}}',
      '===Noun===',
      '# A measured quantity of a medicine.',
      '#: {{ux|en|The doctor recommended a lower \'\'\'dose\'\'\' of the [[medication]].}}',
      '===Verb===',
      '# To administer a dose to.',
    ].join('\n');

    const parsed = parseWiktionaryEnglishWikitext('dose', sampleWikitext);
    expect(parsed).not.toBeNull();
    expect(parsed?.ipa).toBe('/dəʊs/');
    expect(parsed?.meanings).toHaveLength(2);
    expect(parsed?.meanings[0].partOfSpeech).toBe('noun');
    expect(parsed?.meanings[0].definitions[1]?.example).toBe(
      'The doctor recommended a lower dose of the medication.'
    );
  });
});
