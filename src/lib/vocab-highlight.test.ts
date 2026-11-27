import { describe, expect, it } from 'vitest';
import {
  cleanSelectedPhrase,
  extractContextSentence,
  lookupBuiltInMeaning,
} from './vocab-highlight';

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
});
