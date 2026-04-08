# 📋 Специфікація проєкту: Warhammer 40k Wiki Static Site

> **Технології**: Astro 5.x + TypeScript + Content Collections + Vercel deploy  
> **Тип**: Статичний сайт (SSG) з можливістю PWA  
> **Мета**: Енциклопедія-довідник по фракціям, юнітам та лору всесвіту Warhammer 40,000

---

## 🏗️ Архітектура проєкту

```
elysia-wh40k-wiki/
├── src/
│   ├── content/                    # Content Collections
│   │   ├── factions/              # Фракції (Imperium, Orks, Tau...)
│   │   │   ├── imperium/
│   │   │   │   ├── space-marines.md
│   │   │   │   ├── primarchs.md
│   │   │   │   ├── adepta-sororitas.md
│   │   │   │   └── ...
│   │   │   ├── chaos/
│   │   │   ├── xenos/
│   │   │   │   ├── orks.md
│   │   │   │   ├── tau.md
│   │   │   │   ├── eldar.md
│   │   │   │   ├── necrons.md
│   │   │   │   └── tyranids.md
│   │   │   └── unaligned/
│   │   ├── units/                 # Юніти/мініатюри
│   │   │   ├── troops/
│   │   │   ├── elites/
│   │   │   ├── vehicles/
│   │   │   └── characters/
│   │   ├── lore/                  # Лор, події, хронологія
│   │   └── config.ts              # Schema definitions
│   ├── components/
│   │   ├── FactionCard.astro
│   │   ├── UnitTable.astro
│   │   ├── LoreTimeline.astro
│   │   └── ui/                    # Button, Card, Badge...
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── FactionLayout.astro
│   │   └── UnitLayout.astro
│   ├── pages/
│   │   ├── index.astro            # Головна з фільтрами
│   │   ├── factions/[slug].astro  # Динамічні сторінки фракцій
│   │   ├── units/[slug].astro     # Сторінки юнітів
│   │   ├── lore/[slug].astro      # Лор-статті
│   │   └── api/                   # Опціонально: JSON endpoints
│   ├── utils/
│   │   ├── factionTree.ts         # Ієрархія фракцій
│   │   ├── search.ts              # Пошук/фільтрація
│   │   └── constants.ts           # Enums, типи
│   └── styles/
│       └── global.css
├── public/
│   ├── images/
│   │   ├── factions/
│   │   ├── units/
│   │   └── icons/
│   └── manifest.webmanifest       # PWA manifest
├── astro.config.mjs
├── content.config.ts              # 🎯 Content Collections schema
├── tsconfig.json
└── vercel.json                    # Deploy config
```

---

## 🗂️ Content Collections Schema (`content.config.ts`)

```typescript
// src/content/config.ts
import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

// 🔹 Фракції
const factions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/factions" }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string().optional(),

    // Класифікація
    alignment: z.enum(["imperium", "chaos", "xenos", "unaligned"]),
    parentFaction: reference("factions").optional(), // Для ієрархії

    // Мета-дані
    description: z.string(),
    loreSummary: z.string(),
    firstAppearance: z.string().optional(),

    // Візуал
    emblem: z.string().url().optional(),
    primaryColor: z
      .string()
      .regex(/^#[0-9A-F]{6}$/i)
      .optional(),

    // Таксономія
    tags: z.array(z.string()).default([]),
    relatedUnits: z.array(reference("units")).default([]),

    // SEO
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// 🔹 Юніти
const units = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/units" }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string().optional(),

    // Класифікація
    faction: reference("factions"),
    unitType: z.enum([
      "troops",
      "elites",
      "fast_attack",
      "heavy_support",
      "flyer",
      "fortification",
      "character",
    ]),
    keywords: z.array(z.string()),

    // Статистика (опціонально, для геймплею)
    stats: z
      .object({
        movement: z.number().optional(),
        weaponSkill: z.number().optional(),
        ballisticSkill: z.number().optional(),
        strength: z.number().optional(),
        toughness: z.number().optional(),
        wounds: z.number().optional(),
        attacks: z.number().optional(),
        leadership: z.number().optional(),
        save: z.string().optional(), // "3+", "4++" etc.
      })
      .optional(),

    // Опис
    lore: z.string(),
    abilities: z
      .array(
        z.object({
          name: z.string(),
          description: z.string(),
        }),
      )
      .default([]),
    wargear: z.array(z.string()).default([]),

    // Медіа
    imageUrl: z.string().url().optional(),
    gallery: z.array(z.string().url()).default([]),

    // Посилання
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
        }),
      )
      .default([]),
  }),
});

// 🔹 Лор/події
const lore = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/lore" }),
  schema: z.object({
    title: z.string(),
    era: z.enum([
      "dark_age",
      "age_of_strife",
      "great_crusade",
      "heresy",
      "imperium",
      "indomitus",
    ]),
    factions: z.array(reference("factions")).default([]),
    timeline: z
      .array(
        z.object({
          year: z.string(), // "M31", "999.M41"
          event: z.string(),
        }),
      )
      .default([]),
    content: z.string(), // Markdown body
  }),
});

export const collections = { factions, units, lore };
```

