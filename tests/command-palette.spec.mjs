import { test, expect } from '@playwright/test';

// Estabilidade da busca global sob rede instavel, falhas do indice e entradas atipicas.

test('indice indisponivel na pagina inicial: usa os projetos do proprio documento', async ({ page }) => {
  await page.route('**/assets/search-index.json', (route) => route.abort());
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  await expect(page.locator('#cmdk-results [role="option"]')).toHaveCount(1);
});

test('indice indisponivel em estudo de caso: avisa indisponibilidade, sem "nenhum resultado", e recupera', async ({
  page
}) => {
  await page.route('**/assets/search-index.json', (route) => route.abort());
  await page.goto('/projetos/queueflow/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  await expect(page.locator('#cmdk-results')).toContainText(/Busca indispon/);
  await expect(page.locator('#cmdk-results')).not.toContainText(/Nenhum resultado/);
  await expect(page.locator('#cmdk-results [role="option"]')).toHaveCount(0);

  // A falha nao fica em cache: com a rede de volta, a proxima abertura busca de novo.
  await page.keyboard.press('Escape');
  await page.unroute('**/assets/search-index.json');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  // O indice completo inclui as secoes e tecnologias, ausentes no fallback do documento.
  await page.fill('#cmdk-input', 'PostgreSQL');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PostgreSQL');
});

test('falha unica do indice: tenta novamente antes de desistir', async ({ page }) => {
  let requests = 0;
  await page.route('**/assets/search-index.json', async (route) => {
    requests += 1;
    if (requests === 1) return route.abort();
    await route.continue();
  });
  await page.goto('/projetos/cofre/');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toBeVisible();
  expect(requests).toBe(2);
  await expect(page.locator('#cmdk-results')).not.toContainText(/Busca indispon/);
});

test('indice corrompido (JSON invalido): cai no fallback sem quebrar a pagina', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/assets/search-index.json', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"pt": [' })
  );
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  expect(errors).toEqual([]);
});

test('dispositivo sem conexao em estudo de caso: mensagem de indisponibilidade', async ({ page, context }) => {
  await page.goto('/projetos/queueflow/', { waitUntil: 'networkidle' });
  await context.setOffline(true);
  await page.keyboard.press('Control+k');
  await expect(page.locator('#cmdk-results')).toContainText(/Busca indispon/);
  await context.setOffline(false);
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'QueueFlow');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('QueueFlow');
});

test('aberturas simultaneas com indice pendente: a lista final corresponde ao estado atual', async ({ page }) => {
  let releaseIndex;
  const gate = new Promise((resolve) => (releaseIndex = resolve));
  await page.route('**/assets/search-index.json', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'PratoJ');
  // Fecha e reabre antes da primeira resposta chegar: o campo recomeca vazio.
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#cmdk-input')).toHaveValue('');
  await expect(page.locator('#cmdk-results')).toContainText(/Carregando/);
  releaseIndex();
  await expect(page.locator('#cmdk-results [role="option"]').first()).toBeVisible();
  await expect(page.locator('#cmdk-input')).toHaveValue('');
  await expect(page.locator('#cmdk-results')).not.toContainText(/Carregando/);
  await expect(page.locator('#cmdk-results [role="option"][aria-selected="true"]')).toHaveCount(1);
});

test('caracteres especiais e marcação nao quebram a busca nem injetam HTML', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.keyboard.press('Control+k');
  for (const term of ['<img src=x onerror=alert(1)>', '(', '.*', '"quoted"', '\\', 'a<b>c']) {
    await page.fill('#cmdk-input', term);
    await expect(page.locator('#cmdk-results')).toContainText(/Nenhum resultado/);
    await expect(page.locator('#cmdk-dialog img, #cmdk-dialog script, #cmdk-dialog b')).toHaveCount(0);
    await expect(page.locator('#cmdk-input')).toHaveValue(term);
  }
  expect(errors).toEqual([]);
});

test('acentos, maiusculas e idioma nao alteram o resultado', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  for (const term of ['PRATOJÁ', 'pratoja', 'PrAtOjÁ', '  pratojá  ']) {
    await page.fill('#cmdk-input', term);
    await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  }
  await page.goto('/en/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'pratojá');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('PratoJá');
  await page.fill('#cmdk-input', 'zzzz-sem-correspondencia');
  await expect(page.locator('#cmdk-results')).toContainText(/No matching results/);
});

test('Enter durante composicao de acentos (IME) nao ativa resultado nem navega', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#cmdk-results [role="option"]').first()).toBeVisible();
  await page.evaluate(() => {
    document.querySelector('#cmdk-input').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, isComposing: true })
    );
  });
  await expect(page.locator('#cmdk-dialog')).toBeVisible();
  expect(page.url()).toMatch(/\/$/);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/projetos\//);
});
