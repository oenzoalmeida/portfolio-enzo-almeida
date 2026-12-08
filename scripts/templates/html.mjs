// Helpers compartilhados de HTML, SEO, JSON-LD, cabecalho e rodape.
import { siteConfig, translations } from '../../content/site.mjs';

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escAttr(value) {
  return esc(value).replace(/"/g, '&quot;');
}

export function slugify(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function personJsonLd(lang) {
  const t = translations[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author.name,
    jobTitle: t.homeMeta.jobTitle,
    url: siteConfig.baseUrl + t.homeUrl,
    email: siteConfig.author.email,
    sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.author.organization
    }
  };
}

export function renderHead({
  lang,
  title,
  description,
  ogTitle,
  ogDescription,
  canonicalPath,
  altPaths,
  ogImagePath = '/og-image-v2.png',
  ogImageAlt,
  robots = null,
  extraStylesheets = [],
  jsonLdBlocks = []
}) {
  const t = translations[lang];
  const canonicalUrl = canonicalPath ? siteConfig.baseUrl + canonicalPath : null;
  const ogImageUrl = siteConfig.baseUrl + ogImagePath;
  const effectiveOgTitle = ogTitle || title;
  const effectiveOgDesc = ogDescription || description;
  const effectiveOgAlt = ogImageAlt || t.homeMeta.ogImageAlt;

  const altTags = altPaths
    ? [
        `<link rel="alternate" hreflang="pt-BR" href="${escAttr(siteConfig.baseUrl + altPaths.pt)}"/>`,
        `<link rel="alternate" hreflang="en" href="${escAttr(siteConfig.baseUrl + altPaths.en)}"/>`,
        `<link rel="alternate" hreflang="x-default" href="${escAttr(siteConfig.baseUrl + altPaths.pt)}"/>`
      ].join('')
    : '';

  const ldTags = jsonLdBlocks
    .map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`)
    .join('');

  return [
    '<head>',
    '<meta charset="utf-8"/>',
    '<meta name="viewport" content="width=device-width, initial-scale=1"/>',
    `<meta name="theme-color" content="${escAttr(siteConfig.themeColor)}"/>`,
    `<meta name="description" content="${escAttr(description)}"/>`,
    `<meta name="author" content="${escAttr(siteConfig.author.name)}"/>`,
    robots ? `<meta name="robots" content="${escAttr(robots)}"/>` : '',
    '<meta property="og:type" content="website"/>',
    `<meta property="og:site_name" content="${escAttr(siteConfig.siteName)}"/>`,
    `<meta property="og:locale" content="${escAttr(t.ogLocale)}"/>`,
    `<meta property="og:locale:alternate" content="${escAttr(translations[t.altLang].ogLocale)}"/>`,
    `<meta property="og:title" content="${escAttr(effectiveOgTitle)}"/>`,
    `<meta property="og:description" content="${escAttr(effectiveOgDesc)}"/>`,
    canonicalUrl ? `<link rel="canonical" href="${escAttr(canonicalUrl)}"/>` : '',
    canonicalUrl ? `<meta property="og:url" content="${escAttr(canonicalUrl)}"/>` : '',
    `<meta property="og:image" content="${escAttr(ogImageUrl)}"/>`,
    '<meta property="og:image:type" content="image/png"/>',
    '<meta property="og:image:width" content="1200"/>',
    '<meta property="og:image:height" content="630"/>',
    `<meta property="og:image:alt" content="${escAttr(effectiveOgAlt)}"/>`,
    '<meta name="twitter:card" content="summary_large_image"/>',
    `<meta name="twitter:title" content="${escAttr(effectiveOgTitle)}"/>`,
    `<meta name="twitter:description" content="${escAttr(effectiveOgDesc)}"/>`,
    `<meta name="twitter:image" content="${escAttr(ogImageUrl)}"/>`,
    `<meta name="twitter:image:alt" content="${escAttr(effectiveOgAlt)}"/>`,
    altTags,
    `<title>${esc(title)}</title>`,
    `<link rel="icon" type="image/svg+xml" href="${escAttr(siteConfig.faviconHref)}"/>`,
    ldTags,
    '<link rel="stylesheet" href="/assets/site.css"/>',
    ...extraStylesheets.map((href) => `<link rel="stylesheet" href="${escAttr(href)}"/>`),
    '</head>'
  ].join('');
}

export function renderHeader({ lang, altHref, showLanguageSwitch = true }) {
  const t = translations[lang];
  const res = siteConfig.resumes[lang];
  const home = t.homeUrl;

  return [
    `<a class="skip" href="#conteudo">${esc(t.skipLink)}</a>`,
    '<header class="top">',
    `<nav aria-label="${escAttr(t.navAria)}" class="nav wrap">`,
    `<a aria-label="${escAttr(t.brandAria)}" class="brand" href="${escAttr(home)}">enzo<span>.</span>almeida</a>`,
    '<div class="nav-actions">',
    `<button type="button" class="cmdk-trigger" id="cmdk-trigger" aria-label="${escAttr(t.searchTriggerAria)}" aria-haspopup="dialog" aria-controls="cmdk-dialog">`,
    '<svg class="icon-search" viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="2"/><path d="M13.5 13.5L17.5 17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    `<span class="cmdk-trigger-label">${esc(t.searchTrigger)}</span>`,
    '<kbd class="cmdk-kbd">Ctrl K</kbd>',
    '</button>',
    `<button aria-controls="navlinks" aria-expanded="false" class="menu" id="menu" type="button">${esc(t.menuOpen)}</button>`,
    '</div>',
    '<div class="navlinks" id="navlinks">',
    `<a href="${escAttr(home + '#projetos')}" data-nav-section="projetos">${esc(t.nav.projects)}</a>`,
    `<a href="${escAttr(home + '#experiencia')}" data-nav-section="experiencia">${esc(t.nav.experience)}</a>`,
    `<a href="${escAttr(home + '#tecnologias')}" data-nav-section="tecnologias">${esc(t.nav.skills)}</a>`,
    `<a download="${escAttr(res.resumeFile)}" href="${escAttr(res.resume)}">${esc(t.nav.resume)}</a>`,
    showLanguageSwitch && altHref
      ? `<a class="language-switch" hreflang="${escAttr(t.altLangAttr)}" lang="${escAttr(t.altLangAttr)}" href="${escAttr(altHref)}">${esc(t.altSwitchLabel)}</a>`
      : '',
    `<a class="outline" href="${escAttr(home + '#contato')}" data-nav-section="contato">${esc(t.nav.contact)}</a>`,
    '</div>',
    '</nav>',
    '</header>'
  ].join('');
}

export function renderFooter({ lang }) {
  const t = translations[lang];
  return [
    '<footer class="footer wrap">',
    '<span>© <span data-year="">2026</span> Enzo Almeida</span>',
    `<span><a href="${escAttr(siteConfig.author.github)}" rel="noopener noreferrer" target="_blank">GitHub</a> · <a href="${escAttr(t.homeUrl + '#contato')}">${esc(t.footer.contact)}</a></span>`,
    '</footer>',
    '<script src="/assets/site.js" defer></script>'
  ].join('');
}

export function renderDocument({ lang, head, bodyClass = '', header, main, footer }) {
  const langAttr = translations[lang].langAttr;
  const bodyAttr = bodyClass ? ` class="${escAttr(bodyClass)}"` : '';
  return `<!DOCTYPE html>\n<html lang="${escAttr(langAttr)}">${head}<body${bodyAttr}>${header}${main}${footer}</body></html>\n`;
}

const tagLabelsEn = {
  Grafos: 'Graphs',
  Algoritmos: 'Algorithms',
  Educacional: 'Educational',
  Filas: 'Queues'
};

export function tagLabel(tag, lang) {
  return lang === 'en' && tagLabelsEn[tag] ? tagLabelsEn[tag] : tag;
}
