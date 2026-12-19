import { personalisation } from '../config/personalisation';
import type { MemorySectionItem } from '../types/museum';

/**
 * Curated content for Part 3: The Mussoorie Memory Room.
 * Uses poetic reflections rather than invented events, dates, or conversations.
 */
export const MUSSOORIE_CONTENT = {
  eyebrow: 'Exhibit 07 · Private Memory Room',
  heading: 'Mussoorie — Our First Little Adventure',
  supportingText:
    'Of all the places in the world, this one will always have a special place in my memories. Not just because of the mountains, but because we experienced them together.',
  heroImageSrc: '/images/mussoorie/hero.jpg',
  heroImageAlt:
    'Misty Himalayan mountain ridges near Mussoorie at twilight beneath a deep midnight navy sky with a faint warm horizon glow',
  friendshipMessageEyebrow: 'A Quiet Note',
  friendshipMessage:
    "Maybe one day we'll visit many more places. Maybe some plans will happen, and some won't. But I'm genuinely glad that Mussoorie became one of the places we got to experience together.",
  nextButtonLabel: "There's one more thing for you...",
  returnButtonLabel: '← Back to the Collection',
} as const;

export const MUSSOORIE_MEMORY_SECTIONS: MemorySectionItem[] = [
  {
    id: 'mountains',
    number: 'I',
    moodLabel: 'Horizon & Mist',
    title: 'The Mountains',
    reflection: 'Some views stay with us long after we leave the place.',
    imageSrc: '/images/mussoorie/mountains.jpg',
    imageAlt:
      'Layered Himalayan peaks rising above drifting valley clouds and forested ridges near Mussoorie',
  },
  {
    id: 'moments',
    number: 'II',
    moodLabel: 'Quiet Roads',
    title: 'The Moments',
    reflection:
      'Not every beautiful memory needs a perfect photograph. Sometimes, simply being there is enough.',
    imageSrc: '/images/mussoorie/moments.jpg',
    imageAlt:
      'A misty winding mountain road bordered by tall deodar pine trees after a gentle evening drizzle in Mussoorie',
  },
  {
    id: 'memory',
    number: 'III',
    moodLabel: 'Looking Back',
    title: 'The Memory',
    reflection:
      "Years from now, when we think about the places we've been, I hope this one still brings a smile.",
    imageSrc: '/images/mussoorie/memory.jpg',
    imageAlt:
      'A peaceful Mussoorie valley filled with low silver clouds under a warm golden dusk horizon fading into midnight navy',
  },
];

export const MUSSOORIE_GUIDE_MESSAGES = [
  'I think this one is special.',
  'Some memories deserve their own little room.',
  `Take your time, ${personalisation.recipient.nickname}.`,
] as const;
