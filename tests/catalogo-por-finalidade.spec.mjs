import { expect, test } from '@playwright/test';

const expectedProjects = {
  authorial: ['pentefino', 'queuedesk', 'jobrelay', 'ledgerflow', 'taskflow', 'devjourney', 'routelab'],
  personal: ['autociclo', 'mountrack', 'dona-joana', 'cofre'],
  academic: ['conferevision', 'sistema-estoque', 'consumo-energia', 'calculadora-python', 'tls-lab']
};
const highlights = ['queuedesk', 'ledgerflow', 'jobrelay', 'pentefino', 'autociclo'];
const notFoundLinks = ['pentefino', 'queuedesk', 'jobrelay', 'ledgerflow', 'autociclo'];

for (const spec of [
  {
    prefix: '',
    title: 'Destaques',
    groups: ['Projetos autorais', 'Uso pessoal e familiar', 'Faculdade'],
    complementary: 'Projeto acadêmico complementar'
  },
  {
    prefix: '/en',
    title: 'Highlights',
    groups: ['Independent projects', 'Personal and family projects', 'Academic projects'],
    complementary: 'Additional academic project'
  }
]) {
  test(`catálogo por finalidade e destaques sem duplicar projetos (${spec.prefix || 'pt'})`, async ({
    page
  }) => {
    await page.goto(spec.prefix + '/');
    const cards = page.locator('#projetos .tile');
    await expect(cards).toHaveCount(16);
    await expect(page.locator('#projetos > .group-title')).toHaveText(spec.groups);
    const prefix = spec.prefix + '/projetos/';
    for (const [group, ids] of Object.entries(expectedProjects)) {
      const grid = page.locator(`[data-project-group="${group}"]`);
      const observedIds = await grid.locator('.tile').evaluateAll((items) => items.map((item) => item.id));
      expect(observedIds.sort()).toEqual(ids.map((id) => 'estudo-' + id).sort());
    }

    const highlightLinks = page
      .getByRole('region', { name: spec.title, exact: true })
      .locator('[data-featured-case-link]');
    await expect(highlightLinks).toHaveCount(5);
    expect(
      await highlightLinks.evaluateAll((items) => items.map((item) => item.getAttribute('href')))
    ).toEqual(highlights.map((id) => prefix + id + '/'));
    await expect(page.locator('#estudo-calculadora-python')).toContainText(spec.complementary);
    await expect(page.locator('#cronologia-academica a[href*="calculadora-python"]')).toHaveCount(0);
    await expect(page.locator('#cronologia-academica [role="listitem"]')).toHaveCount(6);

    await page.locator('#project-search').fill('PenteFino');
    await expect(page.locator('#results-count strong').nth(0)).toHaveText('1');
    await expect(page.locator('#results-count strong').nth(1)).toHaveText('16');
    await expect(page.locator('#estudo-pentefino')).toBeVisible();
    await expect(highlightLinks).toHaveCount(5);
    await highlightLinks.filter({ hasText: 'PenteFino' }).click();
    await expect(page).toHaveURL(new RegExp(prefix + 'pentefino/$'));
  });
}

test('atalhos da página 404 preservam a seleção de destaques', async ({ page }) => {
  const response = await page.goto('/rota-inexistente-destaques');
  expect(response.status()).toBe(404);
  const quickLinks = page.getByRole('region', { name: 'Acessos rápidos' }).getByRole('link');
  expect(await quickLinks.evaluateAll((items) => items.map((item) => item.getAttribute('href')))).toEqual(
    notFoundLinks.map((id) => '/projetos/' + id + '/')
  );
});
