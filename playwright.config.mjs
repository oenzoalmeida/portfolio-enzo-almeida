import { defineConfig } from '@playwright/test';

// Projetos executados pelo `npm test` diario: Chromium em desktop, tablet e celular
// (os scripts npm selecionam com --project). Os demais tem scripts proprios:
// test:cross (firefox, webkit), test:visual (visual-*) e test:pointer (pointer).
const dedicatedSpecs = ['cross-browser.spec.mjs', 'visual.spec.mjs'];
const pointerSpec = 'efeitos-visuais.spec.mjs';

// desktop / tablet / mobile: suite completa (Chromium).
// firefox / webkit: fluxo principal em navegadores alternativos (cross-browser.spec.mjs).
// visual-*: regressao visual com referencias versionadas (visual.spec.mjs).
// pointer: Chromium com janela real (xvfb no CI), onde (hover:hover) e (pointer:fine) sao verdadeiros.
export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://127.0.0.1:8000',
    reuseExistingServer: false
  },
  use: { baseURL: 'http://127.0.0.1:8000' },
  snapshotPathTemplate: '{testDir}/visual/__screenshots__/{projectName}/{arg}{ext}',
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } }, testIgnore: dedicatedSpecs },
    {
      name: 'tablet',
      use: { viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: false },
      testIgnore: dedicatedSpecs
    },
    {
      name: 'mobile',
      use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true },
      testIgnore: dedicatedSpecs
    },
    { name: 'firefox', use: { browserName: 'firefox' }, testMatch: 'cross-browser.spec.mjs' },
    { name: 'webkit', use: { browserName: 'webkit' }, testMatch: 'cross-browser.spec.mjs' },
    {
      name: 'visual-desktop',
      use: { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' },
      testMatch: 'visual.spec.mjs'
    },
    {
      name: 'visual-tablet',
      use: { viewport: { width: 820, height: 1180 }, reducedMotion: 'reduce' },
      testMatch: 'visual.spec.mjs'
    },
    {
      name: 'visual-mobile',
      use: { viewport: { width: 375, height: 812 }, reducedMotion: 'reduce', isMobile: true, hasTouch: true },
      testMatch: 'visual.spec.mjs'
    },
    {
      name: 'pointer',
      use: { viewport: { width: 1440, height: 900 } },
      launchOptions: { headless: false },
      testMatch: pointerSpec
    }
  ]
});
