import { test, expect } from '@playwright/test';
import { projects } from '../content/projects.mjs';

// Regressao visual com referencias versionadas em tests/visual/__screenshots__/<projeto>/.
// As referencias sao geradas no Linux do CI (mesmo ambiente que compara): fontes diferentes entre
// sistemas operacionais alterariam a renderizacao. Para atualizar: npm run test:visual -- --update-snapshots
// num ambiente Linux (ou o fluxo "visual-baselines" do GitHub Actions).

const ids = projects.map((p) => p.id);

// Carrega as imagens pregados (lazy) e espera a fonte antes da captura da pagina inteira.
async function settle(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    scrollTo(0, 0);
    await document.fonts.ready;
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
}

// Paginas inteiras longas (home no celular) precisam de mais que os 5 s padrao para estabilizar fontes e capturar.
const screenshotOptions = { animations: 'disabled', maxDiffPixelRatio: 0.002, timeout: 30000 };
const shot = (page, name) => expect(page).toHaveScreenshot(name, { ...screenshotOptions, fullPage: true });

for (const prefix of ['', '/en']) {
  test(`home ${prefix || 'pt'}`, async ({ page }) => {
    await page.goto(prefix + '/');
    await settle(page);
    await shot(page, `home${prefix ? '-en' : ''}.png`);
  });
}

test('home com filtro de categoria', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-filter-category="backend"]');
  await settle(page);
  await shot(page, 'home-filtro-backend.png');
});

test('home com busca global aberta', async ({ page }) => {
  await page.goto('/');
  await settle(page);
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'Queue');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toBeVisible();
  await expect(page).toHaveScreenshot('home-busca-global.png', screenshotOptions);
  await page.keyboard.press('Escape');
});

test('acesso', async ({ page }) => {
  await page.goto('/acesso/queueflow/');
  await settle(page);
  await shot(page, 'acesso-queueflow.png');
});

test('404', async ({ page }) => {
  await page.goto('/pagina-inexistente-visual');
  await settle(page);
  await shot(page, '404.png');
});

for (const id of ids) {
  test(`estudo de caso ${id}`, async ({ page }) => {
    await page.goto('/projetos/' + id + '/');
    await settle(page);
    await shot(page, `estudo-${id}.png`);
  });
}

test('galeria com lightbox', async ({ page }) => {
  await page.goto('/projetos/pratoja/');
  await page.locator('[data-lightbox-trigger]').first().scrollIntoViewIfNeeded();
  await page.locator('[data-lightbox-trigger]').first().click();
  await expect(page.locator('#lightbox-dialog:not([hidden]) [data-lb-img]')).toBeVisible();
  await expect
    .poll(() => page.locator('[data-lb-img]').evaluate((i) => i.complete && i.naturalWidth > 0))
    .toBe(true);
  await expect(page).toHaveScreenshot('lightbox-pratoja.png', screenshotOptions);
});
