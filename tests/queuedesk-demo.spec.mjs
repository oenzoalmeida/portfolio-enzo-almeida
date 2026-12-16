import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const en of [false, true]) {
  test('QueueDesk: totem, guichê e painel isolados (' + (en ? 'EN' : 'PT') + ')', async ({ page, context }, info) => {
    const base = 'http://127.0.0.1:8000';
    const demoPath = '/demo/queuedesk/' + (en ? 'en/' : '');
    const other = [];
    context.on('request', (req) => {
      if (new URL(req.url()).origin !== base) other.push(req.url());
    });
    await page.goto((en ? '/en' : '') + '/projetos/queueflow/');
    const link = page.getByRole('link', { name: en ? 'Open service desk demo' : 'Abrir demonstração de atendimento' });
    await expect(link).toHaveAttribute('href', demoPath);
    const [demo] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    if (info.project.name === 'mobile') await demo.setViewportSize({ width: 320, height: 844 });
    await expect(demo).toHaveURL(base + demoPath);
    expect(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const call = demo.locator('#call');
    await expect(call).toBeDisabled();
    const issue = demo.locator('#issue');
    await issue.click();
    await expect(demo.locator('#last-issued')).toHaveText('A001');
    await demo.getByRole('radio', { name: en ? 'Priority service' : 'Atendimento prioritário' }).check();
    await issue.click();
    await expect(demo.locator('#last-issued')).toHaveText('P002');
    await expect(demo.locator('#waiting')).toHaveText('2');
    await call.click();
    await expect(demo.locator('#current')).toHaveText('A001');
    await expect(demo.getByRole('status')).toContainText('A001');
    await expect(demo.locator('#start')).toBeFocused();
    await demo.keyboard.press('Enter');
    await expect(demo.locator('#phase')).toHaveText(en ? 'Being served' : 'Em atendimento');
    await expect(demo.locator('#finish')).toBeFocused();
    await demo.keyboard.press('Enter');
    await expect(demo.locator('#served')).toHaveText('1');
    await expect(call).toBeFocused();
    await demo.keyboard.press('Enter');
    await expect(demo.locator('#current')).toHaveText('P002');
    const audit = await new AxeBuilder({ page: demo }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations.map((item) => item.id)).toEqual([]);
    await demo.locator('#reset').click();
    await expect(demo.locator('#waiting')).toHaveText('0');
    await expect(demo.locator('#served')).toHaveText('0');
    await expect(call).toBeDisabled();
    await expect(issue).toBeFocused();
    await demo.getByRole('link', { name: en ? 'Português' : 'English' }).click();
    await expect(demo).toHaveURL(base + '/demo/queuedesk/' + (en ? '' : 'en/'));
    expect(other).toEqual([]);
  });
}
