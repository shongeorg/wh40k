import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests-full',
  use: {
    baseURL: 'https://wh40k-tau.vercel.app',
  },
});
