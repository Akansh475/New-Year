import { useEffect, useRef, useState } from 'react';
import { SECRET_ENTRANCE_COPY } from '../data/cinema';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CatCharacter } from './CatCharacter';
import { CinemaNumberLock } from './CinemaNumberLock';
import './SecretCinemaEntrance.css';

interface SecretCinemaEntranceProps {
  onPlayMeow: () => void;
  onUnlockCinema: () => void;
}

export function SecretCinemaEntrance({
  onPlayMeow,
  onUnlockCinema,
}: SecretCinemaEntranceProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.18);
  const [catActivated, setCatActivated] = useState(false);
  const [lockOpen, setLockOpen] = useState(false);
  const [doorOpening, setDoorOpening] = useState(false);

  const catTimerRef = useRef<number | undefined>(undefined);
  const doorTimerRef = useRef<number | undefined>(undefined);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      window.clearTimeout(catTimerRef.current);
      window.clearTimeout(doorTimerRef.current);
    };
  }, []);

  const handleCatTap = () => {
    window.clearTimeout(catTimerRef.current);
    setCatActivated(true);
    onPlayMeow();
    catTimerRef.current = window.setTimeout(() => setCatActivated(false), 1000);
  };

  const handleOpenLock = () => {
    if (doorOpening) return;
    setLockOpen(true);
  };

  const handleUnlockSuccess = () => {
    setLockOpen(false);
    setDoorOpening(true);
    setCatActivated(true);

    window.clearTimeout(doorTimerRef.current);
    doorTimerRef.current = window.setTimeout(
      () => {
        onUnlockCinema();
      },
      prefersReducedMotion ? 320 : 1050
    );
  };

  return (
    <section
      id="secret-entrance"
      ref={ref}
      className={`secret-entrance${isVisible ? ' secret-entrance--visible' : ''}${
        doorOpening ? ' secret-entrance--opening' : ''
      }`}
      aria-label="A hidden discovery"
    >
      <div className="secret-entrance__ambient" aria-hidden="true" />

      <div className="secret-entrance__divider" aria-hidden="true">
        <span className="secret-entrance__divider-line" />
        <span className="secret-entrance__divider-star">✦</span>
        <span className="secret-entrance__divider-line" />
      </div>

      {/* Returning cat mascot noticing something hidden */}
      <div className="secret-entrance__cat-moment">
        <div className="secret-entrance__bubble">
          <p>{SECRET_ENTRANCE_COPY.catSpeech}</p>
        </div>

        <div className="secret-entrance__cat">
          <CatCharacter
            activated={catActivated}
            onActivate={handleCatTap}
            label="Tap the little cat who spotted a secret door"
          />
        </div>
      </div>

      {/* Mysterious golden cinema entrance */}
      <div className="secret-entrance__portal-wrap">
        <button
          type="button"
          className="golden-door-trigger"
          onClick={handleOpenLock}
          disabled={doorOpening}
          aria-label={SECRET_ENTRANCE_COPY.doorAriaLabel}
        >
          <span className="golden-door-aura" aria-hidden="true" />

          <span className="golden-door-arch" aria-hidden="true">
            {/* Subtle vintage marquee dots along the arch */}
            <span className="golden-door-marquee">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>

            <span className="golden-door-frame">
              {/* Warm amber glow pouring from behind the doors */}
              <span className="golden-door-sanctuary" />

              {/* Double gilded doors */}
              <span className="golden-door-leaf golden-door-leaf--left">
                <span className="golden-door-panel" />
                <span className="golden-door-panel golden-door-panel--lower" />
                <span className="golden-door-handle" />
              </span>

              <span className="golden-door-leaf golden-door-leaf--right">
                <span className="golden-door-panel" />
                <span className="golden-door-panel golden-door-panel--lower" />
                <span className="golden-door-handle" />
              </span>

              {/* Small ornate emblem crest on the seam */}
              <span className="golden-door-crest">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="6" y="11" width="12" height="9" rx="1.8" />
                  <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                  <circle cx="12" cy="15.4" r="1" fill="currentColor" />
                </svg>
              </span>
            </span>
          </span>

          <span className="golden-door-threshold" aria-hidden="true" />

          <span className="golden-door-caption">
            <span className="golden-door-eyebrow">
              {SECRET_ENTRANCE_COPY.eyebrow}
            </span>
            <span className="golden-door-title">
              {doorOpening ? 'Opening...' : SECRET_ENTRANCE_COPY.doorTitle}
            </span>
            <span className="golden-door-hint">
              {doorOpening
                ? 'Step inside'
                : SECRET_ENTRANCE_COPY.doorHint}
            </span>
          </span>
        </button>
      </div>

      <CinemaNumberLock
        open={lockOpen}
        onClose={() => setLockOpen(false)}
        onUnlockSuccess={handleUnlockSuccess}
        onPlayMeow={onPlayMeow}
      />
    </section>
  );
}
