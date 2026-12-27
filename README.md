# The Museum of Everything You Love

A private, frontend-only New Year 2027 digital museum experience built with **React**, **TypeScript**, and **Vite**.

Designed in a cohesive midnight-navy (`#071426` / `#0D1D35`) and brushed-silver (`#C5CEDA`) architectural aesthetic using **Cormorant Garamond**, **Caveat**, and **Inter**.

## Experience Flow

1. **Opening Scene**: Spotlight sanctuary with an interactive silver cat (blinking, tail sway, jump, sparkle burst, and optional meow).
2. **Museum Invitation**: Symmetrical neoclassical facade with fluted columns, fanlight transom, and 3D swinging double doors.
3. **The Grand Museum & Collection**: Crystal chandelier, dark marble perspective floor, glass vitrine displays, cat guide, exploration progress (`0/6`), and six favourite exhibits:
   - **01 · The Rose** (Flower)
   - **02 · A Shade of You** (Navy Blue)
   - **03 · The Rainy Days** (Rainy Weather)
   - **04 · The Little Happiness** (Momos)
   - **05 · The Curious Little One** (Cat)
   - **06 · A Little Golden Sweetness** (Ferrero Rocher)
4. **The Hidden Seventh Exhibit — Mussoorie**: Cinematic padlock unlock revealing a misty Himalayan memory room with drifting clouds, gentle drizzle, typewriter intro, three scroll-reveal reflections (*The Mountains*, *The Moments*, *The Memory*), and a friendship note.
5. **The Letter & New Year 2027 Finale**: Interactive 3D midnight-navy envelope opening to a cotton-textured keepsake letter with reading progress, restrained silver fireworks over a twinkling city skyline, four editorial wishes, a final cat moment, and a closing keepsake screen with full replay.

## Running Locally

```sh
npm install
npm run dev
```

## Production Check & Build

```sh
npm run typecheck
npm run build
npm run preview
```

## Personalisation & Optional Audio

- **All personal text, favourites, letter copy, signature, and credits**: Edit [src/config/personalisation.ts](src/config/personalisation.ts).
- **Background soundtrack**: Main museum soundtrack at [public/audio/tum_se_hi.mp3](public/audio/tum_se_hi.mp3) (*Tum Se Hi*, gentle looping playback that suspends automatically inside the secret cinema).
- **Secret cinema soundtrack**: Optional licensed asset at `public/audio/tujhe-dekha-to.mp3` (*Tujhe Dekha To*, used exclusively inside the Secret DDLJ Cinema; graceful unavailable state when absent).
- **Optional cat meow**: Place a short recording at `public/audio/meow.mp3` (or `public/audio/meow.wav`). Without it, a soft Web Audio fallback plays after user interaction.
- See [public/audio/README.md](public/audio/README.md) for full licensing and format details.

## Accessibility & Performance

- Respects `prefers-reduced-motion` across CSS and canvas animations.
- Pauses canvas particle and fireworks loops automatically when the browser tab is hidden.
- Semantic HTML landmarks, keyboard navigation (including `ArrowLeft`/`ArrowRight` in exhibit detail dialogs and `Escape` to close modals), high-contrast `:focus-visible` outlines, and zero horizontal overflow across desktop, tablet, and mobile viewports.
