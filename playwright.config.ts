// Exercise the production artifact at the same base path used on GitHub Pages.
import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4531';

export default defineConfig({
  testDir: 'tests/browser',
  forbidOnly: true,
  workers: 2,
  use: {
    baseURL: origin,
    browserName: 'chromium',
  },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4531',
    url: `${origin}/portfolio/`,
    reuseExistingServer: false,
  },
});
