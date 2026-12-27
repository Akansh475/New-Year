import { personalisation } from '../config/personalisation';
import type { CinemaSceneFrame } from '../types/museum';

/**
 * Secret cinema configuration and copy.
 * Note: spoiler-free text is separated from the revealed DDLJ content so the
 * movie title is never displayed before the visitor enters the correct code.
 */
export const SECRET_CINEMA_CODE = '07';

export const SECRET_ENTRANCE_COPY = {
  catSpeech: "Wait... I think there's one more little secret here.",
  eyebrow: 'Beyond the Final Gallery',
  doorTitle: 'A Hidden Door',
  doorHint: 'Knock on the golden door',
  doorAriaLabel: 'Open the hidden golden door to enter the secret code',
} as const;

export const NUMBER_LOCK_COPY = {
  eyebrow: 'Private Door Lock',
  lead: 'One last little question...',
  question: "What's your favourite number?",
  helper: 'Enter two digits',
  wrongMessages: [
    "Hmm... that's not quite it. Think of your favourite number!",
    "Almost! Try again — you know this number by heart.",
    "Nope, not that one! Hint: keep the first digit quiet and soft.",
  ],
  incompleteMessage: 'Enter two digits before unlocking!',
  unlockSuccess: 'Click... the golden door opens.',
  confirmLabel: 'Unlock',
  deleteLabel: 'Delete digit',
  closeLabel: 'Maybe later',
} as const;

export const CINEMA_REVEAL_COPY = {
  prologue: 'Some stories never get old...',
  title: 'DILWALE DULHANIA LE JAYENGE',
  subtitle: 'A little world of a movie you love.',
  enterLabel: 'Enter the Screening',
  screeningTag: 'Private Screening · Show No. 07',
} as const;

export const CINEMA_FRAMES: CinemaSceneFrame[] = [
  {
    id: 'mustard-fields',
    reelNumber: '01',
    label: 'Mustard Fields',
    title: 'Golden Fields at Dusk',
    caption:
      'Endless waves of yellow under a warm amber sky — the image everyone remembers the second the song begins.',
    note: 'Original artistic illustration inspired by classic Punjabi mustard fields.',
  },
  {
    id: 'train-station',
    reelNumber: '02',
    label: 'The Station',
    title: 'Platform Before Twilight',
    caption:
      'Lantern light, iron arches, and the quiet rush of a departing evening train — timeless cinema in a single frame.',
    note: 'Original artistic illustration inspired by vintage railway station scenes.',
  },
  {
    id: 'poster-tribute',
    reelNumber: '03',
    label: 'Premiere Tribute',
    title: 'A Classic Worth Rewatching',
    caption:
      'Reserved exclusively for Tinni — one private screening of a story that never loses its warmth, no matter how many times you watch it.',
    note: 'Original vintage-cinema poster tribute created without copyrighted imagery.',
  },
  {
    id: 'alpine-meadow',
    reelNumber: '04',
    label: 'Evening Valleys',
    title: 'Stars Above the Hills',
    caption:
      'Calm mountain silhouettes, glowing cabin lights, and that unmistakable feeling of a story unfolding across miles.',
    note: 'Original artistic illustration inspired by golden-hour valley landscapes.',
  },
];

export const CINEMA_SOUNDTRACK_COPY = {
  title: 'Tujhe Dekha To',
  subtitle: 'From Dilwale Dulhania Le Jayenge',
  missingTitle: 'Soundtrack Ready When You Are',
  missingDetail:
    'No licensed audio file is bundled yet. Add an authorised copy to public/audio/tujhe-dekha-to.mp3 to play it here automatically.',
  autoplayBlocked: 'Press play to start the soundtrack.',
} as const;

export const CINEMA_PERSONAL_MESSAGE = {
  eyebrow: 'Before the Credits Roll',
  paragraphOne:
    'Every museum needs one last surprise. And this one had to be something you absolutely love.',
  paragraphTwo: `Happy New Year, ${personalisation.recipient.nickname}! ❤️`,
  replayLabel: 'Replay Secret Cinema',
  returnLabel: 'Return to New Year Finale',
} as const;
