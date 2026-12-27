import './AudioController.css';

interface AudioControllerProps {
  isMotionPaused: boolean;
  onToggleMotion: () => void;
  prefersReducedMotion: boolean;
}

export function AudioController({
  isMotionPaused,
  onToggleMotion,
  prefersReducedMotion,
}: AudioControllerProps) {
  if (prefersReducedMotion) return null;

  return (
    <header className="audio-controls" aria-label="Experience controls">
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
    </header>
  );
}
