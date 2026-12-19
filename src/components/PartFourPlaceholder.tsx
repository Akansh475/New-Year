import { personalisation } from '../config/personalisation';
import './MuseumEntryPlaceholder.css';

interface PartFourPlaceholderProps {
  onBackToMussoorie: () => void;
  onBackToHall: () => void;
}

export function PartFourPlaceholder({
  onBackToMussoorie,
  onBackToHall,
}: PartFourPlaceholderProps) {
  return (
    <section className="entry-scene" aria-labelledby="part4-title">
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

        <h1 id="part4-title" className="entry-plaque__title">
          One more thing awaits...
        </h1>

        <div className="entry-plaque__rule" aria-hidden="true" />

        <p className="entry-plaque__copy">
          The next wing of {personalisation.experienceTitle} — reserved for the
          final chapter — will be unveiled in Part 4.
        </p>

        <p className="entry-plaque__badge">Part 3 Complete · Next: Part 4</p>

        <div className="entry-plaque__actions">
          <button
            type="button"
            className="entry-action"
            onClick={onBackToMussoorie}
          >
            ← Back to Mussoorie
          </button>
          <button
            type="button"
            className="entry-action entry-action--subtle"
            onClick={onBackToHall}
          >
            Return to Hall
          </button>
        </div>
      </div>
    </section>
  );
}
