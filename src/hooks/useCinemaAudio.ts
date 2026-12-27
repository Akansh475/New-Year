import { useCallback, useEffect, useRef, useState } from 'react';
import { personalisation } from '../config/personalisation';

export type CinemaAudioStatus = 'checking' | 'ready' | 'missing';

export interface CinemaAudioController {
  status: CinemaAudioStatus;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  autoplayBlocked: boolean;
  start: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (value: number) => void;
  stop: () => void;
}

const DEFAULT_VOLUME = 0.55;
const FADE_IN_MS = 1200;

/**
 * Verifies a local cinema soundtrack file exists and serves real audio content
 * so Vite's SPA HTML fallback never triggers false positives or console errors.
 */
async function probeCinemaAudio(url: string): Promise<boolean> {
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
 * Dedicated audio controller for the Secret DDLJ Cinema.
 * - Never autoplays before the visitor intentionally unlocks/enters the cinema.
 * - Keeps playback continuous across frame changes inside the cinema room.
 * - Exposes play/pause, mute, and volume controls.
 * - Gracefully handles a missing licensed audio file with zero console errors.
 */
export function useCinemaAudio(active: boolean): CinemaAudioController {
  const [status, setStatus] = useState<CinemaAudioStatus>('checking');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const isMutedRef = useRef(false);
  const pendingStartRef = useRef(false);

  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, durationMs: number, onDone?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      cancelFade();

      const startVol = audio.volume;
      const clampedTarget = Math.max(0, Math.min(1, target));
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = startVol + (clampedTarget - startVol) * eased;

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  // Probe the optional local licensed asset only once when the cinema is active
  useEffect(() => {
    if (!active) return;
    let mounted = true;

    async function init() {
      const exists = await probeCinemaAudio(personalisation.assets.cinemaAudioSrc);
      if (!mounted) return;

      if (!exists) {
        setStatus('missing');
        pendingStartRef.current = false;
        return;
      }

      const audio = new Audio(personalisation.assets.cinemaAudioSrc);
      audio.loop = true;
      audio.preload = 'metadata';
      audio.volume = 0;

      const onTimeUpdate = () => setCurrentTime(audio.currentTime);
      const onLoadedMetadata = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      const onPlay = () => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      };
      const onPause = () => setIsPlaying(false);
      const onError = () => {
        setStatus('missing');
        setIsPlaying(false);
      };

      audio.addEventListener('timeupdate', onTimeUpdate);
      audio.addEventListener('loadedmetadata', onLoadedMetadata);
      audio.addEventListener('play', onPlay);
      audio.addEventListener('pause', onPause);
      audio.addEventListener('error', onError);

      audioRef.current = audio;
      setStatus('ready');

      if (pendingStartRef.current && !isMutedRef.current) {
        pendingStartRef.current = false;
        void audio
          .play()
          .then(() => {
            fadeTo(volumeRef.current, FADE_IN_MS);
          })
          .catch(() => {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          });
      }

      return () => {
        audio.removeEventListener('timeupdate', onTimeUpdate);
        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
        audio.removeEventListener('play', onPlay);
        audio.removeEventListener('pause', onPause);
        audio.removeEventListener('error', onError);
      };
    }

    let cleanupListeners: (() => void) | undefined;
    void init().then((fn) => {
      cleanupListeners = fn;
    });

    return () => {
      mounted = false;
      cancelFade();
      cleanupListeners?.();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      setStatus('checking');
      setAutoplayBlocked(false);
    };
  }, [active, cancelFade, fadeTo]);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      pendingStartRef.current = true;
      return;
    }
    if (!audio.paused || isMutedRef.current) return;

    void audio
      .play()
      .then(() => {
        setAutoplayBlocked(false);
        fadeTo(volumeRef.current, FADE_IN_MS);
      })
      .catch(() => {
        setAutoplayBlocked(true);
        setIsPlaying(false);
      });
  }, [fadeTo]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || status !== 'ready') return;

    if (audio.paused) {
      if (isMutedRef.current) {
        setIsMuted(false);
        isMutedRef.current = false;
      }
      void audio
        .play()
        .then(() => {
          setAutoplayBlocked(false);
          fadeTo(volumeRef.current, 600);
        })
        .catch(() => {
          setAutoplayBlocked(true);
          setIsPlaying(false);
        });
    } else {
      cancelFade();
      fadeTo(0, 350, () => {
        audio.pause();
      });
    }
  }, [cancelFade, fadeTo, status]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      const audio = audioRef.current;
      if (audio) {
        audio.muted = next;
        if (!next && !audio.paused) {
          cancelFade();
          audio.volume = volumeRef.current;
        }
      }
      return next;
    });
  }, [cancelFade]);

  const setVolume = useCallback(
    (nextValue: number) => {
      const clamped = Math.max(0, Math.min(1, nextValue));
      setVolumeState(clamped);
      volumeRef.current = clamped;

      const audio = audioRef.current;
      if (audio && !isMutedRef.current) {
        cancelFade();
        audio.volume = clamped;
      }
      if (clamped > 0 && isMutedRef.current) {
        setIsMuted(false);
        isMutedRef.current = false;
        if (audio) audio.muted = false;
      }
    },
    [cancelFade]
  );

  const stop = useCallback(() => {
    const audio = audioRef.current;
    cancelFade();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, [cancelFade]);

  return {
    status,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    autoplayBlocked,
    start,
    togglePlay,
    toggleMute,
    setVolume,
    stop,
  };
}
