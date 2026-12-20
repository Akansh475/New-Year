import { useEffect, useState } from 'react';
import { MUSSOORIE_CONTENT } from '../data/mussoorie';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './MussoorieHero.css';

export function MussoorieHero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const fullText = MUSSOORIE_CONTENT.supportingText;
  const [typedCount, setTypedCount] = useState(
    prefersReducedMotion ? fullText.length : 0
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCount(fullText.length);
      return;
    }

    let index = 0;
    let intervalId: number | undefined;

    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setTypedCount(index);
        if (index >= fullText.length) {
          window.clearInterval(intervalId);
        }
      }, 26);
    }, 520);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(intervalId);
    };
  }, [fullText, prefersReducedMotion]);

  const isTyping = typedCount < fullText.length;

  return (
    <header className="mussoorie-hero">
      <div className="mussoorie-hero__media" aria-hidden="true">
        {imageError ? (
          <div className="mussoorie-hero__fallback" />
        ) : (
          <img
            className="mussoorie-hero__image"
            src={MUSSOORIE_CONTENT.heroImageSrc}
            alt={MUSSOORIE_CONTENT.heroImageAlt}
            decoding="async"
            fetchPriority="high"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="mussoorie-hero__scrim" aria-hidden="true" />

      <div className="mussoorie-hero__content">
        <p className="mussoorie-hero__eyebrow">{MUSSOORIE_CONTENT.eyebrow}</p>

        <h1 id="mussoorie-room-title" className="mussoorie-hero__title">
          {MUSSOORIE_CONTENT.heading}
        </h1>

        <div className="mussoorie-hero__rule" aria-hidden="true" />

        <p className="mussoorie-hero__lead">
          <span aria-hidden={isTyping}>{fullText.slice(0, typedCount)}</span>
          {isTyping && (
            <>
              <span className="mussoorie-hero__cursor" aria-hidden="true" />
              <span className="visually-hidden">{fullText}</span>
            </>
          )}
        </p>

        <div className="mussoorie-hero__scroll-cue" aria-hidden="true">
          <span>Scroll gently</span>
          <span className="mussoorie-hero__scroll-line" />
        </div>
      </div>
    </header>
  );
}
