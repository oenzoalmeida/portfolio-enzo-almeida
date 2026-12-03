// Validador estatico completo do build gerado em dist/:
// dados centralizados, paridade PT/EN, semantica HTML, SEO/JSON-LD, links internos,
// acessibilidade basica, seguranca/CSP, privacidade, 404, Style Guide, llms.txt e /acesso/.

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chdir } from 'node:process';
import { Script } from 'node:vm';
import { projects } from '../content/projects.mjs';
import { experienceSteps, siteConfig, skillGroups, translations } from '../content/site.mjs';
import { validateProjectsData, validateSiteData } from '../content/schema.mjs';

// 1. Validacao estrutural dos dados centralizados e paridade PT-BR/EN
const schemaErrors = [
  ...validateProjectsData(projects),
  ...validateSiteData(siteConfig, translations, experienceSteps, skillGroups)
];
assert.deepEqual(schemaErrors, [], 'Erros no schema de conteudo:\n' + schemaErrors.join('\n'));

// 2. Validacao dos cabecalhos de seguranca em vercel.json
const vercelCfg = JSON.parse(readFileSync('vercel.json', 'utf8'));
const globalHeaders = vercelCfg.headers.find((h) => h.source === '/(.*)')?.headers || [];
const cspHeader = globalHeaders.find((h) => h.key === 'Content-Security-Policy')?.value || '';
assert.ok(cspHeader.includes("style-src 'self'"), 'CSP deve restringir style-src a self');
assert.ok(!cspHeader.includes("'unsafe-inline'"), 'CSP nao deve conter unsafe-inline');
assert.ok(
  globalHeaders.some((h) => h.key === 'Cross-Origin-Opener-Policy'),
  'COOP ausente'
);

chdir('dist');

const ids = projects.map((p) => p.id);
const privateIds = projects.filter((p) => p.isPrivate).map((p) => p.id);
const paths = ['index.html', ...ids.map((id) => 'projetos/' + id + '/index.html')];
paths.push(...paths.map((p) => 'en/' + p));

const sitemap = readFileSync('sitemap.xml', 'utf8');
const robots = readFileSync('robots.txt', 'utf8');

function validateInternalLinks(html, sourcePath) {
  const foundIds = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(foundIds).size, foundIds.length, 'IDs duplicados em ' + sourcePath);

  for (const [, rawHref] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [pathAndQuery, hash] = rawHref.split('#');
    const cleanPath = pathAndQuery.split('?')[0];
    const local = cleanPath.endsWith('/') ? cleanPath + 'index.html' : cleanPath;
    assert.ok(existsSync('.' + local), `Link quebrado em ${sourcePath}: ${rawHref} -> ${local}`);
    if (hash) {
      assert.ok(
        readFileSync('.' + local, 'utf8').includes('id="' + hash + '"'),
        `Ancora ausente em ${sourcePath}: ${rawHref}`
      );
    }
  }
  for (const [, hash] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(foundIds.includes(hash), `Ancora local inexistente em ${sourcePath}: #${hash}`);
  }
}

