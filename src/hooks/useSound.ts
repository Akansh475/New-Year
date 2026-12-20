import { useCallback, useEffect, useRef, useState } from 'react';
import { personalisation } from '../config/personalisation';

export type SoundSourceStatus = 'checking' | 'file' | 'fallback' | 'unavailable';

interface UseSoundResult {
  isMuted: boolean;
  toggleMute: () => void;
  playMeow: () => void;
  soundStatus: SoundSourceStatus;
}

/**
 * Checks whether a local audio asset genuinely exists and serves audio MIME content.
 * (Prevents Vite's SPA fallback returning index.html with HTTP 200 from being mistaken
 * for a valid audio file.)
 */
async function probeAudioSource(url: string): Promise<boolean> {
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
 * Delicate Web Audio fallback meow, synthesized only after explicit user interaction
 * when no local /audio/meow.mp3 or .wav file has been added yet.
 */
function playSynthesizedMeow(audioCtx: AudioContext): void {
  const now = audioCtx.currentTime;

  // Fundamental pitch oscillator with soft triangle timbre
  const osc = audioCtx.createOscillator();
  const harmonic = audioCtx.createOscillator();
  const harmonicGain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  const masterGain = audioCtx.createGain();

  osc.type = 'triangle';
  harmonic.type = 'sine';

  // Gentle cat "me-ow" pitch contour: soft rise, sweet peak, descending tail
  osc.frequency.setValueAtTime(510, now);
  osc.frequency.exponentialRampToValueAtTime(790, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(710, now + 0.22);
  osc.frequency.exponentialRampToValueAtTime(455, now + 0.44);

  harmonic.frequency.setValueAtTime(1020, now);
  harmonic.frequency.exponentialRampToValueAtTime(1580, now + 0.09);
  harmonic.frequency.exponentialRampToValueAtTime(1400, now + 0.22);
  harmonic.frequency.exponentialRampToValueAtTime(900, now + 0.44);

  // Subtle formant-like lowpass sweep giving warmth ("m-ee-aa-oo")
  filter.type = 'lowpass';
  filter.Q.setValueAtTime(3.2, now);
  filter.frequency.setValueAtTime(950, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.11);
  filter.frequency.exponentialRampToValueAtTime(1150, now + 0.44);

  // Smooth amplitude envelope
  harmonicGain.gain.setValueAtTime(0.18, now);

  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.13, now + 0.045);
  masterGain.gain.exponentialRampToValueAtTime(0.105, now + 0.19);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

  osc.connect(filter);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(filter);
  filter.connect(masterGain);
  masterGain.connect(audioCtx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 0.48);
  harmonic.stop(now + 0.48);
}

/**
 * Manages user-controlled sound playback with graceful missing-file handling.
 * Never autoplays audio before user interaction.
 */
export function useSound(): UseSoundResult {
  const [isMuted, setIsMuted] = useState(false);
  const [soundStatus, setSoundStatus] = useState<SoundSourceStatus>('checking');

  const resolvedUrlRef = useRef<string | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    let active = true;

    async function resolveSource() {
      for (const src of personalisation.assets.meowAudioSources) {
        const exists = await probeAudioSource(src);
        if (!active) return;
        if (exists) {
          resolvedUrlRef.current = src;
          const el = new Audio(src);
          el.preload = 'none';
          audioElRef.current = el;
          setSoundStatus('file');
          return;
        }
      }

      if (!active) return;
      const hasWebAudio =
        typeof window !== 'undefined' &&
        (typeof window.AudioContext !== 'undefined' ||
          typeof (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext !== 'undefined');

      setSoundStatus(hasWebAudio ? 'fallback' : 'unavailable');
    }

    void resolveSource();

    return () => {
      active = false;
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      resolvedUrlRef.current = null;
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close().catch(() => undefined);
      }
      audioCtxRef.current = null;
    };
  }, []);

  const triggerFallbackMeow = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx
          .resume()
          .then(() => playSynthesizedMeow(ctx))
          .catch(() => undefined);
      } else {
        playSynthesizedMeow(ctx);
      }
    } catch {
      // Silently ignore audio errors so the experience never breaks.
    }
  }, []);

  const playMeow = useCallback(() => {
    if (isMuted) return;

    const audioEl = audioElRef.current;
    if (resolvedUrlRef.current && audioEl) {
      audioEl.currentTime = 0;
      void audioEl.play().catch(() => {
        triggerFallbackMeow();
      });
      return;
    }

    triggerFallbackMeow();
  }, [isMuted, triggerFallbackMeow]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next && audioElRef.current) {
        audioElRef.current.pause();
      }
      return next;
    });
  }, []);

  return {
    isMuted,
    toggleMute,
    playMeow,
    soundStatus,
  };
}
