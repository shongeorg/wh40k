// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://wh40k-tau.vercel.app',
	compressHTML: true,
	build: {
		inlineStylesheets: 'auto',
	},
});
