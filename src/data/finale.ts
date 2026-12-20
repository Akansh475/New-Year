import { personalisation } from '../config/personalisation';
import type { WishItem } from '../types/museum';

export const LETTER_ROOM_COPY = {
  eyebrow: `Private Study · ${personalisation.editionYear}`,
  lead: "Before this year ends, there's something I want you to read.",
  title: `A little letter for you, ${personalisation.recipient.nickname}.`,
  envelopeHint: 'Tap the silver envelope to open',
  guideLine: 'Take your time with this one.',
  replayLabel: 'Replay Opening',
  continueLabel: 'Continue to 2027 →',
} as const;

export const FINALE_COPY = {
  eyebrow: 'A New Chapter Begins',
  heading: `HAPPY NEW YEAR ${personalisation.editionYear}, ${personalisation.recipient.nickname.toUpperCase()}!`,
  subheading:
    'May 2027 be filled with happiness, unexpected adventures, beautiful memories, and everything your heart is hoping for.',
  catLead: `One last thing, ${personalisation.recipient.nickname}...`,
  catMessage: "Don't forget to smile. The world is a little better with it.",
  endingTop: 'THE END OF THIS LITTLE JOURNEY...',
  endingBottom: '...BUT NEVER THE END OF THE MEMORIES.',
  endingCare: 'Made with care, just for you.',
  endingCredit: personalisation.personalLetter.finalCredit,
  replayLabel: 'Replay from the Beginning',
} as const;

export const FINAL_WISHES: WishItem[] = [
  {
    id: 'happiness',
    title: 'For Happiness',
    message: 'May you always find reasons to smile, even on ordinary days.',
  },
  {
    id: 'dreams',
    title: 'For Dreams',
    message: "May you get closer to everything you've been working towards.",
  },
  {
    id: 'adventures',
    title: 'For Adventures',
    message:
      'May new places, experiences, and opportunities find their way to you.',
  },
  {
    id: 'memories',
    title: 'For Memories',
    message:
      'May the coming year give you moments worth remembering for a lifetime.',
  },
];
