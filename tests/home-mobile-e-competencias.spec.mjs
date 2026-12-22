import { expect, test } from '@playwright/test';

for (const [route, primary, resume, career, navName] of [
  ['/', 'Projetos', 'Currículo', 'Desenvolvedor de Software Júnior', 'Ir para um grupo de projetos'],
  ['/en/', 'Projects', 'Resume', 'Junior Software Developer', 'Jump to a project group']
]) {
  test(`home direta, atalhos e filtros preservados (${route})`, async ({ page }) => {
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(route);
      const hero = page.locator('.hero');
      await expect(hero.locator('.role')).toHaveText(career);
      const ctas = hero.locator('.cta a');
      await expect(ctas).toHaveText([primary, resume]);
      await expect(ctas.first()).toHaveAttribute('href', '#projetos');
      await expect(ctas.last()).toHaveAttribute('href', /curriculo.*\.pdf$/);
      if (width < 700) {
        expect((await ctas.last().boundingBox()).y + (await ctas.last().boundingBox()).height).toBeLessThan(
          (await hero.locator('.hero-photo').boundingBox()).y
        );
      }
      for (const cta of await ctas.all()) {
        const bounds = await cta.boundingBox();
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(844);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }

    const nav = page.getByRole('navigation', { name: navName });
    for (const id of ['projetos-autorais', 'uso-pessoal-familiar', 'faculdade']) {
      await nav.locator(`a[href="${route}#${id}"]`).click();
      await expect(page).toHaveURL(new RegExp('#' + id + '$'));
      await expect(page.locator('#' + id)).toBeVisible();
    }
    await expect(page.locator('#destaques [data-featured-case-link]')).toHaveCount(5);
    await expect(page.locator('#projetos .project-cover-link')).toHaveCount(16);
    await expect(page.locator('#estudo-queuedesk .project-cover-link')).toHaveAccessibleName(
      route === '/' ? 'Ver projeto: QueueDesk' : 'View project: QueueDesk'
    );
    await expect(page.locator('#contato a[href="https://github.com/oenzoalmeida"]')).toBeVisible();
    await expect(page.locator('#contato a[href*="linkedin.com/in/enzolara"]')).toBeVisible();
    const profile =
      route === '/' ? 'perfil-profissional-enzo-almeida.pdf' : 'professional-profile-enzo-almeida.pdf';
    await expect(page.locator(`#contato a[download][href="/assets/${profile}"]`)).toBeVisible();

    await page.locator('#project-search').fill('conferevision');
    await expect(page.locator('#results-count strong').first()).toHaveText('1');
    await expect(page.locator('#estudo-conferevision')).toBeVisible();
    await expect(page.locator('#estudo-queuedesk')).toBeHidden();
    await expect(page.locator('#destaques [data-featured-case-link]')).toHaveCount(5);
  });

  test(`contagens, filtros e evidências de Java e Flyway coincidem (${route})`, async ({ page }) => {
    await page.goto(route);
    for (const [tech, candidates] of [
      ['Java', ['QueueDesk', 'LedgerFlow', 'PenteFino']],
      ['Flyway', ['QueueDesk', 'LedgerFlow']]
    ]) {
      const button = page.locator(`#tecnologias .skill-tag[data-tech="${tech}"]`);
      await expect(button.locator('.skill-count')).toHaveText(String(candidates.length));
      await button.click();
      await expect(page.locator('#results-count strong').first()).toHaveText(String(candidates.length));
      const evidence = page.locator('#skill-evidence-panel .skill-evidence-list a strong');
      const listed = await evidence.allTextContents();
      expect(listed.sort()).toEqual(candidates.sort());
      await expect(page.locator('#estudo-queuedesk')).toBeVisible();
      await expect(page.locator('#estudo-ledgerflow')).toBeVisible();
      await expect(page.locator('#estudo-devjourney')).toBeHidden();
    }
  });
}
