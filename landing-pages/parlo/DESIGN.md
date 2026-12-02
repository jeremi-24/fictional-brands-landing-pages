# Parlo design system: Cream and petrol

Everything lives in [`src/styles/app.css`](src/styles/app.css), in Tailwind's `@theme` block: change a value there and the whole page follows.

## Colours

| Token | Value | Use |
|---|---|---|
| `cream` | `#DDD2BF` | The page, under a faint grid |
| `paper` | `#FBF8F2` | Cards and fields |
| `night` | `#14262B` | Text, dark cards, the trust band, the footer |
| `teal` | `#2F5A5E` | Secondary accents, states, the 1,000-calls card |
| `petrol` | `#1F4A5A` | The deep end of every gradient |
| `signal` | `#E8743B` | What is live: voices, the main buttons, badges |
| `signal-deep` | `#B9501B` | The signal on cream, where large text needs contrast |
| `peach`, `sand`, `mist` | | The painted halo behind the frames |
| `alert` | `#E5484D` | The hang-up button of a call |

## Shapes and rhythm

| Utility | Use |
|---|---|
| `wrap` | The one width and side margin of the page (80 rem; 20, 32 and 56 px) |
| `rounded-[28px]` | Cards and frames; `40px` for the night bands |
| `rounded-[14px]` | Call banners, square-ish like a phone's |
| `bg-halo` | The painted ground: peach, sand, mist and petrol with a fine grain |
| `bg-grid` | The faint grid of the page, in cells of 56 px |

## Type

Manrope, one family. Titles are semibold with tight tracking (`-0.04em`), body text medium; the hover on the bar's links grows the weight smoothly.

## Motion

- `useProgress` (in `src/components/progress.ts`) writes how far a section has scrolled into its `--p`, once a frame at most; nothing re-renders.
- The styles read it: `reveal-word` lights a sentence word by word, `drift` moves a card by `--k` pixels across the screen, `rise-in` brings items in turn.
- Only `transform` and `opacity` move. With `prefers-reduced-motion`, everything stays at its end.

## Rules

- The opening holds one changing question, one answer, two actions and the picture with the brief.
- One idea per section; the product is shown, not described.
- No text over the photographs of people.
- Signal orange only for what is alive: a voice, a call, the main action.
