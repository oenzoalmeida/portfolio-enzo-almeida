// Sistema unico de capas 1200x630 geradas no build diretamente a partir de content/projects.mjs.
// Capturas originais permanecem intactas; projetos sem captura recebem ilustracao identificada.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { projects } from '../content/projects.mjs';
import { indexedPng } from './png-indexed.mjs';

export const SRC = Object.fromEntries(
  projects.filter((p) => p.coverSource).map((p) => [p.id, p.coverSource])
);

export const NAMES = Object.fromEntries(projects.map((p) => [p.id, p.name]));

const AX = 0;
const AY = 0;
const AW = 1100;
const AH = 468;
const FX = 520;
const FW = 640;
const BARH = 30;
const SH = Math.round((FW * 993) / 1920);

function illustration(id, a) {
  if (id === 'cofre') {
    return (
      '<g transform="translate(' +
      (AX + AW / 2 - 330) +
      ',' +
      (AY + 110) +
      ')"><rect x="0" y="0" width="360" height="400" rx="26" fill="#14233b" stroke="' +
      a +
      '" stroke-width="6"/><circle cx="180" cy="190" r="104" fill="none" stroke="' +
      a +
      '" stroke-width="8"/><circle cx="180" cy="190" r="64" fill="#0f1b2e" stroke="' +
      a +
      '" stroke-width="5"/><path d="M180 126v128M116 190h128" stroke="' +
      a +
      '" stroke-width="6" stroke-linecap="round"/><circle cx="180" cy="190" r="14" fill="' +
      a +
      '"/><rect x="-14" y="80" width="14" height="60" rx="5" fill="' +
      a +
      '"/><rect x="-14" y="260" width="14" height="60" rx="5" fill="' +
      a +
      '"/></g><g transform="translate(' +
      (AX + AW / 2 + 70) +
      ',' +
      (AY + 150) +
      ')"><rect width="330" height="82" rx="14" fill="#1b2d49"/><rect x="24" y="24" width="34" height="34" rx="9" fill="' +
      a +
      '"/><rect x="76" y="26" width="170" height="12" rx="6" fill="#8aa4cc"/><rect x="76" y="48" width="110" height="10" rx="5" fill="#53688b"/><rect y="112" width="330" height="82" rx="14" fill="#1b2d49"/><rect x="24" y="136" width="34" height="34" rx="9" fill="' +
      a +
      '"/><rect x="76" y="138" width="140" height="12" rx="6" fill="#8aa4cc"/><rect x="76" y="160" width="190" height="10" rx="5" fill="#53688b"/><rect y="224" width="330" height="82" rx="14" fill="#1b2d49"/><rect x="24" y="248" width="34" height="34" rx="9" fill="' +
      a +
      '"/><rect x="76" y="250" width="180" height="12" rx="6" fill="#8aa4cc"/><rect x="76" y="272" width="90" height="10" rx="5" fill="#53688b"/></g>'
    );
  }
  return (
    '<g transform="translate(' +
    (AX + 150) +
    ',' +
    (AY + 90) +
    ')"><rect width="520" height="390" rx="18" fill="#101a2b" stroke="#2c3f5f" stroke-width="3"/><rect width="520" height="42" rx="18" fill="#1a2a44"/><circle cx="26" cy="21" r="6" fill="#f87171"/><circle cx="48" cy="21" r="6" fill="' +
    a +
    '"/><circle cx="70" cy="21" r="6" fill="#34d399"/><path d="M34 90l24 16-24 16" stroke="' +
    a +
    '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="76" y="98" width="220" height="12" rx="6" fill="#8aa4cc"/><rect x="34" y="152" width="300" height="12" rx="6" fill="#53688b"/><rect x="34" y="186" width="380" height="12" rx="6" fill="#53688b"/><rect x="34" y="220" width="250" height="12" rx="6" fill="#53688b"/><rect x="34" y="272" width="170" height="12" rx="6" fill="' +
    a +
    '"/><rect x="34" y="306" width="330" height="12" rx="6" fill="#53688b"/></g><g transform="translate(' +
    (AX + 760) +
    ',' +
    (AY + 120) +
    ')"><path d="M40 20V320" stroke="#2c3f5f" stroke-width="6"/>' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          '<circle cx="40" cy="' +
          (20 + i * 100) +
          '" r="20" fill="' +
          (i === 3 ? a : '#1b2d49') +
          '" stroke="' +
          a +
          '" stroke-width="5"/><rect x="86" y="' +
          (8 + i * 100) +
          '" width="' +
          (190 - i * 20) +
          '" height="14" rx="7" fill="#8aa4cc"/><rect x="86" y="' +
          (32 + i * 100) +
          '" width="' +
          (120 - i * 10) +
          '" height="10" rx="5" fill="#53688b"/>'
      )
      .join('') +
    '</g>'
  );
}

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
  const badge = real
    ? lang === 'pt'
      ? 'Captura real'
      : 'Real screenshot'
    : lang === 'pt'
      ? 'Capa ilustrativa'
      : 'Illustrative cover';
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
    const k = FW / 1100;
    inner =
      '<g transform="translate(' +
      FX +
      ',' +
      (fy + BARH + (SH - AH * k) / 2) +
      ') scale(' +
      k +
      ')">' +
      illustration(id, a) +
      '</g>';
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
  const bw = badge.length * 9 + 28;
  const bx = FX + FW - bw;
  const by = fy + BARH + SH + 16;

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
    '<text x="60" y="560" font-family="DejaVu Sans" font-size="15" fill="#8b9bb4">portfolio-enzo-almeida.vercel.app</text>' +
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
    BARH +
    '" fill="#1a2538"/></g>' +
    '<circle cx="' +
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
    '" font-family="DejaVu Sans" font-size="11" fill="#8b9bb4">portfolio-enzo-almeida.vercel.app/projetos/' +
    id +
    '</text>' +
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
    '<rect x="' +
    bx +
    '" y="' +
    by +
    '" width="' +
    bw +
    '" height="24" rx="12" fill="' +
    a +
    '" fill-opacity="' +
    (real ? '.22' : '.95') +
    '"/><text x="' +
    (bx + bw / 2) +
    '" y="' +
    (by + 17) +
    '" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="700" fill="' +
    (real ? '#e8eefc' : '#111827') +
    '">' +
    badge +
    '</text></svg>'
  );
}

export function renderCovers(out, projectList = projects) {
  mkdirSync(join(out, 'assets', 'covers'), { recursive: true });
  for (const project of projectList) {
    for (const lang of ['pt', 'en']) {
      const png = new Resvg(coverSvg(project, lang), {
        fitTo: { mode: 'width', value: 1200 },
        font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' }
      }).render();
      if (png.width !== 1200 || png.height !== 630) {
        throw Error('Dimensão da capa inválida: ' + project.id);
      }
      writeFileSync(
        join(out, 'assets', 'covers', project.id + (lang === 'en' ? '-en' : '') + '.png'),
        indexedPng(png.pixels, 1200, 630)
      );
    }
  }
  return projectList.length * 2;
}
