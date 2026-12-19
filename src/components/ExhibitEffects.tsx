import type { ExhibitTheme } from '../types/museum';
import './ExhibitEffects.css';

interface ExhibitEffectsProps {
  theme: ExhibitTheme;
  mode: 'card' | 'detail';
}

/**
 * Renders subtle, compositor-friendly atmospheric overlays tailored to each
 * individual exhibit (floating rose motes, navy light caustics, falling rain
 * streaks, rising momo steam, silver starlight glints, golden foil shimmer).
 */
export function ExhibitEffects({ theme, mode }: ExhibitEffectsProps) {
  return (
    <span
      className={`exhibit-effects exhibit-effects--${theme} exhibit-effects--${mode}`}
      aria-hidden="true"
    >
      {theme === 'crimson' && (
        <>
          <span className="rose-dome-arch" />
          <span className="rose-mote rose-mote--1" />
          <span className="rose-mote rose-mote--2" />
          <span className="rose-mote rose-mote--3" />
          <span className="rose-mote rose-mote--4" />
        </>
      )}

      {theme === 'navy' && (
        <>
          <span className="navy-caustic" />
          <span className="navy-prism-beam" />
        </>
      )}

      {theme === 'rain' && (
        <>
          <span className="rain-streak rain-streak--1" />
          <span className="rain-streak rain-streak--2" />
          <span className="rain-streak rain-streak--3" />
          <span className="rain-streak rain-streak--4" />
          <span className="rain-streak rain-streak--5" />
          <span className="rain-streak rain-streak--6" />
        </>
      )}

      {theme === 'warm' && (
        <>
          <span className="momo-steam momo-steam--1" />
          <span className="momo-steam momo-steam--2" />
          <span className="momo-steam momo-steam--3" />
        </>
      )}

      {theme === 'silver' && (
        <>
          <span className="cat-halo-glint" />
          <svg className="cat-star-spark cat-star-spark--1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
          </svg>
          <svg className="cat-star-spark cat-star-spark--2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
          </svg>
          <svg className="cat-star-spark cat-star-spark--3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
          </svg>
        </>
      )}

      {theme === 'gold' && (
        <>
          <span className="gold-aura" />
          <span className="gold-spark gold-spark--1" />
          <span className="gold-spark gold-spark--2" />
          <span className="gold-spark gold-spark--3" />
          <span className="gold-spark gold-spark--4" />
        </>
      )}
    </span>
  );
}
