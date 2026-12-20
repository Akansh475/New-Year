import type { ReactNode } from 'react';
import './LetterRoom.css';

interface LetterRoomProps {
  children: ReactNode;
}

export function LetterRoom({ children }: LetterRoomProps) {
  return (
    <section className="letter-room" aria-labelledby="letter-room-title">
      <div className="letter-room__spotlight" aria-hidden="true" />
      <div className="letter-room__inner">{children}</div>
    </section>
  );
}
