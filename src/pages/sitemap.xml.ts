import type { APIRoute } from 'astro';

const pageModules = import.meta.glob<string>('../pages/**/*.astro');

const staticPaths = Object.keys(pageModules)
	.filter((path) => path.endsWith('/index.astro') || path.endsWith('index.astro'))
	.map((path) => path.replace(/^\.\.\/pages\//, '').replace(/index\.astro$/, ''))
	.filter((path) => !path.includes('['))
	.map((path) => (path === '' ? '/' : `/${path.replace(/\/$/, '')}/`));

const loreModules = import.meta.glob<{ default: { slug?: string } }>('../data/lore/*.ts', {
	eager: true,
});

const lorePaths = Object.values(loreModules)
	.map((module) => module.default?.slug)
	.filter((slug): slug is string => Boolean(slug))
	.map((slug) => `/lore/${slug}/`);

const urls = [...new Set([...staticPaths, ...lorePaths])].sort();

export const GET: APIRoute = ({ site }) => {
	const base = site ?? new URL('https://wh40k-tau.vercel.app');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map((path) => `  <url><loc>${new URL(path, base).toString()}</loc></url>`)
	.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
