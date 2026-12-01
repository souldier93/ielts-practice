import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SAMPLE_EXERCISES } from './sample-exercises';

describe('SAMPLE_EXERCISES (including Web-Imported Open-Licensed Exercises) Integrity', () => {
  it('contains at least 28 exercises with unique IDs and slugs across all 4 skills', () => {
    expect(SAMPLE_EXERCISES.length).toBeGreaterThanOrEqual(28);
    expect(new Set(SAMPLE_EXERCISES.map((e) => e.id)).size).toBe(SAMPLE_EXERCISES.length);
    expect(new Set(SAMPLE_EXERCISES.map((e) => e.slug)).size).toBe(SAMPLE_EXERCISES.length);

    const bySkill = {
      listening: SAMPLE_EXERCISES.filter((e) => e.skill === 'listening'),
      reading: SAMPLE_EXERCISES.filter((e) => e.skill === 'reading'),
      speaking: SAMPLE_EXERCISES.filter((e) => e.skill === 'speaking'),
      writing: SAMPLE_EXERCISES.filter((e) => e.skill === 'writing'),
    };
    expect(bySkill.listening.length).toBeGreaterThanOrEqual(6);
    expect(bySkill.reading.length).toBeGreaterThanOrEqual(8);
    expect(bySkill.speaking.length).toBeGreaterThanOrEqual(8);
    expect(bySkill.writing.length).toBeGreaterThanOrEqual(6);
  });

  it('verifies every Listening exercise has an existing audio file on disk and valid questions', () => {
    for (const ex of SAMPLE_EXERCISES.filter((e) => e.content.kind === 'listening')) {
      if (ex.content.kind !== 'listening') continue;
      const diskPath = path.join(
        process.cwd(),
        'public',
        ex.content.audioUrl.replace(/^\//, '')
      );
      expect(fs.existsSync(diskPath), `Missing audio asset for ${ex.slug}: ${diskPath}`).toBe(true);
      expect(ex.content.transcript.length).toBeGreaterThan(0);
      expect(ex.content.questions.length).toBeGreaterThan(0);
      for (const q of ex.content.questions) {
        expect(q.acceptedAnswers.length).toBeGreaterThan(0);
        if (q.type === 'multiple_choice' && q.options) {
          expect(
            q.options.some((o) => o.value === q.acceptedAnswers[0]),
            `Invalid MC answer on ${ex.slug} ${q.id}`
          ).toBe(true);
        }
      }
    }
  });

  it('verifies every Reading exercise has valid paragraph references and evidence quotes', () => {
    for (const ex of SAMPLE_EXERCISES.filter((e) => e.content.kind === 'reading')) {
      if (ex.content.kind !== 'reading') continue;
      const paraMap = new Map(ex.content.paragraphs.map((p) => [p.id, p.text]));
      expect(ex.content.questions.length).toBeGreaterThan(0);
      for (const q of ex.content.questions) {
        const paraText = paraMap.get(q.evidenceParagraphId);
        expect(
          paraText,
          `Missing paragraph ${q.evidenceParagraphId} for ${ex.slug} ${q.id}`
        ).toBeDefined();
        const segs = q.evidenceQuote
          .split('...')
          .map((s) => s.trim())
          .filter(Boolean);
        for (const seg of segs) {
          expect(
            paraText,
            `Evidence quote mismatch on ${ex.slug} ${q.id}`
          ).toContain(seg);
        }
      }
    }
  });

  it('verifies every Speaking exercise has 3 full parts and every Writing exercise has sample essays', () => {
    for (const ex of SAMPLE_EXERCISES.filter((e) => e.content.kind === 'speaking')) {
      if (ex.content.kind !== 'speaking') continue;
      expect(ex.content.parts.map((p) => p.partNumber)).toEqual([1, 2, 3]);
      expect(ex.content.parts[1].cueCard).toBeDefined();
      expect(ex.content.rubric.length).toBe(4);
    }

    for (const ex of SAMPLE_EXERCISES.filter((e) => e.content.kind === 'writing')) {
      if (ex.content.kind !== 'writing') continue;
      expect(ex.content.sampleEssay.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(ex.content.rubric.length).toBe(4);
      if (ex.content.taskType === 'task1') {
        expect(ex.content.chartData).toBeDefined();
      }
    }
  });
});
