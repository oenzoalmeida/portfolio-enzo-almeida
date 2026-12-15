import { expect, test } from '@playwright/test';

test('a cronologia é navegável nas duas versões e mantém os seis semestres', async ({ page }) => {
  for (const [route, title] of [
    ['/', 'Cronologia acadêmica'],
    ['/en/', 'Academic timeline']
  ]) {
    await page.goto(route);
    await page.getByRole('link', { name: title, exact: true }).click();
    await expect(page).toHaveURL(/#cronologia-academica$/);
    const timeline = page.getByRole('region', { name: title, exact: true });
    await expect(timeline.locator('.step small')).toHaveText([
      '2024/1',
      '2024/2',
      '2025/1',
      '2025/2',
      '2026/1',
      '2026/2'
    ]);
    await expect(timeline.getByRole('link')).toHaveCount(6);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      (await page.viewportSize()).width + 1
    );
  }
});

test('as demonstrações de 2024 abrem a partir da cronologia sob CSP estrita', async ({ page }) => {
  await page.goto('/');
  const timeline = page.getByRole('region', { name: 'Cronologia acadêmica' });
  await timeline.getByRole('link', { name: /descarte correto/i }).click();
  await expect(page).toHaveURL(/\/academico\/guia-descarte-eletronicos\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/eletrônicos/i);
  await page.goBack();
  await timeline.getByRole('link', { name: /criptografia/i }).click();
  await expect(page).toHaveURL(/\/academico\/selo-digital\/$/);
  await page.locator('#proteger').click();
  await expect(page.locator('#estado')).toContainText(/protegido/i);
  await page.locator('#abrir').click();
  await expect(page.locator('#estado')).toContainText(/original aberto/i);
  await page.locator('#alterar').click();
  await expect(page.locator('#resultado')).toContainText(/rejeitad/i);
});
