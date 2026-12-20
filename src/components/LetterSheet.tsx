import { personalisation } from '../config/personalisation';
import { LETTER_ROOM_COPY } from '../data/finale';
import './LetterSheet.css';

interface LetterSheetProps {
  onReplay: () => void;
  onContinue: () => void;
}

export function LetterSheet({ onReplay, onContinue }: LetterSheetProps) {
  const { personalLetter, editionYear } = personalisation;

  return (
    <div className="letter-sheet-wrap">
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
            <p key={idx} className="letter-sheet__paragraph">
              {text}
            </p>
          ))}

          {personalLetter.highlightLine && (
            <p className="letter-sheet__highlight">
              {personalLetter.highlightLine}
            </p>
          )}

          <p className="letter-sheet__closing">{personalLetter.closing}</p>
        </div>

        <p className="letter-sheet__signature">{personalLetter.signature}</p>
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
