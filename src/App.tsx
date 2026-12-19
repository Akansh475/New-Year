import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioController } from './components/AudioController';
import { GrandHallView } from './components/GrandHallView';
import { MuseumInvitation } from './components/MuseumInvitation';
import { OpeningScene } from './components/OpeningScene';
import { ParticleBackground } from './components/ParticleBackground';
import {
  TransitionOverlay,
  type TransitionVariant,
} from './components/TransitionOverlay';
import { personalisation } from './config/personalisation';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useSound } from './hooks/useSound';
import type { MuseumSceneId } from './types/museum';
import './App.css';

const SCENE_TITLES: Record<MuseumSceneId, string> = {
  opening: personalisation.experienceTitle,
  invitation: `You Are Invited | ${personalisation.experienceTitle}`,
  'grand-hall': `The Collection | ${personalisation.experienceTitle}`,
};

export default function App() {
  const [scene, setScene] = useState<MuseumSceneId>('opening');
  const [catActivated, setCatActivated] = useState(false);
  const [doorsOpening, setDoorsOpening] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);
  const [overlayVariant, setOverlayVariant] = useState<TransitionVariant>('silver');
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  const timersRef = useRef<number[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isMuted, toggleMute, playMeow } = useSound();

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

  const handleCatActivate = useCallback(() => {
    if (catActivated || scene !== 'opening') return;
    clearTimers();

    setCatActivated(true);
    playMeow();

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
  }, [catActivated, scene, clearTimers, playMeow, prefersReducedMotion, schedule]);

  const handleEnterMuseum = useCallback(() => {
    if (doorsOpening || scene !== 'invitation') return;
    clearTimers();

    setDoorsOpening(true);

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
  }, [doorsOpening, scene, clearTimers, prefersReducedMotion, schedule]);

  const handleReturnToInvitation = useCallback(() => {
    clearTimers();
    setOverlayVariant('silver');
    setOverlayActive(true);

    schedule(() => {
      setDoorsOpening(false);
      setScene('invitation');
    }, 360);

    schedule(() => {
      setOverlayActive(false);
    }, 520);
  }, [clearTimers, schedule]);

  const handleReplayOpening = useCallback(() => {
    clearTimers();
    setOverlayVariant('silver');
    setOverlayActive(true);

    schedule(() => {
      setCatActivated(false);
      setDoorsOpening(false);
      setScene('opening');
    }, 360);

    schedule(() => {
      setOverlayActive(false);
    }, 520);
  }, [clearTimers, schedule]);

  const particlesPaused = prefersReducedMotion || isMotionPaused;

  return (
    <div className="museum-app">
      <ParticleBackground
        paused={particlesPaused}
        intense={scene === 'invitation' || doorsOpening}
      />

      <div className="museum-grain" aria-hidden="true" />

      <AudioController
        isMuted={isMuted}
        onToggleMute={toggleMute}
        isMotionPaused={isMotionPaused}
        onToggleMotion={() => setIsMotionPaused((prev) => !prev)}
        prefersReducedMotion={prefersReducedMotion}
      />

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
            onReturnToInvitation={handleReturnToInvitation}
            onReplayOpening={handleReplayOpening}
            onPlayMeow={playMeow}
          />
        )}
      </main>

      <TransitionOverlay active={overlayActive} variant={overlayVariant} />
    </div>
  );
}
