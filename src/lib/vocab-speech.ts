'use client';

let sharedAudioCtx: AudioContext | null = null;

export type VocabSoundKind =
  | 'correct'
  | 'wrong'
  | 'flip'
  | 'star'
  | 'unstar'
  | 'round_complete'
  | 'deck_complete';

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

/**
 * Schedules a warm, pop-free musical note with optional subtle 2nd harmonic overtone.
 */
function scheduleMusicalNote(
  ctx: AudioContext,
  opts: {
    freq: number;
    endFreq?: number;
    startOffset: number;
    duration: number;
    volume: number;
    type?: OscillatorType;
    harmonicGain?: number;
  }
) {
  const now = ctx.currentTime + opts.startOffset;
  const attack = Math.min(0.012, opts.duration * 0.25);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(opts.freq, now);
  if (opts.endFreq && opts.endFreq !== opts.freq) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, opts.endFreq),
      now + opts.duration
    );
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(opts.volume, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + opts.duration + 0.02);

  if (opts.harmonicGain && opts.harmonicGain > 0) {
    const overtone = ctx.createOscillator();
    const oGain = ctx.createGain();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(opts.freq * 2, now);
    if (opts.endFreq && opts.endFreq !== opts.freq) {
      overtone.frequency.exponentialRampToValueAtTime(
        Math.max(80, opts.endFreq * 2),
        now + opts.duration
      );
    }
    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(opts.volume * opts.harmonicGain, now + attack);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration * 0.72);

    overtone.connect(oGain);
    oGain.connect(ctx.destination);
    overtone.start(now);
    overtone.stop(now + opts.duration + 0.02);
  }
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'en-US' | 'vi-VN'
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  const prefix = lang.slice(0, 2).toLowerCase();
  const langMatches = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(prefix)
  );
  if (langMatches.length === 0) return undefined;

  const preferredKeywords =
    prefix === 'en'
      ? [
          'natural',
          'neural',
          'google us english',
          'google uk english',
          'aria',
          'jenny',
          'samantha',
          'guy',
          'daniel',
          'karen',
        ]
      : ['natural', 'neural', 'google', 'hoaimy', 'namminh', 'linh', 'an'];

  for (const kw of preferredKeywords) {
    const hit = langMatches.find((v) => v.name.toLowerCase().includes(kw));
    if (hit) return hit;
  }

  return (
    langMatches.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    langMatches[0]
  );
}

/**
 * Pronounces a word or sentence using the browser's built-in Web Speech API,
 * preferring Natural/Neural/Google voices when available.
 */
export function speakVocabText(text: string, lang: 'en-US' | 'vi-VN' = 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const trimmed = text.trim();
  if (!trimmed) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = lang;
    utterance.rate = lang === 'en-US' ? 0.94 : 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferred = pickBestVoice(voices, lang);
    if (preferred) {
      utterance.voice = preferred;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech synthesis errors in unsupported headless browsers
  }
}

/**
 * Plays crisp, musical Web Audio feedback sounds for Flashcards & Learn interactions.
 */
export function playVocabSound(kind: VocabSoundKind, enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (kind) {
      case 'correct': {
        // Warm Duolingo-inspired rising major chime (C5 -> E5 -> G5)
        scheduleMusicalNote(ctx, {
          freq: 523.25,
          startOffset: 0,
          duration: 0.14,
          volume: 0.11,
          type: 'sine',
          harmonicGain: 0.22,
        });
        scheduleMusicalNote(ctx, {
          freq: 659.25,
          startOffset: 0.065,
          duration: 0.17,
          volume: 0.12,
          type: 'sine',
          harmonicGain: 0.25,
        });
        scheduleMusicalNote(ctx, {
          freq: 783.99,
          startOffset: 0.13,
          duration: 0.26,
          volume: 0.11,
          type: 'sine',
          harmonicGain: 0.2,
        });
        break;
      }

      case 'wrong': {
        // Gentle, encouraging muted downward marimba tap (E4 -> C4)
        scheduleMusicalNote(ctx, {
          freq: 329.63,
          startOffset: 0,
          duration: 0.13,
          volume: 0.095,
          type: 'triangle',
        });
        scheduleMusicalNote(ctx, {
          freq: 261.63,
          endFreq: 233.08,
          startOffset: 0.085,
          duration: 0.2,
          volume: 0.1,
          type: 'triangle',
        });
        break;
      }

      case 'flip': {
        // Crisp, tactile card-flip pop with light upward glide
        scheduleMusicalNote(ctx, {
          freq: 280,
          endFreq: 490,
          startOffset: 0,
          duration: 0.07,
          volume: 0.07,
          type: 'sine',
        });
        scheduleMusicalNote(ctx, {
          freq: 880,
          startOffset: 0.035,
          duration: 0.055,
          volume: 0.035,
          type: 'triangle',
        });
        break;
      }

      case 'star': {
        // Bright sparkly twin bell chime (G5 -> D6)
        scheduleMusicalNote(ctx, {
          freq: 783.99,
          startOffset: 0,
          duration: 0.13,
          volume: 0.085,
          type: 'sine',
          harmonicGain: 0.3,
        });
        scheduleMusicalNote(ctx, {
          freq: 1174.66,
          startOffset: 0.055,
          duration: 0.22,
          volume: 0.09,
          type: 'sine',
          harmonicGain: 0.25,
        });
        break;
      }

      case 'unstar': {
        // Soft descending tap (D5 -> A4)
        scheduleMusicalNote(ctx, {
          freq: 587.33,
          endFreq: 440,
          startOffset: 0,
          duration: 0.09,
          volume: 0.06,
          type: 'sine',
        });
        break;
      }

      case 'round_complete': {
        // Cheerful 4-note ascending marimba fanfare (C5 -> E5 -> G5 -> C6)
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          scheduleMusicalNote(ctx, {
            freq,
            startOffset: idx * 0.085,
            duration: idx === notes.length - 1 ? 0.42 : 0.18,
            volume: idx === notes.length - 1 ? 0.13 : 0.105,
            type: 'sine',
            harmonicGain: 0.26,
          });
        });
        break;
      }

      case 'deck_complete': {
        // Celebratory arpeggio + warm finishing chord
        const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5];
        fanfare.forEach((freq, idx) => {
          scheduleMusicalNote(ctx, {
            freq,
            startOffset: idx * 0.08,
            duration: idx === fanfare.length - 1 ? 0.55 : 0.2,
            volume: 0.12,
            type: 'sine',
            harmonicGain: 0.28,
          });
        });
        // Soft harmonic pad on final beat (E5 + G5)
        scheduleMusicalNote(ctx, {
          freq: 659.25,
          startOffset: 0.32,
          duration: 0.5,
          volume: 0.06,
          type: 'sine',
        });
        scheduleMusicalNote(ctx, {
          freq: 783.99,
          startOffset: 0.32,
          duration: 0.5,
          volume: 0.06,
          type: 'sine',
        });
        break;
      }
    }
  } catch {
    // Ignore audio context autoplay blocks
  }
}
