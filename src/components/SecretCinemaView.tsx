import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CINEMA_FRAMES,
  CINEMA_PERSONAL_MESSAGE,
  CINEMA_REVEAL_COPY,
  CINEMA_SONG_INTRO_COPY,
} from '../data/cinema';
import type { CinemaAudioController } from '../hooks/useCinemaAudio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CinemaArtwork, VintageFilmReel } from './CinemaArtwork';
import { CinemaAudioPlayer } from './CinemaAudioPlayer';
import './SecretCinemaView.css';

interface SecretCinemaViewProps {
  audio: CinemaAudioController;
  onReturnToFinale: () => void;
}

export function SecretCinemaView({
  audio,
  onReturnToFinale,
}: SecretCinemaViewProps) {
  const [stage, setStage] = useState<'reveal' | 'song-intro' | 'screening'>('reveal');
  const [revealBeat, setRevealBeat] = useState<1 | 2 | 3>(1);
  const [songIntroBeat, setSongIntroBeat] = useState<1 | 2>(1);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [replayCount, setReplayCount] = useState(0);
  const [hasRealFrameImage, setHasRealFrameImage] = useState(false);

  const timersRef = useRef<number[]>([]);
  const hasSeenSongIntroRef = useRef(false);
  const hasTriggeredSongRef = useRef(false);
  const audioStatusRef = useRef(audio.status);
  audioStatusRef.current = audio.status;
  const audioStartRef = useRef(audio.start);
  audioStartRef.current = audio.start;
  const prefersReducedMotion = usePrefersReducedMotion();

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  // Cinematic reveal timeline (runs on initial entry and whenever replayed)
  useEffect(() => {
    clearTimers();
    setStage('reveal');
    setRevealBeat(1);
    setCurtainsOpen(false);

    if (prefersReducedMotion) {
      setCurtainsOpen(true);
      setRevealBeat(3);
      return;
    }

    schedule(() => setCurtainsOpen(true), 120);
    schedule(() => setRevealBeat(2), 1450);
    schedule(() => setRevealBeat(3), 2400);
    schedule(() => {
      if (hasSeenSongIntroRef.current || audioStatusRef.current === 'missing') {
        setStage('screening');
      } else {
        setStage('song-intro');
      }
    }, 4600);

    return () => clearTimers();
  }, [clearTimers, prefersReducedMotion, replayCount, schedule]);

  // Show the golden song introduction before starting "Tujhe Dekha To" once
  useEffect(() => {
    if (stage !== 'song-intro') return;
    clearTimers();
    hasSeenSongIntroRef.current = true;

    if (audioStatusRef.current === 'missing') {
      setStage('screening');
      return;
    }

    const triggerSongOnce = () => {
      if (hasTriggeredSongRef.current) return;
      hasTriggeredSongRef.current = true;
      audioStartRef.current();
    };

    if (prefersReducedMotion) {
      setSongIntroBeat(2);
      schedule(triggerSongOnce, 1200);
      return () => clearTimers();
    }

    setSongIntroBeat(1);
    schedule(() => setSongIntroBeat(2), 950);
    schedule(triggerSongOnce, 2700);
    schedule(() => setStage('screening'), 4200);

    return () => clearTimers();
  }, [stage, clearTimers, prefersReducedMotion, schedule]);

  // If the soundtrack probe finishes as missing during the intro, proceed cleanly
  useEffect(() => {
    if (stage === 'song-intro' && audio.status === 'missing') {
      clearTimers();
      setStage('screening');
    }
  }, [stage, audio.status, clearTimers]);

  const handleEnterScreeningNow = () => {
    clearTimers();
    setCurtainsOpen(true);
    setRevealBeat(3);
    if (hasSeenSongIntroRef.current || audioStatusRef.current === 'missing') {
      setStage('screening');
    } else {
      setStage('song-intro');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleProceedToScreening = () => {
    clearTimers();
    if (!hasTriggeredSongRef.current && audioStatusRef.current !== 'missing') {
      hasTriggeredSongRef.current = true;
      audioStartRef.current();
    }
    setStage('screening');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePlayFromIntro = () => {
    clearTimers();
    hasTriggeredSongRef.current = true;
    if (audio.isPlaying) {
      setStage('screening');
    } else {
      audio.togglePlay();
      setStage('screening');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayCinema = () => {
    setActiveIndex(0);
    setReplayCount((c) => c + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevFrame = () => {
    setActiveIndex((prev) => (prev - 1 + CINEMA_FRAMES.length) % CINEMA_FRAMES.length);
  };

  const handleNextFrame = () => {
    setActiveIndex((prev) => (prev + 1) % CINEMA_FRAMES.length);
  };

  const activeFrame = CINEMA_FRAMES[activeIndex];

  return (
    <section
      className={`secret-cinema secret-cinema--${stage}${
        curtainsOpen ? ' secret-cinema--curtains-open' : ''
      }`}
      aria-label="The Secret DDLJ Cinema"
    >
      {/* Atmospheric warm layers */}
      <div className="cinema-backdrop" aria-hidden="true" />
      <div className="cinema-spotlight" aria-hidden="true" />
      <div className="cinema-grain" aria-hidden="true" />
      <div className="cinema-motes" aria-hidden="true">
        <span /><span /><span /><span /><span /><span />
        <span /><span /><span /><span /><span /><span />
      </div>

      {/* Stage 1: Cinematic curtain & title unlock sequence */}
      {stage === 'reveal' && (
        <div className="cinema-reveal">
          <div className="cinema-curtain cinema-curtain--left" aria-hidden="true" />
          <div className="cinema-curtain cinema-curtain--right" aria-hidden="true" />

          <div className="cinema-reveal__content">
            <div className="cinema-reveal__reel" aria-hidden="true">
              <VintageFilmReel spinning={!prefersReducedMotion} />
            </div>

            <p className="cinema-reveal__prologue">
              {CINEMA_REVEAL_COPY.prologue}
            </p>

            <h1
              className={`cinema-reveal__title${
                revealBeat >= 2 ? ' cinema-reveal__title--visible' : ''
              }`}
            >
              {CINEMA_REVEAL_COPY.title}
            </h1>

            <p
              className={`cinema-reveal__subtitle${
                revealBeat >= 3 ? ' cinema-reveal__subtitle--visible' : ''
              }`}
            >
              {CINEMA_REVEAL_COPY.subtitle}
            </p>

            <button
              type="button"
              className={`cinema-reveal__enter${
                revealBeat >= 2 ? ' cinema-reveal__enter--visible' : ''
              }`}
              onClick={handleEnterScreeningNow}
            >
              {CINEMA_REVEAL_COPY.enterLabel} →
            </button>
          </div>
        </div>
      )}

      {/* Stage 1b: Brief cinematic song introduction before audio starts */}
      {stage === 'song-intro' && (
        <div
          className="cinema-song-intro"
          role="status"
          aria-live="polite"
          aria-label="Song introduction"
        >
          <div className="cinema-song-intro__content">
            <div className="cinema-song-intro__rule" aria-hidden="true" />
            <p className="cinema-song-intro__line-one">
              {CINEMA_SONG_INTRO_COPY.lineOne}
            </p>
            <p
              className={`cinema-song-intro__line-two${
                songIntroBeat >= 2 ? ' cinema-song-intro__line-two--visible' : ''
              }`}
            >
              {CINEMA_SONG_INTRO_COPY.lineTwo}
            </p>
            <div className="cinema-song-intro__rule" aria-hidden="true" />

            <div className="cinema-song-intro__actions">
              {audio.status === 'ready' && audio.autoplayBlocked ? (
                <button
                  type="button"
                  className="cinema-play-cta"
                  onClick={handlePlayFromIntro}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="8 5 19 12 8 19 8 5" />
                  </svg>
                  {CINEMA_SONG_INTRO_COPY.playButtonLabel}
                </button>
              ) : (
                prefersReducedMotion && (
                  <button
                    type="button"
                    className="cinema-reveal__enter cinema-reveal__enter--visible"
                    onClick={handleProceedToScreening}
                  >
                    {CINEMA_SONG_INTRO_COPY.continueLabel} →
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Full vintage DDLJ cinema room */}
      {stage === 'screening' && (
        <div className="cinema-room">
          <header className="cinema-marquee">
            <p className="cinema-marquee__tag">{CINEMA_REVEAL_COPY.screeningTag}</p>
            <h1 className="cinema-marquee__title">{CINEMA_REVEAL_COPY.title}</h1>
            <p className="cinema-marquee__subtitle">{CINEMA_REVEAL_COPY.subtitle}</p>
            <div className="cinema-marquee__rule" aria-hidden="true" />
          </header>

          {/* Main 35mm widescreen cinema projection stage */}
          <div className="cinema-screen-shell">
            <div className="cinema-screen-sprockets cinema-screen-sprockets--left" aria-hidden="true" />

            <div className="cinema-screen">
              <div className="cinema-screen__viewport">
                <div key={activeFrame.id} className="cinema-screen__slide">
                  <CinemaArtwork
                    artworkId={activeFrame.id}
                    frame={activeFrame}
                    onImageStatusChange={setHasRealFrameImage}
                  />
                </div>
                <div className="cinema-screen__sheen" aria-hidden="true" />
              </div>

              <div className="cinema-screen__caption-bar">
                <div className="cinema-screen__meta">
                  <span className="cinema-screen__reel-no">
                    Reel {activeFrame.reelNumber} / 0{CINEMA_FRAMES.length}
                  </span>
                  <h2 className="cinema-screen__title">{activeFrame.title}</h2>
                  <p className="cinema-screen__caption">{activeFrame.caption}</p>
                  <p className="cinema-screen__note">
                    {hasRealFrameImage ? activeFrame.photoNote : activeFrame.note}
                  </p>
                </div>

                <div className="cinema-screen__arrows">
                  <button
                    type="button"
                    className="cinema-nav-arrow"
                    onClick={handlePrevFrame}
                    aria-label="Previous cinema frame"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="cinema-nav-arrow"
                    onClick={handleNextFrame}
                    aria-label="Next cinema frame"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="cinema-screen-sprockets cinema-screen-sprockets--right" aria-hidden="true" />
          </div>

          {/* Film-strip frame selector */}
          <div
            className="cinema-strip-selector"
            role="tablist"
            aria-label="Choose a cinema scene"
          >
            {CINEMA_FRAMES.map((frame, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`cinema-strip-tab${
                    isSelected ? ' cinema-strip-tab--active' : ''
                  }`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="cinema-strip-tab__no">{frame.reelNumber}</span>
                  <span className="cinema-strip-tab__label">{frame.label}</span>
                </button>
              );
            })}
          </div>

          {/* Vintage projector soundtrack console */}
          <CinemaAudioPlayer audio={audio} />

          {/* Personal closing message */}
          <section
            className="cinema-letter"
            aria-label="A final note for Tinni"
          >
            <div className="cinema-letter__plaque">
              <p className="cinema-letter__eyebrow">
                {CINEMA_PERSONAL_MESSAGE.eyebrow}
              </p>
              <p className="cinema-letter__body">
                {CINEMA_PERSONAL_MESSAGE.paragraphOne}
              </p>
              <p className="cinema-letter__signoff">
                {CINEMA_PERSONAL_MESSAGE.paragraphTwo}
              </p>
            </div>
          </section>

          {/* Tasteful replay and return navigation */}
          <nav className="cinema-footer-nav" aria-label="Cinema navigation">
            <button
              type="button"
              className="cinema-footer-btn cinema-footer-btn--gold"
              onClick={handleReplayCinema}
            >
              ↺ {CINEMA_PERSONAL_MESSAGE.replayLabel}
            </button>
            <button
              type="button"
              className="cinema-footer-btn"
              onClick={onReturnToFinale}
            >
              ← {CINEMA_PERSONAL_MESSAGE.returnLabel}
            </button>
          </nav>
        </div>
      )}
    </section>
  );
}
