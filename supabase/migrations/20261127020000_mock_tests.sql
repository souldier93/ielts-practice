-- ============================================================================
-- IELTS Practice - Full Mock Test attempts (timed Listening -> Reading -> Writing)
-- Test content lives in the repository (src/lib/mock-tests); only attempts are stored.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.mock_test_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_slug TEXT NOT NULL CHECK (test_slug ~ '^[a-z0-9-]{3,80}$'),
  status TEXT NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'submitted')),
  current_section TEXT NOT NULL DEFAULT 'listening'
    CHECK (current_section IN ('listening', 'reading', 'writing', 'completed')),
  draft JSONB NOT NULL DEFAULT '{}'::jsonb,
  result JSONB,
  listening_band NUMERIC(2,1),
  reading_band NUMERIC(2,1),
  writing_band NUMERIC(2,1),
  overall_band NUMERIC(2,1),
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  submitted_at TIMESTAMPTZ,
  CONSTRAINT mock_attempt_status_stage_check CHECK (
    (status = 'submitted' AND current_section = 'completed')
    OR (status = 'in_progress' AND current_section <> 'completed')
  )
);

-- At most one unfinished attempt per user and test (resume on any device)
CREATE UNIQUE INDEX IF NOT EXISTS idx_mock_attempts_one_in_progress
  ON public.mock_test_attempts (user_id, test_slug)
  WHERE status = 'in_progress';

CREATE INDEX IF NOT EXISTS idx_mock_attempts_user_updated
  ON public.mock_test_attempts (user_id, updated_at DESC);

CREATE TRIGGER set_mock_test_attempts_updated_at
BEFORE UPDATE ON public.mock_test_attempts
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.mock_test_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "mock_attempts_select_own"
  ON public.mock_test_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "mock_attempts_insert_own"
  ON public.mock_test_attempts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "mock_attempts_update_own"
  ON public.mock_test_attempts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "mock_attempts_delete_own"
  ON public.mock_test_attempts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
