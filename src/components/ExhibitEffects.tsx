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
    />
  );
}
