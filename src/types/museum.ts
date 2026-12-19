/**
 * Core scene identifiers and extensible types for
 * "The Museum of Everything You Love".
 *
 * Future parts (Parts 2–5) can add new scene IDs here without
 * rewriting the transition foundation.
 */
export type MuseumSceneId =
  | 'opening'
  | 'invitation'
  | 'entry';
  // Future parts:
  // | 'grand-hall'
  // | 'exhibit-gallery'
  // | 'memory-archive'
  // | 'hidden-surprise'
  // | 'personal-letter'

export type TransitionPhase = 'idle' | 'exiting' | 'bloom' | 'entering';

export interface FriendshipMemory {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface FavouriteItem {
  label: string;
  value: string;
  curatorialNote: string;
}

export interface HiddenSurpriseConfig {
  isEnabled: boolean;
  title: string;
  hint: string;
  message: string;
  revealMediaUrl?: string;
}

export interface PersonalLetterConfig {
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface PersonalisationConfig {
  experienceTitle: string;
  editionYear: string;
  recipient: {
    name: string;
    nickname: string;
  };
  favourites: {
    flower: FavouriteItem;
    colour: FavouriteItem;
    weather: FavouriteItem;
    food: FavouriteItem;
    animal: FavouriteItem;
    chocolate: FavouriteItem;
  };
  hiddenSurprise: HiddenSurpriseConfig;
  friendshipMemories: FriendshipMemory[];
  personalLetter: PersonalLetterConfig;
  assets: {
    meowAudioSources: string[];
  };
}
