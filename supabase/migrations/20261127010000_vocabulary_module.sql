-- ============================================================================
-- IELTS Practice - Vocabulary Study Module (Quizlet-style Decks, Cards & Progress)
-- ============================================================================

-- 1. Vocabulary Decks (System IELTS sample decks + Private user-created decks)
CREATE TABLE IF NOT EXISTS public.vocab_decks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  source_lang TEXT NOT NULL DEFAULT 'en',
  target_lang TEXT NOT NULL DEFAULT 'vi',
  is_system BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT vocab_decks_owner_check CHECK (
    (is_system = true AND user_id IS NULL) OR (is_system = false AND user_id IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_vocab_decks_user_updated
  ON public.vocab_decks (user_id, updated_at DESC);

CREATE TRIGGER set_vocab_decks_updated_at
BEFORE UPDATE ON public.vocab_decks
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 2. Vocabulary Cards inside a Deck
CREATE TABLE IF NOT EXISTS public.vocab_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deck_id UUID NOT NULL REFERENCES public.vocab_decks(id) ON DELETE CASCADE,
  term TEXT NOT NULL,
  definition TEXT NOT NULL,
  phonetic TEXT NOT NULL DEFAULT '',
  example TEXT NOT NULL DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vocab_cards_deck_order
  ON public.vocab_cards (deck_id, order_index ASC, created_at ASC);

CREATE TRIGGER set_vocab_cards_updated_at
BEFORE UPDATE ON public.vocab_cards
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 3. Per-User Learning Progress & Starred Flags (isolated per user even on system decks)
CREATE TABLE IF NOT EXISTS public.vocab_card_progress (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id UUID NOT NULL REFERENCES public.vocab_cards(id) ON DELETE CASCADE,
  deck_id UUID NOT NULL REFERENCES public.vocab_decks(id) ON DELETE CASCADE,
  is_starred BOOLEAN NOT NULL DEFAULT false,
  flashcard_status TEXT NOT NULL DEFAULT 'unseen'
    CHECK (flashcard_status IN ('unseen', 'learning', 'known')),
  learn_status TEXT NOT NULL DEFAULT 'unseen'
    CHECK (learn_status IN ('unseen', 'learning', 'mastered')),
  correct_count INTEGER NOT NULL DEFAULT 0 CHECK (correct_count >= 0),
  wrong_count INTEGER NOT NULL DEFAULT 0 CHECK (wrong_count >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);

CREATE INDEX IF NOT EXISTS idx_vocab_progress_user_deck
  ON public.vocab_card_progress (user_id, deck_id);

CREATE TRIGGER set_vocab_card_progress_updated_at
BEFORE UPDATE ON public.vocab_card_progress
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

ALTER TABLE public.vocab_decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocab_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocab_card_progress ENABLE ROW LEVEL SECURITY;

-- Decks: everyone can read system sample decks; authenticated users only read/manage their own decks
CREATE POLICY "vocab_decks_select_system_or_own"
  ON public.vocab_decks FOR SELECT
  TO anon, authenticated
  USING (is_system = true OR auth.uid() = user_id);

CREATE POLICY "vocab_decks_insert_own"
  ON public.vocab_decks FOR INSERT
  TO authenticated
  WITH CHECK (is_system = false AND auth.uid() = user_id);

CREATE POLICY "vocab_decks_update_own"
  ON public.vocab_decks FOR UPDATE
  TO authenticated
  USING (is_system = false AND auth.uid() = user_id)
  WITH CHECK (is_system = false AND auth.uid() = user_id);

CREATE POLICY "vocab_decks_delete_own"
  ON public.vocab_decks FOR DELETE
  TO authenticated
  USING (is_system = false AND auth.uid() = user_id);

-- Cards: readable if parent deck is system or owned by user; writable only if user owns parent deck
CREATE POLICY "vocab_cards_select_accessible_deck"
  ON public.vocab_cards FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND (d.is_system = true OR d.user_id = auth.uid())
    )
  );

CREATE POLICY "vocab_cards_insert_own_deck"
  ON public.vocab_cards FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND d.is_system = false AND d.user_id = auth.uid()
    )
  );

CREATE POLICY "vocab_cards_update_own_deck"
  ON public.vocab_cards FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND d.is_system = false AND d.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND d.is_system = false AND d.user_id = auth.uid()
    )
  );

CREATE POLICY "vocab_cards_delete_own_deck"
  ON public.vocab_cards FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND d.is_system = false AND d.user_id = auth.uid()
    )
  );

-- Card Progress & Stars: strictly private per user
CREATE POLICY "vocab_progress_select_own"
  ON public.vocab_card_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "vocab_progress_insert_own"
  ON public.vocab_card_progress FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM public.vocab_decks d
      WHERE d.id = deck_id AND (d.is_system = true OR d.user_id = auth.uid())
    )
  );

CREATE POLICY "vocab_progress_update_own"
  ON public.vocab_card_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "vocab_progress_delete_own"
  ON public.vocab_card_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
