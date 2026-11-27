import type { LoreArticle } from './types';

const modules = import.meta.glob<LoreArticle>(
	['./*.ts', '!./types.ts', '!./index.ts'],
	{
		eager: true,
		import: 'default',
	}
);

export const articles: LoreArticle[] = Object.values(modules)
	.filter((article): article is LoreArticle => Boolean(article?.slug))
	.sort((a, b) => a.title.localeCompare(b.title));
