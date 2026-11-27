import { describe, expect, it } from 'vitest';
import {
  cleanSelectedPhrase,
  extractContextSentence,
  lookupBuiltInMeaning,
} from './vocab-highlight';
import {
  extractMarkedContextualTranslation,
  parseGoogleTranslatePayload,
} from './vocab-translate';

describe('vocab-highlight helpers', () => {
  it('cleans surrounding punctuation/whitespace and rejects empty or overly long selections', () => {
    expect(cleanSelectedPhrase('  “decision fatigue”,  ')).toBe('decision fatigue');
    expect(cleanSelectedPhrase('percolates\nharmlessly.')).toBe('percolates harmlessly');
    expect(cleanSelectedPhrase('12345')).toBeNull();
    expect(cleanSelectedPhrase('a')).toBeNull();
    expect(
      cleanSelectedPhrase(
        'one two three four five six seven eight nine ten eleven twelve thirteen'
      )
    ).toBeNull();
  });

  it('extracts the exact sentence containing a selected phrase', () => {
    const paragraph =
      'Cement mortar is rigid. Rainwater percolates harmlessly through tiny gaps between stones. Minor settlement happens slowly.';
    expect(extractContextSentence(paragraph, 'percolates harmlessly')).toBe(
      'Rainwater percolates harmlessly through tiny gaps between stones.'
    );
  });

  it('auto-suggests Vietnamese meanings for built-in IELTS vocabulary including inflected forms', () => {
    expect(lookupBuiltInMeaning('percolate')?.definition).toContain('thấm');
    expect(lookupBuiltInMeaning('inundates')?.definition).toContain('ngập');
    expect(lookupBuiltInMeaning('Decision Fatigue')?.definition).toContain('mệt mỏi');
    expect(lookupBuiltInMeaning('unknown-nonexistent-xyz')).toBeNull();
  });

  it('extracts contextual meaning from bracketed translated sentence and parses dictionary senses', () => {
    expect(
      extractMarkedContextualTranslation(
        'những bậc đá có "bờ" có thể dùng làm nơi chứa lũ',
        false
      )
    ).toBe('bờ');
    expect(
      extractMarkedContextualTranslation(
        'trong khi các kết nối «nổi bật» giữ tỷ lệ tín hiệu rõ hơn',
        true
      )
    ).toBe('nổi bật');

    const parsed = parseGoogleTranslatePayload([
      [['lật ngược giả định đó', 'overturned that assumption']],
      [['verb', ['lật ngược', 'đảo ngược', 'bác bỏ']]],
    ]);
    expect(parsed.translation).toBe('lật ngược giả định đó');
    expect(parsed.alternatives).toEqual(['lật ngược', 'đảo ngược', 'bác bỏ']);
  });
});
