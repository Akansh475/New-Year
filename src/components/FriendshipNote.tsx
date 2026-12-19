import type { ReactNode } from 'react';
import { MUSSOORIE_CONTENT } from '../data/mussoorie';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './FriendshipNote.css';

interface FriendshipNoteProps {
  children?: ReactNode;
}

export function FriendshipNote({ children }: FriendshipNoteProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.22);

  return (
    <section
      ref={ref}
      className={`friendship-note${isVisible ? ' friendship-note--visible' : ''}`}
      aria-label="Personal friendship reflection"
    >
      <p className="friendship-note__eyebrow">
        {MUSSOORIE_CONTENT.friendshipMessageEyebrow}
      </p>
      <div className="friendship-note__rule" aria-hidden="true" />
      <p className="friendship-note__text">
        “{MUSSOORIE_CONTENT.friendshipMessage}”
      </p>
      {children && <div className="friendship-note__footer">{children}</div>}
    </section>
  );
}
