# Parlo — Landing Page

An AI agent that takes your customers' calls: it knows your whole company, answers on any subject, at any hour, in any language. A landing page for a product that does not exist.

Built with **React 19, TypeScript, Vite and Tailwind CSS 4**. No animation library: every movement follows the scroll through one small hook.

![Parlo landing page](../../previews/parlo.jpg)

## Inside the page

![Parlo, section by section: the statement lighting up word by word, the three cards (a clock turning from day to night, thirty languages, a thousand calls at once), the three steps, the wheel of subjects, the trades, the trust band, the pricing and the last call with the footer](docs/sections.jpg)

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

- An opening where the first line is a customer's question that keeps changing (a late parcel? an invoice to resend?) above one answer, *Parlo answers 24/7*, on a faint grid.
- Hands from all over the world holding out their phones toward the brief you give Parlo: a field where examples type themselves, a list of sources, a file to attach, a voice to choose. It sends nothing.
- A sentence that lights up word by word as you scroll, then three cards: a clock whose hands never stop over a sky turning from day to night, flags of thirty languages passing both ways, and Parlo at the hub of a thousand calls.
- Three steps that stay readable while their picture holds still beside them: the tools gathering, the documents learned, a call summed up.
- A wheel of subjects that turns with the scroll, the one in the middle the largest, with a soft tick like an iPhone's picker (after a first click, with an off switch) and a short buzz on phones.
- Rows of photos of trades crossing each other, a night band of promises, pricing with the most chosen plan set apart, and a last call over raised hands that runs into the footer.
- Hold music, to hear what your customers won't any more: the ringing tone, then Greensleeves on a music box as if down a phone line, played by the browser itself. It starts on the visitor's first click, tap or key (browsers allow no sound before) and its button stops it.
- English, French and German: the browser's language at first, then the one chosen in the bar (or `?lang=en`, `fr`, `de` in the address). Keyboard friendly; with `prefers-reduced-motion`, nothing moves and the wheel becomes a list.

## Use your own pictures

Every picture is a plain file, named in `src/content/site.ts`. Replace the file, or change its path there.

| In `public/` | What | Size |
|---|---|---|
| `images/appels.webp` | The opening: hands holding out phones toward the middle | 16:9, 1376 × 768 or more |
| `images/fin.webp` | The last call: the same hands, raised and free | 21:9, 1584 × 672 or more |
| `images/appels-support.webp` | Behind the 1,000-calls card, under its gradient | 3:1, the left side calm |
| `images/metier-boutique`, `-cabinet`, `-agence`, `-support.webp` | The trades | 4:5 |
| `logo.png` | Parlo's mark, everywhere it appears | square, 256 × 256 |
| `favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `og-image.jpg` | Tab and phone icons (keep them alike), link preview (on Vercel its address is filled in at build time) | 1200 × 630 for the preview |

`npm test` lists the pictures still missing; each one leaves a soft painted ground until it comes.

## Customize

- `src/content/site.ts`: every word, in French, English and German, one object per language with the same shape.
- `src/styles/app.css`: colours, fonts, the page margin and the motion, the [design system](DESIGN.md).
- `src/sections/`: the opening in `Hero.tsx`, the other sections in `Sections.tsx`. `src/components/`: the cards, the brief, the hold music, the icons.
- `src/components/progress.ts`: the hook every scroll movement reads.

## Where things come from

- Photographs: AI-generated for this project from the prompts in [IMAGE_PROMPTS.md](IMAGE_PROMPTS.md). The people do not exist.
- Logos of the tools Parlo plugs into: [Simple Icons](https://simpleicons.org) (CC0); the marks stay their owners' trademarks and are shown as compatible tools only, never as customers.
- Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
- Icons: [Lucide](https://lucide.dev) (ISC), copied into `src/components/Icon.tsx`; the two social marks of the footer come from [Phosphor Icons](https://phosphoricons.com) (MIT).
- Parlo's mark, the clock and the night sky: made in code for this project. The hold music is Greensleeves (public domain), played by the browser.
- Font: Manrope (Google Fonts, SIL Open Font License).

Visits are counted with Vercel Web Analytics when the page is deployed on Vercel with Analytics enabled; remove `<Analytics />` from `src/App.tsx` if you do not want it.

Everything is fictional: the brand, the product, the prices, the people, their orders and their calls.
