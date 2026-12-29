import { CINEMA_SONG_INTRO_COPY, CINEMA_SOUNDTRACK_COPY } from '../data/cinema';
import type { CinemaAudioController } from '../hooks/useCinemaAudio';
import { VintageFilmReel } from './CinemaArtwork';
import './CinemaAudioPlayer.css';

interface CinemaAudioPlayerProps {
  audio: CinemaAudioController;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function CinemaAudioPlayer({ audio }: CinemaAudioPlayerProps) {
  const {
    status,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    autoplayBlocked,
    togglePlay,
    toggleMute,
    setVolume,
  } = audio;

  const isUnavailable = status === 'missing';
  const isChecking = status === 'checking';
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside className="cinema-player" aria-label="Cinema soundtrack controls">
      <div className="cinema-player__reel-box" aria-hidden="true">
        <VintageFilmReel spinning={isPlaying && !isMuted} className="cinema-player__reel" />
      </div>

      <div className="cinema-player__meta">
        <p className="cinema-player__eyebrow">Background Song</p>
        <h3 className="cinema-player__title">{CINEMA_SOUNDTRACK_COPY.title}</h3>
        <p className="cinema-player__subtitle">
          {isChecking && 'Checking soundtrack availability...'}
          {isUnavailable && CINEMA_SOUNDTRACK_COPY.missingTitle}
          {status === 'ready' && (autoplayBlocked
            ? CINEMA_SOUNDTRACK_COPY.autoplayBlocked
            : CINEMA_SOUNDTRACK_COPY.subtitle)}
        </p>

        {status === 'ready' && duration > 0 && (
          <div className="cinema-player__progress-row" aria-hidden="true">
            <div className="cinema-player__progress-track">
              <div
                className="cinema-player__progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="cinema-player__time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        )}

        {status === 'ready' && autoplayBlocked && (
          <div className="cinema-player__cta-row">
            <button
              type="button"
              className="cinema-player__play-cta"
              onClick={togglePlay}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="8 5 19 12 8 19 8 5" />
              </svg>
              {CINEMA_SONG_INTRO_COPY.playButtonLabel}
            </button>
          </div>
        )}

        {isUnavailable && (
          <p className="cinema-player__fallback-note">
            {CINEMA_SOUNDTRACK_COPY.missingDetail}
          </p>
        )}
      </div>

      <div className="cinema-player__controls">
        <button
          type="button"
          className="cinema-ctrl-btn cinema-ctrl-btn--primary"
          onClick={togglePlay}
          disabled={isUnavailable || isChecking}
          aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
          title={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="7" y="5" width="3.5" height="14" rx="1" />
              <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="8 5 19 12 8 19 8 5" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="cinema-ctrl-btn"
          onClick={toggleMute}
          disabled={isUnavailable || isChecking}
          aria-label={isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
          aria-pressed={isMuted}
          title={isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
        >
          {isMuted || volume === 0 ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a9.5 9.5 0 0 1 0 14" />
            </svg>
          )}
        </button>

        <label className="cinema-player__volume">
          <span className="visually-hidden">Soundtrack volume</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            disabled={isUnavailable || isChecking}
            className="cinema-volume-slider"
            aria-label="Soundtrack volume"
          />
        </label>
      </div>
    </aside>
  );
}
