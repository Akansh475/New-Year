import type { ReactNode } from 'react';
import './MussoorieRoom.css';

interface MussoorieRoomProps {
  children: ReactNode;
  atmosphere?: ReactNode;
}

export function MussoorieRoom({ children, atmosphere }: MussoorieRoomProps) {
  return (
    <section
      className="mussoorie-room"
      aria-labelledby="mussoorie-room-title"
    >
      {atmosphere}
      <div className="mussoorie-room__content">{children}</div>
    </section>
  );
}
