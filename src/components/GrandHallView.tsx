import { useCallback, useEffect, useRef, useState } from 'react';
import { EXHIBITS, GUIDE_MESSAGES } from '../data/exhibits';
import type { ExhibitId, ExhibitItem } from '../types/museum';
import { ExhibitDetail } from './ExhibitDetail';
import { ExhibitGallery } from './ExhibitGallery';
import { ExplorationProgress } from './ExplorationProgress';
import { HallArchitecture, HallChandelier } from './HallArchitecture';
import { MuseumGuide } from './MuseumGuide';
import { MuseumHall } from './MuseumHall';
import { MuseumHeader } from './MuseumHeader';
import { SecretExhibit } from './SecretExhibit';

interface GrandHallViewProps {
  exploredIds: Set<ExhibitId>;
  onMarkExplored: (id: ExhibitId) => void;
  onReturnToInvitation: () => void;
  onReplayOpening: () => void;
  onEnterMussoorie: () => void;
  onPlayMeow: () => void;
}

const IDLE_LINES = [
  GUIDE_MESSAGES.explore,
  GUIDE_MESSAGES.curious,
  GUIDE_MESSAGES.secret,
];

export function GrandHallView({
  exploredIds,
  onMarkExplored,
  onReturnToInvitation,
  onReplayOpening,
  onEnterMussoorie,
  onPlayMeow,
}: GrandHallViewProps) {
  const [selectedExhibit, setSelectedExhibit] = useState<ExhibitItem | null>(
    null
  );
  const [secretUnlocking, setSecretUnlocking] = useState(false);
  const [guideMessage, setGuideMessage] = useState<string | null>(null);

  const lineIndexRef = useRef(0);
  const completionAnnouncedRef = useRef(exploredIds.size >= EXHIBITS.length);
  const hoverHintShownRef = useRef(false);

  const allExplored = exploredIds.size >= EXHIBITS.length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setGuideMessage(
        allExplored ? GUIDE_MESSAGES.allExplored : GUIDE_MESSAGES.welcome
      );
    }, 900);
    return () => window.clearTimeout(timer);
    // Only greet on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (allExplored && !selectedExhibit && !completionAnnouncedRef.current) {
      completionAnnouncedRef.current = true;
      const timer = window.setTimeout(() => {
        setGuideMessage(GUIDE_MESSAGES.allExplored);
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [allExplored, selectedExhibit]);

  const handleSelectExhibit = useCallback(
    (exhibit: ExhibitItem) => {
      setSelectedExhibit(exhibit);
      onMarkExplored(exhibit.id);
    },
    [onMarkExplored]
  );

  const handleNavigateDetail = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedExhibit) return;
      const idx = EXHIBITS.findIndex((e) => e.id === selectedExhibit.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % EXHIBITS.length
          : (idx - 1 + EXHIBITS.length) % EXHIBITS.length;
      const nextExhibit = EXHIBITS[nextIdx];
      setSelectedExhibit(nextExhibit);
      onMarkExplored(nextExhibit.id);
    },
    [selectedExhibit, onMarkExplored]
  );

  const handleHoverExhibit = useCallback(
    (exhibit: ExhibitItem | null) => {
      if (
        exhibit &&
        exhibit.id === 'cat' &&
        !hoverHintShownRef.current &&
        !selectedExhibit
      ) {
        hoverHintShownRef.current = true;
        setGuideMessage(GUIDE_MESSAGES.curious);
      }
    },
    [selectedExhibit]
  );

  const handleSecretInspect = useCallback(() => {
    setGuideMessage('I think this one is special.');
  }, []);

  const handleGuideTap = useCallback(() => {
    onPlayMeow();
    if (allExplored) {
      setGuideMessage(GUIDE_MESSAGES.allExplored);
      return;
    }
    const line = IDLE_LINES[lineIndexRef.current % IDLE_LINES.length];
    lineIndexRef.current += 1;
    setGuideMessage(line);
  }, [allExplored, onPlayMeow]);

  return (
    <>
      <MuseumHall
        dimmed={selectedExhibit !== null || secretUnlocking}
        architecture={
          <>
            <HallArchitecture />
            <HallChandelier />
          </>
        }
        footer={
          <>
            <button
              type="button"
              className="hall-nav-button"
              onClick={onReturnToInvitation}
            >
              ← Revisit the Doors
            </button>
            <button
              type="button"
              className="hall-nav-button hall-nav-button--ghost"
              onClick={onReplayOpening}
            >
              Replay from Start
            </button>
          </>
        }
      >
        <MuseumHeader>
          <ExplorationProgress
            exploredCount={exploredIds.size}
            totalCount={EXHIBITS.length}
          />
        </MuseumHeader>

        <ExhibitGallery
          exhibits={EXHIBITS}
          exploredIds={exploredIds}
          onSelectExhibit={handleSelectExhibit}
          onHoverExhibit={handleHoverExhibit}
        />

        <SecretExhibit
          highlight={allExplored}
          onInspect={handleSecretInspect}
          onUnlockStateChange={setSecretUnlocking}
          onEnterMemoryRoom={onEnterMussoorie}
        />
      </MuseumHall>

      <ExhibitDetail
        exhibit={selectedExhibit}
        onClose={() => setSelectedExhibit(null)}
        onNavigate={handleNavigateDetail}
        onMascotMeow={onPlayMeow}
      />

      {!selectedExhibit && !secretUnlocking && (
        <MuseumGuide
          message={guideMessage}
          onCatTap={handleGuideTap}
          allExplored={allExplored}
        />
      )}
    </>
  );
}
