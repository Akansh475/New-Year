import { FINAL_WISHES } from '../data/finale';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { WishItem } from '../types/museum';
import './FinalWishes.css';

function WishMoment({ wish }: { wish: WishItem }) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.22);

  return (
    <article
      ref={ref}
      className={`wish-moment${isVisible ? ' wish-moment--visible' : ''}`}
    >
      <svg
        className="wish-moment__star"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
      </svg>
      <h2 className="wish-moment__title">{wish.title}</h2>
      <div className="wish-moment__rule" aria-hidden="true" />
      <p className="wish-moment__message">“{wish.message}”</p>
    </article>
  );
}

export function FinalWishes() {
  return (
    <section className="final-wishes" aria-label="New Year wishes for Tinni">
      {FINAL_WISHES.map((wish) => (
        <WishMoment key={wish.id} wish={wish} />
      ))}
    </section>
  );
}
