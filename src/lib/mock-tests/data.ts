import { createSupabaseServerClient } from '../supabase/server';
import { getMockTestBySlug } from './index';
import { createInitialMockDraft } from './scoring';
import type { MockAttemptRow } from './types';

export async function getUserMockAttempts(
  userId: string
): Promise<MockAttemptRow[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error || !data) return [];
  return data as MockAttemptRow[];
}

export async function getMockAttemptById(
  attemptId: string
): Promise<MockAttemptRow | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('id', attemptId)
    .maybeSingle();

  if (error || !data) return null;
  return data as MockAttemptRow;
}

export async function getOrCreateInProgressMockAttempt(
  userId: string,
  testSlug: string
): Promise<MockAttemptRow | null> {
  const test = getMockTestBySlug(testSlug);
  if (!test) return null;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data: existing } = await supabase
    .from('mock_test_attempts')
    .select('*')
    .eq('user_id', userId)
    .eq('test_slug', test.slug)
    .eq('status', 'in_progress')
    .maybeSingle();

  if (existing) {
    return existing as MockAttemptRow;
  }

  const { data: created, error } = await supabase
    .from('mock_test_attempts')
    .insert({
      user_id: userId,
      test_slug: test.slug,
      status: 'in_progress',
      current_section: 'listening',
      draft: createInitialMockDraft(test),
    })
    .select('*')
    .single();

  if (error) {
    const { data: retry } = await supabase
      .from('mock_test_attempts')
      .select('*')
      .eq('user_id', userId)
      .eq('test_slug', test.slug)
      .eq('status', 'in_progress')
      .maybeSingle();
    return (retry as MockAttemptRow) ?? null;
  }

  return created as MockAttemptRow;
}
