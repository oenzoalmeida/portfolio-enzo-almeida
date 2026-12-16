import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('NexoPlan: simula o efeito de um atraso (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    await page.goto((en ? '/en' : '') + '/projetos/taskflow/');
    const link = page.getByRole('link', { name: en ? 'Open planning lab' : 'Abrir laboratório de planejamento' });
    const demoPath = '/demo/nexoplan/' + (en ? 'en/' : '');
    await expect(link).toHaveAttribute('href', demoPath);
    const other = [];
    context.on('request', (r) => {
      if (!r.url().startsWith('http://127.0.0.1:8000/')) other.push(r.url());
    });
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(demo).toHaveURL(new RegExp(demoPath + '$'));
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const select = demo.locator('#delay');
    const status = demo.getByRole('status');
    await expect(demo.locator('#schedule tr')).toHaveCount(6);
    await expect(status).toContainText(en ? 'day 10' : 'dia 10');
    await select.selectOption('2');
    await expect(status).toContainText(en ? 'day 10' : 'dia 10');
    await select.selectOption('3');
    await expect(status).toContainText(en ? 'day 11' : 'dia 11');
    await select.selectOption('0');
    await expect(status).toContainText(en ? 'day 10' : 'dia 10');
    const audit = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    expect(other).toEqual([]);
  });
}
