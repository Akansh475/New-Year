import { useEffect, useRef, useState } from 'react';
import { FINALE_COPY } from '../data/finale';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CatCharacter } from './CatCharacter';
import './FinalCatMoment.css';

interface FinalCatMomentProps {
  onPlayMeow: () => void;
}

export function FinalCatMoment({ onPlayMeow }: FinalCatMomentProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.22);
  const [activated, setActivated] = useState(false);
  const tapTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(tapTimerRef.current);
  }, []);

  const handleTap = () => {
    window.clearTimeout(tapTimerRef.current);
    setActivated(true);
    onPlayMeow();
    tapTimerRef.current = window.setTimeout(() => setActivated(false), 1150);
  };

  return (
    <section
      ref={ref}
      className={`final-cat-moment${isVisible ? ' final-cat-moment--visible' : ''}`}
      aria-label="A final message from the little cat"
    >
      <p className="final-cat-moment__lead">{FINALE_COPY.catLead}</p>

      <h2 className="final-cat-moment__message">“{FINALE_COPY.catMessage}”</h2>

      <div className="final-cat-moment__stage">
        <CatCharacter
          activated={activated}
          onActivate={handleTap}
          label="Tap the little cat for one last sparkle"
        />
      </div>

      <p className="final-cat-moment__hint">
        {activated ? 'meow.' : 'Tap the little cat'}
      </p>
    </section>
  );
}
