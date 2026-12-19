import type { BackgroundMusicController } from '../hooks/useBackgroundMusic';
import { MusicController } from './MusicController';
import './AudioController.css';

interface AudioControllerProps {
  isMuted: boolean;
  onToggleMute: () => void;
  isMotionPaused: boolean;
  onToggleMotion: () => void;
  prefersReducedMotion: boolean;
  music: BackgroundMusicController;
}

export function AudioController({
  isMuted,
  onToggleMute,
  isMotionPaused,
  onToggleMotion,
  prefersReducedMotion,
  music,
}: AudioControllerProps) {
  return (
    <header className="audio-controls" aria-label="Experience controls">
      {!prefersReducedMotion && (
        <button
          type="button"
          className="control-pill control-pill--icon"
          onClick={onToggleMotion}
          aria-label={
            isMotionPaused ? 'Play ambient particles' : 'Pause ambient particles'
          }
          title={isMotionPaused ? 'Play ambient particles' : 'Pause ambient particles'}
        >
          {isMotionPaused ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="7 5 19 12 7 19 7 5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="9" y1="6" x2="9" y2="18" />
              <line x1="15" y1="6" x2="15" y2="18" />
            </svg>
          )}
        </button>
      )}

      <MusicController music={music} isGlobalMuted={isMuted} />

      <button
        type="button"
        className="control-pill"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
        title={isMuted ? 'Unmute sound' : 'Mute sound'}
      >
        {isMuted ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            <line x1="21" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="21" y2="15" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.8 5.8a9 9 0 0 1 0 12.4" />
          </svg>
        )}
        <span className="control-pill__label">{isMuted ? 'Muted' : 'Sound'}</span>
      </button>
    </header>
  );
}
