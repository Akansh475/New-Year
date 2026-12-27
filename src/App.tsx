import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioController } from './components/AudioController';
import { GrandHallView } from './components/GrandHallView';
import { LetterRoomView } from './components/LetterRoomView';
import { MuseumInvitation } from './components/MuseumInvitation';
import { MussoorieView } from './components/MussoorieView';
import { NewYearFinaleView } from './components/NewYearFinaleView';
import { OpeningScene } from './components/OpeningScene';
import { ParticleBackground } from './components/ParticleBackground';
import { SecretCinemaView } from './components/SecretCinemaView';
import {
  TransitionOverlay,
  type TransitionVariant,
} from './components/TransitionOverlay';
import { personalisation } from './config/personalisation';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { useCinemaAudio } from './hooks/useCinemaAudio';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useSound } from './hooks/useSound';
import type { ExhibitId, MuseumSceneId } from './types/museum';
import './App.css';

const SCENE_TITLES: Record<MuseumSceneId, string> = {
  opening: personalisation.experienceTitle,
  invitation: `You Are Invited | ${personalisation.experienceTitle}`,
  'grand-hall': `The Collection | ${personalisation.experienceTitle}`,
  mussoorie: `Mussoorie — Our First Little Adventure | ${personalisation.experienceTitle}`,
  letter: `A Little Letter for Tinni | ${personalisation.experienceTitle}`,
  finale: `Happy New Year 2027 | ${personalisation.experienceTitle}`,
  cinema: `Private Screening | ${personalisation.experienceTitle}`,
};

