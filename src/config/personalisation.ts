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
    isEnabled: false,
    title: 'A Memory Yet to Be Unlocked',
    hint: 'Some memories deserve a room of their own.',
    message: 'This exhibit is being kept a secret for now...',
    // Reserved strictly for Part 3 — do not display in Part 2 UI.
    reservedSubject: 'First trip to Mussoorie together',
  },

  // Reserved for Part 4 — no invented memories or dates.
  friendshipMemories: [],

  // Reserved for Part 4 / Part 5.
  personalLetter: {
    salutation: '[LETTER_SALUTATION]',
    paragraphs: ['[LETTER_PARAGRAPH_01]', '[LETTER_PARAGRAPH_02]'],
    closing: '[LETTER_CLOSING]',
    signature: '[SENDER_NAME]',
  },

  assets: {
    // Local asset placeholders stored under /public/audio/
    meowAudioSources: ['/audio/meow.mp3', '/audio/meow.wav'],
  },
};
