import { useEffect, useState, type CSSProperties } from 'react';
import { personalisation } from '../config/personalisation';
import { LETTER_ROOM_COPY } from '../data/finale';
import './LetterSheet.css';

interface LetterSheetProps {
  onReplay: () => void;
  onContinue: () => void;
}

export function LetterSheet({ onReplay, onContinue }: LetterSheetProps) {
  const { personalLetter, editionYear } = personalisation;
  const [readProgress, setReadProgress] = useState(0.15);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 20) {
        setReadProgress(1);
        return;
      }
      const pct = Math.min(1, Math.max(0.12, window.scrollY / scrollable));
      setReadProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const lineCount = personalLetter.paragraphs.length;

  return (
    <div className="letter-sheet-wrap">
      <div
        className="letter-progress"
        style={{ '--read-progress': readProgress } as CSSProperties}
        aria-hidden="true"
      >
        <div className="letter-progress__track">
          <div className="letter-progress__fill" />
        </div>
        <span className="letter-progress__label">
          {readProgress >= 0.96 ? 'Finished reading' : 'Reading progress'}
        </span>
      </div>

      <article className="letter-sheet" aria-label="Personal letter for Tinni">
        <div className="letter-sheet__header">
          <span className="letter-sheet__meta">
            Keepsake · New Year {editionYear}
          </span>
          <svg
            className="letter-sheet__seal"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
          </svg>
        </div>

        <p className="letter-sheet__salutation">{personalLetter.salutation}</p>

        <div className="letter-sheet__body">
          {personalLetter.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="letter-sheet__paragraph"
              style={
                { '--line-delay': `${240 + idx * 180}ms` } as CSSProperties
              }
            >
              {text}
            </p>
          ))}

          {personalLetter.highlightLine && (
            <p
              className="letter-sheet__highlight"
              style={
                {
                  '--line-delay': `${260 + lineCount * 180}ms`,
                } as CSSProperties
              }
            >
              {personalLetter.highlightLine}
            </p>
          )}

          {personalLetter.closing && (
            <p
              className="letter-sheet__closing"
              style={
                {
                  '--line-delay': `${420 + lineCount * 180}ms`,
                } as CSSProperties
              }
            >
              {personalLetter.closing}
            </p>
          )}
        </div>

        {personalLetter.signature && (
          <p
            className="letter-sheet__signature"
            style={
              {
                '--line-delay': `${600 + lineCount * 180}ms`,
              } as CSSProperties
            }
          >
            {personalLetter.signature}
          </p>
        )}
      </article>

      <div className="letter-sheet__actions">
        <button
          type="button"
          className="letter-btn letter-btn--subtle"
          onClick={onReplay}
        >
          ↺ {LETTER_ROOM_COPY.replayLabel}
        </button>

        <button type="button" className="letter-btn" onClick={onContinue}>
          {LETTER_ROOM_COPY.continueLabel}
        </button>
      </div>
    </div>
  );
}
