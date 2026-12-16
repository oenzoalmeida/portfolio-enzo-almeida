import { expect, test } from '@playwright/test';

for (const [id, src, ptAccess, enAccess] of [
  ['queueflow', '/assets/projects/queueflow/02-dashboard.png', 'Aplicação com login', 'Sign-in required'],
  ['ledgerflow', '/assets/projects/ledgerflow/2-conciliacao-1440.png', 'Demo online', 'Live demo'],
  ['syncflow', '/assets/projects/syncflow/desktop-visao-geral.png', 'Demo online', 'Live demo']
]) {
  test(`resumo inicial e acesso do ${id}`, async ({ page }) => {
    for (const [prefix, title, access] of [
      ['', 'O projeto em resumo', ptAccess],
      ['/en', 'Project at a glance', enAccess]
    ]) {
      await page.goto(`${prefix}/projetos/${id}/`);
      const opening = page.getByRole('region', { name: title });
      await expect(opening.locator('dt')).toHaveCount(3);
      const shot = opening.locator(`img[src="${src}"]`);
      await expect(shot).toBeVisible();
      await expect(page.locator(`img[src="${src}"]`)).toHaveCount(1);
      const toc = page.locator('[data-case-toc]');
      await expect(toc).toHaveJSProperty('open', false);
      expect(await toc.getByRole('link', { includeHidden: true }).count()).toBeGreaterThan(12);
      const evidence = opening.getByRole('link');
      const anchor = await evidence.getAttribute('href');
      await expect(page.locator(anchor)).toBeAttached();
      await evidence.click();
      expect(new URL(page.url()).hash).toBe(anchor);
      await opening.locator('[data-lightbox-trigger]').click();
      await expect(page.locator('[data-lb-counter]')).toHaveText('1 / 3');
      await page.keyboard.press('Escape');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto(`${prefix}/`);
      await expect(page.locator(`#estudo-${id} [data-card-access]`)).toHaveText(access);
    }
  });
}
