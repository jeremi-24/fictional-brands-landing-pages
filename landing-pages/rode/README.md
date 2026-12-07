# Rode — Landing Page

GPS tracking for a company's trucks, vans and motorbikes, run from a single desk. A landing page for a product that does not exist.

Built with **React 19, TypeScript, Vite and Tailwind CSS 4**. No animation library: each block comes in the first time it is on screen, with one observer and a few CSS rules.

**Live: [rode-five.vercel.app](https://rode-five.vercel.app)**

[![Rode landing page](../../previews/rode.jpg)](https://rode-five.vercel.app)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Command | Description |
|---|---|
| `npm run build` | Typecheck and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Check texts, pictures and icons (Node.js 22.6+) |

## Features

- An opening on a depot seen from above, with a card per vehicle: its state, two facts and its fuel level.
- Live tracking to try: type a vehicle number (`RD-204`, `RD-117`, `RD-388`) and see its position, speed and trip of the day on a drawn map. The data is made up and nothing is sent.
- Three kinds of fleets, four features, a control desk (the monthly report on a monitor, the alerts on a phone), four steps to roll it out, three plans paid monthly or yearly, and customer quotes.
- On a computer, each section fills one screen.
- English, French and German: the browser's language at first, then the one chosen in the bar (or `?lang=en`, `fr`, `de` in the address). Keyboard friendly; with `prefers-reduced-motion`, nothing moves.

## Make it yours

Everything you read on the page is in one file, `src/content/site.ts`:

- At the top, what the languages share: the brand name, the contact address, your links in the footer, the partner names, the pictures, the vehicles, their figures and the prices.
- Below, one block per language, all with the same shape. `npm test` fails if a language has a list of a different length.

Colours and the font are in `src/styles/app.css` ([design system](DESIGN.md)). The font is also loaded in `index.html`, which holds the title, the description and the link preview.

## Use your own pictures

Replace the file, or change its name in `PHOTOS` in `src/content/site.ts`.

| In `public/` | What | Size |
|---|---|---|
| `photos/flotte.webp` | The opening and the last block: a fleet seen from above | 16:9, 1408 × 768 or more |
| `photos/camions`, `utilitaires`, `supervision.webp` | The three kinds of fleets | 16:9 |
| `photos/etape-1` to `etape-4.webp` | The four steps | 16:9 |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` | Tab and phone icons (keep them alike), link preview (on Vercel its address is filled in at build time) | 1200 × 630 for the preview |

The three vehicle cards of the opening are placed on the picture by `HERO_CARDS` (`x` and `y`, in percent): move them if you change it.

## Where things come from

- Photographs: AI-generated for this project from the prompts in [IMAGE_PROMPTS.md](IMAGE_PROMPTS.md). The people do not exist; the carmakers' badges the generator drew were painted out.
- Icons: [Lucide](https://lucide.dev) (ISC); the two social marks of the footer come from [Phosphor Icons](https://phosphoricons.com) (MIT).
- Rode's mark, the partner marks, the street map, the monitor and the phone: drawn in code for this project.
- Font: Inter Tight (Google Fonts, SIL Open Font License).

Visits are counted with Vercel Web Analytics when the page is deployed on Vercel with Analytics enabled; remove `<Analytics />` from `src/App.tsx` if you do not want it.

Everything is fictional: the brand, the product, the prices, the partners, the vehicles, their drivers, the figures and the quotes.
