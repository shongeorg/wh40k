# Project Context: wh40k

## Project Overview

This is a minimal **Astro** project (v6.1.4) named `wh40k`. It uses the Astro Starter Kit: Minimal template, which is a lightweight static site generator setup. The project is currently in its initial state with a single page (`src/pages/index.astro`).

**Technologies:**
- **Astro** v6.1.4
- **TypeScript** (strict mode)
- **Bun** (package manager, based on `bun.lock`)
- Node.js >= 22.12.0

## Project Structure

```
/
├── public/             # Static assets (favicon, images, etc.)
├── src/
│   └── pages/
│       └── index.astro # Home page
├── astro.config.mjs    # Astro configuration
├── tsconfig.json       # TypeScript configuration (strict mode)
├── package.json        # Project dependencies and scripts
├── bun.lock            # Bun lockfile
└── .gitignore          # Git ignore rules
```

Astro looks for `.astro` or `.md` files in `src/pages/` and automatically creates routes based on file names. Static assets belong in `public/`.

## Building and Running

All commands are run from the project root:

| Command            | Action                                          |
| :----------------- | :---------------------------------------------- |
| `bun install`      | Install dependencies                            |
| `bun run dev`      | Start local dev server at `localhost:4321`      |
| `bun run build`    | Build production site to `./dist/`              |
| `bun run preview`  | Preview build locally before deploying          |
| `bun run astro ...`| Run Astro CLI commands (e.g., `astro add`, `astro check`) |

## Development Conventions

- **TypeScript**: Uses `astro/tsconfigs/strict` for strict type checking.
- **Module Type**: ESM (`"type": "module"` in package.json).
- **File-based Routing**: Pages in `src/pages/` map directly to routes.
- **Components**: Can be placed in `src/components/` (not yet created).
- **Static Assets**: Place in `public/`.

## Notes

- The project is named `wh40k`, likely related to Warhammer 40,000, but currently contains only the minimal starter template.
- No frameworks (React, Vue, Svelte, etc.) are integrated yet.
- The Astro config is minimal with default settings.
