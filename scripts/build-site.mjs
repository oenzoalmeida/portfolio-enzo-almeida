// Pipeline de build estatico deterministico:
// 1. Valida schema e paridade PT-BR/EN da fonte unica de verdade (content/).
// 2. Consolida CSS (assets/css/* -> assets/site.css) e JS (assets/js/* -> assets/site.js).
// 3. Gera paginas HTML (/, /en/, 28 estudos de caso, 404.html, /style-guide/) e feeds (sitemap.xml, robots.txt, llms.txt, llms-full.txt, search-index.json).
// 4. Monta dist/ somente com artefatos necessarios de publicacao e gera 14 OG PNGs + 28 capas 1200x630.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { projects } from '../content/projects.mjs';
import { experienceSteps, siteConfig, skillGroups, translations } from '../content/site.mjs';
import { validateProjectsData, validateSiteData } from '../content/schema.mjs';
import { renderHomePage } from './templates/home.mjs';
import { renderCaseStudyPage } from './templates/case-study.mjs';
import { renderNotFoundPage } from './templates/not-found.mjs';
import { renderStyleGuidePage } from './templates/style-guide.mjs';
import {
  generateLlmsFullTxt,
  generateLlmsTxt,
  generateRobotsTxt,
  generateSearchIndexJson,
  generateSitemapXml
} from './templates/feeds.mjs';
import { coverSvg, readEditorialCover, renderCovers } from './covers.mjs';
import { renderCloudflareHeaders } from './hosting-headers.mjs';

function stripModuleSyntax(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?;\s*$/gm, '')
    .replace(/^\s*export\s+(?=(?:async\s+)?function|const|let|var)/gm, '')
    .trim();
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s*([{};:,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s{2,}/g, ' ')
    .trim() + '\n';
}

function bundleCss() {
  const cssModules = readdirSync(join('assets', 'css'))
    .filter((f) => f.endsWith('.css'))
    .sort();
  const bundled =
    cssModules.map((f) => readFileSync(join('assets', 'css', f), 'utf8').trim()).join('\n\n') + '\n';
  writeFileSync(join('assets', 'site.css'), bundled);
  const minified = minifyCss(bundled);
  return { count: cssModules.length, bytes: Buffer.byteLength(minified), minified };
}

function compactJs(js) {
  return (
    js
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('//'))
      .join('\n') + '\n'
  );
}

function bundleJs() {
  const coreFiles = ['filter-engine.mjs', 'search-rank.mjs'].map((f) =>
    stripModuleSyntax(readFileSync(join('assets', 'js', 'core', f), 'utf8'))
  );
  const modFiles = readdirSync(join('assets', 'js', 'modules'))
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => readFileSync(join('assets', 'js', 'modules', f), 'utf8').trim());

  const projectIdsJson = JSON.stringify(projects.map((p) => p.id));
  const bundled = [
    '// Bundle gerado automaticamente por scripts/build-site.mjs a partir de assets/js/.',
    '// Nao edite diretamente; altere os modulos em assets/js/core/ ou assets/js/modules/.',
    '(function () {',
    "  'use strict';",
    `  const PORTFOLIO_PROJECT_IDS = ${projectIdsJson};`,
    '',
    ...coreFiles,
    '',
    ...modFiles,
    '',
    '  const boot = () => {',
    '    initNavigation(PORTFOLIO_PROJECT_IDS);',
    '    initProjectFilters();',
    '    initCommandPalette();',
    '    initLightbox();',
    '    initVisualEffects();',
    '    initProjectDestinations();',
    '  };',
    '',
    "  if (document.readyState === 'loading') {",
    "    document.addEventListener('DOMContentLoaded', boot);",
    '  } else {',
    '    boot();',
    '  }',
    '})();',
    ''
  ].join('\n');

  writeFileSync(join('assets', 'site.js'), bundled);
  const compacted = compactJs(bundled);
  return { count: coreFiles.length + modFiles.length, bytes: Buffer.byteLength(compacted), compacted };
}

function writePage(baseDir, relPath, content) {
  const full = join(baseDir, relPath);
  const dir = full.slice(0, Math.max(full.lastIndexOf('/'), full.lastIndexOf('\\')));
  if (dir) mkdirSync(dir, { recursive: true });
  writeFileSync(full, content);
}

