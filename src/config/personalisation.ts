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
   * Note: `signature` and `finalCredit` intentionally preserve the exact names
   * supplied in the Part 4 specification.
   */
  personalLetter: {
    salutation: 'Dear Tinni,',
    paragraphs: [
      'As this year comes to an end, I wanted to make something a little different for you. Not just another New Year message that gets read and forgotten, but something you can look back at someday.',
      "I don't know how many memories we'll make in the years ahead, or how many places we'll get to explore. But I'm genuinely glad that Mussoorie became one of the places we experienced together. Some places are beautiful on their own, but the people we share them with make them even more special.",
      'I hope you never lose the little things that make you who you are. Your favourite things, your way of looking at the world, and all those small details that make you, you.',
      'Thank you for being a part of my journey. I hope the coming year brings you countless reasons to smile, new opportunities, beautiful experiences, and the courage to achieve everything you wish for.',
      'And hopefully, somewhere in the future, there will be many more places for us to explore.',
    ],
    highlightLine: 'Happy New Year 2027, Tinni!',
    closing: 'Stay happy, keep smiling, and never stop being yourself.',
    signature: '— Yuvraj',
    finalCredit: '— Akansh',
  },

  assets: {
    // Local asset placeholders stored under /public/audio/
    meowAudioSources: ['/audio/meow.mp3', '/audio/meow.wav'],
    backgroundMusicSrc: '/audio/background-music.mp3',
  },
};
