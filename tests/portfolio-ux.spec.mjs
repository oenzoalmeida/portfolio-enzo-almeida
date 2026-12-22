import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const lang of ['pt', 'en']) {
  const home = lang === 'en' ? '/en/' : '/';
  const caseUrl = lang === 'en' ? '/en/projetos/queuedesk/' : '/projetos/queuedesk/';
  const cofreUrl = lang === 'en' ? '/en/projetos/cofre/' : '/projetos/cofre/';

  test('busca, filtros combináveis, contagem, limpeza e estado vazio (' + lang + ')', async ({ page }) => {
    await page.goto(home);
    const count = page.locator('#results-count');
    await expect(count).toContainText('16');

    // Busca por nome
    const search = page.locator('#project-search');
    await search.fill('QueueDesk');
    await expect(page.locator('#estudo-queuedesk')).toBeVisible();
    await expect(page.locator('#estudo-ledgerflow')).toBeHidden();
    await expect(count).toContainText('1');

    // Limpar via botão
    await page.locator('#clear-filters').click();
    await expect(count).toContainText('16');
    await expect(page.locator('#estudo-ledgerflow')).toBeVisible();

    // Filtros combináveis: categoria IA + código público
    await page.locator('[data-filter-category="ia"]').click();
    await page.locator('[data-filter-availability="open-source"]').click();
    await expect(page.locator('#estudo-pentefino')).toBeVisible();
    await expect(page.locator('#estudo-conferevision')).toBeVisible();
    await expect(count).toContainText('2');

    // Estado vazio: busca impossível
    await search.fill('tecnologia-inexistente-xyz');
    await expect(page.locator('#empty-projects')).toBeVisible();
    await expect(count).toContainText('0');

    // Limpar a partir do estado vazio
    await page.locator('#empty-projects [data-clear-filters]').click();
    await expect(page.locator('#empty-projects')).toBeHidden();
    await expect(count).toContainText('16');
  });

  test('demo online inclui so os projetos com demonstracao (' + lang + ')', async ({ page }) => {
    await page.goto(home);
    await expect(page.locator('#estudo-autociclo')).toBeVisible();
    await expect(page.locator('#estudo-taskflow')).toBeVisible();

    await page.locator('[data-filter-availability="demo"]').click();
    for (const id of ['calculadora-python', 'ledgerflow', 'devjourney', 'pentefino', 'conferevision', 'taskflow', 'autociclo']) {
      await expect(page.locator(`#estudo-${id}`)).toBeVisible();
    }
    for (const id of ['cofre', 'tls-lab']) {
      await expect(page.locator(`#estudo-${id}`)).toBeHidden();
    }

    await page.locator('#clear-filters').click();
    await expect(page.locator('#estudo-autociclo')).toBeVisible();
    await expect(page.locator('#estudo-taskflow')).toBeVisible();
  });

  test('estudo da calculadora mostra o NumeriLab e a evidencia numerica (' + lang + ')', async ({ page }) => {
    await page.goto(lang === 'en' ? '/en/projetos/calculadora-python/' : '/projetos/calculadora-python/');
    await expect(page.getByText(/Hilbert 8×8|8×8 Hilbert/)).toBeVisible();
    const app = page.getByRole('link', { name: lang === 'en' ? /^Open NumeriLab\b/ : /^Abrir NumeriLab\b/ });
    await expect(app.first()).toHaveAttribute('href', 'https://oenzoa-calculadora.web.app');
    await expect(page.getByRole('link', { name: /Hilbert experiment|Experimento Hilbert/ })).toHaveAttribute(
      'href', 'https://github.com/oenzoalmeida/calculadora-python/blob/0b0509037e9325b7c5ae2031b91be8dabd0f0af0/web/docs/EXPERIMENTOS.md#L67-L79'
    );
  });

  test(
    'competências técnicas clicáveis filtram projetos e exibem evidências práticas (' + lang + ')',
    async ({ page }) => {
      await page.goto(home);
      const springBtn = page.locator('#tecnologias .skill-tag[data-tech="Spring Boot"]');
      await expect(springBtn.locator('.skill-count')).toHaveText('3');
      await springBtn.click();
      await expect(springBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#active-tech-pill')).toContainText('Spring Boot');
      await expect(page.locator('#estudo-queuedesk')).toBeVisible();
      await expect(page.locator('#estudo-ledgerflow')).toBeVisible();
      await expect(page.locator('#estudo-pentefino')).toBeVisible();
      await expect(page.locator('#estudo-autociclo')).toBeHidden();

      // Painel de evidências práticas conectado a projetos reais
      const evidence = page.locator('#skill-evidence-panel');
      await expect(evidence).toBeVisible();
      await expect(evidence).toContainText('QueueDesk');
      await expect(evidence).toContainText('LedgerFlow');
      await expect(evidence).toContainText('PenteFino');
    }
  );

  test(
    'preserva filtros ao navegar para estudo de caso e retornar à listagem (' + lang + ')',
    async ({ page }) => {
      await page.goto(home);
      await page.locator('[data-filter-category="backend"]').click();
      await expect(page.locator('#results-count')).toContainText('3');
      await page.locator('#estudo-queuedesk .project-cover-link').click();
      await page.getByRole('dialog', { name: 'QueueDesk' }).locator('[data-destination-case]').click();
      await expect(page).toHaveURL(new RegExp(caseUrl + '$'));

      const backLink = page.locator('.case-back-actions a.back');
      await expect(backLink).toHaveAttribute('href', /\?cat=backend#projetos$/);
      await backLink.click();
      await expect(page).toHaveURL(/\?cat=backend#projetos$/);
      await expect(page.locator('[data-filter-category="backend"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#results-count')).toContainText('3');
    }
  );

  test(
    'estudo de caso possui breadcrumbs, TOC, projetos relacionados, pager e JSON-LD (' + lang + ')',
    async ({ page }) => {
      await page.goto(caseUrl);

      // Breadcrumbs e retorno por categoria
      const breadcrumb = page.locator('nav.breadcrumb');
      await expect(breadcrumb).toBeVisible();
      await expect(breadcrumb.locator('li')).toHaveCount(4);
      await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('QueueDesk');
      await expect(page.locator('.back-category')).toHaveAttribute('href', /\?cat=backend#projetos$/);

      // TOC
      const tocLinks = page.locator('.case-toc a');
      expect(await tocLinks.count()).toBeGreaterThanOrEqual(6);
      const firstHref = await tocLinks.first().getAttribute('href');
      expect(firstHref).toMatch(/^#sec-/);
      await expect(page.locator(firstHref)).toBeAttached();

      // Projetos relacionados
      const relatedCards = page.locator('.related-projects .related-card');
      await expect(relatedCards).toHaveCount(3);

      // Navegação anterior / próximo
      const pagerLinks = page.locator('.case-pager a');
      await expect(pagerLinks).toHaveCount(2);
      await pagerLinks.nth(1).click();
      await expect(page).toHaveURL(/conferevision\/$/);

      // Dados estruturados JSON-LD (Person, BreadcrumbList e SoftwareApplication)
      const ldScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(ldScripts.some((txt) => txt.includes('BreadcrumbList'))).toBe(true);
      expect(ldScripts.some((txt) => txt.includes('SoftwareApplication'))).toBe(true);
    }
  );

  test(
    'Command Palette abre por botão e Ctrl+K, filtra, navega por teclado e fecha por Esc (' + lang + ')',
    async ({ page }) => {
      await page.goto(home);
      const trigger = page.locator('#cmdk-trigger');
      await trigger.click();

      const dialog = page.locator('#cmdk-dialog');
      await expect(dialog).toBeVisible();
      const input = page.locator('#cmdk-input');
      await expect(input).toBeFocused();

      await input.fill('ConfereVision');
      const firstOption = page.locator('#cmdk-results [role="option"]').first();
      await expect(firstOption).toContainText('ConfereVision');

      // Fecha com Escape e restaura foco ao gatilho
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();

      // Abre via atalho Ctrl+K e navega até o estudo de caso com Enter
      await page.keyboard.press('Control+k');
      await expect(dialog).toBeVisible();
      await input.fill('ConfereVision');
      await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('ConfereVision');
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp((lang === 'en' ? '/en' : '') + '/projetos/conferevision/$'));
    }
  );

  test(
    'galeria Lightbox amplia capturas, navega com teclado e distingue ilustrações (' + lang + ')',
    async ({ page }) => {
      await page.goto(caseUrl);
      const firstTrigger = page.locator('[data-lightbox-trigger]').first();
      await firstTrigger.click();

      const dialog = page.locator('#lightbox-dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('[data-lb-counter]')).toHaveText('1 / 3');
      await expect(dialog.locator('[data-lb-badge]')).toContainText(
        lang === 'en' ? 'Real screenshot' : 'Captura real'
      );

      // Navegação por teclado entre capturas
      await page.keyboard.press('ArrowRight');
      await expect(dialog.locator('[data-lb-counter]')).toHaveText('2 / 3');
      await page.keyboard.press('ArrowLeft');
      await expect(dialog.locator('[data-lb-counter]')).toHaveText('1 / 3');

      // Fechamento por Escape com restauração de foco
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(firstTrigger).toBeFocused();

      // Projeto privado com capturas de ambiente isolado: sem selo ilustrativo
      await page.goto(cofreUrl);
      await expect(page.locator('[data-lightbox-trigger]').first()).toBeAttached();
      await expect(page.locator('body')).not.toContainText(
        lang === 'en' ? 'Illustrative representation' : 'Representação ilustrativa'
      );
    }
  );
}

test('Command Palette preserva o texto digitado antes de o índice de busca terminar de carregar', async ({
  page
}) => {
  // Simula conexao lenta: a resposta do indice so chega depois que o visitante ja digitou.
  let releaseIndex;
  const indexGate = new Promise((resolve) => (releaseIndex = resolve));
  await page.route('**/assets/search-index.json', async (route) => {
    await indexGate;
    await route.continue();
  });

  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.fill('#cmdk-input', 'LedgerFl');

  // Enquanto o indice nao chega: mensagem de carregamento, sem resultados e sem "nenhum resultado".
  await expect(page.locator('#cmdk-results [role="option"]')).toHaveCount(0);
  await expect(page.locator('#cmdk-results')).toContainText(/Carregando/);

  releaseIndex();
  await expect(page.locator('#cmdk-results [role="option"]')).toHaveCount(1);
  await expect(page.locator('#cmdk-results [role="option"]').first()).toContainText('LedgerFlow');
  await expect(page.locator('#cmdk-input')).toHaveValue('LedgerFl');
});

test('página 404 personalizada retorna HTTP 404, acessibilidade WCAG 2.1 AA e links de retorno', async ({
  page
}) => {
  const response = await page.goto('/rota-inexistente-validacao-404');
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('main a[href="/"]')).toBeVisible();
  await expect(page.locator('main a[href="/en/"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
});

test('acesso integral aos 16 projetos com JavaScript desativado', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:8000' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('#projetos .tile')).toHaveCount(16);
  for (const tile of await page.locator('#projetos .tile').all()) {
    await expect(tile).toBeVisible();
  }
  await page.locator('.project-cover-link[href="/projetos/queuedesk/"]').click();
  await expect(page).toHaveURL(/\/projetos\/queuedesk\/$/);
  await expect(page.locator('nav.breadcrumb')).toBeVisible();
  await expect(page.locator('.case-toc')).toBeVisible();
  await expect(page.locator('.related-projects .related-card')).toHaveCount(3);
  await expect(page.locator('.case-pager a')).toHaveCount(2);
  await ctx.close();
});

test('tablet (768x1024): sem rolagem horizontal e acessibilidade WCAG 2.1 AA', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
});
