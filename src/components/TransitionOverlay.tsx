import './TransitionOverlay.css';

export type TransitionVariant = 'silver' | 'doors' | 'mist' | 'starlight' | 'cinema';

interface TransitionOverlayProps {
  active: boolean;
  variant: TransitionVariant;
}

export function TransitionOverlay({ active, variant }: TransitionOverlayProps) {
  return (
    <div
      className={`transition-overlay transition-overlay--${variant}${
        active ? ' transition-overlay--active' : ''
      }`}
      aria-hidden="true"
    >
      <div className="transition-overlay__veil" />
      <div className="transition-overlay__frame-glow" />
    </div>
  );
}
