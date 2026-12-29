# Secret DDLJ Cinema — Image Assets

Place the four `.webp` DDLJ photographs in this directory:

1. **`mustard-fields.webp`** — Reel 01 (*Golden Fields at Dusk*, main hero image)
2. **`train-station.webp`** — Reel 02 (*The Iconic Train Moment*)
3. **`raj-simran-promo.webp`** — Reel 03 (*Raj & Simran*, featured gallery image)
4. **`park-scene.webp`** — Reel 04 (*Park Scene*, cinematic gallery image)

The cinema room probes each file via `HEAD` (validating `Content-Type: image/*`), applies restrained golden-cinema vignette framing and face-safe `object-position` crops, and falls back gracefully without broken icons or console errors if a file is missing.

Do **not** download or scrape copyrighted movie stills without authorisation (licensing inquiries: `digitallicensing@yashrajfilms.com`).
