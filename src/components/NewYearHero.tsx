import { FINALE_COPY } from '../data/finale';
import './NewYearHero.css';

export function NewYearHero() {
  return (
    <header className="newyear-hero">
      <p className="newyear-hero__eyebrow">{FINALE_COPY.eyebrow}</p>

      <h1 id="finale-title" className="newyear-hero__title">
        {FINALE_COPY.heading}
      </h1>

      <div className="newyear-hero__rule" aria-hidden="true" />

      <p className="newyear-hero__sub">{FINALE_COPY.subheading}</p>

      <div className="newyear-hero__cue" aria-hidden="true">
        <span>Scroll for four wishes</span>
        <span className="newyear-hero__cue-line" />
      </div>
    </header>
  );
}
