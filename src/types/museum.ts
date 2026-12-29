/**
 * Core scene identifiers and extensible types for
 * "The Museum of Everything You Love".
 *
 * Future parts (Parts 3–5) can add new scene IDs here without
 * rewriting the transition foundation.
 */
export type MuseumSceneId =
  | 'opening'
  | 'invitation'
  | 'grand-hall'
  | 'mussoorie'
  | 'letter'
  | 'finale'
  | 'cinema';

export type TransitionPhase = 'idle' | 'exiting' | 'bloom' | 'entering';

export type ExhibitId =
  | 'rose'
  | 'navy-blue'
  | 'rainy-weather'
  | 'momos'
  | 'cat'
  | 'ferrero-rocher';

export type ExhibitTheme =
  | 'crimson'
  | 'navy'
  | 'rain'
  | 'warm'
  | 'silver'
  | 'gold';

export interface ExhibitItem {
  id: ExhibitId;
  number: string;
  galleryLabel: string;
  title: string;
  subject: string;
  caption: string;
  detailNote: string;
  theme: ExhibitTheme;
  imageSrc: string;
  imageAlt: string;
  accentColor: string;
  lightingTone: string;
}

export interface SecretExhibitConfig {
  number: string;
  galleryLabel: string;
  title: string;
  caption: string;
  revealedTitle: string;
  revealedSubtitle: string;
  enterLabel: string;
}

export interface MemorySectionItem {
  id: 'mountains' | 'moments' | 'memory';
  number: string;
  title: string;
  reflection: string;
  imageSrc: string;
  imageAlt: string;
  moodLabel: string;
}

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
  reservedSubject?: string;
  revealMediaUrl?: string;
}

export interface PersonalLetterConfig {
  salutation: string;
  paragraphs: string[];
  highlightLine?: string;
  closing: string;
  signature: string;
  finalCredit: string;
}

export interface WishItem {
  id: string;
  title: string;
  message: string;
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
    backgroundMusicSrc: string;
    cinemaAudioSrc: string;
  };
}

export type CinemaArtworkId =
  | 'mustard-fields'
  | 'train-station'
  | 'raj-simran-promo'
  | 'park-scene';

export interface CinemaSceneFrame {
  id: CinemaArtworkId;
  reelNumber: string;
  label: string;
  title: string;
  caption: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
  photoNote: string;
  objectPosition?: string;
  imageFit?: 'cover' | 'contain';
}
