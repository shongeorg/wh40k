# WH40K — Warhammer 40,000 Wiki

An unofficial, fan-written static wiki about the Imperium, Chaos, Xenos and the Primarchs of the
Warhammer 40,000 universe. Built with **Astro 6** and deployed to Vercel.

**Live:** [https://wh40k-tau.vercel.app](https://wh40k-tau.vercel.app)

---

## Tech Stack

- **Astro 6** with static output and `astro:assets` image optimisation
- **TypeScript** (strict mode) for typed lore content
- **Bun** — package manager and script runner
- **Playwright** — end-to-end checks against the local preview build
- **Vercel** — hosting

---

## Project Structure

```
src/
├── pages/
│   ├── index.astro             # Faction landing page
│   ├── imperium/, chaos/, xenos/
│   ├── primarchs/              # 20 Primarch dossiers with optimised heroes
│   ├── lore/                   # Long-form lore library (index + [slug])
│   └── sitemap.xml.ts          # Generated sitemap
├── layouts/BaseLayout.astro    # Absolute canonical URLs, OG/Twitter meta, skip link
├── components/
│   ├── Header.astro            # Responsive nav + accessible modal drawer
│   ├── Footer.astro
│   └── TTSControls.astro       # Optional speech synthesis for summaries
├── data/
│   ├── lore/                   # Typed long-form articles (10k+ words total)
│   ├── imperium/, chaos/, xenos/, units/
│   └── factions/
└── styles/global.css           # Design tokens, typography, prose styles
public/                         # Favicon, icons, robots.txt, llms.txt, OG image
tests/                          # Playwright specs (SEO + site behaviour)
```

---

## Commands

| Command | Description |
|---------|-------------|
| `bun install` | Install dependencies |
| `bun run dev` | Start the dev server at `http://localhost:4321` |
| `bun run build` | Build the static site to `./dist/` |
| `bun run preview` | Preview the production build locally |
| `bun test` / `bunx playwright test` | Run Playwright against the preview build |
| `BASE_URL=https://wh40k-tau.vercel.app bunx playwright test` | Run against the deployed site |
| `bun run deploy` | Deploy to Vercel (`vc deploy --prod`) |

---

## Features

- **69 static pages** — faction indexes, 20 Primarchs, 8 long-form lore articles
- **~12,800 words of original lore** — the Heresy, the Siege of Terra, Imperium daily life, Chaos,
  the Primarchs, xenos civilisations and the Long War
- **SEO** — absolute canonical/og URLs, Open Graph image, generated sitemap, `robots.txt`, `llms.txt`
- **Performance** — WebP hero images with `srcset`, explicit `fetchpriority`, stable font fallbacks
- **Accessibility** — skip link, `aria-current`, focus-visible styles, native `<dialog>` drawer with
  Escape/backdrop dismissal and focus restoration, reduced-motion support
- **TTS** — optional speech synthesis for article summaries

---

## Testing

Playwright runs against the locally built site by default (`bunx playwright test`); set `BASE_URL`
to target another deployment. Coverage:

- `tests/seo.spec.ts` — titles, descriptions, Open Graph tags, canonical links on all core pages
- `tests/site.spec.ts` — canonical/social URLs, hero image priority, mobile drawer, lore library,
  sitemap and robots

---

## Deployment

Build output is a fully static site in `./dist/`. Deploy with `bun run deploy` or push to the
connected Vercel project.

---

## Legal

This is an unofficial fan project. Warhammer 40,000 and all associated marks are trademarks of
Games Workshop. No official affiliation is implied.
