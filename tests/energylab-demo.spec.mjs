import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('EnergyLab: comparar consumo sem login (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    const prefix = en ? '/en' : '';
    const path = '/demo/energylab/' + (en ? 'en/' : '');
    await page.goto(prefix + '/projetos/consumo-energia/');
    const link = page.getByRole('link', { name: en ? 'Open energy demo' : 'Abrir demo de consumo' });
    await expect(link).toHaveAttribute('href', path);
    await expect(page.getByRole('link', { name: en ? 'Open application (sign-in required)' : 'Abrir aplicação (com login)' }))
      .toHaveAttribute('href', 'https://consumo-energia-backend.vercel.app');
    const outside = [];
    context.on('request', (r) => {
      if (!r.url().startsWith('http://127.0.0.1:8000/')) outside.push(r.url());
    });
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(demo).toHaveURL(new RegExp(path + '$'));
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(demo.locator('#result-a')).toHaveText(en ? '7.2 kWh' : '7,2 kWh');
    await expect(demo.locator('#result-b')).toHaveText(en ? '1.08 kWh' : '1,08 kWh');
    await expect(demo.locator('#difference')).toHaveText(en ? '6.12 kWh' : '6,12 kWh');
    await demo.locator('#hours').fill('8');
    await expect(demo.locator('#result-a')).toHaveText(en ? '14.4 kWh' : '14,4 kWh');
    await demo.locator('#hours').fill('25');
    await expect(demo.locator('#invalid')).toBeVisible();
    await expect(demo.locator('#results')).toBeHidden();
    await demo.getByRole('button', { name: en ? 'Restore example' : 'Restaurar exemplo' }).click();
    await expect(demo.locator('#a')).toBeFocused();
    await expect(demo.locator('#result-a')).toHaveText(en ? '7.2 kWh' : '7,2 kWh');
    const audit = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    await demo.getByRole('link', { name: en ? 'Português' : 'English' }).click();
    await expect(demo.locator('html')).toHaveAttribute('lang', en ? 'pt-BR' : 'en');
    expect(outside).toEqual([]);
  });
}
