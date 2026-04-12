# WH40K — Warhammer 40,000 Wiki

A static wiki site built with **Astro 6.x** covering the Imperium, Chaos, and Xenos factions of the Warhammer 40,000 universe.

**Live:** [https://wh40k-tau.vercel.app](https://wh40k-tau.vercel.app)

---

## Tech Stack

- **Astro** v6.1.4 — static site generator
- **TypeScript** (strict mode)
- **Bun** — package manager
- **Vercel** — hosting
- **Playwright** — e2e testing (SEO, accessibility, performance, screenshots)

---

## Project Structure

```
/
├── src/
│   ├── pages/           # Astro pages (file-based routing)
│   │   ├── imperium/    # Imperium faction pages
│   │   ├── chaos/       # Chaos faction pages
│   │   ├── xenos/       # Xenos faction pages
│   │   └── primarchs/   # Primarch detail pages
│   ├── layouts/         # BaseLayout.astro (SEO meta, OG, canonical)
│   ├── components/      # Header.astro, Footer.astro, TTSControls.astro
│   ├── data/            # JSON faction/unit data
│   └── styles/          # global.css (CSS variables, grid, typography)
├── public/              # Static assets (favicon, icons)
├── tests-full/          # Playwright e2e tests
│   ├── seo.spec.ts
│   ├── accessibility.spec.ts
│   ├── lighthouse.spec.ts
│   ├── performance.spec.ts
│   └── screenshots.spec.ts
├── astro.config.mjs
├── playwright.config.ts
└── package.json
```

---

## Getting Started

| Command | Description |
|---------|-------------|
| `bun install` | Install dependencies |
| `bun run dev` | Start dev server at `localhost:4321` |
| `bun run build` | Build production site to `./dist/` |
| `bun run preview` | Preview build locally |
| `bun run deploy` | Deploy to Vercel (production) |
| `npx playwright test tests-full/` | Run all e2e tests |

---

## Features

- **60 static pages** — Imperium (20), Chaos (7), Xenos (8), Primarchs (20+5)
- **SEO** — meta description, Open Graph, Twitter Card, canonical URLs on every page
- **Responsive** — mobile-first grid with custom CSS variables (`--space-XX`)
- **Accessibility** — semantic HTML, ARIA attributes, keyboard navigation, focus management
- **Burger menu** — tablet/mobile navigation with slide-out panel
- **TTS Controls** — text-to-speech integration on content pages
- **Favicon** — custom SVG Imperial Skull

---

## Testing

Playwright tests target the production URL (`https://wh40k-tau.vercel.app`):

- **SEO** (14 tests) — title, description, OG tags, canonical, lang, favicon, internal links
- **Accessibility** (15 tests) — alt text, link names, headings, keyboard navigation, ARIA
- **Lighthouse** (5 tests) — mobile/desktop performance, Core Web Vitals, comparison report
- **Performance** (15 tests) — TTFB, compression, caching, protocol, cookies
- **Screenshots** (14 tests) — desktop/tablet/mobile, visual regression, device emulation

---

## Deployment

Deployed to **Vercel** via `bun run deploy` (`vc deploy --prod`).

Build output goes to `./dist/` — fully static, no server-side rendering.
