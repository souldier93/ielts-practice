import { SAMPLE_EXERCISES, findSampleExerciseByIdOrSlug } from './sample-exercises';
import { createSupabaseServerClient } from './supabase/server';
import type { AttemptRecord, Exercise, SkillType, SpeakingRecordingRecord } from './types';

export const SKILL_META: Record<
  SkillType,
  {
    label: string;
    viLabel: string;
    tagline: string;
    badgeBg: string;
    badgeText: string;
    borderAccent: string;
  }
> = {
  listening: {
    label: 'Listening',
    viLabel: 'Nghe hiểu',
    tagline: 'Audio thực tế, tua nhanh, chỉnh tốc độ & chấm điền từ thông minh',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-800',
    borderAccent: 'border-sky-200',
  },
  reading: {
    label: 'Reading',
    viLabel: 'Đọc học thuật',
    tagline: 'Multiple Choice, True/False/Not Given, đánh dấu câu & trích dẫn căn cứ',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    borderAccent: 'border-emerald-200',
  },
  speaking: {
    label: 'Speaking',
    viLabel: 'Nói 3 phần',
    tagline: 'Part 1, Cue Card Part 2 & Part 3, ghi âm micro và tiêu chí tự đánh giá',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-900',
    borderAccent: 'border-amber-200',
  },
  writing: {
    label: 'Writing',
    viLabel: 'Viết học thuật',
    tagline: 'Task 1 có biểu đồ/bảng số liệu & Task 2 nghị luận, đếm từ và tự lưu nháp',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-800',
    borderAccent: 'border-indigo-200',
  },
};

export const ALL_SKILLS: SkillType[] = ['listening', 'speaking', 'reading', 'writing'];

export function isValidSkill(value: string): value is SkillType {
  return ALL_SKILLS.includes(value as SkillType);
}

/**
 * Fetches all exercises from Supabase, falling back seamlessly to bundled SAMPLE_EXERCISES
 * if Supabase is not configured yet or seed hasn't been loaded.
 */
export async function getAllExercises(): Promise<Exercise[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return SAMPLE_EXERCISES;

    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .order('skill', { ascending: true })
      .order('order_index', { ascending: true });

    if (error || !data || data.length === 0) {
      return SAMPLE_EXERCISES;
    }

    return data as Exercise[];
  } catch {
    return SAMPLE_EXERCISES;
  }
}

export async function getExercisesBySkill(skill: SkillType): Promise<Exercise[]> {
  const all = await getAllExercises();
  return all
    .filter((item) => item.skill === skill)
    .sort((a, b) => a.order_index - b.order_index);
}

export async function getExerciseBySlugOrId(slugOrId: string): Promise<Exercise | null> {
  try {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          slugOrId
        );
      const query = supabase.from('exercises').select('*');
      const { data } = isUuid
        ? await query.eq('id', slugOrId).maybeSingle()
        : await query.eq('slug', slugOrId).maybeSingle();

      if (data) return data as Exercise;
    }
  } catch {
    // Fallback to bundled sample
  }

  return findSampleExerciseByIdOrSlug(slugOrId) ?? null;
}

export async function getCurrentUser() {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

/**
 * Fetches the authenticated user's attempts (strictly filtered by RLS + user_id).
 */
export async function getUserAttempts(userId: string): Promise<AttemptRecord[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('attempts')
    .select('*, exercise:exercises(*)')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error || !data) return [];
  return data as AttemptRecord[];
}

/**
 * Gets or creates an active in_progress attempt for (user_id, exercise_id)
 * so learners seamlessly resume on desktop what they started on mobile.
 */
export async function getOrCreateInProgressAttempt(
  userId: string,
  exerciseId: string
): Promise<AttemptRecord | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data: existing } = await supabase
    .from('attempts')
    .select('*')
    .eq('user_id', userId)
    .eq('exercise_id', exerciseId)
    .eq('status', 'in_progress')
    .maybeSingle();

  if (existing) {
    return existing as AttemptRecord;
  }

  const { data: created, error } = await supabase
    .from('attempts')
    .insert({
      user_id: userId,
      exercise_id: exerciseId,
      status: 'in_progress',
      draft_data: {},
    })
    .select('*')
    .single();

  if (error) {
    // Handle concurrent creation race safely
    const { data: retry } = await supabase
      .from('attempts')
      .select('*')
      .eq('user_id', userId)
      .eq('exercise_id', exerciseId)
      .eq('status', 'in_progress')
      .maybeSingle();
    return (retry as AttemptRecord) ?? null;
  }

  return created as AttemptRecord;
}

/**
 * Fetches a single attempt by ID (protected by RLS: returns null if another user owns it).
 */
export async function getAttemptWithDetails(attemptId: string): Promise<{
  attempt: AttemptRecord;
  exercise: Exercise;
  recordings: Array<SpeakingRecordingRecord & { signedUrl?: string }>;
} | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data: attempt, error } = await supabase
    .from('attempts')
    .select('*, exercise:exercises(*)')
    .eq('id', attemptId)
    .maybeSingle();

  if (error || !attempt) return null;

  const typedAttempt = attempt as AttemptRecord;
  const exercise =
    typedAttempt.exercise ??
    findSampleExerciseByIdOrSlug(typedAttempt.exercise_id);
  if (!exercise) return null;

  const { data: rawRecordings } = await supabase
    .from('speaking_recordings')
    .select('*')
    .eq('attempt_id', attemptId)
    .order('part_number', { ascending: true });

  const recordings: Array<SpeakingRecordingRecord & { signedUrl?: string }> = [];
  for (const rec of (rawRecordings as SpeakingRecordingRecord[]) ?? []) {
    const { data: signed } = await supabase.storage
      .from('speaking-recordings')
      .createSignedUrl(rec.storage_path, 3600);
    recordings.push({
      ...rec,
      signedUrl: signed?.signedUrl,
    });
  }

  return {
    attempt: typedAttempt,
    exercise,
    recordings,
  };
}
