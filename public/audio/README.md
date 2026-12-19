# Audio Assets

Place an optional real cat meow audio recording in this directory so the opening scene uses it instead of the built-in gentle Web Audio fallback synthesizer.

## Supported filenames (checked in order)

1. `meow.mp3` — recommended (short, soft 0.4s–0.9s clip, normalized around -6 dB)
2. `meow.wav` — fallback format if MP3 is not provided

## Notes

- Audio is never autoplayed before user interaction.
- Playback is always controlled by the mute/unmute button in the top corner.
- If neither file is present, the app gracefully synthesizes a soft, subtle meow sound via the Web Audio API after the user clicks the cat.
- Do not use broken external URLs.
