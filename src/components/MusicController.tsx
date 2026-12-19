import { useEffect, useId, useRef, useState } from 'react';
import type { BackgroundMusicController } from '../hooks/useBackgroundMusic';
import './MusicController.css';

interface MusicControllerProps {
  music: BackgroundMusicController;
  isGlobalMuted: boolean;
}

export function MusicController({ music, isGlobalMuted }: MusicControllerProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const panelId = useId();
  const volumeId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isUnavailable = music.status === 'missing';
  const activelyPlaying = music.isPlaying && !isGlobalMuted;

  return (
    <div ref={wrapRef} className="music-control">
      <button
        type="button"
        className="control-pill control-pill--icon"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Background music controls"
        title="Background music controls"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          className="music-control__popover"
          role="region"
          aria-label="Soundtrack settings"
        >
          <div className="music-control__header">
            <span className="music-control__title">Soundtrack</span>
            <button
              type="button"
              className="music-control__play-btn"
              onClick={music.togglePlay}
              disabled={isUnavailable || isGlobalMuted}
            >
              {activelyPlaying && (
                <span
                  className="music-control__dot music-control__dot--playing"
                  aria-hidden="true"
                />
              )}
              {activelyPlaying ? 'Pause' : 'Play'}
            </button>
          </div>

          {isUnavailable ? (
            <p className="music-control__note">
              No soundtrack file found yet. Add a gentle instrumental MP3 at{' '}
              <code>public/audio/background-music.mp3</code>.
            </p>
          ) : (
            <>
              <div className="music-control__slider-row">
                <label htmlFor={volumeId} className="music-control__volume-label">
                  <span>Volume</span>
                  <span>{Math.round(music.volume * 100)}%</span>
                </label>
                <input
                  id={volumeId}
                  className="music-control__range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={music.volume}
                  onChange={(e) => music.setVolume(Number(e.target.value))}
                />
              </div>

              {isGlobalMuted && (
                <p className="music-control__note">
                  Sound is currently muted. Unmute to hear the soundtrack.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
