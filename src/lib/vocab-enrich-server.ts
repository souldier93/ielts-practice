import type { SupabaseClient } from '@supabase/supabase-js';
import {
  cardNeedsEnrichment,
  enrichVocabCards,
  type VocabEnrichInput,
} from './vocab-enrich';

export interface PersistedCardToEnrich {
  id: string;
  deck_id: string;
  term: string;
  definition: string;
  phonetic: string;
  example: string;
}

/**
 * Enriches inserted `vocab_cards` rows in incremental chunks and writes updated
 * `phonetic` (with POS prefix) and `example` back to Supabase.
 * Safe to invoke inside Next.js `after()` or directly from `/api/vocab/decks/[id]/enrich`.
 */
export async function enrichAndPersistDeckCards(
  supabase: SupabaseClient,
  cards: PersistedCardToEnrich[],
  options?: { chunkSize?: number; concurrency?: number }
): Promise<{
  updatedCards: Array<{ id: string; phonetic: string; example: string }>;
}> {
  const pending = cards.filter((c) => cardNeedsEnrichment(c));
  if (pending.length === 0) {
    return { updatedCards: [] };
  }

  const chunkSize = Math.max(1, Math.min(options?.chunkSize ?? 25, 50));
  const concurrency = options?.concurrency ?? 8;
  const updatedCards: Array<{ id: string; phonetic: string; example: string }> = [];

  for (let start = 0; start < pending.length; start += chunkSize) {
    const chunk = pending.slice(start, start + chunkSize);
    const inputs: VocabEnrichInput[] = chunk.map((c) => ({
      id: c.id,
      term: c.term,
      definition: c.definition,
      phonetic: c.phonetic,
      example: c.example,
    }));

    const enriched = await enrichVocabCards(inputs, { concurrency });
    const changedRows = enriched.filter((r) => r.changed && r.id);

    if (changedRows.length === 0) continue;

    // Persist updated cards in small parallel batches
    const WRITE_CONCURRENCY = 8;
    for (let w = 0; w < changedRows.length; w += WRITE_CONCURRENCY) {
      const writeBatch = changedRows.slice(w, w + WRITE_CONCURRENCY);
      await Promise.all(
        writeBatch.map(async (row) => {
          const orig = chunk.find((c) => c.id === row.id);
          if (!orig) return;
          const { error } = await supabase
            .from('vocab_cards')
            .update({
              phonetic: row.phonetic,
              example: row.example,
            })
            .eq('id', row.id)
            .eq('deck_id', orig.deck_id);

          if (!error) {
            updatedCards.push({
              id: row.id!,
              phonetic: row.phonetic,
              example: row.example,
            });
          }
        })
      );
    }
  }

  return { updatedCards };
}
