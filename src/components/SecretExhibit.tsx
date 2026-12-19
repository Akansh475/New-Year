import { useEffect, useRef, useState } from 'react';
import { SECRET_EXHIBIT } from '../data/exhibits';
import './SecretExhibit.css';

interface SecretExhibitProps {
  highlight?: boolean;
  onInspect?: () => void;
  onUnlockStateChange?: (active: boolean) => void;
  onEnterMemoryRoom: () => void;
}

export function SecretExhibit({
  highlight = false,
  onInspect,
  onUnlockStateChange,
  onEnterMemoryRoom,
}: SecretExhibitProps) {
  const [phase, setPhase] = useState<'sealed' | 'unlocking' | 'revealed'>('sealed');
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (phase === 'revealed' && !dialog.open) {
      dialog.showModal();
    } else if (phase !== 'revealed' && dialog.open) {
      dialog.close();
    }
  }, [phase]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      handleClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  });

  const handleTriggerUnlock = () => {
    if (phase !== 'sealed') return;
    onInspect?.();
    onUnlockStateChange?.(true);
    setPhase('unlocking');

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPhase('revealed');
    }, 920);
  };

  const handleClose = () => {
    window.clearTimeout(timerRef.current);
    setPhase('sealed');
    onUnlockStateChange?.(false);
  };

  const handleEnterRoom = () => {
    window.clearTimeout(timerRef.current);
    setPhase('sealed');
    onUnlockStateChange?.(false);
    onEnterMemoryRoom();
  };

  const isUnlocking = phase === 'unlocking' || phase === 'revealed';

  return (
    <div className="secret-section">
      <div className="secret-divider" aria-hidden="true">
        Exhibit {SECRET_EXHIBIT.number}
      </div>

      <button
        type="button"
        className={`secret-card${highlight ? ' secret-card--ready' : ''}${
          isUnlocking ? ' secret-card--unlocking' : ''
        }`}
        onClick={handleTriggerUnlock}
        disabled={phase === 'unlocking'}
        aria-label={`Unlock Exhibit ${SECRET_EXHIBIT.number}: ${SECRET_EXHIBIT.title}`}
      >
        <span className="secret-curtain-stage" aria-hidden="true">
          <span className="secret-backglow" />
          <span className="secret-light-ray" />
          <span className="secret-curtain secret-curtain--left" />
          <span className="secret-curtain secret-curtain--right" />
          <span className="secret-emblem">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path
                className="secret-shackle"
                d="M8 11V7a4 4 0 0 1 8 0v4"
              />
              <circle cx="12" cy="16" r="1.2" fill="currentColor" />
            </svg>
          </span>
        </span>

        <span className="secret-info">
          <span className="secret-eyebrow">
            No. {SECRET_EXHIBIT.number} · {SECRET_EXHIBIT.galleryLabel}
          </span>
          <span className="secret-title">
            {isUnlocking ? SECRET_EXHIBIT.revealedTitle : SECRET_EXHIBIT.title}
          </span>
          <span className="secret-caption">“{SECRET_EXHIBIT.caption}”</span>
          <span className="secret-status">
            <span className="secret-status-dot" aria-hidden="true" />
            {isUnlocking ? 'Unlocking Private Room...' : 'Tap to Unlock'}
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="secret-dialog"
        aria-labelledby="secret-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            handleClose();
          }
        }}
      >
        <div className="secret-dialog__body">
          <div
            className="secret-dialog__lock secret-dialog__lock--unlocked"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 7.6-1.7" />
              <circle cx="12" cy="16" r="1.2" fill="currentColor" />
            </svg>
          </div>

          <p className="secret-dialog__eyebrow">
            Exhibit {SECRET_EXHIBIT.number} · Unlocked
          </p>

          <h2 id="secret-dialog-title" className="secret-dialog__message">
            {SECRET_EXHIBIT.revealedTitle}
          </h2>

          <p className="secret-dialog__subtext">
            {SECRET_EXHIBIT.revealedSubtitle}
          </p>

          <div className="secret-dialog__actions">
            <button
              type="button"
              className="secret-dialog__enter"
              onClick={handleEnterRoom}
            >
              {SECRET_EXHIBIT.enterLabel}
            </button>
            <button
              type="button"
              className="secret-dialog__close"
              onClick={handleClose}
            >
              Stay in Hall
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
