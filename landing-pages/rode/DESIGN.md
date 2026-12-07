# Rode design system

Everything lives in [`src/styles/app.css`](src/styles/app.css), in Tailwind's `@theme` block. Sections only use the token names, so a value changed there follows everywhere.

## Colours

| Token | Value | Use |
|---|---|---|
| `bg`, `bg-2` | `#07090D`, `#0A0D13` | Section grounds, in turn |
| `card`, `card-2` | `#11151E`, `#1A202D` | Cards and the areas inside them |
| `fg`, `muted` | `#F2F4F8`, `#939CAF` | Text |
| `accent`, `route` | `#C9F560` | The main action; routes, bars, moving vehicles |
| `hero`, `band` | `#07090D`, `#0F131C` | The opening and the bar; the steps and the closing |
| `ok`, `warn` | `#4ED696`, `#FFAB33` | A vehicle arrived; a stop or an alert |
| `map-*` | | The drawn street map |

## Shapes

- Three radii: `btn`, `card`, `frame`.
- `float`: the one soft shadow that lifts a card.
- `full-screen`: one section per screen under the 4 rem bar, growing only when its content cannot fit.

## Type

Inter Tight, one family. Titles take `display` with `display-xl`, `-l` or `-m`, sized by both the width and the height of the screen.

## Motion

- `.reveal` blocks rise the first time they are on screen, neighbours one after another.
- Chart bars grow, phone alerts drop in, the vehicle cards of the opening appear in turn.
- With `prefers-reduced-motion`, everything is there from the start.

## Rules

- Show the product, not adjectives: a card, a map, a report.
- The accent marks one action at a time.
- Product screens are drawn in code, so they follow the language and the colours.
