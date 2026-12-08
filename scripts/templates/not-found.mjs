// Template da pagina 404 personalizada (servida com status HTTP 404 na Vercel e no servidor local).
import { translations } from '../../content/site.mjs';
import { esc, escAttr, renderDocument, renderFooter, renderHead, renderHeader } from './html.mjs';

export function renderNotFoundPage(projects) {
  const tPt = translations.pt.notFound;
  const featured = projects.filter((p) => p.group === 'featured').slice(0, 6);

  const head = renderHead({
    lang: 'pt',
    title: tPt.title,
    description: tPt.description,
    canonicalPath: null,
    altPaths: null,
    ogImagePath: '/og-image-v2.png',
    ogImageAlt: translations.pt.homeMeta.ogImageAlt,
    robots: 'noindex, nofollow',
    jsonLdBlocks: []
  });

  const header = renderHeader({ lang: 'pt', altHref: '/en/', showLanguageSwitch: true });

  const quickLinks = featured
    .map(
      (project) =>
        `<a class="related-card" href="${escAttr('/projetos/' + project.id + '/')}">` +
        `<span class="related-tagline">${esc(project.pt.tagline)}</span>` +
        `<strong>${esc(project.name)}</strong>` +
        `<span class="related-summary">${esc(project.pt.summary)}</span>` +
        '</a>'
    )
    .join('');

  const main = [
    '<main id="conteudo" class="not-found wrap">',
    '<section class="not-found-hero" aria-labelledby="not-found-title">',
    `<div class="eyebrow">${esc(tPt.eyebrow)}</div>`,
    `<h1 id="not-found-title">${esc(tPt.heading)}</h1>`,
    `<p class="lead">${esc(tPt.lead)}</p>`,
    '<p class="not-found-en" lang="en">Page not found. The requested route does not exist on this portfolio. Use the links below or press Ctrl+K to search.</p>',
    '<div class="cta">',
    `<a class="btn main" href="/">${esc(tPt.backHome)}</a>`,
    `<a class="btn" href="/#projetos">${esc(tPt.viewProjects)}</a>`,
    `<a class="btn" href="/en/" lang="en">${esc(tPt.englishHome)}</a>`,
    `<button type="button" class="btn tonal" data-open-cmdk>${esc(tPt.openSearch)}</button>`,
    '</div>',
    '</section>',
    '<section class="section" aria-labelledby="not-found-quick">',
    `<h2 id="not-found-quick">${esc(tPt.featuredHeading)}</h2>`,
    `<div class="related-grid">${quickLinks}</div>`,
    '</section>',
    '</main>'
  ].join('');

  const footer = renderFooter({ lang: 'pt' });
  return renderDocument({ lang: 'pt', head, bodyClass: 'page-404', header, main, footer });
}
