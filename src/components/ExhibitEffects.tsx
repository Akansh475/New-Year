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
    </span>
  );
}
