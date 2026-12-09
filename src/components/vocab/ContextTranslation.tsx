'use client';

import { useState } from 'react';
import type { VocabTranslationResult } from '@/lib/vocab-translate';

export function ContextTranslation({ term, example }: { term: string; example: string }) {
  const [result, setResult] = useState<VocabTranslationResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!term.trim() || !example.trim()) return null;

  async function translate() {
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/vocab/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phrase: term, context: example, preferContext: true }),
      });
      if (response.status === 401) {
        setError('Bạn cần đăng nhập để dịch theo ngữ cảnh.');
        return;
      }
      if (!response.ok) throw new Error('Translation failed');
      const data = (await response.json()) as VocabTranslationResult;
      if (!data.definition && !data.contextTranslation) throw new Error('Empty translation');
      setResult(data);
    } catch {
      setError('Chưa dịch được. Bạn có thể thử lại.');
    } finally {
      setLoading(false);
    }
  }

  const hasContextualMeaning =
    result?.source === 'gemini' || result?.source === 'context_translate';

  return (
    <div className="mt-2 max-w-xl text-sm leading-relaxed">
      {!result && (
        <button
          type="button"
          disabled={loading}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
          }}
          onClick={() => void translate()}
          className="rounded-md px-2 py-1 text-xs font-semibold underline underline-offset-4 hover:opacity-75 disabled:opacity-50"
        >
          {loading ? 'Đang dịch…' : 'Dịch theo ngữ cảnh'}
        </button>
      )}
      <div aria-live="polite">
        {error && <p className="mt-1 text-xs">{error}</p>}
        {result && (
          <div className="space-y-1">
            {result.definition && (
              <p>
                <strong>{hasContextualMeaning ? 'Nghĩa trong câu:' : 'Nghĩa tham khảo:'}</strong>{' '}
                {result.definition}
              </p>
            )}
            {!hasContextualMeaning && (
              <p className="text-xs opacity-75">Chưa xác định được nghĩa riêng của từ trong câu.</p>
            )}
            {result.contextTranslation && (
              <p><strong>Dịch câu:</strong> {result.contextTranslation}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
