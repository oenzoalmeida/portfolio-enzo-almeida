// Gera a versão publicada do portfólio exclusivamente em dist/.
// A fonte permanece em content/, scripts/ e nos ativos estáticos versionados.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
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

  const compacted = compactJs(bundled);
  return { count: coreFiles.length + modFiles.length, bytes: Buffer.byteLength(compacted), compacted };
}

function writePage(baseDir, relPath, content) {
  const full = join(baseDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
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

// 3. Geracao de paginas HTML e feeds diretamente em dist/
const output = 'dist';
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
writePage(output, 'index.html', renderHomePage(projects, 'pt'));
writePage(output, join('en', 'index.html'), renderHomePage(projects, 'en'));

for (const project of projects) {
  writePage(output, join('projetos', project.id, 'index.html'), renderCaseStudyPage(project, projects, 'pt'));
  writePage(
    output,
    join('en', 'projetos', project.id, 'index.html'),
    renderCaseStudyPage(project, projects, 'en')
  );
}

writePage(output, '404.html', renderNotFoundPage(projects));
writePage(output, join('style-guide', 'index.html'), renderStyleGuidePage(projects));
writePage(output, 'sitemap.xml', generateSitemapXml(projects, siteConfig));
writePage(output, 'robots.txt', generateRobotsTxt(siteConfig));
writePage(output, 'llms.txt', generateLlmsTxt(projects, siteConfig, experienceSteps));
writePage(output, 'llms-full.txt', generateLlmsFullTxt(projects, siteConfig, experienceSteps, skillGroups));
writePage(
  output,
  join('assets', 'search-index.json'),
  generateSearchIndexJson(projects, experienceSteps, skillGroups)
);

// 4. Copia apenas os arquivos estaticos de origem e consolida os bundles
writeFileSync(
  join(output, '_headers'),
  renderCloudflareHeaders(JSON.parse(readFileSync('vercel.json', 'utf8')))
);

// Slugs antigos dos estudos de caso e das páginas de acesso, já divulgados
// no LinkedIn, redirecionam para os nomes oficiais JobRelay e QueueDesk.
writeFileSync(
  join(output, '_redirects'),
  [
    '/projetos/syncflow /projetos/jobrelay/ 301',
    '/projetos/syncflow/ /projetos/jobrelay/ 301',
    '/en/projetos/syncflow /en/projetos/jobrelay/ 301',
    '/en/projetos/syncflow/ /en/projetos/jobrelay/ 301',
    '/projetos/queueflow /projetos/queuedesk/ 301',
    '/projetos/queueflow/ /projetos/queuedesk/ 301',
    '/en/projetos/queueflow /en/projetos/queuedesk/ 301',
    '/en/projetos/queueflow/ /en/projetos/queuedesk/ 301',
    '/acesso/syncflow /acesso/jobrelay/ 301',
    '/acesso/syncflow/ /acesso/jobrelay/ 301',
    '/en/acesso/syncflow /en/acesso/jobrelay/ 301',
    '/en/acesso/syncflow/ /en/acesso/jobrelay/ 301',
    '/acesso/queueflow /acesso/queuedesk/ 301',
    '/acesso/queueflow/ /acesso/queuedesk/ 301',
    '/en/acesso/queueflow /en/acesso/queuedesk/ 301',
    '/en/acesso/queueflow/ /en/acesso/queuedesk/ 301',
    ''
  ].join('\n')
);

for (const path of ['acesso', join('en', 'acesso'), 'academico', 'demo', 'og-image.png', 'og-image-v2.png']) {
  const destination = join(output, path);
  mkdirSync(dirname(destination), { recursive: true });
  cpSync(path, destination, { recursive: true });
}

mkdirSync(join(output, 'assets'), { recursive: true });
for (const assetPath of [
  'acesso.css',
  'style-guide.css',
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

// 5. Renderizacao das imagens Open Graph (1200x630) em PNG
mkdirSync(join(output, 'assets', 'og'), { recursive: true });
for (const project of projects) {
  const editorial = readEditorialCover(project, 'pt');
  if (editorial) {
    writeFileSync(join(output, 'assets', 'og', project.id + '.png'), editorial);
    const accessCover = join(output, 'acesso', project.id, 'capa.png');
    mkdirSync(dirname(accessCover), { recursive: true });
    writeFileSync(accessCover, editorial);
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

// 6. Renderizacao das capas padronizadas 1200x630 (PT-BR e EN)
const renderedCovers = renderCovers(output, projects);
const accessPages = ['acesso', join('en', 'acesso')].reduce(
  (total, path) =>
    total +
    readdirSync(join(output, path), { withFileTypes: true }).filter(
      (entry) => entry.isDirectory() && existsSync(join(output, path, entry.name, 'index.html'))
    ).length,
  0
);

console.log(
  `Build estático concluído: ${projects.length * 2 + 2} páginas principais, ${accessPages} páginas de acesso, 404, Style Guide, ${projects.length} imagens OG, ${renderedCovers} capas, CSS (${cssStats.count} módulos, ${cssStats.bytes} B) e JS (${jsStats.count} módulos, ${jsStats.bytes} B).`
);
