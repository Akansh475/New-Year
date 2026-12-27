import { useCallback, useEffect, useRef, useState } from 'react';
import { personalisation } from '../config/personalisation';

export type MusicAssetStatus = 'checking' | 'ready' | 'missing';

interface UseBackgroundMusicOptions {
  isGlobalMuted: boolean;
}

export interface BackgroundMusicController {
  status: MusicAssetStatus;
  isPlaying: boolean;
  volume: number;
  startAfterInteraction: () => void;
  togglePlay: () => void;
  setVolume: (value: number) => void;
  setMoodMultiplier: (multiplier: number) => void;
  setSuspended: (suspended: boolean) => void;
}

const DEFAULT_VOLUME = 0.26;
const FADE_IN_MS = 1400;
const FADE_OUT_MS = 550;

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
 * entire museum session. Never autoplays before user interaction and never
 * restarts when switching exhibits or scenes.
 */
export function useBackgroundMusic({
  isGlobalMuted,
}: UseBackgroundMusicOptions): BackgroundMusicController {
  const [status, setStatus] = useState<MusicAssetStatus>('checking');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const moodRef = useRef(1);
  const userPausedRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const isMutedRef = useRef(isGlobalMuted);
  const suspendedRef = useRef(false);

  volumeRef.current = volume;
  isMutedRef.current = isGlobalMuted;

  const getEffectiveVolume = useCallback(
    () => Math.max(0, Math.min(1, volumeRef.current * moodRef.current)),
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

  // Probe asset once on mount without creating noisy console errors
  useEffect(() => {
    let active = true;
    let errorHandler: (() => void) | null = null;

    async function init() {
      const exists = await probeAudioAsset(personalisation.assets.backgroundMusicSrc);
      if (!active) return;

      if (!exists) {
        setStatus('missing');
        return;
      }

      const audio = new Audio(personalisation.assets.backgroundMusicSrc);
      audio.loop = true;
      audio.preload = 'metadata';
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
    }

    void init();

    return () => {
      active = false;
      cancelFade();
      if (audioRef.current) {
        if (errorHandler) {
          audioRef.current.removeEventListener('error', errorHandler);
        }
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [cancelFade]);

  const playWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isMutedRef.current || suspendedRef.current) return;

    void audio
      .play()
      .then(() => {
        setIsPlaying(true);
        fadeTo(getEffectiveVolume(), FADE_IN_MS);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [fadeTo, getEffectiveVolume]);

  const pauseWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    fadeTo(0, FADE_OUT_MS, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }, [fadeTo]);

  // Synchronize smoothly when global Mute toggles
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || status !== 'ready') return;

    if (isGlobalMuted) {
      if (!audio.paused) {
        pauseWithFade();
      }
    } else if (hasInteractedRef.current && !userPausedRef.current && !suspendedRef.current) {
      playWithFade();
    }
  }, [isGlobalMuted, status, pauseWithFade, playWithFade]);

  const startAfterInteraction = useCallback(() => {
    hasInteractedRef.current = true;
    if (status !== 'ready' || userPausedRef.current || isMutedRef.current) return;

    const audio = audioRef.current;
    if (audio && audio.paused) {
      playWithFade();
    }
  }, [status, playWithFade]);

  const togglePlay = useCallback(() => {
    hasInteractedRef.current = true;
    if (status !== 'ready') return;

    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      if (!isMutedRef.current) {
        playWithFade();
      }
    } else {
      userPausedRef.current = true;
      pauseWithFade();
    }
  }, [status, playWithFade, pauseWithFade]);

  const setVolume = useCallback(
    (nextValue: number) => {
      const clamped = Math.max(0, Math.min(1, nextValue));
      setVolumeState(clamped);
      volumeRef.current = clamped;

      const audio = audioRef.current;
      if (audio && !audio.paused && !isMutedRef.current) {
        cancelFade();
        audio.volume = getEffectiveVolume();
      }
    },
    [cancelFade, getEffectiveVolume]
  );

  const setMoodMultiplier = useCallback(
    (multiplier: number) => {
      const clamped = Math.max(0.4, Math.min(1.4, multiplier));
      moodRef.current = clamped;

      const audio = audioRef.current;
      if (audio && !audio.paused && !isMutedRef.current && !suspendedRef.current) {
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
          fadeTo(0, FADE_OUT_MS, () => {
            if (suspendedRef.current) {
              audio.pause();
              setIsPlaying(false);
            }
          });
        }
      } else if (
        hasInteractedRef.current &&
        !userPausedRef.current &&
        !isMutedRef.current &&
        audio.paused
      ) {
        playWithFade();
      }
    },
    [fadeTo, playWithFade]
  );

  return {
    status,
    isPlaying,
    volume,
    startAfterInteraction,
    togglePlay,
    setVolume,
    setMoodMultiplier,
    setSuspended,
  };
}
