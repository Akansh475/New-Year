import { useId } from 'react';
import { personalisation } from '../config/personalisation';
import { CatCharacter } from './CatCharacter';
import './OpeningScene.css';

interface OpeningSceneProps {
  activated: boolean;
  onCatActivate: () => void;
}

export function OpeningScene({ activated, onCatActivate }: OpeningSceneProps) {
  const promptId = useId();

  return (
    <section
      className={`opening-scene${activated ? ' opening-scene--activated' : ''}`}
      aria-labelledby="opening-title"
    >
      <div className="opening-scene__spotlight" aria-hidden="true" />

      <div className="opening-scene__content">
        <p className="opening-scene__eyebrow">
          Private Edition · {personalisation.editionYear}
        </p>

        <h1 id="opening-title" className="opening-scene__title">
          Hey, you!
        </h1>

        <p className="opening-scene__subtitle">
          Someone has prepared something special for you.
        </p>

        <div className="opening-scene__cat-wrap">
          <div className="opening-scene__floor-pool" aria-hidden="true" />
          <CatCharacter
            activated={activated}
            onActivate={onCatActivate}
            disabled={activated}
            label="Tap the little cat to begin"
            describedBy={promptId}
          />
        </div>

        <p
          className="opening-scene__meow-whisper"
          aria-live="polite"
          aria-atomic="true"
        >
          {activated ? 'meow.' : ''}
        </p>

        <p id={promptId} className="opening-scene__prompt">
          <span className="opening-scene__prompt-dot" aria-hidden="true" />
          Tap the little cat to begin.
        </p>
      </div>
    </section>
  );
}
