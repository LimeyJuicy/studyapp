import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', testMatch: 'browser.spec.js', fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:5173', browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: { command: 'npm run dev -- --port 5173 --strictPort --mode demo', url: 'http://127.0.0.1:5173', reuseExistingServer: false },
});
