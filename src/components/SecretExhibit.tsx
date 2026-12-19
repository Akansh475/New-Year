import { useEffect, useRef, useState } from 'react';
import { SECRET_EXHIBIT } from '../data/exhibits';
import './SecretExhibit.css';

interface SecretExhibitProps {
  highlight?: boolean;
  onInspect?: () => void;
}

export function SecretExhibit({
  highlight = false,
  onInspect,
}: SecretExhibitProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      setIsOpen(false);
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, []);

  const handleOpen = () => {
    onInspect?.();
    setIsOpen(true);
  };

  return (
    <div className="secret-section">
      <div className="secret-divider" aria-hidden="true">
        Exhibit {SECRET_EXHIBIT.number}
      </div>

      <button
        type="button"
        className={`secret-card${highlight ? ' secret-card--ready' : ''}`}
        onClick={handleOpen}
        aria-label={`Exhibit ${SECRET_EXHIBIT.number}: ${SECRET_EXHIBIT.title} (locked)`}
      >
        <span className="secret-curtain-stage" aria-hidden="true">
          <span className="secret-backglow" />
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
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              <circle cx="12" cy="16" r="1.2" fill="currentColor" />
            </svg>
          </span>
        </span>

        <span className="secret-info">
          <span className="secret-eyebrow">
            No. {SECRET_EXHIBIT.number} · {SECRET_EXHIBIT.galleryLabel}
          </span>
          <span className="secret-title">{SECRET_EXHIBIT.title}</span>
          <span className="secret-caption">“{SECRET_EXHIBIT.caption}”</span>
          <span className="secret-status">
            <span className="secret-status-dot" aria-hidden="true" />
            Sealed Behind Silver Curtain
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="secret-dialog"
        aria-labelledby="secret-dialog-message"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsOpen(false);
          }
        }}
      >
        <div className="secret-dialog__body">
          <div className="secret-dialog__lock" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>

          <p className="secret-dialog__eyebrow">
            Exhibit {SECRET_EXHIBIT.number} · Locked
          </p>

          <h2 id="secret-dialog-message" className="secret-dialog__message">
            {SECRET_EXHIBIT.lockedMessage}
          </h2>

          <p className="secret-dialog__subtext">{SECRET_EXHIBIT.lockedSubtext}</p>

          <button
            type="button"
            className="secret-dialog__close"
            onClick={() => setIsOpen(false)}
          >
            Return to Gallery
          </button>
        </div>
      </dialog>
    </div>
  );
}
