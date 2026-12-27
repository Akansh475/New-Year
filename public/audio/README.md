# Audio Assets

Place optional local audio files in this directory. The app never autoplays audio before intentional user interaction and gracefully handles missing files with zero console errors.

## 1. Main Museum Soundtrack (`tum_se_hi.mp3`)

- **Current file**: `public/audio/tum_se_hi.mp3` (*Tum Se Hi* — main website background soundtrack)
- **How the website uses it**:
  - Probes the file once via `HEAD` (checking `Content-Type` so SPA fallback HTML never triggers errors).
  - Begins playback at gentle `22%` volume with a smooth `1.4s` fade-in (retrying seamlessly on the first user gesture if browser autoplay policy blocks initial playback).
  - Loops continuously across all museum scenes and never restarts when opening exhibits.
  - Applies smooth mood-aware volume modulation (`1.00×` museum, `1.08×` letter, `1.24×` fireworks, `0.88×` closing screen).
  - Smoothly fades out and pauses via `setSuspended(true)` while inside the Secret DDLJ Cinema, then resumes cleanly when returning to the New Year finale.

## 2. Cat Meow Sound Effect (`meow.mp3` / `meow.wav`)

1. `meow.mp3` — recommended (short, soft 0.4s–0.9s clip, normalized around `-6 dB`)
2. `meow.wav` — fallback format if MP3 is not provided

If neither file is present, the app gracefully synthesizes a gentle meow via the Web Audio API after user interaction (capped softly so it never clashes with the soundtrack).

## 3. Secret Cinema Soundtrack (`tujhe-dekha-to.mp3`) — Optional Licensed Asset

- **Expected path**: `public/audio/tujhe-dekha-to.mp3`
- **Status**: Not bundled (no copyrighted commercial audio files are included in this repository).
- **Licensing reminder**: Only place an authorised, properly licensed copy here. Do not use YouTube-to-MP3 downloads, DRM bypass tools, or streaming-app offline cache files.
- **How the website uses it**:
  - Probed safely via `HEAD` with `Content-Type` validation only when the visitor unlocks and enters the Secret Cinema.
  - Smoothly pauses the main museum soundtrack while inside the cinema room and resumes it upon returning to the New Year finale.
  - Exposes visible Play/Pause, Mute/Unmute, and Volume controls with a graceful unavailable message whenever the file is missing.
