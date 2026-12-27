import type { PersonalisationConfig } from '../types/museum';

/**
 * Central personalisation configuration for all five parts of
 * "The Museum of Everything You Love".
 *
 * All personal details live here so future parts can consume them
 * without scattering hardcoded values across components.
 */
export const personalisation: PersonalisationConfig = {
  experienceTitle: 'The Museum of Everything You Love',
  editionYear: '2027',

  recipient: {
    name: 'Shrishti',
    nickname: 'Tinni',
  },

  favourites: {
    flower: {
      label: 'Favourite Flower',
      value: 'Rose',
      curatorialNote:
        'Some things have a quiet way of making everything around them more beautiful.',
    },
    colour: {
      label: 'Favourite Colour',
      value: 'Navy Blue',
      curatorialNote:
        "Some colours don't just catch the eye. They create a feeling.",
    },
    weather: {
      label: 'Favourite Weather',
      value: 'Rainy',
      curatorialNote:
        "Maybe there's something beautiful about the world slowing down when it rains.",
    },
    food: {
      label: 'Favourite Food',
      value: 'Momos',
      curatorialNote: 'Some happiness comes wrapped in little bites.',
    },
    animal: {
      label: 'Favourite Animal',
      value: 'Cat',
      curatorialNote:
        'Independent, adorable, mysterious... and impossible not to love.',
    },
    chocolate: {
      label: 'Favourite Chocolate',
      value: 'Ferrero Rocher',
      curatorialNote:
        'Because every beautiful collection deserves a little sweetness.',
    },
  },

  hiddenSurprise: {
    isEnabled: true,
    title: 'A Place We Reached Together',
    hint: 'Some memories deserve a room of their own.',
    message:
      'Some places become special because of the people we experience them with.',
    reservedSubject: 'First trip to Mussoorie together',
  },

  // Reserved for Part 4 — no invented memories or dates.
  friendshipMemories: [],

  /**
   * Central keepsake letter content & finale credits.
   * Edit salutation, paragraphs, highlightLine, closing, signature, or
   * finalCredit here — changes update both the Letter Room and Closing Screen.
   * Empty `closing` or `signature` values are cleanly omitted from the letter.
   */
  personalLetter: {
    salutation: 'So, finally, the year comes to an end.',
    paragraphs: [
      "This year, we fought, sorted things out, travelled, made memories and honestly, when I look back, I feel really blessed that despite everything, we are still together. For me, that's a win in itself, and I couldn't have asked for anything more.",
      "You know how unlucky and difficult this year has been for me, and there were moments when things didn't really go as planned. But even then, at the end of it all, I am happy.",
      "I don't know if you realise this, but I've grown in so many little ways because of you. I've become better at expressing myself, my movie knowledge has definitely improved 😂, and most importantly, I've learned a lot about myself and grown as a person. And I'm genuinely thankful for that.",
      "I know we aren't perfect, and we might have our differences, fights and misunderstandings, but I really hope we never stop figuring things out together.",
      "I usually don't make New Year wishes, but this time I genuinely want something. I want us to stay together, grow together, succeed together, travel to more places, make more memories, and most importantly, keep enjoying all these little moments together.",
    ],
    highlightLine: 'Happy New Year, Shrishti!',
    closing: '',
    signature: '',
    finalCredit: '— Akansh',
  },

  assets: {
    // Local asset placeholders stored under /public/audio/
    meowAudioSources: ['/audio/meow.mp3', '/audio/meow.wav'],
    backgroundMusicSrc: '/audio/tum_se_hi.mp3',
    // Optional licensed audio file for the secret cinema room
    cinemaAudioSrc: '/audio/tujhe-dekha-to.mp3',
  },
};
