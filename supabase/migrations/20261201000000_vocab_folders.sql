-- ============================================================================
-- IELTS Practice - Vocabulary Folders (Organize Study Sets into Folders)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.vocab_folders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vocab_folders_user_updated
  ON public.vocab_folders (user_id, updated_at DESC);

DROP TRIGGER IF EXISTS set_vocab_folders_updated_at ON public.vocab_folders;
CREATE TRIGGER set_vocab_folders_updated_at
BEFORE UPDATE ON public.vocab_folders
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Link user study sets (decks) optionally to a folder; deleting a folder preserves all decks
ALTER TABLE public.vocab_decks
  ADD COLUMN IF NOT EXISTS folder_id UUID REFERENCES public.vocab_folders(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_vocab_decks_folder
  ON public.vocab_decks (folder_id);

-- Row Level Security (strictly private per user)
ALTER TABLE public.vocab_folders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "vocab_folders_select_own" ON public.vocab_folders;
CREATE POLICY "vocab_folders_select_own"
  ON public.vocab_folders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_folders_insert_own" ON public.vocab_folders;
CREATE POLICY "vocab_folders_insert_own"
  ON public.vocab_folders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_folders_update_own" ON public.vocab_folders;
CREATE POLICY "vocab_folders_update_own"
  ON public.vocab_folders FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "vocab_folders_delete_own" ON public.vocab_folders;
CREATE POLICY "vocab_folders_delete_own"
  ON public.vocab_folders FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
