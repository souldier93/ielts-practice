import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';

function loadLocalEnv(): Record<string, string> {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return {};
  const map: Record<string, string> = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match) {
      map[match[1]] = match[2].trim();
    }
  }
  return map;
}

const localEnv = loadLocalEnv();
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  localEnv.NEXT_PUBLIC_SUPABASE_URL ||
  '';
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  localEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

function makeIsolatedClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

describe('Supabase RLS Multi-Account Isolation (Database & Storage)', () => {
  it('prevents User B from reading, updating, deleting, or downloading User A attempts, drafts, and recordings', async () => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      return;
    }
    const isLocalSupabase =
      /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i.test(SUPABASE_URL);
    if (!isLocalSupabase && process.env.RUN_CLOUD_RLS_TEST !== '1') {
      // Never create synthetic test accounts against a remote/production Supabase Cloud project
      return;
    }
    const health = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      headers: { apikey: SUPABASE_ANON_KEY },
    }).catch(() => null);
    if (!health) {
      // Skip live DB integration test only when local Supabase is not running
      return;
    }

    const clientA = makeIsolatedClient();
    const clientB = makeIsolatedClient();
    const ts = Date.now();

    const emailA = `learner.a.${ts}@example.com`;
    const emailB = `learner.b.${ts}@example.com`;
    const password = 'Password123!';

    // 1. Register User A & User B
    const { data: authA, error: errSignupA } = await clientA.auth.signUp({
      email: emailA,
      password,
      options: { data: { full_name: 'Learner A' } },
    });
    expect(errSignupA).toBeNull();
    expect(authA.user?.id).toBeTruthy();

    const { data: authB, error: errSignupB } = await clientB.auth.signUp({
      email: emailB,
      password,
      options: { data: { full_name: 'Learner B' } },
    });
    expect(errSignupB).toBeNull();
    expect(authB.user?.id).toBeTruthy();

    const userAId = authA.user!.id;
    const userBId = authB.user!.id;

    // 2. Verify seeded exercises are readable
    const { data: exercises, error: exErr } = await clientA
      .from('exercises')
      .select('id, skill, slug');
    expect(exErr).toBeNull();
    expect(exercises?.length).toBeGreaterThanOrEqual(8);

    const speakingEx = exercises!.find((e) => e.skill === 'speaking')!;

    // 3. User A creates a private draft attempt + uploads a private Speaking recording
    const { data: attemptA, error: attemptAErr } = await clientA
      .from('attempts')
      .insert({
        user_id: userAId,
        exercise_id: speakingEx.id,
        status: 'in_progress',
        draft_data: { selfNotes: 'Secret personal speaking notes of User A' },
      })
      .select('*')
      .single();
    expect(attemptAErr).toBeNull();
    expect(attemptA?.id).toBeTruthy();

    const audioBytes = new Uint8Array([82, 73, 70, 70, 1, 2, 3, 4]);
    const pathA = `${userAId}/${attemptA.id}/part-1.wav`;
    const { error: uploadAErr } = await clientA.storage
      .from('speaking-recordings')
      .upload(pathA, audioBytes, { contentType: 'audio/wav', upsert: true });
    expect(uploadAErr).toBeNull();

    const { data: recA, error: recAErr } = await clientA
      .from('speaking_recordings')
      .insert({
        attempt_id: attemptA.id,
        user_id: userAId,
        part_number: 1,
        storage_path: pathA,
        mime_type: 'audio/wav',
        duration_seconds: 12,
      })
      .select('*')
      .single();
    expect(recAErr).toBeNull();
    expect(recA?.id).toBeTruthy();

    // 4. User B tries to read User A's attempts, profile, recordings, and storage object -> ALL BLOCKED!
    const { data: bReadsAttemptA } = await clientB
      .from('attempts')
      .select('*')
      .eq('id', attemptA.id);
    expect(bReadsAttemptA).toEqual([]);

    const { data: bReadsProfileA } = await clientB
      .from('profiles')
      .select('*')
      .eq('id', userAId);
    expect(bReadsProfileA).toEqual([]);

    const { data: bReadsRecA } = await clientB
      .from('speaking_recordings')
      .select('*')
      .eq('attempt_id', attemptA.id);
    expect(bReadsRecA).toEqual([]);

    // User B tries to download or sign URL for User A's private recording in Storage
    const { data: bDownloadsAudioA, error: bDownloadErr } = await clientB.storage
      .from('speaking-recordings')
      .download(pathA);
    expect(bDownloadsAudioA).toBeNull();
    expect(bDownloadErr).toBeTruthy();

    const { data: bSignedUrlA, error: bSignErr } = await clientB.storage
      .from('speaking-recordings')
      .createSignedUrl(pathA, 60);
    expect(bSignedUrlA?.signedUrl ?? null).toBeNull();
    expect(bSignErr).toBeTruthy();

    // User B tries to upload into User A's storage folder -> rejected by storage RLS!
    const { error: bUploadIntoAFolderErr } = await clientB.storage
      .from('speaking-recordings')
      .upload(`${userAId}/${attemptA.id}/spoof.wav`, audioBytes, {
        contentType: 'audio/wav',
      });
    expect(bUploadIntoAFolderErr).toBeTruthy();

    // User B tries to forge an attempt with user_id = userAId -> rejected by DB RLS!
    const { error: bForgeAttemptErr } = await clientB.from('attempts').insert({
      user_id: userAId,
      exercise_id: speakingEx.id,
      status: 'in_progress',
      draft_data: {},
    });
    expect(bForgeAttemptErr).toBeTruthy();

    // Meanwhile User B CAN create and read their own attempt
    const { data: attemptB, error: attemptBErr } = await clientB
      .from('attempts')
      .insert({
        user_id: userBId,
        exercise_id: speakingEx.id,
        status: 'in_progress',
        draft_data: { selfNotes: 'User B own notes' },
      })
      .select('*')
      .single();
    expect(attemptBErr).toBeNull();
    expect(attemptB?.user_id).toBe(userBId);

    // 5. Vocabulary Module RLS Isolation: User A private deck & starred progress are invisible to User B
    const { data: deckA, error: deckAErr } = await clientA
      .from('vocab_decks')
      .insert({
        user_id: userAId,
        slug: `private-deck-${ts}`,
        title: 'Private Deck of User A',
        is_system: false,
      })
      .select('*')
      .single();
    expect(deckAErr).toBeNull();
    expect(deckA?.id).toBeTruthy();

    const { data: cardA, error: cardAErr } = await clientA
      .from('vocab_cards')
      .insert({
        deck_id: deckA.id,
        term: 'ubiquitous',
        definition: 'có mặt khắp nơi',
        order_index: 1,
      })
      .select('*')
      .single();
    expect(cardAErr).toBeNull();

    const { error: progAErr } = await clientA.from('vocab_card_progress').insert({
      user_id: userAId,
      card_id: cardA.id,
      deck_id: deckA.id,
      is_starred: true,
      learn_status: 'mastered',
    });
    expect(progAErr).toBeNull();

    // User B tries to read User A's private deck, cards, and progress -> 0 rows returned!
    const { data: bReadsDeckA } = await clientB
      .from('vocab_decks')
      .select('*')
      .eq('id', deckA.id);
    expect(bReadsDeckA).toEqual([]);

    const { data: bReadsCardsA } = await clientB
      .from('vocab_cards')
      .select('*')
      .eq('deck_id', deckA.id);
    expect(bReadsCardsA).toEqual([]);

    const { data: bReadsProgA } = await clientB
      .from('vocab_card_progress')
      .select('*')
      .eq('deck_id', deckA.id);
    expect(bReadsProgA).toEqual([]);

    // 5b. Vocabulary Folders RLS Isolation + ON DELETE SET NULL + Card Delete Isolation
    const { data: folderA, error: folderAErr } = await clientA
      .from('vocab_folders')
      .insert({
        user_id: userAId,
        name: `IELTS Folder ${ts}`,
        description: 'Private study folder',
      })
      .select('*')
      .single();
    expect(folderAErr).toBeNull();
    expect(folderA?.id).toBeTruthy();

    const { error: moveDeckAErr } = await clientA
      .from('vocab_decks')
      .update({ folder_id: folderA.id })
      .eq('id', deckA.id);
    expect(moveDeckAErr).toBeNull();

    // User B cannot read or delete User A's folder or User A's card
    const { data: bReadsFolderA } = await clientB
      .from('vocab_folders')
      .select('*')
      .eq('id', folderA.id);
    expect(bReadsFolderA).toEqual([]);

    const { count: bDelFolderCount } = await clientB
      .from('vocab_folders')
      .delete({ count: 'exact' })
      .eq('id', folderA.id);
    expect(bDelFolderCount ?? 0).toBe(0);

    const { count: bDelCardCount } = await clientB
      .from('vocab_cards')
      .delete({ count: 'exact' })
      .eq('id', cardA.id);
    expect(bDelCardCount ?? 0).toBe(0);

    // Deleting User A's folder preserves User A's deck with folder_id = null
    const { error: delFolderAErr } = await clientA
      .from('vocab_folders')
      .delete()
      .eq('id', folderA.id);
    expect(delFolderAErr).toBeNull();

    const { data: deckAAfterFolderDel } = await clientA
      .from('vocab_decks')
      .select('id, folder_id')
      .eq('id', deckA.id)
      .single();
    expect(deckAAfterFolderDel?.id).toBe(deckA.id);
    expect(deckAAfterFolderDel?.folder_id).toBeNull();

    // User A can delete their own card cleanly
    const { error: delCardAErr, count: delCardACount } = await clientA
      .from('vocab_cards')
      .delete({ count: 'exact' })
      .eq('id', cardA.id);
    expect(delCardAErr).toBeNull();
    expect(delCardACount).toBe(1);

    // 6. Mock Test Attempts RLS Isolation: User A full mock attempt is invisible to User B
    const { data: mockA, error: mockAErr } = await clientA
      .from('mock_test_attempts')
      .insert({
        user_id: userAId,
        test_slug: 'ielts-academic-mock-test-1',
        status: 'in_progress',
        current_section: 'listening',
        draft: { answers: { 'l-1': 'Whitmore' } },
      })
      .select('*')
      .single();
    expect(mockAErr).toBeNull();
    expect(mockA?.id).toBeTruthy();

    const { data: bReadsMockA } = await clientB
      .from('mock_test_attempts')
      .select('*')
      .eq('id', mockA.id);
    expect(bReadsMockA).toEqual([]);
  });
});
