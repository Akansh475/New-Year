import type { CSSProperties } from 'react';
import './ExplorationProgress.css';

interface ExplorationProgressProps {
  exploredCount: number;
  totalCount: number;
}

export function ExplorationProgress({
  exploredCount,
  totalCount,
}: ExplorationProgressProps) {
  const ratio = totalCount > 0 ? Math.min(1, exploredCount / totalCount) : 0;
  const allComplete = exploredCount >= totalCount && totalCount > 0;

  return (
    <div
      className="exploration-progress"
      style={{ '--progress-ratio': ratio } as CSSProperties}
      aria-label={`Collection exploration progress: ${exploredCount} of ${totalCount} exhibits explored`}
    >
      <p className="exploration-progress__label">
        THE COLLECTION — {exploredCount}/{totalCount} EXPLORED
      </p>

      <div
        className="exploration-progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={exploredCount}
      >
        <div className="exploration-progress__fill" />
      </div>

      {allComplete && (
        <p
          className="exploration-progress__complete exploration-progress__complete--visible"
          aria-live="polite"
        >
          You've explored all six favourite collections.
        </p>
      )}
    </div>
  );
}
