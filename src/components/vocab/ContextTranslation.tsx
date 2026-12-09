'use client';

import { useEffect, useState } from 'react';
import type { VocabTranslationResult } from '@/lib/vocab-translate';

type TranslationState =
  | { status: 'loading' | 'error' | 'unauthenticated' }
  | { status: 'ready'; result: VocabTranslationResult };

export function ContextTranslation({ term, example }: { term: string; example: string }) {
  const [state, setState] = useState<TranslationState>({ status: 'loading' });
  const [retryCount, setRetryCount] = useState(0);
  const phrase = term.trim();
  const context = example.trim();

  useEffect(() => {
    if (!phrase || !context) return;
    const controller = new AbortController();

    async function translate() {
      try {
        const response = await fetch('/api/vocab/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phrase, context, preferContext: true }),
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          setState({ status: 'unauthenticated' });
          return;
        }
        if (!response.ok) throw new Error('Translation failed');
        const result = (await response.json()) as VocabTranslationResult;
        if (!result.definition && !result.contextTranslation) throw new Error('Empty translation');
        if (!controller.signal.aborted) setState({ status: 'ready', result });
      } catch {
        if (!controller.signal.aborted) setState({ status: 'error' });
      }
    }

    void translate();
    return () => controller.abort();
  }, [phrase, context, retryCount]);

  if (!phrase || !context) return null;

  const result = state.status === 'ready' ? state.result : null;
  const hasContextualMeaning =
    result?.source === 'gemini' || result?.source === 'context_translate';

  return (
    <div className="mt-2 max-w-xl text-sm leading-relaxed">
      <div aria-live="polite">
        {state.status === 'loading' && <p className="text-xs opacity-75">Đang dịch theo ngữ cảnh…</p>}
        {state.status === 'unauthenticated' && (
          <p className="text-xs">Bạn cần đăng nhập để dịch theo ngữ cảnh.</p>
        )}
        {state.status === 'error' && <p className="text-xs">Chưa dịch được câu ví dụ.</p>}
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
      {state.status === 'error' && (
        <button
          type="button"
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
          }}
          onClick={() => {
            setState({ status: 'loading' });
            setRetryCount((count) => count + 1);
          }}
          className="mt-1 rounded-md px-2 py-1 text-xs font-semibold underline underline-offset-4 hover:opacity-75"
        >
          Thử dịch lại
        </button>
      )}
    </div>
  );
}
