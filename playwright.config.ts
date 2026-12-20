import { defineConfig } from '@playwright/test';

const web = 'http://127.0.0.1:3298';
const ait = 'http://127.0.0.1:5198';

export default defineConfig({
  testDir: './e2e',
  workers: 2,
  use: { headless: true, trace: 'retain-on-failure' },
  webServer: [
    {
      command: 'pnpm build:web && pnpm --filter web exec next start -H 127.0.0.1 -p 3298',
      url: web,
    },
    {
      command:
        'pnpm --filter ait exec vite build && pnpm --filter ait exec vite preview --host 127.0.0.1 --port 5198 --strictPort',
      url: ait,
    },
  ],
  projects: [
    { name: 'web', use: { baseURL: web, viewport: { width: 1280, height: 900 } } },
    {
      name: 'ait',
      use: { baseURL: ait, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
});
