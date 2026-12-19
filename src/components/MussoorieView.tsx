import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MUSSOORIE_CONTENT,
  MUSSOORIE_GUIDE_MESSAGES,
  MUSSOORIE_MEMORY_SECTIONS,
} from '../data/mussoorie';
import { FriendshipNote } from './FriendshipNote';
import { MemorySection } from './MemorySection';
import { MuseumGuide } from './MuseumGuide';
import { MussoorieAtmosphere } from './MussoorieAtmosphere';
import { MussoorieHero } from './MussoorieHero';
import { MussoorieRoom } from './MussoorieRoom';
import './MussoorieView.css';

interface MussoorieViewProps {
  onBackToHall: () => void;
  onContinueToPart4: () => void;
  onPlayMeow: () => void;
}

export function MussoorieView({
  onBackToHall,
  onContinueToPart4,
  onPlayMeow,
}: MussoorieViewProps) {
  const [guideMessage, setGuideMessage] = useState<string | null>(null);
  const lineIndexRef = useRef(0);
  const shownSectionRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setGuideMessage(MUSSOORIE_GUIDE_MESSAGES[0]);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const handleGuideTap = useCallback(() => {
    onPlayMeow();
    lineIndexRef.current = (lineIndexRef.current + 1) % MUSSOORIE_GUIDE_MESSAGES.length;
    setGuideMessage(MUSSOORIE_GUIDE_MESSAGES[lineIndexRef.current]);
  }, [onPlayMeow]);

  const handleSectionFocus = useCallback((id: string, index: number) => {
    if (shownSectionRef.current.has(id)) return;
    shownSectionRef.current.add(id);
    if (index === 1) {
      setGuideMessage(MUSSOORIE_GUIDE_MESSAGES[1]);
    } else if (index === 2) {
      setGuideMessage(MUSSOORIE_GUIDE_MESSAGES[2]);
    }
  }, []);

  return (
    <>
      <MussoorieRoom atmosphere={<MussoorieAtmosphere />}>
        <MussoorieHero />

        <div className="memory-sections">
          {MUSSOORIE_MEMORY_SECTIONS.map((item, idx) => (
            <MemorySection
              key={item.id}
              item={item}
              reverse={idx % 2 === 1}
              onFocus={() => handleSectionFocus(item.id, idx)}
            />
          ))}
        </div>

        <div className="mussoorie-end">
          <FriendshipNote>
            <button
              type="button"
              className="mussoorie-next-btn"
              onClick={onContinueToPart4}
            >
              <span>{MUSSOORIE_CONTENT.nextButtonLabel}</span>
              <span className="mussoorie-next-btn__arrow" aria-hidden="true">
                →
              </span>
            </button>
          </FriendshipNote>

          <button
            type="button"
            className="mussoorie-back-link"
            onClick={onBackToHall}
          >
            {MUSSOORIE_CONTENT.returnButtonLabel}
          </button>
        </div>
      </MussoorieRoom>

      <MuseumGuide
        message={guideMessage}
        onCatTap={handleGuideTap}
        allExplored={false}
      />
    </>
  );
}