---

## 🧭 Ієрархія фракцій (приклад даних)

```yaml
# Приклад: src/content/factions/imperium/space-marines.md
---
id: space-marines
title: Adeptus Astartes
slug: space-marines
alignment: imperium
parentFaction: imperium-of-man
description: "Генетично модифіковані супер-солдати Імперіуму"
loreSummary: "Створені Імператором під час Великого Хрестового походу..."
emblem: "/images/factions/space-marines/emblem.svg"
primaryColor: "#1a472a"
tags: ["marines", "infantry", "elite", "loyalist"]
relatedUnits: [intercessor, aggressor, lieutenant]
---
# Markdown контент з підтримкою MDX для інтерактиву
```

### 🌳 Дерево фракцій:

```
📁 Всесвіт
├── 🟦 IMPERIUM
│   ├── 🪖 Adeptus Astartes (Space Marines)
│   │   ├── Primarchs
│   │   ├── Chapters (Ultramarines, Blood Angels...)
│   │   └── Special Orders (Deathwatch, Grey Knights)
│   ├── ⚔️ Astra Militarum (Imperial Guard)
│   ├── ⚙️ Adeptus Mechanicus
│   ├── ✨ Adepta Sororitas
│   └── 🕊️ Inquisition / Navis Imperialis
│
├── 🔴 CHAOS
│   ├── Chaos Space Marines
│   ├── Chaos Daemons
│   ├── Chaos Knights
│   └── Heretic Astartes Legions
│
├── 🟢 XENOS
│   ├── 🟠 Orks
│   ├── 🔵 Tau Empire
│   ├── 🟣 Aeldari (Eldar)
│   │   ├── Craftworlds
│   │   ├── Drukhari (Dark Eldar)
│   │   └── Ynnari
│   ├── ⚫ Necrons
│   ├── 🦠 Tyranids
│   └── 🤖 Leagues of Votann
│
└── ⚪ UNALIGNED / MERCENARY
    ├── Genestealer Cults
    └── Minor factions
```

---

## 🎨 Компоненти (ключові)

### `FactionCard.astro`

```astro
---
interface Props {
  faction: CollectionEntry<'factions'>;
  showChildren?: boolean;
}
const { faction, showChildren = true } = Astro.props;
---

<article class="faction-card" data-alignment={faction.data.alignment}>
  {faction.data.emblem && <img src={faction.data.emblem} alt={faction.data.title} />}
  <h3>{faction.data.title}</h3>
  <p>{faction.data.description}</p>

  {showChildren && faction.data.parentFaction && (
    <span class="badge">Підфракція: {faction.data.parentFaction.data.title}</span>
  )}

  <a href={`/factions/${faction.slug || faction.id}`}>Детальніше →</a>
</article>
```

### `UnitStats.astro` (таблиця характеристик)

