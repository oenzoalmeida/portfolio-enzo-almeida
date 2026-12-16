import { caseOpenings, caseOpeningLabels } from '../../content/case-openings.mjs';
import { hasEditorialCover } from '../covers.mjs';
// Template reutilizavel para as 28 paginas de estudos de caso (PT-BR e EN).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { categories, siteConfig, translations } from '../../content/site.mjs';
import { getRelatedProjects } from '../../assets/js/core/related.mjs';
import {
  esc,
  escAttr,
  personJsonLd,
  renderDocument,
  renderFooter,
  renderHead,
  renderHeader,
  slugify,
  tagLabel
} from './html.mjs';
import { coverAlt, coverUrl } from './home.mjs';

const pngDimCache = new Map();

function readPngDimensions(relSrc) {
  if (pngDimCache.has(relSrc)) return pngDimCache.get(relSrc);
  const localPath = join('.', relSrc.replace(/^\//, ''));
  let dims = null;
  if (existsSync(localPath)) {
    const buf = readFileSync(localPath);
    if (buf.length >= 24 && buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
      dims = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
  }
  pngDimCache.set(relSrc, dims);
  return dims;
}

export function renderCaseStudyPage(project, allProjects, lang) {
  const t = translations[lang];
  const cs = t.caseStudy;
  const loc = project[lang];
  const detail = loc.caseStudy;
  const opening = caseOpenings[project.id];
  const canonicalPath = t.casePrefix + project.id + '/';
  const altPath = t.altCasePrefix + project.id + '/';
  const categoryObj = categories.find((c) => c.id === project.category);
  const categoryLabel = categoryObj ? categoryObj.label[lang] : project.category;
  const categoryHref = `${t.homeUrl}?cat=${encodeURIComponent(project.category)}#projetos`;

  // Dados estruturados verificaveis (Person + BreadcrumbList + SoftwareApplication)
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: cs.breadcrumbHome,
        item: siteConfig.baseUrl + t.homeUrl
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: cs.breadcrumbProjects,
        item: siteConfig.baseUrl + t.homeUrl + '#projetos'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.name,
        item: siteConfig.baseUrl + canonicalPath
      }
    ]
  };

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: loc.metaDesc,
    url: siteConfig.baseUrl + canonicalPath,
    applicationCategory: project.applicationCategory || 'DeveloperApplication',
    operatingSystem: 'Web',
    inLanguage: t.langAttr,
    author: { '@type': 'Person', name: siteConfig.author.name },
    keywords: project.tags.join(', '),
    ...(project.links.repo && !project.isPrivate ? { sameAs: project.links.repo } : {})
  };

  const head = renderHead({
    lang,
    title: `${project.name} | Enzo Almeida`,
    description: loc.metaDesc,
    ogTitle: `${project.name} | Enzo Almeida`,
    ogDescription: loc.ogDesc,
    canonicalPath,
    altPaths: {
      pt: `/projetos/${project.id}/`,
      en: `/en/projetos/${project.id}/`
    },
    ogImagePath: `/assets/og/${project.id}.png`,
    ogImageAlt:
      lang === 'pt'
        ? `${project.name} | Projeto de Enzo Almeida`
        : `${project.name} | Project by Enzo Almeida`,
    jsonLdBlocks: [personJsonLd(lang), breadcrumbLd, softwareLd]
  });

  const header = renderHeader({ lang, altHref: altPath });

  // Coletor de secoes para montar TOC com IDs unicos deterministicamente
  const headings = [];
  const usedIds = new Set();
  const h2 = (title) => {
    let hid = 'sec-' + slugify(title);
    let n = 2;
    while (usedIds.has(hid)) {
      hid = 'sec-' + slugify(title) + '-' + n;
      n += 1;
    }
    usedIds.add(hid);
    headings.push({ id: hid, text: title });
    return `<h2 id="${escAttr(hid)}">${esc(title)}</h2>`;
  };

  const ul = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

  // 1. Secoes editoriais principais do estudo de caso
  const editorialHtml = loc.sections
    .map((section) => {
      const parts = [h2(section.heading)];
      if (section.paragraphs) {
        parts.push(...section.paragraphs.map((p) => `<p>${esc(p)}</p>`));
      }
      if (section.items) {
        parts.push(ul(section.items));
      }
      if (section.flow) {
        parts.push(
          `<ol class="architecture-flow" aria-label="${escAttr(cs.archFlowAria)}">${section.flow.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>`
        );
      }
      return parts.join('');
    })
    .join('');

  // 2. Bloco estruturado aprofundado (Disponibilidade .. Situacao atual)
  const availHtml =
    '<dl class="availability">' +
    detail.avail
      .map(
        (value, idx) =>
          `<div><dt>${esc(idx === 1 && project.appAccess ? cs.appLabel : cs.availLabels[idx])}</dt><dd>${esc(value)}</dd></div>`
      )
      .join('') +
    '</dl>';

  const flowHtml =
    `<ol class="architecture-flow" aria-label="${escAttr(cs.simplifiedFlowAria)}">` +
    detail.flow.map((step) => `<li>${esc(step)}</li>`).join('') +
    '</ol>';

  const challengesHtml =
    '<ul class="challenges">' +
    detail.challenges
      .map(
        ([challenge, solution]) =>
          `<li><strong>${esc(cs.challengeLabel)}:</strong> ${esc(challenge)} <strong>${esc(cs.solutionLabel)}:</strong> ${esc(solution)}</li>`
      )
      .join('') +
    '</ul>';

  const enrichedHtml = [
    h2(cs.headings[0]),
    availHtml,
    h2(cs.headings[1]),
    `<p>${esc(detail.ctx)}</p>`,
    h2(cs.headings[2]),
    flowHtml,
    h2(cs.headings[3]),
    ul(detail.rules),
    h2(cs.headings[4]),
    challengesHtml,
    h2(cs.headings[5]),
    ul(detail.security),
    h2(cs.headings[6]),
    ul(detail.tests),
    h2(cs.headings[7]),
    ul(detail.learn),
    h2(cs.headings[8]),
    `<p>${esc(detail.status)}</p>`
  ].join('');

  // 3. Evidencias e galeria de capturas com suporte a Lightbox acessivel
  const evidenceParts = [];
  if (loc.evidence?.items) evidenceParts.push(ul(loc.evidence.items));
  if (loc.evidence?.paragraphs) {
    evidenceParts.push(...loc.evidence.paragraphs.map((p) => `<p>${esc(p)}</p>`));
  }
  const evidenceHtml = `${h2(cs.evidenceHeading)}<div class="evidence">${evidenceParts.join('')}</div>`;

  const evidenceHref = `#${headings.at(-1).id}`;
  const renderScreenshot = (shot, idx) => {
    const dims = readPngDimensions(shot.src);
    const dimAttrs = dims ? ` width="${dims.width}" height="${dims.height}"` : '';
    return [
      '<figure class="screenshot">',
      `<button type="button" class="screenshot-trigger" data-lightbox-trigger data-lightbox-index="${idx}" data-lightbox-src="${escAttr(shot.src)}" data-lightbox-alt="${escAttr(shot.alt)}" data-lightbox-caption="${escAttr(shot.caption)}" data-lightbox-kind="real" aria-label="${escAttr(cs.galleryZoomHint + ': ' + shot.alt)}">`,
      `<img alt="${escAttr(shot.alt)}" src="${escAttr(shot.src)}"${dimAttrs} loading="lazy" decoding="async"/>`,
      `<span class="screenshot-zoom-hint" aria-hidden="true">${esc(cs.galleryZoomHint)}</span>`,
      '</button>',
      `<figcaption>${esc(shot.caption)}</figcaption>`,
      '</figure>'
    ].join('');
  };
  const screenshots = loc.screenshots || [];
  const leadShot = opening && screenshots.find((shot) => shot.src === opening.shot);
  if (opening && !leadShot) throw Error(`Captura de abertura ausente: ${project.id} (${lang})`);
  const screenshotsHtml = screenshots
    .filter((shot) => shot !== leadShot)
    .map((shot, index) => renderScreenshot(shot, index + (leadShot ? 1 : 0)))
    .join('');
  const openingCopy = caseOpeningLabels[lang];
  const openingHtml = opening
    ? [
        '<section class="case-opening" aria-labelledby="case-opening-title">',
        `<h2 id="case-opening-title">${esc(openingCopy.title)}</h2>`,
        '<dl>',
        ...opening[lang].map(
          (value, index) => `<div><dt>${esc(openingCopy.fields[index])}</dt><dd>${esc(value)}</dd></div>`
        ),
        '</dl>',
        `<a class="case-evidence-link" href="${escAttr(evidenceHref)}">${esc(openingCopy.evidence)}</a>`,
        renderScreenshot(leadShot, 0),
        '</section>'
      ].join('')
    : '';

  // 4. Projetos relacionados (calculados por categoria e tecnologias em comum)
  const related = getRelatedProjects(project, allProjects, 3);
  const relatedHtml = [
    `<section class="related-projects" aria-labelledby="sec-related">`,
    `<h2 id="sec-related">${esc(cs.relatedHeading)}</h2>`,
    `<p class="related-intro">${esc(cs.relatedIntro)}</p>`,
    '<div class="related-grid">',
    related
      .map((rel) => {
        const relLoc = rel[lang];
        return [
          `<a class="related-card" href="${escAttr(t.casePrefix + rel.id + '/')}">`,
          `<span class="related-tagline">${esc(relLoc.tagline)}</span>`,
          `<strong>${esc(rel.name)}</strong>`,
          `<span class="related-summary">${esc(relLoc.summary)}</span>`,
          `<span class="related-tags">${rel.cardTags
            .slice(0, 3)
            .map((tag) => `<span>${esc(tagLabel(tag, lang))}</span>`)
            .join('')}</span>`,
          '</a>'
        ].join('');
      })
      .join(''),
    '</div>',
    '</section>'
  ].join('');

  // 5. Navegacao sequencial anterior / proximo
  const idx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(idx + 1) % allProjects.length];
  const pagerHtml = [
    `<nav class="case-pager" aria-label="${escAttr(cs.pagerAria)}">`,
    `<a href="${escAttr(t.casePrefix + prevProject.id + '/')}"><small>${esc(cs.prevLabel)}</small><strong>${esc(prevProject.name)}</strong></a>`,
    `<a class="pager-next" href="${escAttr(t.casePrefix + nextProject.id + '/')}"><small>${esc(cs.nextLabel)}</small><strong>${esc(nextProject.name)}</strong></a>`,
    '</nav>'
  ].join('');

  // 6. Indice de secoes (TOC) gerado a partir dos h2 coletados
  const tocHtml =
    headings.length >= 4
      ? `<nav class="case-toc" aria-label="${escAttr(cs.tocAria)}"><details${opening ? '' : ' open'} data-case-toc><summary class="case-toc-title">${esc(cs.tocTitle)}</summary><ol>${headings.map((item) => `<li><a href="#${escAttr(item.id)}">${esc(item.text)}</a></li>`).join('')}</ol></details></nav>`
      : '';

  // 7. Aside lateral
  const asideBlocksHtml = (loc.asideBlocks || [])
    .map((block) => {
      if (block.type === 'note') {
        return `<p>${esc(block.text)}</p>`;
      }
      const cls = block.variant === 'main' ? 'btn main' : 'btn';
      return `<a class="${cls}" href="${escAttr(block.href)}" rel="noopener noreferrer" target="_blank">${esc(block.label)}</a>`;
    })
    .join('');

  const asideCoverHtml = hasEditorialCover(project, lang)
    ? `<figure class="aside-cover"><img alt="${escAttr(coverAlt(project, lang))}" src="${escAttr(coverUrl(project.id, lang))}" width="1200" height="630" loading="lazy" decoding="async"/></figure>`
    : loc.hasAsideCover && project.coverSource
      ? `<figure class="aside-cover"><button type="button" class="screenshot-trigger" data-lightbox-trigger data-lightbox-index="0" data-lightbox-src="${escAttr(coverUrl(project.id, lang))}" data-lightbox-alt="${escAttr(coverAlt(project, lang))}" data-lightbox-caption="${escAttr(coverAlt(project, lang))}" data-lightbox-kind="real" aria-label="${escAttr(cs.galleryZoomHint + ': ' + coverAlt(project, lang))}"><img alt="${escAttr(coverAlt(project, lang))}" src="${escAttr(coverUrl(project.id, lang))}" width="1200" height="630" loading="lazy" decoding="async"/><span class="screenshot-zoom-hint" aria-hidden="true">${esc(cs.galleryZoomHint)}</span></button></figure>`
      : '';

  const asideHtml = `<aside><h3>${esc(cs.asideTitle)}</h3>${asideBlocksHtml}${asideCoverHtml}</aside>`;

  // Breadcrumb + links de retorno (todos os projetos + categoria)
  const navBarHtml = [
    '<div class="case-nav-bar">',
    `<nav class="breadcrumb" aria-label="${escAttr(cs.breadcrumbAria)}">`,
    '<ol>',
    `<li><a href="${escAttr(t.homeUrl)}">${esc(cs.breadcrumbHome)}</a></li>`,
    `<li><a href="${escAttr(t.homeUrl + '#projetos')}" data-back-projects>${esc(cs.breadcrumbProjects)}</a></li>`,
    `<li><a href="${escAttr(categoryHref)}">${esc(categoryLabel)}</a></li>`,
    `<li aria-current="page">${esc(project.name)}</li>`,
    '</ol>',
    '</nav>',
    '<div class="case-back-actions">',
    `<a class="back" href="${escAttr(t.homeUrl + '#projetos')}" data-back-projects>${esc(cs.backToProjects)}</a>`,
    `<a class="back-category" href="${escAttr(categoryHref)}">${esc(cs.backToCategoryPrefix + categoryLabel)}</a>`,
    '</div>',
    '</div>'
  ].join('');

  const caseHeroHtml = [
    '<div class="case-hero">',
    `<div class="eyebrow">${esc(loc.eyebrow)}</div>`,
    `<h1>${esc(project.name)}</h1>`,
    `<p class="lead">${esc(loc.lead)}</p>`,
    '<div class="case-intro">',
    `<div class="tags">${project.tags.map((tag) => `<a class="tag-link" href="${escAttr(t.homeUrl + '?tech=' + encodeURIComponent(tag) + '#projetos')}"><span>${esc(tagLabel(tag, lang))}</span></a>`).join('')}</div>`,
    '</div>',
    '</div>'
  ].join('');

  const articleHtml = `<article>${openingHtml}${tocHtml}${editorialHtml}${enrichedHtml}${evidenceHtml}${screenshotsHtml}${relatedHtml}${pagerHtml}</article>`;
  const main = `<main id="conteudo" class="case wrap">${navBarHtml}${caseHeroHtml}<div class="case-layout">${articleHtml}${asideHtml}</div></main>`;
  const footer = renderFooter({ lang });

  return renderDocument({ lang, head, header, main, footer });
}
