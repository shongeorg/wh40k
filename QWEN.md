# Project Context: wh40k

## Project Overview

This is an **Astro 6.x** static site project named `wh40k`. It is currently a **minimal Astro starter template** — a blank canvas with no content, components, or data yet added. The project is intended to be deployed on **Vercel**.

**Technologies:**
- **Astro** v6.1.4
- **TypeScript** (strict mode via `astro/tsconfigs/strict`)
- **Bun** (inferred from `bun.lock`)
- **Vercel** (deployment target, `vc` CLI in scripts)

**Node.js:** >= 22.12.0

## Project Structure

```
/
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   └── pages/
│       └── index.astro        # Default Astro page (minimal HTML)
├── astro.config.mjs           # Default Astro config (no plugins)
├── tsconfig.json              # TypeScript config (extends astro/tsconfigs/strict)
├── package.json               # Dependencies and scripts
└── bun.lock                   # Bun lockfile
```

## Building and Running

All commands are run from the project root:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Install dependencies                             |
| `bun run dev`             | Start local dev server at `localhost:4321`       |
| `bun run build`           | Build production site to `./dist/`               |
| `bun run preview`         | Preview build locally before deploying           |
| `bun run astro ...`       | Run Astro CLI commands (e.g., `astro add`, `astro check`) |
| `bun run deploy`          | Deploy to Vercel (production) via `vc deploy --prod` |

## Development Conventions

### Commit Messages (Conventional Commits)

- `feat:` - нова функція
- `fix:` - виправлення бага
- `docs:` - документація
- `style:` - форматування
- `refactor:` - рефакторинг
- `test:` - тести
- `chore:` - інше
- `types:` - оновлення типів

### Code Conventions

- **Module Type:** ESM (`"type": "module"` in package.json)
- **TypeScript:** Strict mode (`astro/tsconfigs/strict`)
- **File-based Routing:** Pages in `src/pages/` map directly to routes
- **Static Assets:** Place in `public/`
- **Environment Variables:** `.env` and `.env.production` are gitignored
- **СТИЛІ КОРИСТУВАЧА (src/styles/):** СВЯТА СВЯТИХ. НЕ ТОРКАТИ, НЕ МІНЯТИ, НЕ ДОПИСУВАТИ, НЕ ВИДАЛЯТИ. Ніхуя не чіпати.
- **КОМЕНТАРІ:** НІКОЛИ НЕ ПИСАТИ КОМЕНТАРІ. Код має бути очевидним через зрозумілі імена змінних. Думати логічно, а не як нейронка.

## Current State

**Minimal starter.** The project has only:
- A bare `index.astro` page rendering `<h1>Astro</h1>`
- Default Astro configuration with no plugins or customizations
- No components, no data, no styling, no additional pages

Everything is yet to be built.

## Issues

### Issue #1: Список 20 примархів на головній ✅ DONE

**Задача:** Вивести на `index.astro` список 20 примархів

**Підхід:** Захардкодити 20 імен прямо в `index.astro`. Без JSON, без компонентів. Просто `<ul>` з 20 `<li>`.

### Issue #2: Markdown-сторінки для кожного примарха ✅ DONE

**Задача:** Створити `.md` файли для кожного з 20 примархів в `src/pages/primarchs/`

**Підхід:** Створити 20 `.md` файлів з frontmatter (ім'я, номер легіону, опис). Просто контент, без компонентів.

### Issue #3: Лінки на примархів на головній ✅ DONE

**Задача:** На `index.astro` зробити кожен примарх клікабельним посиланням на його `.md` сторінку

**Підхід:** Замінити текст у списку на `<a href="/primarchs/...">` для кожного з 20 примархів

### Issue #4: Генератор сторінок з JSON + data-файл примархів ✅ DONE

**Задача:** Створити систему генерації статичних `.md` сторінок з JSON-даних

**Підхід:** Кожен JSON файл в `src/data/` — масив об'єктів з `id` (унікальний), `slug` (для URL), `description`

### Issue #5: Primarch pages (index + 20 detail pages)

**План:**
1. Створити `src/pages/primarchs/index.astro` — список 20 примархів з `src/data/imperium/primarchs.json`
2. Створити 20 директорій: `src/pages/primarchs/I-lion-el-jonson/`, `II-unknown/`, `III-fulgrim/` ... `XX-alpharius-omegon/`
3. У кожній — `index.astro` з `BaseLayout`, імпорт `primarchs.json`, фільтр по `slug`, вивід заголовка + опису

### Issue #4: Генератор сторінок з JSON + data-файл примархів

**Задача:** Створити систему генерації статичних `.md` сторінок з JSON-даних

**Структура:**
```
src/data/
└── imperium/
    └── primarchs.json    ← дані 20 примархів

gen.js                    ← генератор в корені

src/pages/
├── index.astro           ← головна (ручна, без генерації)
└── primarchs/            ← генеровані .md (видалити старі 20)
```

**Підхід:**
1. Кожен JSON файл в `src/data/` — масив об'єктів з обов'язковим полем `id` (числовий унікальний, як SQL primary key)
2. `slug` — для URL генерації файлів (не змінюється)
3. Приклади структури даних:
   - `src/data/imperium/primarchs.json` — примархи (id 1-20)
   - `src/data/imperium/astartes.json` — юніти Space Marines
   - `src/data/xenos/eldar.json` — юніти Aeldari
4. Створити `gen.js` в корені — читає `src/data/**/*.json`, генерує `src/pages/` з `.md`
5. Видалити старі 20 `.md` файлів вручну
6. Додати скрипт в `package.json`: `"generate": "node gen.js"`
7. `dev` та `build` мають запускати `generate` перед Astro
8. `index.astro` читає дані з `src/data/imperium/primarchs.json` замість захардкодженого масиву
