import { useCallback, useEffect, useRef, useState } from 'react';
import { LETTER_ROOM_COPY } from '../data/finale';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { LetterRoom } from './LetterRoom';
import { LetterSheet } from './LetterSheet';
import { MuseumGuide } from './MuseumGuide';
import { SilverEnvelope } from './SilverEnvelope';

interface LetterRoomViewProps {
  onContinueToFinale: () => void;
  onPlayMeow: () => void;
}

export function LetterRoomView({
  onContinueToFinale,
  onPlayMeow,
}: LetterRoomViewProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const [guideMessage, setGuideMessage] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const greet = window.setTimeout(() => {
      setGuideMessage(LETTER_ROOM_COPY.guideLine);
    }, 1000);
    return () => {
      window.clearTimeout(greet);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.clearTimeout(timerRef.current);

    const delay = prefersReducedMotion ? 260 : 1120;
    timerRef.current = window.setTimeout(() => {
      setStage('open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, delay);
  }, [stage, prefersReducedMotion]);

  const handleReplay = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setStage('sealed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setGuideMessage(LETTER_ROOM_COPY.envelopeHint);
  }, []);

  const handleGuideTap = useCallback(() => {
    onPlayMeow();
    setGuideMessage(LETTER_ROOM_COPY.guideLine);
  }, [onPlayMeow]);

  return (
    <>
      <LetterRoom>
        <p className="letter-room__eyebrow">{LETTER_ROOM_COPY.eyebrow}</p>
        <p className="letter-room__lead">{LETTER_ROOM_COPY.lead}</p>
        <h1 id="letter-room-title" className="letter-room__title">
          {LETTER_ROOM_COPY.title}
        </h1>

        {stage !== 'open' ? (
          <SilverEnvelope
            opening={stage === 'opening'}
            onOpen={handleOpenEnvelope}
          />
        ) : (
          <LetterSheet
            key="letter-sheet"
            onReplay={handleReplay}
            onContinue={onContinueToFinale}
          />
        )}
      </LetterRoom>

      {stage !== 'open' && (
        <MuseumGuide
          message={guideMessage}
          onCatTap={handleGuideTap}
          allExplored={false}
        />
      )}
    </>
  );
}
