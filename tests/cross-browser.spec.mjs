import { test, expect } from '@playwright/test';
import { projects } from '../content/projects.mjs';

// Fluxo principal em navegadores alternativos (Firefox, WebKit) e em tablet (Chromium).
// Mantido enxuto e sem ferramentas de axe especificas do Chromium: cobre navegacao, filtros,
// busca global, galeria, formulario de foco e integridade das imagens.

test('home: 14 projetos, filtros e busca global', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projetos .tile')).toHaveCount(14);
  await page.click('[data-filter-category="backend"]');
  await expect(page.locator('#results-count')).toContainText(/\b2\b/);
  await page.click('[data-filter-category="all"]');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/projetos\/pratoja\/$/);
});

test('imagens responsivas carregam em todas as paginas de estudo de caso', async ({ page }) => {
  for (const p of projects) {
    await page.goto('/projetos/' + p.id + '/');
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(overflow, p.id + ' rolagem horizontal').toBe(false);
    for (const img of await page.locator('main picture img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true);
    }
  }
});

test('galeria: lightbox abre, navega e fecha com foco restaurado', async ({ page }) => {
  await page.goto('/projetos/queueflow/');
  const trigger = page.locator('[data-lightbox-trigger]').first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.locator('#lightbox-dialog:not([hidden])')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-lb-counter]')).toContainText('2');
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox-dialog')).toBeHidden();
  await expect(trigger).toBeFocused();
});

// Diagnostico: se o evento load nao chegar, informa quais requisicoes ficaram pendentes.
// Usado para distinguir travamento do navegador/servidor local de um defeito da pagina.
async function gotoWithDiagnostics(page, url) {
  const pending = new Set();
  const track = (r) => pending.add(r.url());
  const done = (r) => pending.delete(r.url());
  page.on('request', track);
  page.on('requestfinished', done);
  page.on('requestfailed', done);
  try {
    return await page.goto(url);
  } catch (e) {
    const state = await page
      .evaluate(() => ({
        readyState: document.readyState,
        imagens: [...document.images].filter((i) => !i.complete).map((i) => i.currentSrc)
      }))
      .catch(() => null);
    throw new Error(
      String(e).split('\n')[0] +
        ' | pendentes: ' +
        JSON.stringify([...pending]) +
        ' | pagina: ' +
        JSON.stringify(state)
    );
  } finally {
    page.off('request', track);
    page.off('requestfinished', done);
    page.off('requestfailed', done);
  }
}

test('menu, navegacao por teclado e 404', async ({ page }) => {
  await gotoWithDiagnostics(page, '/');
  await page.keyboard.press('Tab');
  const active = await page.evaluate(() => document.activeElement?.tagName);
  expect(['A', 'BUTTON', 'INPUT', 'BODY']).toContain(active);
  const res = await gotoWithDiagnostics(page, '/nao-existe-cross');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toContainText(/não encontrada|not found/i);
});
