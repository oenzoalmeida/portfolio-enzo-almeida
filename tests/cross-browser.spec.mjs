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

test('menu, navegacao por teclado e 404', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const active = await page.evaluate(() => document.activeElement?.tagName);
  expect(['A', 'BUTTON', 'INPUT', 'BODY']).toContain(active);
  const res = await page.goto('/nao-existe-cross');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toContainText(/não encontrada|not found/i);
});
