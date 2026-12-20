import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ExhibitItem } from '../types/museum';
import { CatCharacter } from './CatCharacter';
import { ExhibitEffects } from './ExhibitEffects';
import './ExhibitDetail.css';

interface ExhibitDetailProps {
  exhibit: ExhibitItem | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  onMascotMeow?: () => void;
}

export function ExhibitDetail({
  exhibit,
  onClose,
  onNavigate,
  onMascotMeow,
}: ExhibitDetailProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const mascotTimerRef = useRef<number | undefined>(undefined);
  const [imageError, setImageError] = useState(false);
  const [mascotHappy, setMascotHappy] = useState(false);

  useEffect(() => {
    return () => window.clearTimeout(mascotTimerRef.current);
  }, []);

  useEffect(() => {
    setImageError(false);
    setMascotHappy(false);
  }, [exhibit?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (exhibit && !dialog.open) {
      dialog.showModal();
    } else if (!exhibit && dialog.open) {
      dialog.close();
    }
  }, [exhibit]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  useEffect(() => {
    if (!exhibit || !onNavigate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exhibit, onNavigate]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleMascotTap = () => {
    window.clearTimeout(mascotTimerRef.current);
    setMascotHappy(true);
    onMascotMeow?.();
    mascotTimerRef.current = window.setTimeout(() => setMascotHappy(false), 950);
  };

  const style = exhibit
    ? ({
        '--detail-accent': exhibit.accentColor,
        '--detail-light': exhibit.lightingTone,
      } as CSSProperties)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      className={`exhibit-dialog${exhibit ? ` exhibit-dialog--${exhibit.theme}` : ''}`}
      style={style}
      aria-labelledby="exhibit-detail-title"
      aria-modal="true"
    >
      {exhibit && (
        <div className="exhibit-dialog__viewport" onClick={handleBackdropClick}>
          <div className="exhibit-dialog__aura" aria-hidden="true" />

          <article className="exhibit-dialog__stage">
            <button
              type="button"
              className="exhibit-dialog__close"
              onClick={onClose}
              aria-label="Close exhibit and return to museum"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="exhibit-dialog__visual">
              {imageError ? (
                <div className="exhibit-dialog__fallback">{exhibit.subject}</div>
              ) : (
                <img
                  className="exhibit-dialog__image"
                  src={exhibit.imageSrc}
                  alt={exhibit.imageAlt}
                  onError={() => setImageError(true)}
                />
              )}

              <ExhibitEffects theme={exhibit.theme} mode="detail" />

              <div className="exhibit-dialog__glass" aria-hidden="true" />
            </div>

            <div className="exhibit-dialog__content">
              <p className="exhibit-dialog__eyebrow">
                <span className="exhibit-dialog__eyebrow-dot" aria-hidden="true" />
                Exhibit {exhibit.number} · {exhibit.galleryLabel}
              </p>

              <h2 id="exhibit-detail-title" className="exhibit-dialog__title">
                {exhibit.title}
              </h2>

              <p className="exhibit-dialog__subject">{exhibit.detailNote}</p>

              <div className="exhibit-dialog__rule" aria-hidden="true" />

              <p className="exhibit-dialog__caption">“{exhibit.caption}”</p>

              {exhibit.id === 'cat' && (
                <div className="exhibit-dialog__mascot-cameo">
                  <div className="exhibit-dialog__mascot-scale">
                    <CatCharacter
                      activated={mascotHappy}
                      onActivate={handleMascotTap}
                      label="Tap the little cat mascot to say hello"
                    />
                  </div>
                  <p className="exhibit-dialog__mascot-note">
                    {mascotHappy
                      ? 'Meow! Glad you stopped by my favorite room.'
                      : 'Our little silver guide from the entrance loves this gallery best.'}
                  </p>
                </div>
              )}

              <div className="exhibit-dialog__actions">
                <button
                  type="button"
                  className="exhibit-dialog__back"
                  onClick={onClose}
                >
                  ← Back to Museum
                </button>

                {onNavigate && (
                  <div className="exhibit-dialog__nav">
                    <button
                      type="button"
                      className="exhibit-dialog__step"
                      onClick={() => onNavigate('prev')}
                      aria-label="Previous exhibit"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="exhibit-dialog__step"
                      onClick={() => onNavigate('next')}
                      aria-label="Next exhibit"
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
    </dialog>
  );
}