// 3. Validacao das 30 paginas principais (2 homes + 28 estudos de caso)
for (const path of paths) {
  const html = readFileSync(path, 'utf8');
  const isEn = path.startsWith('en/');
  assert.ok(html.includes('lang="' + (isEn ? 'en' : 'pt-BR') + '"'), path + ' lang');
  assert.equal((html.match(/<main(?:\s|>)/g) || []).length, 1, path + ' <main>');
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path + ' <h1>');
  assert.match(html, /rel="canonical"/, path);
  assert.match(html, /property="og:image"/, path);
  assert.match(html, /property="og:site_name"/, path);
  assert.match(html, /name="twitter:title"/, path);
  assert.match(html, /name="twitter:description"/, path);
  assert.match(html, /name="twitter:image"/, path);
  assert.match(html, /rel="alternate" hreflang="pt-BR"/, path);
  assert.match(html, /rel="alternate" hreflang="en"/, path);
  assert.match(html, /rel="alternate" hreflang="x-default"/, path);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/enzolara\//, path);
  assert.doesNotMatch(html, /\sstyle="/, path + ' nao deve conter estilo inline');
  assert.doesNotMatch(html, /<style[\s>]/i, path + ' nao deve conter bloco <style>');
  assert.doesNotMatch(html, /data:application\/pdf;base64/, path);
  assert.doesNotMatch(html, /raw\.githubusercontent\.com/, path);
  assert.doesNotMatch(
    html,
    /oportunidades profissionais|career opportunities|open to work|disponível para contratação|buscando emprego|seeking (?:a job|new opportunities)/i,
    path
  );

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(tag, /\balt="[^"]+"/, path + ' img sem alt');
    assert.match(tag, /\bwidth="\d+"/, path + ' img sem width explicito');
    assert.match(tag, /\bheight="\d+"/, path + ' img sem height explicito');
  }

  // Todo PNG de conteudo e entregue por <picture> com fontes AVIF e WebP, e cada variante existe em dist/.
  const pictured = new Set();
  for (const [, inner] of html.matchAll(/<picture>([\s\S]*?)<\/picture>/g)) {
    assert.match(inner, /type="image\/webp"/, path + ' picture sem fonte WebP');
    if (/\.png"/.test(inner)) {
      assert.match(inner, /type="image\/avif"/, path + ' picture sem fonte AVIF');
    }
    for (const [, srcset] of inner.matchAll(/srcset="([^"]+)"/g)) {
      for (const url of srcset.split(', ').map((s) => s.split(' ')[0])) {
        assert.ok(existsSync('.' + url), path + ' variante de imagem ausente: ' + url);
      }
    }
    for (const [, src] of inner.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) pictured.add(src);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+\.png)"/g)) {
    assert.ok(pictured.has(src), path + ' PNG entregue sem <picture>: ' + src);
  }

  for (const [aTag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    assert.match(aTag, /\brel="[^"]*noopener[^"]*"/, path + ' link _blank sem noopener');
    assert.match(aTag, /\brel="[^"]*noreferrer[^"]*"/, path + ' link _blank sem noreferrer');
  }

  for (const tag of ['main', 'header', 'footer', 'article', 'nav']) {
    const opens = (html.match(new RegExp(`<${tag}(?:\\s|>)`, 'g')) || []).length;
    const closes = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    assert.equal(opens, closes, `Tags <${tag}> desbalanceadas em ${path}`);
  }

  validateInternalLinks(html, path);

  const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.ok(sitemap.includes(canonical), 'Canonical ausente do sitemap: ' + canonical);

  const og = html.match(
    /property="og:image" content="https:\/\/portfolio-enzo-almeida\.vercel\.app([^"]+)"/
  )[1];
  assert.ok(existsSync('.' + og), 'OG image ausente: ' + og);

  // Validar sintaxe de todos os blocos JSON-LD
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1])
  );
  assert.ok(
    ldBlocks.some((b) => b['@type'] === 'Person'),
    path + ' JSON-LD Person ausente'
  );
  if (path.includes('projetos/')) {
    assert.ok(
      ldBlocks.some((b) => b['@type'] === 'BreadcrumbList'),
      path + ' JSON-LD BreadcrumbList ausente'
    );
    assert.ok(
      ldBlocks.some((b) => b['@type'] === 'SoftwareApplication'),
      path + ' JSON-LD SoftwareApplication ausente'
    );
  } else {
    assert.ok(
      ldBlocks.some((b) => b['@type'] === 'WebSite'),
      path + ' JSON-LD WebSite ausente'
    );
  }

  // Projetos privados nunca expoem link de repositorio no <main>
  const slugMatch = path.match(/projetos\/([^/]+)\/index\.html$/);
  if (slugMatch && privateIds.includes(slugMatch[1])) {
    const mainHtml = html.match(/<main[\s\S]*?<\/main>/)?.[0] || '';
    assert.doesNotMatch(
      mainHtml,
      /github\.com\/oenzoalmeida\//i,
      path + ' projeto privado nao deve expor link de repositorio no main'
    );
  }
}

