// Verificacao periodica de producao: todas as URLs do sitemap respondem 200 com o idioma certo,
// todos os links internos e ativos referenciados por essas paginas respondem 200, e os cabecalhos
// de seguranca e o X-Robots-Tag do style-guide continuam aplicados. Gera production-report.json.
import { writeFileSync } from 'node:fs';

const base = process.argv[2] || 'https://portfolio-enzo-almeida.vercel.app';
const headers = { 'user-agent': 'PortfolioLinkCheck/1.0', 'cache-control': 'no-cache' };
const results = { ok: [], falhas: [] };

async function get(url) {
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(25000), redirect: 'follow' });
    return response;
  } catch (e) {
    return { status: 0, ok: false, text: async () => '', headers: new Headers(), error: String(e.cause?.code || e.name) };
  }
}

const sitemap = await (await get(base + '/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length < 30) results.falhas.push(`sitemap com apenas ${urls.length} URLs`);

const internal = new Set();
const seenCanonical = new Set();
for (const url of urls) {
  const response = await get(url);
  const html = await response.text();
  const expectedLang = /\/en(\/|$)/.test(new URL(url).pathname) ? 'lang="en"' : 'lang="pt-BR"';
  const canonical = /rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  if (!response.ok || response.status !== 200) results.falhas.push(`${url} -> HTTP ${response.status} ${response.error || ''}`);
  else if (!html.includes(expectedLang)) results.falhas.push(`${url} -> idioma inesperado`);
  else if (canonical !== url) results.falhas.push(`${url} -> canonical ${canonical}`);
  else results.ok.push(url);
  seenCanonical.add(canonical);
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) internal.add(base + href);
  for (const [, src] of html.matchAll(/(?:src|data-lightbox-src)="(\/[^"]+)"/g)) internal.add(base + src);
  for (const [, srcset] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of srcset.split(', ')) internal.add(base + part.split(' ')[0]);
  }
}
for (const url of urls) {
  if (!seenCanonical.has(url)) results.falhas.push(`URL do sitemap sem pagina correspondente: ${url}`);
}

// Links internos: paginas e ativos, em paralelo limitado.
const queue = [...internal].filter((u) => !u.endsWith('/'));
const pending = queue.map(async (url) => {
  const response = await get(url);
  await response.text?.();
  if (!response.ok) results.falhas.push(`${url} -> HTTP ${response.status} ${response.error || ''}`);
  return response.ok;
});
const linkOk = (await Promise.all(pending)).filter(Boolean).length;

// Cabecalhos de seguranca em uma pagina e o noindex do style-guide.
const home = await get(base + '/');
const required = {
  'content-security-policy': "default-src 'self'",
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin'
};
for (const [name, value] of Object.entries(required)) {
  const actual = home.headers.get(name) || '';
  if (!actual.includes(value)) results.falhas.push(`cabecalho ${name}: esperado trecho "${value}", recebido "${actual.slice(0, 80)}"`);
}
const cacheAssets = (await get(base + '/assets/site.js')).headers.get('cache-control') || '';
if (!/max-age=\d+/.test(cacheAssets)) results.falhas.push('Cache-Control ausente em /assets/site.js');
const styleGuide = await get(base + '/style-guide/');
if (!/(noindex|none)/.test(styleGuide.headers.get('x-robots-tag') || '')) {
  results.falhas.push('X-Robots-Tag noindex ausente em /style-guide/');
}
const robots = await (await get(base + '/robots.txt')).text();
if (!robots.includes('Sitemap:')) results.falhas.push('robots.txt sem Sitemap');
const llms = await get(base + '/llms.txt');
if (!llms.ok) results.falhas.push('/llms.txt -> HTTP ' + llms.status);

const report = {
  verificadoEm: new Date().toISOString(),
  base,
  paginasOk: results.ok.length,
  linksInternosOk: linkOk,
  falhas: results.falhas
};
writeFileSync('production-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(results.falhas.length ? 1 : 0);
