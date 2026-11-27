'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { DraftData, SaveStatus } from '@/lib/types';

interface UseDraftAutoSaveOptions {
  attemptId: string | null;
  exerciseId: string;
  initialDraft?: DraftData;
  enabled?: boolean;
}

export function useDraftAutoSave({
  attemptId,
  exerciseId,
  initialDraft,
  enabled = true,
}: UseDraftAutoSaveOptions) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(
    initialDraft && Object.keys(initialDraft).length > 0 ? 'saved' : 'idle'
  );
  const latestDraftRef = useRef<DraftData>(initialDraft ?? {});
  const requestSeqRef = useRef(0);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const guestStorageKey = `ielts_practice_guest_draft_${exerciseId}`;

  const flushSave = useCallback(
    async (draftToSave?: DraftData): Promise<boolean> => {
      if (!enabled) return true;
      const payload = draftToSave ?? latestDraftRef.current;
      latestDraftRef.current = payload;

      if (!attemptId) {
        try {
          setSaveStatus('saving');
          window.localStorage.setItem(guestStorageKey, JSON.stringify(payload));
          setSaveStatus('saved');
          return true;
        } catch {
          setSaveStatus('error');
          return false;
        }
      }

      const seq = ++requestSeqRef.current;
      setSaveStatus('saving');

      try {
        const res = await fetch(`/api/attempts/${attemptId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ draftData: payload }),
        });

        if (!res.ok) {
          if (seq === requestSeqRef.current) {
            setSaveStatus('error');
          }
          return false;
        }

        if (seq === requestSeqRef.current) {
          setSaveStatus('saved');
        }
        return true;
      } catch {
        if (seq === requestSeqRef.current) {
          setSaveStatus('error');
        }
        return false;
      }
    },
    [attemptId, enabled, guestStorageKey]
  );

  const scheduleSave = useCallback(
    (nextDraft: DraftData) => {
      latestDraftRef.current = nextDraft;
      if (!enabled) return;

      setSaveStatus('saving');
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        void flushSave(nextDraft);
      }, 850);
    },
    [enabled, flushSave]
  );

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return {
    saveStatus,
    scheduleSave,
    flushSave,
    guestStorageKey,
  };
}
