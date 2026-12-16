import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('AutoCiclo: registra, totaliza e reinicia sem rede (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    const prefix = en ? '/en' : '';
    const demoPath = '/demo/autociclo/' + (en ? 'en/' : '');
    const text = en ? 'Try the demo' : 'Testar demonstração';
    await page.goto(prefix + '/acesso/autociclo/');
    await expect(page.getByRole('link', { name: text })).toHaveAttribute('href', demoPath);
    await expect(page.getByRole('link', { name: en ? 'View presentation' : 'Ver apresentação' })).toHaveAttribute('href', 'https://autociclo.vercel.app');
    await page.goto(prefix + '/projetos/autociclo/');
    const link = page.getByRole('link', { name: text });
    await expect(link).toHaveAttribute('href', demoPath);
    const external = [];
    context.on('request', (request) => {
      if (!request.url().startsWith('http://127.0.0.1:8000/')) external.push(request.url());
    });
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    await expect(demo).toHaveURL(new RegExp(demoPath + '$'));
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const history = demo.locator('#history li');
    const submit = demo.getByRole('button', { name: en ? 'Log service' : 'Registrar serviço' });
    await expect(history).toHaveCount(1);
    await demo.locator('#amount').fill('123,456');
    await submit.click();
    await expect(demo.getByRole('status')).toContainText(en ? 'Check the date' : 'Confira a data');
    await expect(history).toHaveCount(1);
    await demo.locator('#amount').fill(en ? '240.01' : '240,01');
    await submit.click();
    await expect(history).toHaveCount(2);
    await expect(history.first()).toContainText(en ? 'Oil change' : 'Troca de óleo');
    await expect(demo.locator('#spending')).toContainText(en ? '420.01' : '420,01');
    await expect(demo.locator('#mileage')).toContainText(en ? '42,500' : '42.500');
    await demo.getByRole('button', { name: en ? 'Reset example' : 'Reiniciar exemplo' }).click();
    await expect(history).toHaveCount(1);
    await expect(demo.getByRole('status')).toHaveText(en ? 'Example reset.' : 'Exemplo restaurado.');
    await expect(demo.locator('#spending')).toContainText(en ? '180.00' : '180,00');
    await submit.click();
    await expect(history).toHaveCount(2);
    await demo.reload();
    await expect(history).toHaveCount(1);
    const audit = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    expect(external).toEqual([]);
  });
}
