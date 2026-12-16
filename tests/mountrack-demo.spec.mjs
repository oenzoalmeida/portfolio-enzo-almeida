import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

for (const en of [false, true]) {
  test('MounTrack: fictional log from the case study (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    const casePath = (en ? '/en' : '') + '/projetos/mountrack/';
    const demoPath = '/demo/mountrack/' + (en ? 'en/' : '');
    await page.goto(casePath);
    const link = page.getByRole('link', { name: en ? 'Open simulated demo' : 'Abrir demonstração simulada' });
    await expect(link).toHaveAttribute('href', demoPath);
    await expect(page.locator('aside a[href*="github.com"]')).toHaveCount(0);

    const external = [];
    context.on('request', (request) => {
      if (!request.url().startsWith('http://127.0.0.1:8000/')) external.push(request.url());
    });
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(demo).toHaveURL(new RegExp(demoPath + '$'));
    await expect(demo.locator('html')).toHaveAttribute('lang', en ? 'en' : 'pt-BR');
    await expect(demo.getByRole('link', { name: en ? 'Back to the case study' : 'Voltar ao estudo de caso' }))
      .toHaveAttribute('href', casePath);
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(demo.locator('#entries tr')).toHaveCount(3);

    await demo.locator('#add').press('Enter');
    await expect(demo.locator('#entries tr')).toHaveCount(4);
    await expect(demo.locator('#chart .bar')).toHaveCount(4);
    await expect(demo.locator('#add')).toBeDisabled();

    const [download] = await Promise.all([demo.waitForEvent('download'), demo.locator('#export').click()]);
    expect(download.suggestedFilename()).toBe('mountrack-demo.json');
    const payload = JSON.parse(await readFile(await download.path(), 'utf8'));
    expect(payload).toEqual({ fictional: true, entries: [36, 44, 40, 53].map((value, i) => ({ order: i + 1, value })) });

    for (let i = 0; i < 4; i += 1) await demo.locator('#remove').click();
    await expect(demo.locator('#entries tr')).toHaveCount(0);
    await expect(demo.locator('#chart')).toBeHidden();
    await expect(demo.locator('#export')).toBeDisabled();
    await demo.locator('#reset').click();
    await expect(demo.locator('#entries tr')).toHaveCount(3);
    await demo.reload();
    await expect(demo.locator('#entries tr')).toHaveCount(3);
    const stored = await demo.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]);
    expect(stored).toEqual([0, 0, '']);
    const audit = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    expect(external).toEqual([]);
  });
}