const home = readFileSync('index.html', 'utf8');
for (const id of ids) {
  assert.ok(home.includes('/projetos/' + id + '/'), 'Projeto ausente na home: ' + id);
}

for (const path of ['index.html', 'en/index.html']) {
  const html = readFileSync(path, 'utf8');
  assert.match(html, /Zé Registra/, path);
  assert.match(html, /"worksFor"\s*:/, path);
}

// 4. Validacao de JS, CSS e indice de busca
new Script(readFileSync('assets/site.js', 'utf8'));
assert.ok(existsSync('assets/site.css'), 'assets/site.css ausente');
assert.ok(existsSync('assets/acesso.css'), 'assets/acesso.css ausente');
for (const cssFile of ['assets/site.css', 'assets/acesso.css', 'assets/style-guide.css']) {
  const css = readFileSync(cssFile, 'utf8');
  const openBraces = (css.match(/\{/g) || []).length;
  const closeBraces = (css.match(/\}/g) || []).length;
  assert.equal(openBraces, closeBraces, cssFile + ': chaves CSS desbalanceadas');
  assert.doesNotMatch(css, /@import\b/i, cssFile + ': @import externo proibido');
  assert.doesNotMatch(css, /url\(\s*['"]?https?:/i, cssFile + ': recurso externo em CSS proibido');
}
const searchIndex = JSON.parse(readFileSync('assets/search-index.json', 'utf8'));
assert.ok(Array.isArray(searchIndex.pt) && searchIndex.pt.length >= 20, 'search-index pt invalido');
assert.ok(Array.isArray(searchIndex.en) && searchIndex.en.length >= 20, 'search-index en invalido');

// 5. Validacao de OG images (14) e capas padronizadas (28)
assert.ok(existsSync('og-image.png'), 'og-image.png ausente');
for (const id of ids) {
  const png = readFileSync('assets/og/' + id + '.png');
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.ok(png.length > 5000, 'Imagem OG possivelmente vazia: ' + id);
  assert.ok(readFileSync('projetos/' + id + '/index.html', 'utf8').includes('/assets/og/' + id + '.png'));

  for (const suffix of ['', '-en']) {
    const cov = readFileSync('assets/covers/' + id + suffix + '.png');
    assert.equal(cov.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(cov.readUInt32BE(16), 1200);
    assert.equal(cov.readUInt32BE(20), 630);
  }
}

// 6. Validacao dos 4 PDFs profissionais
for (const name of [
  'perfil-profissional-enzo-almeida.pdf',
  'professional-profile-enzo-almeida.pdf',
  'curriculo-enzo-almeida.pdf',
  'curriculo-enzo-almeida-en.pdf'
]) {
  const pdf = readFileSync('assets/' + name);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', name);
  assert.ok(pdf.length > 20000 && pdf.length < 1000000, name + ' tamanho inesperado: ' + pdf.length);
}
for (const [page, docs] of [
  ['index.html', ['perfil-profissional-enzo-almeida.pdf', 'curriculo-enzo-almeida.pdf']],
  ['en/index.html', ['professional-profile-enzo-almeida.pdf', 'curriculo-enzo-almeida-en.pdf']]
]) {
  const html = readFileSync(page, 'utf8');
  for (const doc of docs) assert.ok(html.includes('/assets/' + doc), page + ' sem link para ' + doc);
}

// 7. Validacao das 12 paginas de acesso compactas (/acesso/ e /en/acesso/)
const acesso = projects.filter((p) => p.hasCompactAccess).map((p) => p.id);
for (const id of acesso) {
  for (const en of [false, true]) {
    const p = (en ? 'en/' : '') + 'acesso/' + id + '/index.html';
    const html = readFileSync(p, 'utf8');
    assert.ok(html.includes('lang="' + (en ? 'en' : 'pt-BR') + '"'), p);
    assert.ok(
      html.includes(
        'rel="canonical" href="https://portfolio-enzo-almeida.vercel.app/' + p.replace('index.html', '') + '"'
      ),
      p + ' canonical'
    );
    assert.ok(
      html.includes('rel="alternate" hreflang="pt-BR"') &&
        html.includes('rel="alternate" hreflang="en"') &&
        html.includes('rel="alternate" hreflang="x-default"'),
      p + ' hreflang'
    );
    const og = html.match(
      /property="og:image" content="https:\/\/portfolio-enzo-almeida\.vercel\.app([^"]+)"/
    );
    assert.ok(og, p + ' og:image');
    assert.ok(existsSync('.' + og[1]), og[1]);
    assert.ok(html.includes((en ? '/en' : '') + '/projetos/' + id + '/'), p + ' sem link de detalhes');
    assert.doesNotMatch(html, /<script/i, p + ' nao deve ter script');
    assert.doesNotMatch(html, /<style[\s>]/i, p + ' nao deve ter <style> inline');
    assert.doesNotMatch(html, /\sstyle="/, p + ' nao deve ter style inline');
  }
  const capa = readFileSync('acesso/' + id + '/capa.png');
  assert.equal(capa.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(capa.readUInt32BE(16), 1200);
  assert.equal(capa.readUInt32BE(20), 630);
}
assert.ok(!existsSync('acesso/index.html'), 'nao deve existir pagina raiz de acesso');

// 8. Validacao de 404.html, /style-guide/, robots.txt, llms.txt e llms-full.txt
const html404 = readFileSync('404.html', 'utf8');
assert.match(html404, /name="robots" content="noindex, nofollow"/, '404 deve ser noindex');
assert.doesNotMatch(html404, /\sstyle="/, '404 nao deve ter style inline');
validateInternalLinks(html404, '404.html');
assert.ok(!sitemap.includes('404.html'), '404 nao deve estar no sitemap');

const styleGuide = readFileSync('style-guide/index.html', 'utf8');
assert.match(styleGuide, /name="robots" content="noindex, nofollow"/, 'style-guide deve ser noindex');
assert.doesNotMatch(styleGuide, /\sstyle="/, 'style-guide nao deve ter style inline');
validateInternalLinks(styleGuide, 'style-guide/index.html');
assert.ok(!sitemap.includes('/style-guide/'), 'style-guide nao deve estar no sitemap');
assert.ok(robots.includes('Disallow: /style-guide/'), 'robots.txt deve bloquear /style-guide/');
assert.ok(robots.includes('Sitemap: https://portfolio-enzo-almeida.vercel.app/sitemap.xml'));

for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
  const txt = readFileSync(llmsFile, 'utf8');
  assert.ok(txt.includes('Enzo Almeida'), llmsFile);
  assert.ok(txt.includes('Zé Registra'), llmsFile);
  for (const id of ids) assert.ok(txt.includes('/projetos/' + id + '/'), `${llmsFile} sem ${id}`);
  for (const priv of privateIds) {
    assert.doesNotMatch(
      txt,
      new RegExp(`github\\.com/oenzoalmeida/${priv}`, 'i'),
      `${llmsFile} vazou repo privado ${priv}`
    );
  }
  assert.ok(!txt.includes('\u2014'), `${llmsFile} contem travessao`);
}

// 9. Garante que fragmentos fonte nao foram copiados para dist/
assert.ok(!existsSync('assets/css'), 'dist/ nao deve expor assets/css/');
assert.ok(!existsSync('assets/js'), 'dist/ nao deve expor assets/js/');

console.log(
  `OK: ${paths.length} páginas principais, ${acesso.length * 2} páginas de acesso, 404, Style Guide (noindex), sitemap, llms.txt, schema PT/EN, CSP estrita, links e ativos validados.`
);
