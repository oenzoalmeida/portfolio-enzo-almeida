import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://127.0.0.1:8000',
    reuseExistingServer: false
  },
  use: { baseURL: 'http://127.0.0.1:8000' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    {
      name: 'mobile',
      use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }
    }
  ]
});
