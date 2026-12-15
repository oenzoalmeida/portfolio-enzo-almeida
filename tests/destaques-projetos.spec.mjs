import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const names = ['QueueDesk', 'LedgerFlow', 'JobRelay'];

for (const [path, title, details] of [
  ['/', 'Destaques', 'Detalhes técnicos'],
  ['/en/', 'Highlights', 'Technical details']
]) {
  test(`cartões de destaque e detalhes nativos (${path})`, async ({ page, context }, testInfo) => {
    const regions = page.getByRole('region', { name: title, exact: true });
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      await expect(regions.getByRole('heading', { level: 4 })).toHaveText(names);
      await expect(regions.locator('.featured-secondary a')).toHaveText(['PenteFino', 'AutoCiclo']);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const columns = await regions
        .locator('.featured-cases')
        .evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length);
      expect(columns).toBe(width < 800 ? 1 : 3);
    }

    await page.setViewportSize({ width: testInfo.project.name === 'mobile' ? 390 : 1440, height: 844 });
    const request = await context.request.get(path);
    expect(request.ok()).toBe(true);
    expect(await request.text()).toContain('<details class="featured-details">');

    for (const name of names) {
      const article = regions.getByRole('article', { name, exact: true });
      const detail = article.locator('details');
      const summary = detail.locator('summary');
      await expect(summary).toHaveAccessibleName(`${details}: ${name}`);
      await expect(detail.locator('p')).toBeHidden();
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(detail.locator('p')).toBeVisible();
      await page.keyboard.press('Space');
      await expect(detail.locator('p')).toBeHidden();
      if (testInfo.project.name === 'mobile') await summary.tap();
      else await summary.click();
      await expect(detail.locator('p')).toBeVisible();
    }

    expect((await new AxeBuilder({ page }).include('#destaques').analyze()).violations).toEqual([]);
  });
}
