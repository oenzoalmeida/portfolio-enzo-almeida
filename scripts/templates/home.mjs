import { academicLabels, academicSemesters } from '../../content/academic.mjs';
import { hasEditorialCover } from '../covers.mjs';
// Template gerador da pagina inicial (PT-BR e EN) a partir da fonte unica de verdade.
import {
  siteConfig,
  translations,
  projectGroups,
  getFeaturedProjects,
  categories,
  availabilities,
  experienceSteps,
  skillGroups
} from '../../content/site.mjs';
import {
  tagLabel,
  esc,
  escAttr,
  personJsonLd,
  renderDocument,
  renderFooter,
  renderHead,
  renderHeader
} from './html.mjs';

export function coverUrl(projectId, lang) {
  return `/assets/covers/${projectId}${lang === 'en' ? '-en' : ''}.png`;
}

export function coverAlt(project, lang) {
  if (hasEditorialCover(project, lang)) {
    return lang === 'pt' ? `Capa ilustrada de ${project.name}` : `Illustrated cover for ${project.name}`;
  }
  if (project.coverSource) {
    return lang === 'pt'
      ? `Capa de ${project.name}: captura real da aplicação`
      : `${project.name} cover: real application screenshot`;
  }
  return lang === 'pt'
    ? `Capa de ${project.name}: identificação tipográfica do projeto, sem captura da aplicação`
    : `${project.name} cover: typographic project identification, no application screenshot`;
}

export function renderProjectCard(project, lang) {
  const t = translations[lang];
  const loc = project[lang];
  const href = t.casePrefix + project.id + '/';
  const imgUrl = coverUrl(project.id, lang);
  const alt = coverAlt(project, lang);
  const allTechs = Array.from(new Set([...(project.tags || []), ...(project.cardTags || [])]));
  const complementary =
    project.group === 'academic' && !academicSemesters.some(({ projectId }) => projectId === project.id);

  const media =
    project.coverSource || hasEditorialCover(project, lang)
      ? `<img alt="${escAttr(alt)}" src="${escAttr(imgUrl)}" width="1200" height="630" loading="lazy" decoding="async"/>`
      : `<div class="cover-illustration"><img alt="${escAttr(alt)}" src="${escAttr(imgUrl)}" width="1200" height="630" loading="lazy" decoding="async"/></div>`;

  const cardLinks = [`<a href="${escAttr(href)}" data-case-link>${esc(t.projectsSection.viewProject)}</a>`];
  if (project.links.repo) {
    cardLinks.push(
      `<a href="${escAttr(project.links.repo)}" rel="noopener noreferrer" target="_blank">${esc(t.projectsSection.sourceCode)}</a>`
    );
  }
  if (project.links.live && project.links.liveLabel) {
    cardLinks.push(
      `<a href="${escAttr(project.links.live)}" rel="noopener noreferrer" target="_blank">${esc(project.links.liveLabel[lang])} ↗</a>`
    );
  }

  return [
    `<article id="estudo-${escAttr(project.id)}" class="tile" data-category="${escAttr(project.category)}" data-techs="${escAttr(allTechs.join('|'))}" data-live-kind="${escAttr(project.links.liveKind || '')}">`,
    `<a class="project-cover-link" href="${escAttr(href)}" aria-label="${escAttr(t.projectsSection.coverAriaPrefix + project.id)}" data-case-link>`,
    '<div class="visual project-cover uniform-cover">',
    `<div class="uniform-cover-heading"><span>${esc(project.name)}</span><small>${esc(loc.coverSubtitle)}</small></div>`,
    `<div class="uniform-cover-media">${media}</div>`,
    '</div>',
    '</a>',
    '<div class="tilebody">',
    loc.status ? `<div class="project-status">${esc(loc.status)}</div>` : '',
    complementary ? `<div class="project-status">${esc(t.projectsSection.academicComplement)}</div>` : '',
    `<span class="tagline">${esc(loc.tagline)}</span>`,
    `<h3>${esc(project.name)}</h3>`,
    `<p>${esc(loc.summary)}</p>`,
    `<div class="tags">${project.cardTags.map((tag) => `<span>${esc(tagLabel(tag, lang))}</span>`).join('')}</div>`,
    `<div class="tilelinks">${cardLinks.join('')}</div>`,
    '</div>',
    '</article>'
  ].join('');
}

