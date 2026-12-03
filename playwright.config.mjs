import { defineConfig } from '@playwright/test';

// O projeto desktop declara ponteiro fino e hover explicitamente: alguns Chromium headless
// (runners Linux) nao reportam `pointer: fine`, e os efeitos de cursor dependem dessa consulta.
const finePointerFlags = [
  '--blink-settings=primaryPointerType=4,availablePointerTypes=7,primaryHoverType=2,availableHoverTypes=3'
];

export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://127.0.0.1:8000',
    reuseExistingServer: false
  },
  use: { baseURL: 'http://127.0.0.1:8000' },
  projects: [
    {
      name: 'desktop',
      use: { viewport: { width: 1440, height: 900 }, launchOptions: { args: finePointerFlags } }
    },
    { name: 'mobile', use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } }
  ]
});
