import { useCallback } from 'react';
import { FinalCatMoment } from './FinalCatMoment';
import { FinalEnding } from './FinalEnding';
import { FinalWishes } from './FinalWishes';
import { FireworksCanvas } from './FireworksCanvas';
import { MidnightSkyline } from './MidnightSkyline';
import { NewYearHero } from './NewYearHero';
import { SecretCinemaEntrance } from './SecretCinemaEntrance';
import './NewYearFinaleView.css';

interface NewYearFinaleViewProps {
  paused: boolean;
  onPlayMeow: () => void;
  onReplayAll: () => void;
  onPeacefulEnding: () => void;
  onEnterCinema: () => void;
}

export function NewYearFinaleView({
  paused,
  onPlayMeow,
  onReplayAll,
  onPeacefulEnding,
  onEnterCinema,
}: NewYearFinaleViewProps) {
  const handleEndingVisible = useCallback(
    (inView: boolean) => {
      if (inView) {
        onPeacefulEnding();
      }
    },
    [onPeacefulEnding]
  );

  return (
    <section className="finale-view" aria-labelledby="finale-title">
      <FireworksCanvas paused={paused} />
      <MidnightSkyline />

      <div className="finale-view__content">
        <NewYearHero />
        <FinalWishes />
        <FinalCatMoment onPlayMeow={onPlayMeow} />
        <FinalEnding
          onReplayAll={onReplayAll}
          onInViewChange={handleEndingVisible}
        />
        <SecretCinemaEntrance
          onPlayMeow={onPlayMeow}
          onUnlockCinema={onEnterCinema}
        />
      </div>
    </section>
  );
}