export function renderHomePage(projects, lang) {
  const t = translations[lang];
  const academic = academicLabels[lang];
  const res = siteConfig.resumes[lang];
  const total = projects.length;

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: t.homeMeta.title,
    url: siteConfig.baseUrl + t.homeUrl,
    inLanguage: t.langAttr,
    author: { '@type': 'Person', name: siteConfig.author.name }
  };

  const head = renderHead({
    lang,
    title: t.homeMeta.title,
    description: t.homeMeta.description,
    canonicalPath: t.homeUrl,
    altPaths: { pt: '/', en: '/en/' },
    ogImagePath: '/og-image-v2.png',
    ogImageAlt: t.homeMeta.ogImageAlt,
    jsonLdBlocks: [personJsonLd(lang), websiteLd]
  });

  const header = renderHeader({ lang, altHref: t.altHomeUrl });

  const heroHtml = [
    '<section aria-labelledby="hero-title" class="hero wrap">',
    '<div>',
    `<div class="eyebrow">${esc(t.hero.eyebrow)}</div>`,
    '<h1 id="hero-title">Enzo Almeida<span class="accent-dot">.</span></h1>',
    `<p class="role">${esc(t.hero.role)}</p>`,
    `<p class="lead">${esc(t.hero.lead)}</p>`,
    `<p class="intro">${esc(t.hero.intro)}</p>`,
    '<div class="cta">',
    `<a class="btn main" href="#projetos">${esc(t.hero.ctaProjects)}</a>`,
    `<a class="btn" download href="${escAttr(res.profile)}">${esc(t.hero.ctaProfile)}</a>`,
    `<a class="btn" download href="${escAttr(res.resume)}">${esc(t.hero.ctaResume)}</a>`,
    `<a class="btn tonal" href="${escAttr(siteConfig.author.github)}" rel="noopener noreferrer" target="_blank">GitHub ↗</a>`,
    `<a class="btn tonal" href="${escAttr(siteConfig.author.linkedin)}" rel="noopener noreferrer" target="_blank">LinkedIn ↗</a>`,
    '</div>',
    '</div>',
    '<figure class="hero-photo">',
    '<picture>',
    '<source type="image/webp" srcset="/assets/profile/2-enzo-almeida-480.webp 480w, /assets/profile/1-enzo-almeida-840.webp 840w" sizes="(max-width:680px) 176px, 340px"/>',
    `<img alt="${escAttr(t.hero.photoAlt)}" width="840" height="1126" decoding="async" fetchpriority="high" src="/assets/profile/1-enzo-almeida-840.webp"/>`,
    '</picture>',
    '</figure>',
    '</section>'
  ].join('');

  const categoryChips = categories
    .map(
      (cat) =>
        `<button type="button" class="chip" data-filter-category="${escAttr(cat.id)}" aria-pressed="${cat.id === 'all' ? 'true' : 'false'}">${esc(cat.label[lang])}</button>`
    )
    .join('');

  const availabilityChips = availabilities
    .map(
      (av) =>
        `<button type="button" class="chip" data-filter-availability="${escAttr(av.id)}" aria-pressed="${av.id === 'all' ? 'true' : 'false'}">${esc(av.label[lang])}</button>`
    )
    .join('');

  const initialCountHtml =
    lang === 'en'
      ? `Showing <strong>${total}</strong> of <strong>${total}</strong> projects`
      : `Exibindo <strong>${total}</strong> de <strong>${total}</strong> projetos`;

  const groupsHtml = projectGroups
    .map((group) => {
      const groupProjects = projects.filter((p) => p.group === group.id);
      return [
        `<h3 class="group-title">${esc(group.title[lang])}</h3>`,
        `<div class="grid" data-project-group="${escAttr(group.id)}">${groupProjects.map((p) => renderProjectCard(p, lang)).join('')}</div>`
      ].join('');
    })
    .join('');

  const featuredHtml = [
    '<section class="project-highlights" id="destaques" aria-labelledby="featured-title">',
    `<h3 id="featured-title" class="group-title">${esc(t.projectsSection.featuredTitle)}</h3>`,
    '<div class="related-grid">',
    getFeaturedProjects(projects)
      .map(
        (project) =>
          `<a class="related-card" href="${escAttr(t.casePrefix + project.id + '/')}">` +
          `<span class="related-tagline">${esc(project[lang].tagline)}</span>` +
          `<strong>${esc(project.name)}</strong></a>`
      )
      .join(''),
    '</div>',
    '</section>'
  ].join('');

  const projectsHtml = [
    '<section class="section wrap" id="projetos">',
    '<div class="sectionhead"><div>',
    `<div class="eyebrow">${esc(t.projectsSection.eyebrow)}</div>`,
    `<h2>${esc(t.projectsSection.title)}</h2>`,
    `<p>${esc(t.projectsSection.description)}</p>`,
    `<a class="btn tonal" href="#cronologia-academica">${esc(academic.title)}</a>`,
    '</div></div>',
    featuredHtml,
    `<div class="project-controls" role="region" aria-label="${escAttr(t.projectsSection.controlsAria)}">`,
    '<div class="controls-top">',
    '<div class="search-wrap">',
    `<label class="visually-hidden" for="project-search">${esc(t.projectsSection.searchLabel)}</label>`,
    `<input id="project-search" class="search-input" type="search" placeholder="${escAttr(t.projectsSection.searchPlaceholder)}" autocomplete="off"/>`,
    '</div>',
    '<div class="filter-groups">',
    `<div class="filter-group" role="group" aria-label="${escAttr(t.projectsSection.categoryAria)}"><span class="filter-label">${esc(t.projectsSection.categoryLabel)}</span><div class="chips">${categoryChips}</div></div>`,
    `<div class="filter-group" role="group" aria-label="${escAttr(t.projectsSection.availabilityAria)}"><span class="filter-label">${esc(t.projectsSection.availabilityLabel)}</span><div class="chips">${availabilityChips}</div></div>`,
    '</div>',
    '</div>',
    '<div class="results-bar">',
    `<div class="results-count"><span id="results-count" aria-live="polite">${initialCountHtml}</span><span id="active-tech-pill" class="active-tech-pill" hidden></span></div>`,
    `<button type="button" id="clear-filters" class="btn-clear" data-clear-filters hidden>${esc(t.projectsSection.clearFilters)}</button>`,
    '</div>',
    '</div>',
    groupsHtml,
    '<div id="empty-projects" class="empty-state" hidden>',
    `<h3>${esc(t.projectsSection.emptyTitle)}</h3>`,
    `<p>${esc(t.projectsSection.emptyDescription)}</p>`,
    `<button type="button" class="btn" data-clear-filters>${esc(t.projectsSection.clearFilters)}</button>`,
    '</div>',
    '</section>'
  ].join('');

  const academicHtml = [
    '<section class="section wrap" id="cronologia-academica" aria-labelledby="academic-title">',
    '<div class="experience">',
    '<div>',
    `<div class="eyebrow">${esc(academic.eyebrow)}</div>`,
    `<h2 id="academic-title">${esc(academic.title)}</h2>`,
    `<p>${esc(academic.note)}</p>`,
    '</div>',
    '<div class="academic-timeline" role="list">',
    academicSemesters
      .map((entry) => {
        const project = projects.find((p) => p.id === entry.projectId);
        const access = project
          ? `<a class="btn tonal" href="${escAttr(t.casePrefix + project.id + '/')}" aria-label="${escAttr(academic.view + ': ' + project.name)}">${esc(academic.view)}</a>`
          : entry.demoPath
            ? `<a class="btn tonal" href="${escAttr(entry.demoPath)}" hreflang="pt-BR" aria-label="${escAttr(academic.demo + ': ' + entry.title[lang])}">${esc(academic.demo)}</a>`
            : '';
        return `<div class="step" role="listitem"><small>${esc(entry.period)}</small><h3>${esc(entry.title[lang])}</h3><p>${esc(entry.description[lang])}</p>${access}</div>`;
      })
      .join(''),
    '</div>',
    '</div>',
    '</section>'
  ].join('');

  const experienceHtml = [
    '<section class="section wrap" id="experiencia">',
    '<div class="experience">',
    '<div>',
    `<div class="eyebrow">${esc(t.experienceSection.eyebrow)}</div>`,
    `<h2>${esc(t.experienceSection.title)}</h2>`,
    `<p>${esc(t.experienceSection.description)}</p>`,
    '</div>',
    '<div class="timeline">',
    experienceSteps
      .map(
        (step) =>
          `<div class="step"><small>${esc(step.period[lang])}</small><h3>${esc(step.title[lang])}</h3><p>${esc(step.description[lang])}</p></div>`
      )
      .join(''),
    '</div>',
    '</div>',
    '</section>'
  ].join('');

  const skillCardsHtml = skillGroups
    .map((group) => {
      const buttons = group.items
        .map((tech) => {
          const matching = projects.filter(
            (p) => (p.tags || []).includes(tech) || (p.cardTags || []).includes(tech)
          );
          const count = matching.length;
          const countWord = count === 1 ? t.skillsSection.projectSingular : t.skillsSection.projectPlural;
          const ariaLabel = `${tech} (${count} ${countWord})`;
          const projectIds = matching.map((p) => p.id).join(',');
          return `<button type="button" class="skill-tag" data-tech="${escAttr(tech)}" data-projects="${escAttr(projectIds)}" aria-pressed="false" aria-label="${escAttr(ariaLabel)}">${esc(tech)}<span class="skill-count" aria-hidden="true">${count}</span></button>`;
        })
        .join('');

      return [
        '<article class="skill">',
        `<h3>${esc(group.title[lang])}</h3>`,
        `<p class="skill-evidence-copy">${esc(group.evidence[lang])}</p>`,
        `<div class="tags">${buttons}</div>`,
        '</article>'
      ].join('');
    })
    .join('');

  const skillsHtml = [
    '<section class="section wrap" id="tecnologias">',
    '<div class="sectionhead"><div>',
    `<div class="eyebrow">${esc(t.skillsSection.eyebrow)}</div>`,
    `<h2>${esc(t.skillsSection.title)}</h2>`,
    `<p>${esc(t.skillsSection.description)}</p>`,
    '</div></div>',
    `<div class="skillgrid">${skillCardsHtml}</div>`,
    `<div id="skill-evidence-panel" class="skill-evidence-panel" role="region" aria-label="${escAttr(t.skillsSection.evidenceTitle)}" aria-live="polite" hidden></div>`,
    '</section>'
  ].join('');

  const contactHtml = [
    '<section class="wrap" id="contato">',
    '<div class="contact">',
    '<div>',
    `<div class="eyebrow">${esc(t.contactSection.eyebrow)}</div>`,
    `<h2>${esc(t.contactSection.title)}</h2>`,
    `<p>${esc(t.contactSection.description)}</p>`,
    '</div>',
    '<div class="cta">',
    `<a class="btn main" href="mailto:${escAttr(siteConfig.author.email)}">${esc(siteConfig.author.email)}</a>`,
    `<a aria-label="${escAttr(t.contactSection.linkedinAria)}" class="btn main" href="${escAttr(siteConfig.author.linkedin)}" rel="noopener noreferrer" target="_blank">LinkedIn ↗</a>`,
    `<a class="btn" href="${escAttr(siteConfig.author.github)}" rel="noopener noreferrer" target="_blank">GitHub ↗</a>`,
    `<a class="btn" download="${escAttr(res.profileFile)}" href="${escAttr(res.profile)}">${esc(t.contactSection.profileBtn)}</a>`,
    `<a class="btn" download="${escAttr(res.resumeFile)}" href="${escAttr(res.resume)}">${esc(t.contactSection.resumeBtn)}</a>`,
    '</div>',
    '</div>',
    '</section>'
  ].join('');

  const main = `<main id="conteudo">${heroHtml}\n${projectsHtml}\n${academicHtml}\n${experienceHtml}\n${skillsHtml}\n${contactHtml}</main>`;
  const footer = renderFooter({ lang });

  return renderDocument({ lang, head, header, main, footer });
}
