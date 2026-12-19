import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { MemorySectionItem } from '../types/museum';
import './MemorySection.css';

interface MemorySectionProps {
  item: MemorySectionItem;
  reverse?: boolean;
  onFocus?: () => void;
}

export function MemorySection({
  item,
  reverse = false,
  onFocus,
}: MemorySectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.18);
  const [imageError, setImageError] = useState(false);

  return (
    <article
      ref={ref}
      className={`memory-chapter${reverse ? ' memory-chapter--reverse' : ''}${
        isVisible ? ' memory-chapter--visible' : ''
      }`}
      onPointerEnter={onFocus}
      onFocus={onFocus}
    >
      <div className="memory-chapter__media-wrap">
        <div className="memory-chapter__frame">
          {imageError ? (
            <div className="memory-chapter__fallback">{item.title}</div>
          ) : (
            <img
              className="memory-chapter__image"
              src={item.imageSrc}
              alt={item.imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
            />
          )}
          <div className="memory-chapter__glass" aria-hidden="true" />
        </div>
      </div>

      <div className="memory-chapter__text">
        <p className="memory-chapter__eyebrow">
          {item.number} · {item.moodLabel}
        </p>
        <h2 className="memory-chapter__title">{item.title}</h2>
        <p className="memory-chapter__reflection">“{item.reflection}”</p>
      </div>
    </article>
  );
}
