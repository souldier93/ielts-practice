-- ============================================================================
-- IELTS Practice - Initial Database Schema, Storage Bucket & RLS Policies
-- ============================================================================

-- 1. Helper trigger function for updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 2. User Profiles (auto-created on auth.users signup)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  target_band NUMERIC(2,1) DEFAULT 7.0 CHECK (target_band >= 0 AND target_band <= 9.0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER set_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(COALESCE(NEW.email, 'learner'), '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Exercises Catalog (Listening, Speaking, Reading, Writing)
CREATE TABLE IF NOT EXISTS public.exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  skill TEXT NOT NULL CHECK (skill IN ('listening', 'speaking', 'reading', 'writing')),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  difficulty TEXT NOT NULL DEFAULT 'Academic',
  is_sample BOOLEAN NOT NULL DEFAULT false,
  order_index INTEGER NOT NULL DEFAULT 0,
  content JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exercises_skill_order
  ON public.exercises (skill, order_index ASC);

-- 4. Learner Attempts (In-progress drafts + Submitted results)
CREATE TABLE IF NOT EXISTS public.attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES public.exercises(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
  draft_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  result_data JSONB,
  score INTEGER,
  max_score INTEGER,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  submitted_at TIMESTAMPTZ
);

-- At most one active in-progress draft per user & exercise for seamless cross-device sync
CREATE UNIQUE INDEX IF NOT EXISTS idx_attempts_one_in_progress
  ON public.attempts (user_id, exercise_id)
  WHERE status = 'in_progress';

CREATE INDEX IF NOT EXISTS idx_attempts_user_updated
  ON public.attempts (user_id, updated_at DESC);

CREATE TRIGGER set_attempts_updated_at
BEFORE UPDATE ON public.attempts
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 5. Speaking Audio Recordings Metadata
CREATE TABLE IF NOT EXISTS public.speaking_recordings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.attempts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  part_number INTEGER NOT NULL CHECK (part_number IN (1, 2, 3)),
  storage_path TEXT NOT NULL CHECK (split_part(storage_path, '/', 1) = user_id::text),
  mime_type TEXT NOT NULL DEFAULT 'audio/webm',
  duration_seconds INTEGER NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (attempt_id, part_number)
);

CREATE INDEX IF NOT EXISTS idx_speaking_recordings_attempt
  ON public.speaking_recordings (attempt_id);

CREATE TRIGGER set_speaking_recordings_updated_at
BEFORE UPDATE ON public.speaking_recordings
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- Row Level Security (RLS) - Database Tables
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.speaking_recordings ENABLE ROW LEVEL SECURITY;

-- Profiles: each user only accesses their own profile
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Exercises: readable by everyone (including guests trying sample exercises), writable by service_role only
CREATE POLICY "exercises_select_public"
  ON public.exercises FOR SELECT
  TO anon, authenticated
  USING (true);

-- Attempts: strictly isolated per user
CREATE POLICY "attempts_select_own"
  ON public.attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "attempts_insert_own"
  ON public.attempts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "attempts_update_own"
  ON public.attempts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "attempts_delete_own"
  ON public.attempts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Speaking Recordings: strictly isolated per user + attempt ownership verification
CREATE POLICY "recordings_select_own"
  ON public.speaking_recordings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "recordings_insert_own"
  ON public.speaking_recordings FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND split_part(storage_path, '/', 1) = auth.uid()::text
    AND EXISTS (
      SELECT 1 FROM public.attempts a
      WHERE a.id = attempt_id AND a.user_id = auth.uid()
    )
  );

CREATE POLICY "recordings_update_own"
  ON public.speaking_recordings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (
    auth.uid() = user_id
    AND split_part(storage_path, '/', 1) = auth.uid()::text
  );

CREATE POLICY "recordings_delete_own"
  ON public.speaking_recordings FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================================
-- Storage Bucket & RLS Policies for Speaking Recordings
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'speaking-recordings',
  'speaking-recordings',
  false,
  26214400, -- 25 MB
  ARRAY['audio/webm', 'audio/webm;codecs=opus', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "storage_speaking_select_own"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'speaking-recordings'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "storage_speaking_insert_own"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'speaking-recordings'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "storage_speaking_update_own"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'speaking-recordings'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'speaking-recordings'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "storage_speaking_delete_own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'speaking-recordings'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