// 1. Validacao de dados antes de gerar qualquer artefato
const dataErrors = [
  ...validateProjectsData(projects),
  ...validateSiteData(siteConfig, translations, experienceSteps, skillGroups)
];
if (dataErrors.length > 0) {
  console.error('Erros de validacao nos dados centralizados:\n- ' + dataErrors.join('\n- '));
  process.exit(1);
}

// 2. Bundle de CSS e JS
const cssStats = bundleCss();
const jsStats = bundleJs();

// 3. Geracao de paginas HTML e feeds (mantidos sincronizados na raiz e copiados para dist/)
writePage('.', 'index.html', renderHomePage(projects, 'pt'));
writePage('.', join('en', 'index.html'), renderHomePage(projects, 'en'));

for (const project of projects) {
  writePage('.', join('projetos', project.id, 'index.html'), renderCaseStudyPage(project, projects, 'pt'));
  writePage(
    '.',
    join('en', 'projetos', project.id, 'index.html'),
    renderCaseStudyPage(project, projects, 'en')
  );
}

writePage('.', '404.html', renderNotFoundPage(projects));
writePage('.', join('style-guide', 'index.html'), renderStyleGuidePage(projects));
writeFileSync('sitemap.xml', generateSitemapXml(projects, siteConfig));
writeFileSync('robots.txt', generateRobotsTxt(siteConfig));
writeFileSync('llms.txt', generateLlmsTxt(projects, siteConfig, experienceSteps));
writeFileSync('llms-full.txt', generateLlmsFullTxt(projects, siteConfig, experienceSteps, skillGroups));
writeFileSync(
  join('assets', 'search-index.json'),
  generateSearchIndexJson(projects, experienceSteps, skillGroups)
);

// 4. Montagem limpa de dist/ (sem fragmentos fonte assets/css/, assets/js/ nem thumbnails obsoletos)
const output = 'dist';
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
writeFileSync(
  join(output, '_headers'),
  renderCloudflareHeaders(JSON.parse(readFileSync('vercel.json', 'utf8')))
);

for (const path of [
  'index.html',
  '404.html',
  'en',
  'projetos',
  'acesso',
  'academico',
  'style-guide',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'og-image.png',
  'og-image-v2.png'
]) {
  cpSync(path, join(output, path), { recursive: true });
}

mkdirSync(join(output, 'assets'), { recursive: true });
for (const assetPath of [
  'acesso.css',
  'style-guide.css',
  'search-index.json',
  'curriculo-enzo-almeida.pdf',
  'curriculo-enzo-almeida-en.pdf',
  'perfil-profissional-enzo-almeida.pdf',
  'professional-profile-enzo-almeida.pdf',
  'profile',
  'projects'
]) {
  cpSync(join('assets', assetPath), join(output, 'assets', assetPath), { recursive: true });
}
writeFileSync(join(output, 'assets', 'site.css'), cssStats.minified);
writeFileSync(join(output, 'assets', 'site.js'), jsStats.compacted);

// 5. Renderizacao das 14 imagens Open Graph (1200x630) em PNG
mkdirSync(join(output, 'assets', 'og'), { recursive: true });
for (const project of projects) {
  const editorial = readEditorialCover(project, 'pt');
  if (editorial) {
    writeFileSync(join(output, 'assets', 'og', project.id + '.png'), editorial);
    // Keep the existing LinkedIn access URL and its two destination buttons.
    const accessCover = join(output, 'acesso', project.id, 'capa.png');
    if (existsSync(accessCover)) writeFileSync(accessCover, editorial);
    continue;
  }
  const customSvgPath = join('assets', 'og', project.id + '.svg');
  const svg = existsSync(customSvgPath)
    ? readFileSync(customSvgPath, 'utf8')
    : coverSvg(project, 'pt');
  const renderer = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' }
  });
  const png = renderer.render();
  if (png.width !== 1200 || png.height !== 630) {
    throw Error('Dimensão OG inválida: ' + project.id);
  }
  writeFileSync(join(output, 'assets', 'og', project.id + '.png'), png.asPng());
}

// 6. Renderizacao das 28 capas padronizadas 1200x630 (PT-BR e EN)
const renderedCovers = renderCovers(output, projects);

console.log(
  `Build estático concluído: ${projects.length * 2 + 2} páginas principais, 12 páginas de acesso, 404, Style Guide, ${projects.length} imagens OG, ${renderedCovers} capas, CSS (${cssStats.count} módulos, ${cssStats.bytes} B) e JS (${jsStats.count} módulos, ${jsStats.bytes} B).`
);
