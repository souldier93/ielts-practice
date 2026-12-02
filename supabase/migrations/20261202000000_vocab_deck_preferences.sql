-- ============================================================================
-- Per-user Vocabulary Deck Preferences: Pinning & Manual Completion Status
-- Works for both personal study sets and system IELTS Academic decks,
-- synced across devices with strict per-user RLS.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.vocab_deck_preferences (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  deck_id UUID NOT NULL REFERENCES public.vocab_decks(id) ON DELETE CASCADE,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  pinned_at TIMESTAMPTZ,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, deck_id)
);

CREATE INDEX IF NOT EXISTS idx_vocab_deck_prefs_user_pinned
  ON public.vocab_deck_preferences(user_id, is_pinned DESC, pinned_at DESC);

DROP TRIGGER IF EXISTS set_vocab_deck_preferences_updated_at ON public.vocab_deck_preferences;
CREATE TRIGGER set_vocab_deck_preferences_updated_at
  BEFORE UPDATE ON public.vocab_deck_preferences
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.vocab_deck_preferences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "vocab_deck_prefs_select_own" ON public.vocab_deck_preferences;
CREATE POLICY "vocab_deck_prefs_select_own"
  ON public.vocab_deck_preferences FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_deck_prefs_insert_own" ON public.vocab_deck_preferences;
CREATE POLICY "vocab_deck_prefs_insert_own"
  ON public.vocab_deck_preferences FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_deck_prefs_update_own" ON public.vocab_deck_preferences;
CREATE POLICY "vocab_deck_prefs_update_own"
  ON public.vocab_deck_preferences FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_deck_prefs_delete_own" ON public.vocab_deck_preferences;
CREATE POLICY "vocab_deck_prefs_delete_own"
  ON public.vocab_deck_preferences FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
