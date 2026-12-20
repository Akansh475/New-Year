import { useEffect } from 'react';
import { FINALE_COPY } from '../data/finale';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FinalEnding.css';

interface FinalEndingProps {
  onReplayAll: () => void;
  onInViewChange?: (inView: boolean) => void;
}

export function FinalEnding({ onReplayAll, onInViewChange }: FinalEndingProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.25);

  useEffect(() => {
    if (isVisible) {
      onInViewChange?.(true);
    }
  }, [isVisible, onInViewChange]);

  return (
    <section
      ref={ref}
      className={`final-ending${isVisible ? ' final-ending--visible' : ''}`}
      aria-label="Closing screen"
    >
      <div className="final-ending__plaque">
        <p className="final-ending__top">{FINALE_COPY.endingTop}</p>
        <h2 className="final-ending__bottom">{FINALE_COPY.endingBottom}</h2>
        <div className="final-ending__rule" aria-hidden="true" />
        <p className="final-ending__care">{FINALE_COPY.endingCare}</p>
        <p className="final-ending__credit">{FINALE_COPY.endingCredit}</p>

        <button
          type="button"
          className="final-ending__replay"
          onClick={onReplayAll}
        >
          ↺ {FINALE_COPY.replayLabel}
        </button>
      </div>
    </section>
  );
}
