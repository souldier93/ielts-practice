'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { AlertCircle, Pause, Play, RotateCcw, RotateCw, Volume2 } from 'lucide-react';

export interface AudioPlayerHandle {
  seekTo: (seconds: number) => void;
}

interface AudioPlayerProps {
  src: string;
  title?: string;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5] as const;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const AudioPlayer = forwardRef<AudioPlayerHandle, AudioPlayerProps>(
  function AudioPlayer({ src, title }, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [playbackRate, setPlaybackRate] = useState<number>(1);
    const [loadError, setLoadError] = useState('');

    useImperativeHandle(ref, () => ({
      seekTo(seconds: number) {
        const el = audioRef.current;
        if (!el) return;
        el.currentTime = Math.max(0, Math.min(seconds, el.duration || seconds));
        setCurrentTime(el.currentTime);
        void el.play().catch(() => {});
      },
    }));

    useEffect(() => {
      const el = audioRef.current;
      if (!el) return;
      el.playbackRate = playbackRate;
      const frame = window.requestAnimationFrame(() => {
        if (el.readyState >= 1 && Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }, [playbackRate, src]);

    async function togglePlay() {
      const el = audioRef.current;
      if (!el) return;
      setLoadError('');
      if (el.paused) {
        try {
          await el.play();
        } catch {
          setLoadError('Không thể phát tệp âm thanh. Vui lòng thử bấm lại.');
        }
      } else {
        el.pause();
      }
    }

    function skipBy(delta: number) {
      const el = audioRef.current;
      if (!el) return;
      const next = Math.max(0, Math.min(el.currentTime + delta, duration || 9999));
      el.currentTime = next;
      setCurrentTime(next);
    }

    function handleRangeChange(value: number) {
      const el = audioRef.current;
      if (!el) return;
      el.currentTime = value;
      setCurrentTime(value);
    }

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onLoadedMetadata={(e) => {
            if (Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onCanPlay={(e) => {
            if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onDurationChange={(e) => {
            if (Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
            if (
              Number.isFinite(e.currentTarget.duration) &&
              e.currentTarget.duration > 0
            ) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() =>
            setLoadError('Không tải được tệp audio bài nghe. Vui lòng tải lại trang.')
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{title || 'Trình phát bài nghe IELTS'}</span>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="audio-playback-rate"
              className="text-xs font-semibold text-slate-600"
            >
              Tốc độ:
            </label>
            <select
              id="audio-playback-rate"
              value={playbackRate}
              onChange={(e) => setPlaybackRate(Number(e.target.value))}
              className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800"
            >
              {SPEED_OPTIONS.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}x
                </option>
              ))}
            </select>
          </div>
        </div>

        {loadError && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{loadError}</span>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Tạm dừng audio' : 'Phát audio'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs transition hover:bg-teal-800"
            >
              {playing ? (
                <Pause className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => skipBy(-10)}
              aria-label="Tua lùi 10 giây"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              -10s
            </button>

            <button
              type="button"
              onClick={() => skipBy(10)}
              aria-label="Tua tới 10 giây"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              +10s
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-1">
            <label htmlFor="audio-seek-slider" className="sr-only">
              Thanh tua thời gian bài nghe
            </label>
            <input
              id="audio-seek-slider"
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.5}
              value={Math.min(currentTime, duration > 0 ? duration : 100)}
              onChange={(e) => handleRangeChange(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-teal-700"
            />
            <div className="flex justify-between font-mono text-xs font-medium text-slate-600">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
