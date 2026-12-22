// Sistema unico de capas 1200x630 geradas no build diretamente a partir de content/projects.mjs.
// Capturas originais permanecem intactas; projetos sem captura recebem capa tipografica neutra, sem imagem de app e sem selo.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { projects } from '../content/projects.mjs';
import { indexedPng } from './png-indexed.mjs';

export const SRC = Object.fromEntries(
  projects.filter((p) => p.coverSource).map((p) => [p.id, p.coverSource])
);

export const NAMES = Object.fromEntries(projects.map((p) => [p.id, p.name]));

const FX = 520;
const FW = 640;
const BARH = 30;
const SH = Math.round((FW * 993) / 1920);

const xml = (t) => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(t, max) {
  const out = [];
  let cur = '';
  for (const w of String(t || '').split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      out.push(cur);
      cur = w;
    } else {
      cur = cur ? cur + ' ' + w : w;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export function coverSvg(project, lang, assetsDir = 'assets/projects') {
  const id = project.id;
  const a = project.accent;
  const real = Boolean(project.coverSource);
  const loc = project[lang];
  const tags = (project.cardTags || []).slice(0, 3);
  const fy = Math.round((630 - (BARH + SH)) / 2) - 14;

  let inner;
  if (real) {
    const buf = readFileSync(join(assetsDir, project.coverSource));
    inner =
      '<image x="' +
      FX +
      '" y="' +
      (fy + BARH) +
      '" width="' +
      FW +
      '" height="' +
      SH +
      '" xlink:href="data:image/png;base64,' +
      buf.toString('base64') +
      '"/>';
  } else {
    inner =
      '<text x="' + (FX + FW / 2) + '" y="' + (fy + BARH + SH / 2 + 6) + '" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="26" fill="#a9b6cc">' +
      (lang === 'pt' ? 'Projeto privado' : 'Private project') +
      '</text>';
  }

  const lines = wrap(project.name, 13);
  const nameY = 250;
  const name = lines
    .map(
      (l, i) =>
        '<text x="60" y="' +
        (nameY + i * 56) +
        '" font-family="DejaVu Sans" font-weight="700" font-size="50" fill="#f4f7ff">' +
        xml(l) +
        '</text>'
    )
    .join('');

  let y = nameY + (lines.length - 1) * 56 + 40;
  const subLines = wrap(loc.coverSubtitle, 30).slice(0, 2);
  const sub = subLines
    .map(
      (l, i) =>
        '<text x="60" y="' +
        (y + i * 28) +
        '" font-family="DejaVu Sans" font-size="22" fill="#a9b6cc">' +
        xml(l) +
        '</text>'
    )
    .join('');

  y += subLines.length * 28 + 14;
  let cx = 60;
  const chips = tags
    .map((t) => {
      const w = t.length * 9 + 28;
      const r =
        '<rect x="' +
        cx +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="32" rx="7" fill="#16233a" stroke="#2f4566"/><text x="' +
        (cx + w / 2) +
        '" y="' +
        (y + 21) +
        '" text-anchor="middle" font-family="DejaVu Sans" font-size="15" fill="#d6e0f2">' +
        xml(t) +
        '</text>';
      cx += w + 10;
      return r;
    })
    .join('');

  const eyebrow = 'ENZO ALMEIDA · ' + (lang === 'pt' ? 'PROJETOS' : 'PROJECTS');
  const ew = eyebrow.length * 9.6 + 32;

  return (
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1020"/><stop offset="1" stop-color="#14203a"/></linearGradient><radialGradient id="r" cx=".9" cy=".05" r=".75"><stop offset="0" stop-color="' +
    a +
    '" stop-opacity=".30"/><stop offset="1" stop-color="' +
    a +
    '" stop-opacity="0"/></radialGradient><pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".035"/></pattern><clipPath id="c"><rect x="' +
    FX +
    '" y="' +
    fy +
    '" width="' +
    FW +
    '" height="' +
    (BARH + SH) +
    '" rx="12"/></clipPath></defs><rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#p)"/><rect width="1200" height="630" fill="url(#r)"/>' +
    '<rect x="60" y="116" width="' +
    ew +
    '" height="30" rx="15" fill="' +
    a +
    '" fill-opacity=".14" stroke="' +
    a +
    '" stroke-opacity=".6"/><text x="' +
    (60 + ew / 2) +
    '" y="136" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="13" letter-spacing="2" fill="' +
    a +
    '">' +
    eyebrow +
    '</text>' +
    name +
    sub +
    chips +
    '<text x="60" y="560" font-family="DejaVu Sans" font-size="15" fill="#8b9bb4">portfolio-enzo-almeida.pages.dev</text>' +
    '<g clip-path="url(#c)"><rect x="' +
    FX +
    '" y="' +
    fy +
    '" width="' +
    FW +
    '" height="' +
    (BARH + SH) +
    '" fill="#0d1523"/>' +
    inner +
    '<rect x="' +
    FX +
    '" y="' +
    fy +
    '" width="' +
    FW +
    '" height="' +
    (real ? BARH : 0) +
    '" fill="#1a2538"/></g>' +
    (real ? '<circle cx="' +
    (FX + 18) +
    '" cy="' +
    (fy + 15) +
    '" r="5" fill="#f87171"/><circle cx="' +
    (FX + 36) +
    '" cy="' +
    (fy + 15) +
    '" r="5" fill="#fbbf24"/><circle cx="' +
    (FX + 54) +
    '" cy="' +
    (fy + 15) +
    '" r="5" fill="#34d399"/>' +
    '<text x="' +
    (FX + 78) +
    '" y="' +
    (fy + 19) +
    '" font-family="DejaVu Sans" font-size="11" fill="#8b9bb4">portfolio-enzo-almeida.pages.dev/projetos/' +
    id +
    '</text>' : '') +
    '<rect x="' +
    FX +
    '" y="' +
    fy +
    '" width="' +
    FW +
    '" height="' +
    (BARH + SH) +
    '" rx="12" fill="none" stroke="' +
    a +
    '" stroke-opacity=".6" stroke-width="2"/>' +
    '</svg>'
  );
}

function editorialCoverPath(project, lang) {
  const suffix = lang === 'en' ? '-en' : '';
  // Capas editoriais versionadas antes da troca de slugs para os nomes oficiais.
  const legacyCoverIds = { jobrelay: 'syncflow', queuedesk: 'queueflow' };
  const coverId = legacyCoverIds[project.id] || project.id;
  return join('assets', 'editorial-covers', coverId + suffix + '.png');
}

export function hasEditorialCover(project, lang) {
  return existsSync(editorialCoverPath(project, lang));
}

export function readEditorialCover(project, lang) {
  const path = editorialCoverPath(project, lang);
  if (!hasEditorialCover(project, lang)) return null;
  const png = readFileSync(path);
  if (
    png.length < 5000 ||
    png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
    png.readUInt32BE(16) !== 1200 ||
    png.readUInt32BE(20) !== 630
  ) {
    throw new Error('Capa editorial PNG inválida: ' + path);
  }
  return png;
}

export function renderCovers(out, projectList = projects) {
  mkdirSync(join(out, 'assets', 'covers'), { recursive: true });
  for (const project of projectList) {
    for (const lang of ['pt', 'en']) {
      const path = join(out, 'assets', 'covers', project.id + (lang === 'en' ? '-en' : '') + '.png');
      const editorial = readEditorialCover(project, lang);
      if (editorial) {
        writeFileSync(path, editorial);
        continue;
      }
      const png = new Resvg(coverSvg(project, lang), {
        fitTo: { mode: 'width', value: 1200 },
        font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' }
      }).render();
      if (png.width !== 1200 || png.height !== 630) {
        throw Error('Dimensão da capa inválida: ' + project.id);
      }
      writeFileSync(path, indexedPng(png.pixels, 1200, 630));
    }
  }
  return projectList.length * 2;
}
