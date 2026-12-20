import { useEffect, useRef, useState } from 'react';
import { GUIDE_MESSAGES } from '../data/exhibits';
import { CatCharacter } from './CatCharacter';
import './MuseumGuide.css';

interface MuseumGuideProps {
  message: string | null;
  onCatTap: () => void;
  allExplored: boolean;
}

/**
 * Reuses the original Part 1 CatCharacter as a subtle, charming museum guide
 * positioned along the lower gallery corner with occasional dialogue bubbles.
 */
export function MuseumGuide({
  message,
  onCatTap,
  allExplored,
}: MuseumGuideProps) {
  const [visibleMessage, setVisibleMessage] = useState<string | null>(null);
  const [isActivated, setIsActivated] = useState(false);
  const hideTimerRef = useRef<number | undefined>(undefined);
  const tapTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(tapTimerRef.current);
  }, []);

  useEffect(() => {
    window.clearTimeout(hideTimerRef.current);

    if (!message) {
      setVisibleMessage(null);
      return;
    }

    setVisibleMessage(message);
    // Keep completion whisper slightly longer; ordinary whispers fade gently.
    const duration = message === GUIDE_MESSAGES.allExplored ? 7600 : 4200;
    hideTimerRef.current = window.setTimeout(() => {
      setVisibleMessage(null);
    }, duration);

    return () => window.clearTimeout(hideTimerRef.current);
  }, [message]);

  const handleTap = () => {
    window.clearTimeout(tapTimerRef.current);
    setIsActivated(true);
    onCatTap();
    tapTimerRef.current = window.setTimeout(() => setIsActivated(false), 900);
  };

  return (
    <aside className="museum-guide" aria-label="Museum cat guide">
      <div
        className={`museum-guide__bubble${
          visibleMessage ? ' museum-guide__bubble--visible' : ''
        }`}
        aria-live="polite"
        aria-atomic="true"
      >
        {visibleMessage}
      </div>

      <div className="museum-guide__cat">
        <CatCharacter
          activated={isActivated}
          onActivate={handleTap}
          label={
            allExplored
              ? 'Tap the cat museum guide for a hint'
              : 'Tap the cat museum guide'
          }
        />
      </div>
    </aside>
  );
}
