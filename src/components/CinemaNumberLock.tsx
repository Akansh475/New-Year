import { useCallback, useEffect, useRef, useState } from 'react';
import { NUMBER_LOCK_COPY, SECRET_CINEMA_CODE } from '../data/cinema';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CatCharacter } from './CatCharacter';
import './CinemaNumberLock.css';

interface CinemaNumberLockProps {
  open: boolean;
  onClose: () => void;
  onUnlockSuccess: () => void;
  onPlayMeow: () => void;
}

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
] as const;

export function CinemaNumberLock({
  open,
  onClose,
  onUnlockSuccess,
  onPlayMeow,
}: CinemaNumberLockProps) {
  const [digits, setDigits] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'unlocked'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [catMessage, setCatMessage] = useState<string>('');
  const [shakeKey, setShakeKey] = useState(0);
  const [catActivated, setCatActivated] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const successTimerRef = useRef<number | undefined>(undefined);
  const catTimerRef = useRef<number | undefined>(undefined);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      window.clearTimeout(successTimerRef.current);
      window.clearTimeout(catTimerRef.current);
    };
  }, []);

  // Reset state whenever the lock opens fresh
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setDigits('');
      setStatus('idle');
      setAttempts(0);
      setCatMessage('');
      setCatActivated(false);
      if (!dialog.open) {
        dialog.showModal();
        panelRef.current?.focus({ preventScroll: true });
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const pulseCat = useCallback(
    (withSound = false) => {
      window.clearTimeout(catTimerRef.current);
      setCatActivated(true);
      if (withSound) onPlayMeow();
      catTimerRef.current = window.setTimeout(() => setCatActivated(false), 900);
    },
    [onPlayMeow]
  );

  const handleAppendDigit = useCallback(
    (digit: string) => {
      if (status === 'unlocked') return;
      if (status === 'error') {
        setStatus('idle');
        setCatMessage('');
        setDigits(digit);
        return;
      }
      setDigits((prev) => (prev.length >= 2 ? prev : prev + digit));
    },
    [status]
  );

  const handleDelete = useCallback(() => {
    if (status === 'unlocked') return;
    if (status === 'error') {
      setStatus('idle');
      setCatMessage('');
    }
    setDigits((prev) => prev.slice(0, -1));
  }, [status]);

  const handleConfirm = useCallback(() => {
    if (status === 'unlocked') return;

    if (digits.length < 2) {
      setStatus('error');
      setCatMessage(NUMBER_LOCK_COPY.incompleteMessage);
      setShakeKey((k) => k + 1);
      pulseCat(false);
      return;
    }

    // Strict string comparison so leading zero ("07") is preserved and required
    if (digits === SECRET_CINEMA_CODE) {
      setStatus('unlocked');
      setCatMessage(NUMBER_LOCK_COPY.unlockSuccess);
      pulseCat(true);
      window.clearTimeout(successTimerRef.current);
      successTimerRef.current = window.setTimeout(
        () => {
          onUnlockSuccess();
        },
        prefersReducedMotion ? 360 : 880
      );
      return;
    }

    const nextIndex = attempts % NUMBER_LOCK_COPY.wrongMessages.length;
    setAttempts((prev) => prev + 1);
    setStatus('error');
    setCatMessage(NUMBER_LOCK_COPY.wrongMessages[nextIndex]);
    setShakeKey((k) => k + 1);
    pulseCat(true);
  }, [attempts, digits, onUnlockSuccess, prefersReducedMotion, pulseCat, status]);

  // Physical keyboard support inside the dialog
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (status !== 'unlocked') onClose();
        return;
      }

      if (status === 'unlocked') return;

      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        handleAppendDigit(event.key);
        return;
      }

      if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault();
        handleDelete();
        return;
      }

      if (event.key === 'Enter') {
        const activeTag = document.activeElement?.tagName;
        const activeRole = document.activeElement?.getAttribute('data-lock-action');
        // Allow focused keypad buttons (digit/delete/close) to fire normally via click
        if (activeTag === 'BUTTON' && activeRole !== 'confirm') {
          return;
        }
        event.preventDefault();
        handleConfirm();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleAppendDigit, handleConfirm, handleDelete, onClose, open, status]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && status !== 'unlocked') {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={`number-lock-dialog${
        status === 'unlocked' ? ' number-lock-dialog--unlocked' : ''
      }`}
      aria-labelledby="number-lock-title"
      aria-describedby="number-lock-question"
      onCancel={(e) => {
        e.preventDefault();
        if (status !== 'unlocked') onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div
        ref={panelRef}
        className="number-lock-panel"
        tabIndex={-1}
      >
        <div className="number-lock-corners" aria-hidden="true" />

        <div className="number-lock-header">
          <p className="number-lock-eyebrow">{NUMBER_LOCK_COPY.eyebrow}</p>
          <h2 id="number-lock-title" className="number-lock-lead">
            {NUMBER_LOCK_COPY.lead}
          </h2>
          <p id="number-lock-question" className="number-lock-question">
            {NUMBER_LOCK_COPY.question}
          </p>
        </div>

        {/* Etched glass 2-digit display preserving leading zeros */}
        <div
          key={shakeKey}
          className={`number-lock-display${
            status === 'error' ? ' number-lock-display--error' : ''
          }${status === 'unlocked' ? ' number-lock-display--unlocked' : ''}`}
          role="group"
          aria-label={`Entered code: ${digits ? digits.split('').join(' ') : 'empty'}`}
        >
          <span className="number-lock-digit" aria-hidden="true">
            {digits[0] ?? '–'}
          </span>
          <span className="number-lock-digit-sep" aria-hidden="true" />
          <span className="number-lock-digit" aria-hidden="true">
            {digits[1] ?? '–'}
          </span>
        </div>

        <p className="number-lock-helper" aria-hidden="true">
          {status === 'unlocked' ? 'Unlocked' : NUMBER_LOCK_COPY.helper}
        </p>

        {/* Vintage brass keypad */}
        <div className="number-lock-keypad" role="group" aria-label="Number keypad">
          {KEYPAD_ROWS.map((row) =>
            row.map((digit) => (
              <button
                key={digit}
                type="button"
                className="lock-key"
                data-lock-action="digit"
                onClick={() => handleAppendDigit(digit)}
                disabled={status === 'unlocked'}
                aria-label={`Digit ${digit}`}
              >
                {digit}
              </button>
            ))
          )}

          <button
            type="button"
            className="lock-key lock-key--utility"
            data-lock-action="delete"
            onClick={handleDelete}
            disabled={status === 'unlocked' || digits.length === 0}
            aria-label={NUMBER_LOCK_COPY.deleteLabel}
            title={NUMBER_LOCK_COPY.deleteLabel}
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
              <path d="M21 6H9l-6 6 6 6h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Z" />
              <line x1="12.5" y1="9.5" x2="17.5" y2="14.5" />
              <line x1="17.5" y1="9.5" x2="12.5" y2="14.5" />
            </svg>
          </button>

          <button
            type="button"
            className="lock-key"
            data-lock-action="digit"
            onClick={() => handleAppendDigit('0')}
            disabled={status === 'unlocked'}
            aria-label="Digit 0"
          >
            0
          </button>

          <button
            type="button"
            className="lock-key lock-key--confirm"
            data-lock-action="confirm"
            onClick={handleConfirm}
            disabled={status === 'unlocked'}
            aria-label={NUMBER_LOCK_COPY.confirmLabel}
            title={NUMBER_LOCK_COPY.confirmLabel}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="5 12.5 10 17.5 19 7" />
            </svg>
          </button>
        </div>

        {/* Explicit labelled confirm + back controls for clarity */}
        <div className="number-lock-actions">
          <button
            type="button"
            className="number-lock-unlock-btn"
            data-lock-action="confirm"
            onClick={handleConfirm}
            disabled={status === 'unlocked'}
          >
            {status === 'unlocked' ? 'Opening...' : NUMBER_LOCK_COPY.confirmLabel}
          </button>
          <button
            type="button"
            className="number-lock-close-btn"
            data-lock-action="close"
            onClick={onClose}
            disabled={status === 'unlocked'}
          >
            {NUMBER_LOCK_COPY.closeLabel}
          </button>
        </div>

        {/* Playful cat response area */}
        <div
          className={`number-lock-cat${catMessage ? ' number-lock-cat--visible' : ''}`}
          role="status"
          aria-live="polite"
        >
          <div className="number-lock-cat__avatar">
            <CatCharacter
              activated={catActivated}
              onActivate={() => pulseCat(true)}
              label="Tap the little cat"
            />
          </div>
          {catMessage && (
            <p className="number-lock-cat__bubble">{catMessage}</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
