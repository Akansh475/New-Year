import { useState, type CSSProperties } from 'react';
import type { ExhibitItem } from '../types/museum';
import { ExhibitEffects } from './ExhibitEffects';
import './ExhibitCard.css';

interface ExhibitCardProps {
  exhibit: ExhibitItem;
  explored: boolean;
  index: number;
  onOpen: () => void;
  onHover?: (isHovered: boolean) => void;
}

export function ExhibitCard({
  exhibit,
  explored,
  index,
  onOpen,
  onHover,
}: ExhibitCardProps) {
  const [imageError, setImageError] = useState(false);

  const style = {
    '--exhibit-accent': exhibit.accentColor,
    '--exhibit-light': exhibit.lightingTone,
    '--enter-delay': `${120 + index * 85}ms`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`exhibit-card exhibit-card--${exhibit.theme}`}
      style={style}
      onClick={onOpen}
      onPointerEnter={() => onHover?.(true)}
      onPointerLeave={() => onHover?.(false)}
      onFocus={() => onHover?.(true)}
      onBlur={() => onHover?.(false)}
      aria-label={`Open Exhibit ${exhibit.number}: ${exhibit.title} (${exhibit.subject})${
        explored ? ', explored' : ''
      }`}
    >
      <span className="exhibit-card__fixture" aria-hidden="true">
        <span className="exhibit-card__lamp" />
      </span>

      <span className="exhibit-card__vitrine">
        <span className="exhibit-card__spotlight" aria-hidden="true" />

        <span className="exhibit-card__media">
          {imageError ? (
            <span className="exhibit-card__fallback" aria-hidden="true">
              {exhibit.subject}
            </span>
          ) : (
            <img
              className="exhibit-card__image"
              src={exhibit.imageSrc}
              alt={exhibit.imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
            />
          )}
        </span>

        <ExhibitEffects theme={exhibit.theme} mode="card" />

        <span className="exhibit-card__glass" aria-hidden="true" />

        <span className="exhibit-card__top-meta">
          <span className="exhibit-card__number">No. {exhibit.number}</span>
          {explored && (
            <span className="exhibit-card__visited">
              <span className="exhibit-card__visited-dot" aria-hidden="true" />
              Explored
            </span>
          )}
        </span>
      </span>

      <span className="exhibit-card__pedestal">
        <span className="exhibit-card__gallery">{exhibit.galleryLabel}</span>
        <span className="exhibit-card__title-row">
          <span className="exhibit-card__title">{exhibit.title}</span>
        </span>
        <span className="exhibit-card__plaque">
          <span className="exhibit-card__subject">
            <span className="exhibit-card__subject-dot" aria-hidden="true" />
            {exhibit.subject}
          </span>
          <span className="exhibit-card__open-hint" aria-hidden="true">
            View →
          </span>
        </span>
      </span>

      <span className="exhibit-card__reflection" aria-hidden="true" />
    </button>
  );
}
