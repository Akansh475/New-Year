import { LETTER_ROOM_COPY } from '../data/finale';
import './SilverEnvelope.css';

interface SilverEnvelopeProps {
  opening: boolean;
  onOpen: () => void;
}

export function SilverEnvelope({ opening, onOpen }: SilverEnvelopeProps) {
  return (
    <div className={`envelope-stage${opening ? ' envelope-stage--opening' : ''}`}>
      <button
        type="button"
        className="envelope-button"
        onClick={onOpen}
        disabled={opening}
        aria-label={LETTER_ROOM_COPY.envelopeHint}
      >
        <span className="envelope-shadow" aria-hidden="true" />

        <span className="envelope-body">
          <span className="envelope-card-peek" aria-hidden="true" />
          <span className="envelope-pocket" aria-hidden="true" />

          <svg
            className="envelope-trim"
            viewBox="0 0 390 258"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 258 L195 108 L390 258"
              stroke="rgba(227, 234, 244, 0.22)"
              strokeWidth="1.2"
            />
            <path
              d="M0 0 L195 154 L390 0"
              stroke="rgba(227, 234, 244, 0.34)"
              strokeWidth="1.2"
            />
          </svg>

          <span className="envelope-flap" aria-hidden="true">
            <span className="envelope-flap__shape" />
          </span>

          <span className="envelope-seal" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
            </svg>
          </span>
        </span>
      </button>

      <p className="envelope-hint">
        {opening ? 'Opening letter...' : LETTER_ROOM_COPY.envelopeHint}
      </p>
    </div>
  );
}
