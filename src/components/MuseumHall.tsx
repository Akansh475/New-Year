import type { ReactNode } from 'react';
import './MuseumHall.css';

interface MuseumHallProps {
  children: ReactNode;
  architecture?: ReactNode;
  footer?: ReactNode;
  dimmed?: boolean;
}

/**
 * Architectural container for the Grand Museum interior.
 * Composes background depth layers, interactive exhibit wings, and return controls.
 */
export function MuseumHall({
  children,
  architecture,
  footer,
  dimmed = false,
}: MuseumHallProps) {
  return (
    <section
      className={`museum-hall${dimmed ? ' museum-hall--dimmed' : ''}`}
      aria-labelledby="museum-hall-title"
    >
      {architecture}

      <div className="museum-hall__inner">{children}</div>

      {footer && <footer className="museum-hall__footer">{footer}</footer>}
    </section>
  );
}
