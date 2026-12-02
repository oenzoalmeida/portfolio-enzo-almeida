import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const lang of ['pt', 'en']) {
  const home = lang === 'en' ? '/en/' : '/';
  const caseUrl = lang === 'en' ? '/en/projetos/queueflow/' : '/projetos/queueflow/';

  test('busca, filtros combináveis, contagem, limpeza e estado vazio (' + lang + ')', async ({ page }) => {
    await page.goto(home);
    const count = page.locator('#results-count');
    await expect(count).toContainText('14');

    // Busca por nome
    const search = page.locator('#project-search');
    await search.fill('QueueFlow');
    await expect(page.locator('#estudo-queueflow')).toBeVisible();
    await expect(page.locator('#estudo-pratoja')).toBeHidden();
    await expect(count).toContainText('1');

    // Limpar via botão
    await page.locator('#clear-filters').click();
    await expect(count).toContainText('14');
    await expect(page.locator('#estudo-pratoja')).toBeVisible();

    // Filtros combináveis: categoria IA + acesso privado (PenteFino)
    await page.locator('[data-filter-category="ia"]').click();
    await page.locator('[data-filter-availability="private"]').click();
    await expect(page.locator('#estudo-pentefino')).toBeVisible();
    await expect(page.locator('#estudo-conferevision')).toBeHidden();
    await expect(count).toContainText('1');

    // Estado vazio: busca impossível
    await search.fill('tecnologia-inexistente-xyz');
    await expect(page.locator('#empty-projects')).toBeVisible();
    await expect(count).toContainText('0');

    // Limpar a partir do estado vazio
    await page.locator('#empty-projects [data-clear-filters]').click();
    await expect(page.locator('#empty-projects')).toBeHidden();
    await expect(count).toContainText('14');
  });

  test('competências técnicas clicáveis filtram projetos correspondentes (' + lang + ')', async ({ page }) => {
    await page.goto(home);
    const springBtn = page.locator('#tecnologias .skill-tag[data-tech="Spring Boot"]');
    await springBtn.click();
    await expect(springBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#active-tech-pill')).toContainText('Spring Boot');
    await expect(page.locator('#estudo-queueflow')).toBeVisible();
    await expect(page.locator('#estudo-pratoja')).toBeVisible();
    await expect(page.locator('#estudo-pentefino')).toBeVisible();
    await expect(page.locator('#estudo-autociclo')).toBeHidden();
  });

  test('estudo de caso possui TOC funcional, navegação anterior/próximo e JSON-LD (' + lang + ')', async ({ page }) => {
    await page.goto(caseUrl);
    const tocLinks = page.locator('.case-toc a');
    expect(await tocLinks.count()).toBeGreaterThanOrEqual(6);
    const firstHref = await tocLinks.first().getAttribute('href');
    expect(firstHref).toMatch(/^#sec-/);
    await expect(page.locator(firstHref)).toBeAttached();

    const pagerLinks = page.locator('.case-pager a');
    await expect(pagerLinks).toHaveCount(2);
    await pagerLinks.nth(1).click();
    await expect(page).toHaveURL(/conferevision\/$/);

    const ldScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ldScripts.some((txt) => txt.includes('SoftwareApplication'))).toBe(true);
  });
}

test('acesso integral aos 14 projetos com JavaScript desativado', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:8000' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('#projetos .tile')).toHaveCount(14);
  for (const tile of await page.locator('#projetos .tile').all()) {
    await expect(tile).toBeVisible();
  }
  await page.locator('.project-cover-link[href="/projetos/queueflow/"]').click();
  await expect(page).toHaveURL(/\/projetos\/queueflow\/$/);
  await expect(page.locator('.case-toc')).toBeVisible();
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
