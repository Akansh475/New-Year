import type { PersonalisationConfig } from '../types/museum';

/**
 * Central personalisation configuration for all five parts of
 * "The Museum of Everything You Love".
 *
 * Replace the bracketed placeholder strings with real details whenever ready.
 * No personal details have been invented here.
 */
export const personalisation: PersonalisationConfig = {
  experienceTitle: 'The Museum of Everything You Love',
  editionYear: '2027',

  recipient: {
    name: '[RECIPIENT_NAME]',
    nickname: '[RECIPIENT_NICKNAME]',
  },

  favourites: {
    flower: {
      label: 'Favourite Flower',
      value: '[FAVOURITE_FLOWER]',
      curatorialNote: '[CURATORIAL_NOTE_FLOWER]',
    },
    colour: {
      label: 'Favourite Colour',
      value: '[FAVOURITE_COLOUR]',
      curatorialNote: '[CURATORIAL_NOTE_COLOUR]',
    },
    weather: {
      label: 'Favourite Weather',
      value: '[FAVOURITE_WEATHER]',
      curatorialNote: '[CURATORIAL_NOTE_WEATHER]',
    },
    food: {
      label: 'Favourite Food',
      value: '[FAVOURITE_FOOD]',
      curatorialNote: '[CURATORIAL_NOTE_FOOD]',
    },
    animal: {
      label: 'Favourite Animal',
      value: '[FAVOURITE_ANIMAL]',
      curatorialNote: '[CURATORIAL_NOTE_ANIMAL]',
    },
    chocolate: {
      label: 'Favourite Chocolate',
      value: '[FAVOURITE_CHOCOLATE]',
      curatorialNote: '[CURATORIAL_NOTE_CHOCOLATE]',
    },
  },

  hiddenSurprise: {
    isEnabled: false,
    title: '[HIDDEN_SURPRISE_TITLE]',
    hint: '[HIDDEN_SURPRISE_HINT]',
    message: '[HIDDEN_SURPRISE_MESSAGE]',
  },

  friendshipMemories: [
    {
      id: 'memory-01',
      dateLabel: '[MEMORY_01_DATE]',
      title: '[MEMORY_01_TITLE]',
      description: '[MEMORY_01_DESCRIPTION]',
    },
    {
      id: 'memory-02',
      dateLabel: '[MEMORY_02_DATE]',
      title: '[MEMORY_02_TITLE]',
      description: '[MEMORY_02_DESCRIPTION]',
    },
  ],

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
