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
      'Endless waves of yellow under a warm sky — the iconic embrace everyone remembers the second the song begins.',
    note: 'Place public/images/ddlj/mustard-fields.webp to display this photograph.',
    imageSrc: '/images/ddlj/mustard-fields.webp',
    imageAlt:
      'Raj and Simran (Shah Rukh Khan and Kajol) embracing in the iconic golden mustard fields from Dilwale Dulhania Le Jayenge',
    photoNote: 'Dilwale Dulhania Le Jayenge · Mustard Fields',
    objectPosition: 'center center',
    imageFit: 'contain',
  },
  {
    id: 'train-station',
    reelNumber: '02',
    label: 'Train Station',
    title: 'The Iconic Train Moment',
    caption:
      'One moving train, one outstretched hand, and a single moment that became cinema history forever.',
    note: 'Place public/images/ddlj/train-station.webp to display this photograph.',
    imageSrc: '/images/ddlj/train-station.webp',
    imageAlt:
      'Simran running alongside the departing train reaching toward Raj leaning out of the carriage door in Dilwale Dulhania Le Jayenge',
    photoNote: 'Dilwale Dulhania Le Jayenge · The Train Station',
    objectPosition: 'center 38%',
    imageFit: 'cover',
  },
  {
    id: 'raj-simran-promo',
    reelNumber: '03',
    label: 'Raj & Simran',
    title: 'Two Unforgettable Characters',
    caption:
      'Reserved exclusively for Tinni — a favourite duo, a mandolin, and a story that never loses its warmth.',
    note: 'Place public/images/ddlj/raj-simran-promo.webp to display this photograph.',
    imageSrc: '/images/ddlj/raj-simran-promo.webp',
    imageAlt:
      'Kajol seated with a book and Shah Rukh Khan back-to-back holding a mandolin as Simran and Raj in Dilwale Dulhania Le Jayenge',
    photoNote: 'Dilwale Dulhania Le Jayenge · Raj & Simran',
    objectPosition: 'center top',
    imageFit: 'cover',
  },
  {
    id: 'park-scene',
    reelNumber: '04',
    label: 'Park Scene',
    title: 'A Quiet Classic Frame',
    caption:
      'Easy humour, bright park lawns, and that nostalgic warmth that turns a favourite film into comfort.',
    note: 'Place public/images/ddlj/park-scene.webp to display this photograph.',
    imageSrc: '/images/ddlj/park-scene.webp',
    imageAlt:
      'Raj and Simran (Shah Rukh Khan and Kajol) holding hands and talking across a sunlit green park in Dilwale Dulhania Le Jayenge',
    photoNote: 'Dilwale Dulhania Le Jayenge · Park Scene',
    objectPosition: 'center 44%',
    imageFit: 'cover',
  },
];

export const CINEMA_SONG_INTRO_COPY = {
  lineOne: 'And now, a little surprise…',
  lineTwo: 'Presenting the iconic song from your favourite movie. Enjoy!',
  playButtonLabel: 'Play the song',
  continueLabel: 'Continue to Screening',
} as const;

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
  paragraphTwo: `Happy New Year, ${personalisation.recipient.nickname}!`,
  replayLabel: 'Replay Secret Cinema',
  returnLabel: 'Return to New Year Finale',
} as const;
