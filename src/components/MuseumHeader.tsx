import { personalisation } from '../config/personalisation';
import './MuseumHeader.css';

interface MuseumHeaderProps {
  children?: React.ReactNode;
}

export function MuseumHeader({ children }: MuseumHeaderProps) {
  return (
    <div className="museum-header">
      <p className="museum-header__eyebrow">
        Private Gallery · {personalisation.editionYear}
      </p>

      <h1 id="museum-hall-title" className="museum-header__title">
        THE COLLECTION
      </h1>

      <p className="museum-header__tagline">Every little thing has a story.</p>

      <p className="museum-header__welcome">
        Welcome, {personalisation.recipient.nickname}. This little museum is
        filled with things that make you, you.
      </p>

      <div className="museum-header__rule" aria-hidden="true" />

      {children}
    </div>
  );
}
