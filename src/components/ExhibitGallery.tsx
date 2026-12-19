import type { ExhibitId, ExhibitItem } from '../types/museum';
import { ExhibitCard } from './ExhibitCard';
import './ExhibitGallery.css';

interface ExhibitGalleryProps {
  exhibits: ExhibitItem[];
  exploredIds: Set<ExhibitId>;
  onSelectExhibit: (exhibit: ExhibitItem) => void;
  onHoverExhibit?: (exhibit: ExhibitItem | null) => void;
}

export function ExhibitGallery({
  exhibits,
  exploredIds,
  onSelectExhibit,
  onHoverExhibit,
}: ExhibitGalleryProps) {
  return (
    <ul
      className="exhibit-gallery"
      role="list"
      aria-label="Favourite exhibits collection"
    >
      {exhibits.map((exhibit, index) => (
        <li key={exhibit.id} className="exhibit-gallery__item">
          <ExhibitCard
            exhibit={exhibit}
            explored={exploredIds.has(exhibit.id)}
            index={index}
            onOpen={() => onSelectExhibit(exhibit)}
            onHover={(isHovered) =>
              onHoverExhibit?.(isHovered ? exhibit : null)
            }
          />
        </li>
      ))}
    </ul>
  );
}
