import { useCallback, useEffect, useRef, useState } from 'react';
import { personalisation } from '../config/personalisation';

export type MusicAssetStatus = 'checking' | 'ready' | 'missing';

export interface BackgroundMusicController {
  status: MusicAssetStatus;
  isPlaying: boolean;
  startAfterInteraction: () => void;
  setMoodMultiplier: (multiplier: number) => void;
  setSuspended: (suspended: boolean) => void;
}

const DEFAULT_VOLUME = 0.22;
const FADE_IN_MS = 1400;

/**
 * Verifies the local MP3 truly exists and returns audio content rather than
 * Vite's SPA fallback index.html.
 */
async function probeAudioAsset(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    if (!response.ok) return false;
    const contentType = response.headers.get('content-type') ?? '';
    return contentType.startsWith('audio/') || contentType.includes('octet-stream');
  } catch {
    return false;
  }
}

/**
 * Manages a single persistent instrumental background soundtrack across the
 * entire museum session at a gentle volume. Loops continuously and never
 * restarts when switching exhibits or scenes.
 */
export function useBackgroundMusic(): BackgroundMusicController {
  const [status, setStatus] = useState<MusicAssetStatus>('checking');
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const moodRef = useRef(1);
  const hasStartedRef = useRef(false);
  const suspendedRef = useRef(false);

  const getEffectiveVolume = useCallback(
    () => Math.max(0, Math.min(1, DEFAULT_VOLUME * moodRef.current)),
    []
  );

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();
      const startVol = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        // Smooth ease-out curve for gentle volume envelope
        const eased = 1 - (1 - progress) * (1 - progress);
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const playWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused || suspendedRef.current) return;

    void audio
      .play()
      .then(() => {
        hasStartedRef.current = true;
        setIsPlaying(true);
        fadeTo(getEffectiveVolume(), FADE_IN_MS);
      })
      .catch(() => {
        // Browser blocked autoplay; will retry on the next user gesture.
        setIsPlaying(false);
      });
  }, [fadeTo, getEffectiveVolume]);

  // Probe asset once on mount without creating noisy console errors
  useEffect(() => {
    let active = true;
    let errorHandler: (() => void) | null = null;

    const handleFirstGesture = () => {
      if (!active || hasStartedRef.current) return;
      playWithFade();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });

    async function init() {
      const exists = await probeAudioAsset(personalisation.assets.backgroundMusicSrc);
      if (!active) return;

      if (!exists) {
        setStatus('missing');
        return;
      }

      const audio = new Audio(personalisation.assets.backgroundMusicSrc);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;

      const handleError = () => {
        if (active) {
          setStatus('missing');
          setIsPlaying(false);
        }
      };
      errorHandler = handleError;
      audio.addEventListener('error', handleError);

      audioRef.current = audio;
      setStatus('ready');

      // Try starting immediately; if blocked by autoplay policy, the first
      // user gesture listener above will start it seamlessly.
      playWithFade();
    }

    void init();

    return () => {
      active = false;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      cancelFade();
      if (audioRef.current) {
        if (errorHandler) {
          audioRef.current.removeEventListener('error', errorHandler);
        }
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [cancelFade, playWithFade]);

  const startAfterInteraction = useCallback(() => {
    if (status === 'ready') {
      playWithFade();
    }
  }, [status, playWithFade]);

  const setMoodMultiplier = useCallback(
    (multiplier: number) => {
      const clamped = Math.max(0.4, Math.min(1.4, multiplier));
      moodRef.current = clamped;

      const audio = audioRef.current;
      if (audio && !audio.paused && !suspendedRef.current) {
        fadeTo(getEffectiveVolume(), 1100);
      }
    },
    [fadeTo, getEffectiveVolume]
  );

  const setSuspended = useCallback(
    (suspended: boolean) => {
      suspendedRef.current = suspended;
      const audio = audioRef.current;
      if (!audio) return;

      if (suspended) {
        if (!audio.paused) {
          fadeTo(0, 650, () => {
            if (suspendedRef.current) {
              audio.pause();
              setIsPlaying(false);
            }
          });
        }
      } else if (hasStartedRef.current) {
        if (audio.paused) {
          playWithFade();
        } else {
          // Cancel any in-flight suspend fade-out and restore volume smoothly
          fadeTo(getEffectiveVolume(), FADE_IN_MS);
        }
      }
    },
    [fadeTo, playWithFade]
  );

  return {
    status,
    isPlaying,
    startAfterInteraction,
    setMoodMultiplier,
    setSuspended,
  };
}
