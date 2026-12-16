import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('ConfereVision: confere dois kits de exemplo (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    const locale = en ? '/en' : '';
    const path = '/demo/conferevision/' + (en ? 'en/' : '');
    await page.goto(locale + '/projetos/conferevision/');
    const link = page.getByRole('link', { name: en ? 'Open simulated demo' : 'Abrir demonstração simulada' });
    await expect(link).toHaveAttribute('href', path);
    const external = [];
    context.on('request', (r) => {
      if (!r.url().startsWith('http://127.0.0.1:8000/')) external.push(r.url());
    });
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(demo).toHaveURL(new RegExp(path + '$'));
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(demo.locator('details[open]')).toHaveCount(1);
    await expect(demo.locator('details[open] .verdict')).toHaveText(en ? 'Counts match' : 'Quantidades conferem');
    await expect(demo.locator('details[open] .circle')).toHaveCount(2);
    const option = demo.locator('summary').last();
    await option.focus();
    await demo.keyboard.press('Enter');
    await expect(demo.locator('details[open]')).toHaveCount(1);
    const selected = demo.locator('details[open]');
    await expect(selected.locator('summary')).toHaveText(en ? 'Kit with discrepancies' : 'Kit com divergências');
    await expect(selected.locator('.circle')).toHaveCount(1);
    await expect(selected.locator('.triangle')).toHaveCount(2);
    await expect(selected.getByRole('cell', { name: en ? 'Missing: 1' : 'Falta: 1' })).toBeVisible();
    await expect(selected.getByRole('cell', { name: en ? 'Extra: 1' : 'Excesso: 1' })).toBeVisible();
    await expect(demo.locator('input, form, script')).toHaveCount(0);
    const results = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
    await demo.getByRole('link', { name: en ? 'Português' : 'English' }).click();
    await expect(demo.locator('html')).toHaveAttribute('lang', en ? 'pt-BR' : 'en');
    expect(external).toEqual([]);
  });
}
