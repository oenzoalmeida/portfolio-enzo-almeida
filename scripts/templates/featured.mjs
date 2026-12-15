import { featuredCases, featuredLabels } from '../../content/featured.mjs';
import { getFeaturedProjects, translations } from '../../content/site.mjs';
import { esc, escAttr } from './html.mjs';

export function renderFeaturedProjects(projects, lang) {
  const { casePrefix, projectsSection } = translations[lang];
  const { details, secondary } = featuredLabels[lang];
  const selection = getFeaturedProjects(projects);
  const primary = new Set(featuredCases.map(({ id }) => id));
  const caseHref = (id) => escAttr(casePrefix + id + '/');

  const cards = featuredCases
    .map(({ id, [lang]: entry }) => {
      const project = selection.find((item) => item.id === id);
      if (!project) return '';
      const { name, links } = project;
      const diagram = entry.metric
        ? `<strong>${esc(entry.metric[0])}</strong><span>${esc(entry.metric[1])}</span>`
        : entry.diagram
            .map((step) => `<span class="featured-node">${esc(step)}</span>`)
            .join('<span class="featured-separator">›</span>');
      const source = links.repo
        ? `<a href="${escAttr(links.repo)}" rel="noopener noreferrer" target="_blank" aria-label="${escAttr(projectsSection.sourceCode + ': ' + name)}">${esc(projectsSection.sourceCode)}</a>`
        : '';

      return [
        `<article class="featured-case" aria-labelledby="featured-${escAttr(id)}">`,
        `<div class="featured-diagram" aria-hidden="true">${diagram}</div>`,
        '<div class="featured-body">',
        `<p class="featured-label">${esc(entry.label)}</p>`,
        `<h4 id="featured-${escAttr(id)}">${esc(name)}</h4>`,
        `<p class="featured-summary">${esc(entry.summary)}</p>`,
        '<div class="featured-links">',
        `<a href="${caseHref(id)}" data-featured-case-link aria-label="${escAttr(projectsSection.viewProject + ': ' + name)}">${esc(projectsSection.viewProject)}</a>`,
        source,
        '</div></div>',
        `<details class="featured-details"><summary aria-label="${escAttr(details + ': ' + name)}">${esc(details)}</summary><p>${esc(entry.detail)}</p></details>`,
        '</article>'
      ].join('');
    })
    .join('');

  const other = selection
    .filter(({ id }) => !primary.has(id))
    .map(
      ({ id, name }) => `<a class="btn tonal" href="${caseHref(id)}" data-featured-case-link>${esc(name)}</a>`
    )
    .join('');

  return [
    '<section class="project-highlights" id="destaques" aria-labelledby="featured-title">',
    `<h3 id="featured-title" class="group-title">${esc(projectsSection.featuredTitle)}</h3>`,
    `<div class="featured-cases">${cards}</div>`,
    `<div class="featured-secondary"><span>${esc(secondary)}</span><div class="project-shortcuts">${other}</div></div>`,
    '</section>'
  ].join('');
}
