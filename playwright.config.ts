import { defineConfig } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:4321';

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: Boolean(process.env.CI),
	retries: process.env.CI ? 1 : 0,
	use: {
		baseURL,
		trace: 'on-first-retry',
	},
	webServer: process.env.BASE_URL
		? undefined
		: {
				command: 'bun run preview -- --host 127.0.0.1',
				url: 'http://127.0.0.1:4321',
				reuseExistingServer: !process.env.CI,
				timeout: 120_000,
			},
});
