# Audio Assets

Place optional local audio files in this directory. The app never autoplays audio before intentional user interaction and gracefully handles missing files with zero console errors.

## 1. Background Soundtrack (`Newyear.mp3`)

- **Current file**: `public/audio/Newyear.mp3` (calm piano soundtrack)
- **Recommended mood**: Soft solo piano with gentle ambient warmth, peaceful and nostalgic, no vocals, no sudden orchestral build-up.
- **Recommended technical format**: MP3 (128–192 kbps, stereo, ~2–4 minutes loopable, normalized gently around `-14 LUFS`).
- **Licensing reminder**: Use only royalty-free, CC0, or original music that you have permission to include (for example, verified instrumental piano tracks from Pixabay Music or your own recording). Do not add copyrighted commercial songs.
- **How the website uses it**:
  - Probes the file once via `HEAD` (checking `Content-Type` so SPA fallback HTML never triggers errors).
  - Begins playback only after the visitor's first intentional click (tapping the opening cat, entering the museum, or pressing Play).
  - Defaults to `26%` volume with smooth `1.4s` fade-in and `0.55s` fade-out transitions.
  - Persists play/pause and volume across every scene and never restarts when opening exhibits.
  - Applies smooth mood-aware volume modulation (`1.00×` museum, `1.08×` letter, `1.24×` fireworks, `0.88×` closing screen).
  - Respects the global Mute/Unmute button and never interferes with the cat meow sound effect.

## 2. Cat Meow Sound Effect (`meow.mp3` / `meow.wav`)

1. `meow.mp3` — recommended (short, soft 0.4s–0.9s clip, normalized around `-6 dB`)
2. `meow.wav` — fallback format if MP3 is not provided

If neither file is present, the app gracefully synthesizes a gentle meow via the Web Audio API after user interaction (capped softly so it never clashes with the soundtrack).
