import { personalisation } from '../config/personalisation';
import './MuseumEntryPlaceholder.css';

interface MuseumEntryPlaceholderProps {
  onReturnToInvitation: () => void;
  onReplayOpening: () => void;
}

export function MuseumEntryPlaceholder({
  onReturnToInvitation,
  onReplayOpening,
}: MuseumEntryPlaceholderProps) {
  return (
    <section className="entry-scene" aria-labelledby="entry-title">
      <div className="entry-scene__glow" aria-hidden="true" />

      <div className="entry-plaque">
        <svg
          className="entry-plaque__mark"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
        </svg>

        <p className="entry-plaque__eyebrow">
          Private Collection · {personalisation.editionYear}
        </p>

        <h1 id="entry-title" className="entry-plaque__title">
          The collection awaits...
        </h1>

        <div className="entry-plaque__rule" aria-hidden="true" />

        <p className="entry-plaque__copy">
          You have stepped across the threshold of{' '}
          {personalisation.experienceTitle}. The grand hall and its curated
          exhibits will be added in Part 2.
        </p>

        <p className="entry-plaque__badge">Part 1 Complete · Next: Part 2</p>

        <div className="entry-plaque__actions">
          <button
            type="button"
            className="entry-action"
            onClick={onReturnToInvitation}
          >
            ← Revisit the Doors
          </button>
          <button
            type="button"
            className="entry-action entry-action--subtle"
            onClick={onReplayOpening}
          >
            Replay from Start
          </button>
        </div>
      </div>
    </section>
  );
}
