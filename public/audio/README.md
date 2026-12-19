# Audio Assets

Place optional local audio files in this directory. The app never autoplays audio before user interaction and gracefully handles missing files with zero console errors.

## 1. Background Soundtrack (Part 3)

- **Expected filename**: `background-music.mp3`
- **Recommended style**: Soft solo piano, subtle ambient pad, calm nostalgic instrumental texture (no vocals, no dramatic orchestral build-up).
- **Recommended source**: Use a royalty-free or original instrumental track only (do not use copyrighted commercial songs).
- **Behavior**:
  - Playback begins only after the visitor's first intentional interaction (for example, tapping the cat in Part 1 or pressing Play in the music control).
  - Defaults to a low, gentle volume (`26%`) with smooth fade-in and fade-out transitions.
  - Preserves play/pause and volume preferences across scenes and never restarts when opening exhibits.
  - Respects the global Mute/Unmute control and never interferes with the cat meow sound effect.
  - If `background-music.mp3` is not present, the player fails silently and gracefully displays an unobtrusive unavailable note when expanded.

## 2. Cat Meow Sound Effect (Part 1 & Guide)

1. `meow.mp3` — recommended (short, soft 0.4s–0.9s clip, normalized around -6 dB)
2. `meow.wav` — fallback format if MP3 is not provided

If neither meow file is present, the app gracefully synthesizes a gentle meow via the Web Audio API after user interaction.
