import { siteConfig } from '../../content/site.mjs';
import { esc, escAttr } from './html.mjs';

export const destinationCopy = {
  pt: {
    open: 'Ver',
    case: 'Estudo de caso',
    prompt: 'Escolha onde abrir o projeto.',
    close: 'Fechar',
    site: 'Site',
    source: 'Código no GitHub',
    kinds: { demo: 'Demo online', login: 'Aplicação com login', presentation: 'Apresentação' }
  },
  en: {
    open: 'View',
    case: 'Case study',
    prompt: 'Choose where to open this project.',
    close: 'Close',
    site: 'Site',
    source: 'Code on GitHub',
    kinds: { demo: 'Live demo', login: 'Sign-in required', presentation: 'Presentation' }
  }
};

export function renderProjectDestinationsDialog(lang) {
  const copy = destinationCopy[lang];
  return [
    '<dialog class="project-destinations" id="project-destinations" aria-labelledby="project-destinations-title" aria-describedby="project-destinations-prompt">',
    '<div class="destination-heading">',
    '<h2 id="project-destinations-title"></h2>',
    `<button type="button" class="btn" data-destination-close>${esc(copy.close)}</button>`,
    '</div>',
    `<p id="project-destinations-prompt">${esc(copy.prompt)}</p>`,
    '<div class="destination-choices" data-destination-choices></div>',
    `<a class="destination-case" href="#projetos" data-destination-case>${esc(copy.case)}</a>`,
    '</dialog>'
  ].join('');
}

export function renderDestinationLinks(project, lang) {
  if (project.isPrivate) return '';
  const copy = destinationCopy[lang];
  const { live, liveKind, repo } = project.links;
  const portfolioPath = live?.startsWith(siteConfig.baseUrl + '/')
    ? live.slice(siteConfig.baseUrl.length)
    : '';
  const demoHref =
    lang === 'en' && liveKind === 'demo' && /^\/demo\/[a-z0-9-]+\/$/.test(portfolioPath)
      ? live + 'en/'
      : live;
  return [
    live && copy.kinds[liveKind]
      ? `<a href="${escAttr(demoHref)}" rel="noopener noreferrer" target="_blank" data-project-destination><span>${esc(copy.site)}</span> <small>${esc(copy.kinds[liveKind])}</small></a>`
      : '',
    repo
      ? `<a href="${escAttr(repo)}" rel="noopener noreferrer" target="_blank" data-project-destination>${esc(copy.source)}</a>`
      : ''
  ].join('');
}