export default function App() {
  const [scene, setScene] = useState<MuseumSceneId>('opening');
  const [catActivated, setCatActivated] = useState(false);
  const [doorsOpening, setDoorsOpening] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);
  const [overlayVariant, setOverlayVariant] = useState<TransitionVariant>('silver');
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const [exploredIds, setExploredIds] = useState<Set<ExhibitId>>(
    () => new Set()
  );

  const timersRef = useRef<number[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isMuted, toggleMute, playMeow } = useSound();
  const backgroundMusic = useBackgroundMusic({ isGlobalMuted: isMuted });
  const { setMoodMultiplier, setSuspended } = backgroundMusic;
  const cinemaAudio = useCinemaAudio(scene === 'cinema');

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    document.title = SCENE_TITLES[scene];
  }, [scene]);

  // Smooth mood-aware volume curve without restarting soundtrack
  useEffect(() => {
    setSuspended(scene === 'cinema');
    if (scene === 'letter') {
      setMoodMultiplier(1.08);
    } else if (scene === 'finale') {
      setMoodMultiplier(1.24);
    } else {
      setMoodMultiplier(1);
    }
  }, [scene, setMoodMultiplier, setSuspended]);

  const transitionTo = useCallback(
    (
      nextScene: MuseumSceneId,
      variant: TransitionVariant = 'silver',
      swapMs = 420,
      revealMs = 580,
      beforeSwap?: () => void
    ) => {
      clearTimers();
      setOverlayVariant(variant);
      setOverlayActive(true);

      schedule(() => {
        beforeSwap?.();
        setScene(nextScene);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, swapMs);

      schedule(() => {
        setOverlayActive(false);
      }, revealMs);
    },
    [clearTimers, schedule]
  );

  const handleMarkExplored = useCallback((id: ExhibitId) => {
    setExploredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const handleCatActivate = useCallback(() => {
    if (catActivated || scene !== 'opening') return;
    clearTimers();

    setCatActivated(true);
    playMeow();
    // Start persistent soundtrack only after first intentional interaction
    backgroundMusic.startAfterInteraction();

    const bloomDelay = prefersReducedMotion ? 160 : 520;
    const swapDelay = prefersReducedMotion ? 440 : 1080;
    const revealDelay = prefersReducedMotion ? 520 : 1220;

    schedule(() => {
      setOverlayVariant('silver');
      setOverlayActive(true);
    }, bloomDelay);

    schedule(() => {
      setScene('invitation');
    }, swapDelay);

    schedule(() => {
      setOverlayActive(false);
    }, revealDelay);
  }, [
    catActivated,
    scene,
    clearTimers,
    playMeow,
    backgroundMusic,
    prefersReducedMotion,
    schedule,
  ]);

  const handleEnterMuseum = useCallback(() => {
    if (doorsOpening || scene !== 'invitation') return;
    clearTimers();

    setDoorsOpening(true);
    backgroundMusic.startAfterInteraction();

    const bloomDelay = prefersReducedMotion ? 120 : 620;
    const swapDelay = prefersReducedMotion ? 420 : 1380;
    const revealDelay = prefersReducedMotion ? 520 : 1560;

    schedule(() => {
      setOverlayVariant('doors');
      setOverlayActive(true);
    }, bloomDelay);

    schedule(() => {
      setScene('grand-hall');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, swapDelay);

    schedule(() => {
      setOverlayActive(false);
    }, revealDelay);
  }, [
    doorsOpening,
    scene,
    clearTimers,
    backgroundMusic,
    prefersReducedMotion,
    schedule,
  ]);

  const handleEnterMussoorie = useCallback(() => {
    backgroundMusic.startAfterInteraction();
    transitionTo(
      'mussoorie',
      'mist',
      prefersReducedMotion ? 260 : 520,
      prefersReducedMotion ? 420 : 760
    );
  }, [backgroundMusic, transitionTo, prefersReducedMotion]);

  const handleContinueToLetter = useCallback(() => {
    transitionTo(
      'letter',
      'starlight',
      prefersReducedMotion ? 240 : 480,
      prefersReducedMotion ? 380 : 700
    );
  }, [transitionTo, prefersReducedMotion]);

  const handleContinueToFinale = useCallback(() => {
    transitionTo(
      'finale',
      'starlight',
      prefersReducedMotion ? 260 : 540,
      prefersReducedMotion ? 420 : 780
    );
  }, [transitionTo, prefersReducedMotion]);

  const handlePeacefulEnding = useCallback(() => {
    setMoodMultiplier(0.88);
  }, [setMoodMultiplier]);

  const handleEnterCinema = useCallback(() => {
    transitionTo(
      'cinema',
      'cinema',
      prefersReducedMotion ? 260 : 620,
      prefersReducedMotion ? 420 : 940
    );
  }, [transitionTo, prefersReducedMotion]);

  const handleReturnFromCinema = useCallback(() => {
    cinemaAudio.stop();
    transitionTo(
      'finale',
      'starlight',
      prefersReducedMotion ? 240 : 520,
      prefersReducedMotion ? 380 : 780,
      undefined
    );
    schedule(() => {
      const target = document.getElementById('secret-entrance');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
    }, prefersReducedMotion ? 280 : 620);
  }, [cinemaAudio, transitionTo, prefersReducedMotion, schedule]);

  const handleBackToHall = useCallback(() => {
    transitionTo('grand-hall', 'mist', 360, 560);
  }, [transitionTo]);

  const handleReturnToInvitation = useCallback(() => {
    transitionTo('invitation', 'silver', 360, 520, () => {
      setDoorsOpening(false);
    });
  }, [transitionTo]);

  const handleReplayOpening = useCallback(() => {
    transitionTo('opening', 'silver', 360, 520, () => {
      setCatActivated(false);
      setDoorsOpening(false);
      setExploredIds(new Set());
    });
  }, [transitionTo]);

  const particlesPaused = prefersReducedMotion || isMotionPaused;

  return (
    <div className="museum-app">
      {scene !== 'cinema' && (
        <ParticleBackground
          paused={particlesPaused}
          intense={
            scene === 'invitation' ||
            scene === 'mussoorie' ||
            scene === 'finale' ||
            doorsOpening
          }
        />
      )}

      {scene !== 'cinema' && <div className="museum-grain" aria-hidden="true" />}

      {scene !== 'cinema' && (
        <AudioController
          isMuted={isMuted}
          onToggleMute={toggleMute}
          isMotionPaused={isMotionPaused}
          onToggleMotion={() => setIsMotionPaused((prev) => !prev)}
          prefersReducedMotion={prefersReducedMotion}
          music={backgroundMusic}
        />
      )}

      <main className="museum-main">
        {scene === 'opening' && (
          <OpeningScene
            activated={catActivated}
            onCatActivate={handleCatActivate}
          />
        )}

        {scene === 'invitation' && (
          <MuseumInvitation
            doorsOpening={doorsOpening}
            onEnterMuseum={handleEnterMuseum}
          />
        )}

        {scene === 'grand-hall' && (
          <GrandHallView
            exploredIds={exploredIds}
            onMarkExplored={handleMarkExplored}
            onReturnToInvitation={handleReturnToInvitation}
            onReplayOpening={handleReplayOpening}
            onEnterMussoorie={handleEnterMussoorie}
            onPlayMeow={playMeow}
          />
        )}

        {scene === 'mussoorie' && (
          <MussoorieView
            onBackToHall={handleBackToHall}
            onContinueToPart4={handleContinueToLetter}
            onPlayMeow={playMeow}
          />
        )}

        {scene === 'letter' && (
          <LetterRoomView
            onContinueToFinale={handleContinueToFinale}
            onPlayMeow={playMeow}
          />
        )}

        {scene === 'finale' && (
          <NewYearFinaleView
            paused={particlesPaused}
            onPlayMeow={playMeow}
            onReplayAll={handleReplayOpening}
            onPeacefulEnding={handlePeacefulEnding}
            onEnterCinema={handleEnterCinema}
          />
        )}

        {scene === 'cinema' && (
          <SecretCinemaView
            audio={cinemaAudio}
            onReturnToFinale={handleReturnFromCinema}
          />
        )}
      </main>

      <TransitionOverlay active={overlayActive} variant={overlayVariant} />
    </div>
  );
}
