import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const versions = [
  {
    prefix: '',
    action: 'Ver projeto: QueueDesk',
    code: 'Código no GitHub',
    direct: 'Estudo de caso',
    close: 'Fechar',
    labels: ['Aplicação com login', 'Demo online', 'Apresentação'],
    pix: /No Pix direto, a loja confirma o pagamento/i,
    sandbox: /testada em homologação/i
  },
  {
    prefix: '/en',
    action: 'View project: QueueDesk',
    code: 'Code on GitHub',
    direct: 'Case study',
    close: 'Close',
    labels: ['Sign-in required', 'Live demo', 'Presentation'],
    pix: /Staff confirm direct Pix payments/i,
    sandbox: /tested in a sandbox/i
  }
];

for (const { prefix, action, code, direct, close, labels, pix, sandbox } of versions) {
  test(`Ver: opções, teclado, toque e estudo de caso (${prefix || 'pt'})`, async ({ page }, testInfo) => {
    const dialog = page.getByRole('dialog', { name: 'QueueDesk' });
    const card = page.locator('#estudo-queueflow');
    const cover = card.locator('.project-cover-link');
    const button = card.locator('.tilelinks').getByRole('link', { name: action });
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(prefix + '/');
      await expect(cover).toHaveAttribute('href', prefix + '/projetos/queueflow/');
      await cover.focus();
      await page.keyboard.press('Enter');
      await expect(dialog).toBeVisible();
      const primary = dialog.locator('.destination-choices a');
      await expect(primary).toHaveText(['Site ' + labels[1], code]);
      await expect(primary.first()).toBeFocused();
      await expect(primary.first()).toHaveAttribute('href', /^https:\/\//);
      await expect(primary.last()).toHaveAttribute('href', 'https://github.com/oenzoalmeida/queueflow');
      await expect(dialog.getByRole('link', { name: direct })).toHaveAttribute(
        'href',
        prefix + '/projetos/queueflow/'
      );
      expect(await dialog.evaluate((el) => el.getBoundingClientRect().width < innerWidth)).toBe(true);
      await page.keyboard.press('Tab');
      await expect(primary.last()).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(dialog.getByRole('link', { name: direct })).toBeFocused();
      if (width === 320) {
        const audit = await new AxeBuilder({ page }).include('#project-destinations').analyze();
        expect(audit.violations).toEqual([]);
      }
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(cover).toBeFocused();
    }

    if (testInfo.project.name === 'mobile') await button.tap();
    else await button.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: close }).click();
    await expect(button).toBeFocused();

    for (const [id, label] of [
      ['ledgerflow', labels[1]],
      ['autociclo', labels[1]]
    ]) {
      await page.locator('#estudo-' + id + ' .project-cover-link').click();
      const openDialog = page.getByRole('dialog');
      await expect(openDialog.locator('.destination-choices a').first()).toHaveText('Site ' + label);
      await page.keyboard.press('Escape');
    }

    await expect(page.locator('#estudo-dona-joana [data-project-destination]')).toHaveCount(0);
    await expect(page.locator('#estudo-dona-joana [data-open-destinations]')).toHaveCount(0);
    await page.locator('#estudo-dona-joana .project-cover-link').click();
    await expect(page).toHaveURL(new RegExp(prefix + '/projetos/dona-joana/$'));
    await expect(page.locator('main')).toContainText(pix);
    await expect(page.locator('main')).toContainText(sandbox);
    await expect(page.locator('main')).not.toContainText(/Asaas/);
    await expect(page.locator('main a[href*="github.com/oenzoalmeida/"]')).toHaveCount(0);
  });

  test(`Ver: destinos estáticos sem JavaScript (${prefix || 'pt'})`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:8000' });
    try {
      const page = await context.newPage();
      await page.goto(prefix + '/');
      const card = page.locator('#estudo-queueflow');
      await expect(card.getByRole('link', { name: 'Site ' + labels[1] })).toBeVisible();
      await expect(card.getByRole('link', { name: code })).toBeVisible();
      await expect(card.getByRole('link', { name: direct })).toBeVisible();
      await card.locator('.project-cover-link').click();
      await expect(page).toHaveURL(new RegExp(prefix + '/projetos/queueflow/$'));
    } finally {
      await context.close();
    }
  });
}

const portfolioDemos = [
  ['pentefino', 'pentefino'],
  ['conferevision', 'conferevision'],
  ['consumo-energia', 'energylab'],
  ['taskflow', 'nexoplan'],
  ['autociclo', 'autociclo'],
  ['queueflow', 'queuedesk']
];

for (const en of [false, true]) {
  test('Ver abre demos internas no idioma do catálogo (' + (en ? 'EN' : 'PT') + ')', async ({ page }) => {
    await page.goto(en ? '/en/' : '/');
    for (const [id, slug] of portfolioDemos) {
      await page.locator('#estudo-' + id + ' .project-cover-link').click();
      const pathname = '/demo/' + slug + '/' + (en ? 'en/' : '');
      const demo = page.getByRole('dialog').locator('.destination-choices a').first();
      await expect(demo).toHaveAttribute('href', 'https://portfolio-enzo-almeida.pages.dev' + pathname);
      const response = await page.request.get(pathname);
      expect(response.ok()).toBe(true);
      expect(await response.text()).toContain('<html lang="' + (en ? 'en' : 'pt-BR') + '">');
      await page.keyboard.press('Escape');
    }
    await page.locator('#estudo-syncflow .project-cover-link').click();
    await expect(page.getByRole('dialog').locator('.destination-choices a').first()).toHaveAttribute(
      'href', 'https://syncflow-demo-oe-bzgygpc9h0hub0h5.brazilsouth-01.azurewebsites.net'
    );
  });
}
