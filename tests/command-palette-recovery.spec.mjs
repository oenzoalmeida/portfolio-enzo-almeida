import { expect, test } from '@playwright/test';

const languages = [
  { prefix: '', contact: 'Contato profissional', unavailable: 'A busca completa está indisponível' },
  { prefix: '/en', contact: 'Professional contact', unavailable: 'The full search is unavailable' }
];

for (const { prefix, contact, unavailable } of languages) {
  for (const fromHome of [true, false]) {
    const start = prefix + (fromHome ? '/' : '/projetos/queueflow/');
    test('busca global se recupera sem recarregar a página em ' + start, async ({ page }) => {
      let requests = 0;
      await page.route('**/assets/search-index.json', async (route) => {
        requests += 1;
        if (requests !== 1) return route.continue();
        if (fromHome) return route.fulfill({ status: 503, body: '' });
        return route.fulfill({ json: { pt: [null], en: [null] } });
      });

      await page.goto(start);
      const trigger = page.locator('#cmdk-trigger');
      const dialog = page.locator('#cmdk-dialog');
      const input = dialog.getByRole('combobox');
      const options = dialog.getByRole('option');
      await trigger.click();

      if (fromHome) {
        await input.fill('LedgerFlow');
        await expect(options.first()).toContainText('LedgerFlow');
      }
      await input.fill(contact);
      await expect(dialog.getByRole('listbox')).toContainText(unavailable);
      await expect(options).toHaveCount(0);
      await expect(input).not.toHaveAttribute('aria-activedescendant', /.+/);
      expect(requests).toBe(1);

      await input.press('Escape');
      await expect(trigger).toBeFocused();
      await trigger.click();
      await input.fill(contact);
      await expect(options.first()).toContainText(contact);
      expect(requests).toBe(2);

      await input.press('Escape');
      await trigger.click();
      await input.fill('LedgerFlow');
      await expect(options.first()).toContainText('LedgerFlow');
      expect(requests).toBe(2);
      await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true });
      await expect(dialog).toBeVisible();
      await expect(page).toHaveURL(start);
      await input.press('Enter');
      await expect(page).toHaveURL(prefix + '/projetos/ledgerflow/');
    });
  }
}

test('busca global reaberta usa a consulta atual enquanto o índice carrega', async ({ page }) => {
  let requests = 0;
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  await page.route('**/assets/search-index.json', async (route) => {
    requests += 1;
    await gate;
    await route.continue();
  });

  await page.goto('/en/projetos/queueflow/');
  const trigger = page.locator('#cmdk-trigger');
  const dialog = page.locator('#cmdk-dialog');
  const input = dialog.getByRole('combobox');
  await trigger.click();
  await input.fill('QueueDesk');
  await expect.poll(() => requests).toBe(1);
  await input.press('Escape');
  await trigger.click();
  await input.fill('LedgerFlow');
  await expect(dialog.getByRole('listbox')).toContainText('Loading search index');
  await expect(input).not.toHaveAttribute('aria-activedescendant', /.+/);

  release();
  await expect(dialog.getByRole('option').first()).toContainText('LedgerFlow');
  await expect(input).toHaveValue('LedgerFlow');
  expect(requests).toBe(1);
});