```astro
---
const { stats } = Astro.props;
---

<table class="unit-stats">
  <thead>
    <tr>
      <th>M</th><th>WS</th><th>BS</th><th>S</th>
      <th>T</th><th>W</th><th>A</th><th>Ld</th><th>Save</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>{stats.movement ?? '-'}</td>
      <td>{stats.weaponSkill ?? '-'}</td>
      <!-- ... інші поля -->
      <td class="save">{stats.save}</td>
    </tr>
  </tbody>
</table>
```

---

## 🔍 Пошук та фільтрація

```typescript
// src/utils/search.ts
export type FilterOptions = {
  alignment?: "imperium" | "chaos" | "xenos" | "unaligned";
  factionId?: string;
  unitType?: string;
  tags?: string[];
  searchQuery?: string;
};

export async function filterFactions(filters: FilterOptions) {
  const { getCollection } = await import("astro:content");
  let items = await getCollection("factions");

  if (filters.alignment) {
    items = items.filter((f) => f.data.alignment === filters.alignment);
  }
  if (filters.factionId) {
    items = items.filter(
      (f) =>
        f.id === filters.factionId ||
        f.data.parentFaction?.id === filters.factionId,
    );
  }
  if (filters.tags?.length) {
    items = items.filter((f) =>
      filters.tags!.every((tag) => f.data.tags.includes(tag)),
    );
  }
  if (filters.searchQuery) {
    const q = filters.searchQuery.toLowerCase();
    items = items.filter(
      (f) =>
        f.data.title.toLowerCase().includes(q) ||
        f.data.description.toLowerCase().includes(q) ||
        f.data.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  return items;
}
```

---

## ⚙️ Конфігурація Astro (`astro.config.mjs`)

```javascript
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel/static";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";

export default defineConfig({
  integrations: [mdx(), sitemap()],
  output: "static", // 🎯 SSG mode
  adapter: vercel({
    staticOutput: true,
  }),
  markdown: {
    rehypePlugins: [rehypeHeadingIds],
    shikiConfig: {
      theme: "github-dark",
      langs: ["yaml", "json", "bash"],
    },
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "vue"], // якщо потрібно
          },
        },
      },
    },
  },
});
```

---

## 🚀 Deploy на Vercel

```json
// vercel.json
{
  "buildCommand": "astro build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install",
  "framework": "astro",
  "redirects": [
    {
      "source": "/factions/imperium",
      "destination": "/factions/imperium-of-man"
    }
  ],
  "headers": [
    {
      "source": "/images/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 📱 PWA підтримка

```javascript
// astro.config.mjs - додати
import { astroPWA } from "astro-pwa";

export default defineConfig({
  integrations: [
    // ... інші
    astroPWA({
      manifest: {
        name: "WH40K Wiki",
        short_name: "WH40K",
        description: "Енциклопедія всесвіту Warhammer 40,000",
        theme_color: "#1a1a2e",
        background_color: "#16213e",
        display: "standalone",
        icons: [
          /* ... */
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webp}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com/,
            handler: "CacheFirst",
          },
        ],
      },
    }),
  ],
});
```

---

## ✅ Чек-лист реалізації

- [ ] Налаштувати Astro проєкт з TypeScript
- [ ] Створити `content.config.ts` із Zod схемами
- [ ] Реалізувати базові Layouts та Components
- [ ] Додати динамічні роути для `[slug].astro`
- [ ] Імплементувати пошук/фільтрацію на клієнті
- [ ] Додати SEO мета-теги та sitemap
- [ ] Налаштувати PWA manifest та service worker
- [ ] Протестувати build та deploy на Vercel
- [ ] Додати dark/light theme toggle (опціонально)
- [ ] Реалізувати breadcrumb навігацію по ієрархії

---

> 💡 **Порада**: Почніть з однієї гілки фракцій (наприклад, Space Marines), щоб відпрацювати pipeline: markdown → collection → page → deploy. Потім масштабуйте на решту всесвіту.

дані в openhammer-api/data.json
https://wh40k-tau.vercel.app/ - продакшн
деплой - bun run deploy
