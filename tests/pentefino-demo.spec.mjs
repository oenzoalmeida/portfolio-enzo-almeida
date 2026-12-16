import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('PenteFino: revisão simulada pelo portfólio (' + (en ? 'EN' : 'PT') + ')', async ({ page: entry, context }, info) => {
    const prefix = en ? '/en' : '';
    const demoPath = '/demo/pentefino/' + (en ? 'en/' : '');
    const title = en ? 'Open simulated demo' : 'Abrir demonstração simulada';
    const outside = [];
    const errors = [];
    await entry.goto(prefix + '/projetos/pentefino/');
    const link = entry.getByRole('link', { name: title });
    await expect(link).toHaveAttribute('href', demoPath);
    context.on('request', (req) => {
      if (!req.url().startsWith('http://127.0.0.1:8000/') && !req.url().startsWith('data:')) {
        outside.push(req.url());
      }
    });
    const [page] = await Promise.all([entry.waitForEvent('popup'), link.click()]);
    page.on('pageerror', (err) => errors.push(err.message));
    await expect(page).toHaveURL(new RegExp(demoPath + '$'));
    await expect(page.locator('html')).toHaveAttribute('lang', en ? 'en' : 'pt-BR');
    await expect(page.locator('input[type="file"], form')).toHaveCount(0);

    if (info.project.name === 'mobile') await page.setViewportSize({ width: 320, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const first = page.locator('summary').first();
    await first.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('details[open]')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: en ? 'Evidence' : 'Evidências' })).toBeVisible();
    await expect(page.locator('details[open]')).toContainText(en ? 'June 18' : '18 de junho');
    await expect(page.locator('details[open]')).toContainText(en ? 'June 21' : '21 de junho');

    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    await page.getByRole('button', { name: en ? 'Reset review' : 'Reiniciar revisão' }).click();
    await expect(page.locator('details[open]')).toHaveCount(0);
    await expect(first).toBeFocused();

    await page.getByRole('link', { name: en ? 'Português' : 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', en ? 'pt-BR' : 'en');
    expect(errors).toEqual([]);
    expect(outside).toEqual([]);
  });
}

test('PenteFino mostra os achados sem JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/demo/pentefino/');
    await page.locator('summary').first().click();
    await expect(page.locator('details[open]')).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Reiniciar revisão' })).toBeHidden();
  } finally {
    await context.close();
  }
});
