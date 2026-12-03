import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ids = [
  'pentefino',
  'mountrack',
  'dona-joana',
  'cofre',
  'devjourney',
  'queueflow',
  'conferevision',
  'eventpass',
  'pratoja',
  'autociclo',
  'taskflow',
  'sistema-estoque',
  'consumo-energia',
  'calculadora-python'
];
const privateIds = ['pentefino', 'mountrack', 'dona-joana', 'cofre', 'devjourney'];

for (const prefix of ['', '/en']) {
  test('uniform cover frames ' + prefix, async ({ page }) => {
    await page.goto(prefix + '/');
    const covers = page.locator('#projetos .uniform-cover');
    await expect(covers).toHaveCount(14);
    for (const cover of await covers.all()) {
      await cover.scrollIntoViewIfNeeded();
      await expect(cover.locator('.uniform-cover-heading')).toBeAttached();
      await expect(cover.locator('.uniform-cover-media')).toBeVisible();
      const im = cover.locator('img');
      await expect(im).toHaveCount(1);
      await im.evaluate(
        (i) =>
          i.complete ||
          new Promise((r) => {
            i.onload = i.onerror = r;
          })
      );
      const m = await im.evaluate((i) => ({
        loaded: i.naturalWidth > 0,
        w: i.clientWidth,
        h: i.clientHeight,
        nw: i.naturalWidth,
        nh: i.naturalHeight,
        // Bytes realmente transferidos pela variante escolhida pelo navegador.
        bytes: performance.getEntriesByName(i.currentSrc)[0]?.transferSize ?? 0
      }));
      expect(m.loaded).toBe(true);
      // Proporcao original 1200x630 preservada em qualquer variante responsiva.
      expect(Math.abs(m.nw / m.nh - 1200 / 630)).toBeLessThan(0.01);
      expect(Math.abs(m.w / m.h - 1200 / 630)).toBeLessThan(0.03);
      // Nitidez: a variante entregue tem ao menos 1 pixel por pixel CSS (independe da densidade da tela).
      expect(m.nw).toBeGreaterThanOrEqual(m.w);
      // Variante moderna (AVIF/WebP), nunca o PNG de 1200 px original.
      expect(m.bytes).toBeGreaterThan(0);
      expect(m.bytes).toBeLessThan(120 * 1024);
      expect(m.w).toBeGreaterThan(250);
      expect(
        await cover.evaluate((e) => ({
          width: e.clientWidth,
          height: e.clientHeight,
          scrollWidth: e.scrollWidth,
          scrollHeight: e.scrollHeight,
          ok: e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth + 1
        })),
        await cover.locator('.uniform-cover-heading').innerText()
      ).toMatchObject({ ok: true });
    }
    await expect(covers.locator('img')).toHaveCount(14);
    await expect(covers.locator('.cover-illustration')).toHaveCount(2);
  });

  test('case study structure ' + prefix, async ({ page }) => {
    for (const id of ids) {
      await page.goto(prefix + '/projetos/' + id + '/');
      const article = page.locator('main article');
      await expect(article.locator('.architecture-flow')).toHaveCount(2);
      await expect(article.locator('h2')).not.toHaveCount(0);
      expect(await article.locator('h2').count()).toBeGreaterThanOrEqual(6);
      await expect(article.locator('.evidence')).toHaveCount(1);
      await expect(
        article.getByRole('heading', {
          name: prefix ? 'Main features' : 'Principais funcionalidades',
          exact: true
        })
      ).toHaveCount(1);
      if (privateIds.includes(id)) {
        await expect(page.locator('main a[href*="github.com/oenzoalmeida/"]')).toHaveCount(0);
      }
    }
  });
}

test('Style Guide interno (/style-guide/): noindex, acessibilidade WCAG 2.1 AA e layout limpo', async ({
  page
}, info) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/style-guide/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  for (const img of await page.locator('main img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  expect(errors).toEqual([]);
  await page.screenshot({ path: info.outputPath('style-guide.png'), fullPage: true, animations: 'disabled' });

  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
});

test('segurança CSP estrita (sem unsafe-inline) e feeds públicos (llms.txt, robots.txt, sitemap.xml)', async ({
  page
}) => {
  const cspErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && /content security policy/i.test(msg.text())) {
      cspErrors.push(msg.text());
    }
  });

  for (const route of ['/', '/en/', '/projetos/queueflow/', '/acesso/queueflow/', '/style-guide/']) {
    const res = await page.goto(route);
    expect(res.ok()).toBeTruthy();
    const csp = res.headers()['content-security-policy'] || '';
    expect(csp).toContain("style-src 'self'");
    expect(csp).not.toContain('unsafe-inline');
  }
  expect(cspErrors).toEqual([]);

  const llms = await page.request.get('/llms.txt');
  expect(llms.ok()).toBeTruthy();
  const llmsText = await llms.text();
  expect(llmsText).toContain('Enzo Almeida');
  expect(llmsText).toContain('Zé Registra');
  expect(llmsText).not.toContain('github.com/oenzoalmeida/pentefino');

  const llmsFull = await page.request.get('/llms-full.txt');
  expect(llmsFull.ok()).toBeTruthy();

  const robots = await page.request.get('/robots.txt');
  expect(await robots.text()).toContain('Disallow: /style-guide/');
});
