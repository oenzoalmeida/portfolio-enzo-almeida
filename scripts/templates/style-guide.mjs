// Catalogo visual interno do Design System (Style Guide / Component Showcase).
// Mantido em /style-guide/ com noindex/nofollow, fora da navegacao principal e do sitemap.xml.
import { esc, escAttr, renderDocument, renderHead } from './html.mjs';
import { renderProjectCard } from './home.mjs';

const COLOR_TOKENS = [
  { token: '--bg', hex: '#0b101b', usage: 'Fundo principal da página', swatchClass: 'swatch-bg' },
  {
    token: '--bg-elevated',
    hex: '#0e1725',
    usage: 'Menu móvel, modais e superfícies elevadas',
    swatchClass: 'swatch-bg-elevated'
  },
  {
    token: '--panel',
    hex: '#141d2b',
    usage: 'Cartões de projeto, controles e blocos',
    swatchClass: 'swatch-panel'
  },
  {
    token: '--panel-2',
    hex: '#151f30',
    usage: 'Superfícies secundárias e barras de filtro',
    swatchClass: 'swatch-panel-2'
  },
  {
    token: '--panel-subtle',
    hex: '#121b29',
    usage: 'Cartões de competências e painéis auxiliares',
    swatchClass: 'swatch-panel-subtle'
  },
  {
    token: '--surface-interactive',
    hex: '#1a2639',
    usage: 'Fundo padrão de botões secundários e tags',
    swatchClass: 'swatch-surface-interactive'
  },
  {
    token: '--text',
    hex: '#f0f3fa',
    usage: 'Texto principal (alto contraste sobre --bg)',
    swatchClass: 'swatch-text'
  },
  {
    token: '--muted',
    hex: '#aab6c9',
    usage: 'Texto secundário, descrições e legendas',
    swatchClass: 'swatch-muted'
  },
  {
    token: '--line',
    hex: '#2a3850',
    usage: 'Bordas padrão e divisores de seção',
    swatchClass: 'swatch-line'
  },
  {
    token: '--line-strong',
    hex: '#476081',
    usage: 'Bordas de destaque e foco de componentes',
    swatchClass: 'swatch-line-strong'
  },
  {
    token: '--blue',
    hex: '#9fb5ff',
    usage: 'Destaque de cargo, links e bordas interativas',
    swatchClass: 'swatch-blue'
  },
  {
    token: '--blue-bright',
    hex: '#c5d0ff',
    usage: 'Fundo de CTA principal (.btn.main)',
    swatchClass: 'swatch-blue-bright'
  },
  {
    token: '--mint',
    hex: '#9de7d3',
    usage: 'Eyebrow, foco visível, marcadores e badges',
    swatchClass: 'swatch-mint'
  },
  {
    token: '--ink-dark',
    hex: '#0a152c',
    usage: 'Texto de alto contraste sobre --blue-bright ou --mint',
    swatchClass: 'swatch-ink-dark'
  }
];

const SPACING_TOKENS = [
  { token: '--space-1', value: '4px', barClass: 'sp-1' },
  { token: '--space-2', value: '8px', barClass: 'sp-2' },
  { token: '--space-3', value: '12px', barClass: 'sp-3' },
  { token: '--space-4', value: '16px', barClass: 'sp-4' },
  { token: '--space-5', value: '24px', barClass: 'sp-5' },
  { token: '--space-6', value: '32px', barClass: 'sp-6' },
  { token: '--space-7', value: '48px', barClass: 'sp-7' },
  { token: '--space-8', value: '64px', barClass: 'sp-8' }
];

export function renderStyleGuidePage(projects) {
  const sampleProject = projects.find((p) => p.id === 'queueflow') || projects[0];
  const samplePrivate = projects.find((p) => p.id === 'cofre') || projects[1];

  const head = renderHead({
    lang: 'pt',
    title: 'Style Guide | Design System do Portfólio',
    description:
      'Catálogo visual interno de tokens, tipografia, componentes e estados interativos do portfólio de Enzo Almeida.',
    canonicalPath: null,
    altPaths: null,
    ogImagePath: '/og-image-v2.png',
    ogImageAlt: 'Design System do Portfólio de Enzo Almeida',
    robots: 'noindex, nofollow',
    extraStylesheets: ['/assets/style-guide.css'],
    jsonLdBlocks: []
  });

  // Cabecalho dedicado de ferramenta interna (separado da navegacao profissional principal)
  const header = [
    '<a class="skip" href="#conteudo">Pular para o conteúdo</a>',
    '<header class="top">',
    '<nav aria-label="Navegação do catálogo interno" class="nav wrap">',
    '<a class="brand" href="/style-guide/">enzo<span>.</span>ds</a>',
    '<div class="navlinks sg-navlinks">',
    '<a href="#sg-tokens">Tokens</a>',
    '<a href="#sg-tipografia">Tipografia</a>',
    '<a href="#sg-componentes">Componentes</a>',
    '<a href="#sg-estados">Estados e A11y</a>',
    '<a class="outline" href="/">Voltar ao portfólio ↗</a>',
    '</div>',
    '</nav>',
    '</header>'
  ].join('');

  const swatchesHtml = COLOR_TOKENS.map(
    (c) =>
      `<div class="sg-swatch"><div class="sg-swatch-color ${escAttr(c.swatchClass)}" aria-hidden="true"></div><div class="sg-swatch-meta"><code>${esc(c.token)}</code><span>${esc(c.hex)}</span><p>${esc(c.usage)}</p></div></div>`
  ).join('');

  const spacingHtml = SPACING_TOKENS.map(
    (s) =>
      `<div class="sg-space-row"><code>${esc(s.token)}</code><span>${esc(s.value)}</span><div class="sg-space-bar ${escAttr(s.barClass)}" aria-hidden="true"></div></div>`
  ).join('');

  const main = [
    '<main id="conteudo" class="wrap sg-main">',
    '<section class="sg-hero">',
    '<div class="eyebrow">DOCUMENTAÇÃO INTERNA · NOINDEX</div>',
    '<h1>Style Guide &amp; Component Showcase</h1>',
    '<p class="lead">Catálogo vivo dos design tokens semânticos, escalas de tipografia, espaçamento, elevação e componentes reutilizáveis do portfólio de Enzo Almeida. Página interna isolada da navegação profissional e excluída da indexação.</p>',
    '<nav class="case-toc" aria-label="Seções do Style Guide"><p class="case-toc-title">Navegação do catálogo</p><ol>',
    '<li><a href="#sg-tokens">Paleta e tokens</a></li>',
    '<li><a href="#sg-tipografia">Tipografia</a></li>',
    '<li><a href="#sg-espacamento">Espaçamento, raios e elevação</a></li>',
    '<li><a href="#sg-botoes">Botões, badges e controles</a></li>',
    '<li><a href="#sg-componentes">Cartões, capas e estudo de caso</a></li>',
    '<li><a href="#sg-estados">Estados interativos, vazio e acessibilidade</a></li>',
    '</ol></nav>',
    '</section>',

    '<section class="section" id="sg-tokens">',
    '<div class="eyebrow">01 · CORES SEMÂNTICAS</div>',
    '<h2>Paleta e tokens de cor</h2>',
    '<p>Tokens definidos em <code>assets/css/01-tokens.css</code> e reutilizados pelos módulos CSS do sistema.</p>',
    `<div class="sg-swatch-grid">${swatchesHtml}</div>`,
    '</section>',

    '<section class="section" id="sg-tipografia">',
    '<div class="eyebrow">02 · TIPOGRAFIA</div>',
    '<h2>Escala tipográfica nativa</h2>',
    '<p>Pilha de fontes do sistema (<code>var(--font-sans)</code>) para zero fontes externas, preservando LCP e CLS.</p>',
    '<div class="sg-type-list">',
    '<div class="sg-type-row"><span class="sg-type-label">Eyebrow · 11px / 800</span><div class="eyebrow">PORTFÓLIO · ESTUDO DE CASO</div></div>',
    '<div class="sg-type-row"><span class="sg-type-label">Display · clamp(32px, 4vw, 48px)</span><p class="sg-display-sample">Desenvolvimento Full Stack</p></div>',
    '<div class="sg-type-row"><span class="sg-type-label">Lead · 19px / 1.65</span><p class="lead">Sistemas web, APIs e integrações construídas para necessidades operacionais reais.</p></div>',
    '<div class="sg-type-row"><span class="sg-type-label">Body · 16px / 1.65</span><p>Texto principal de estudos de caso, decisões técnicas, regras de negócio e documentação.</p></div>',
    '<div class="sg-type-row"><span class="sg-type-label">Meta / Caption · 12px</span><p class="sg-caption-sample">Captura real da aplicação · 1200 × 630</p></div>',
    '</div>',
    '</section>',

    '<section class="section" id="sg-espacamento">',
    '<div class="eyebrow">03 · RITMO E ELEVAÇÃO</div>',
    '<h2>Espaçamento, bordas e elevação</h2>',
    `<div class="sg-space-list">${spacingHtml}</div>`,
    '<div class="sg-elevation-grid">',
    '<div class="sg-elev-card sg-elev-sm"><strong>--shadow-sm</strong><span>Cartões em repouso e controles discretos</span></div>',
    '<div class="sg-elev-card sg-elev-md"><strong>--shadow-md</strong><span>Hover de cartões, popovers e destaque</span></div>',
    '<div class="sg-elev-card sg-elev-lg"><strong>--shadow-lg</strong><span>Command Palette, Lightbox e retrato do hero</span></div>',
    '</div>',
    '</section>',

    '<section class="section" id="sg-botoes">',
    '<div class="eyebrow">04 · INTERAÇÃO</div>',
    '<h2>Botões, chips, tags e formulários</h2>',
    '<div class="sg-specimen">',
    '<h3>Botões (.btn)</h3>',
    '<div class="cta">',
    '<a class="btn main" href="#sg-botoes">Ação principal (.btn.main)</a>',
    '<a class="btn" href="#sg-botoes">Ação secundária (.btn)</a>',
    '<a class="btn tonal" href="#sg-botoes">Ação tonal (.btn.tonal)</a>',
    '<button type="button" class="btn-clear">Limpar filtros (.btn-clear)</button>',
    '</div>',
    '</div>',
    '<div class="sg-specimen">',
    '<h3>Chips, tags e badges</h3>',
    '<div class="chips">',
    '<button type="button" class="chip" aria-pressed="true">Filtro ativo</button>',
    '<button type="button" class="chip" aria-pressed="false">Filtro inativo</button>',
    '<span class="active-tech-pill">Tecnologia: Spring Boot</span>',
    '</div>',
    '<div class="tags sg-tags-demo">',
    '<span>Java</span><span>Spring Boot</span><span>PostgreSQL</span>',
    '<button type="button" class="skill-tag" aria-pressed="false">React<span class="skill-count">4</span></button>',
    '<button type="button" class="skill-tag" aria-pressed="true">TypeScript<span class="skill-count">3</span></button>',
    '</div>',
    '</div>',
    '<div class="sg-specimen">',
    '<h3>Campo de busca (.search-input)</h3>',
    '<div class="search-wrap">',
    '<label class="visually-hidden" for="sg-search-demo">Campo de busca demonstrativo</label>',
    '<input id="sg-search-demo" class="search-input" type="search" placeholder="Buscar por nome ou tecnologia (ex.: Java, React)..."/>',
    '</div>',
    '</div>',
    '</section>',

    '<section class="section" id="sg-componentes">',
    '<div class="eyebrow">05 · COMPONENTES COMPOSTOS</div>',
    '<h2>Cartões, capas 1200x630 e blocos de estudo de caso</h2>',
    `<div class="sg-cards-preview">${renderProjectCard(sampleProject, 'pt')}${renderProjectCard(samplePrivate, 'pt')}</div>`,
    '<div class="sg-specimen">',
    '<h3>Breadcrumbs (.breadcrumb)</h3>',
    '<nav class="breadcrumb" aria-label="Exemplo de trilha"><ol><li><a href="/">Início</a></li><li><a href="/#projetos">Projetos</a></li><li><a href="/?cat=backend#projetos">Backend</a></li><li aria-current="page">QueueFlow</li></ol></nav>',
    '</div>',
    '<div class="sg-specimen">',
    '<h3>Fluxo de arquitetura (.architecture-flow)</h3>',
    '<ol class="architecture-flow" aria-label="Exemplo de fluxo"><li>Cliente Web</li><li>API REST + WebSocket</li><li>Regras de domínio</li><li>PostgreSQL</li></ol>',
    '</div>',
    '<div class="sg-specimen">',
    '<h3>Grade de disponibilidade (.availability) e evidências (.evidence)</h3>',
    '<dl class="availability"><div><dt>Código-fonte</dt><dd>Público</dd></div><div><dt>Aplicação</dt><dd>Acesso com login</dd></div></dl>',
    '<div class="evidence"><p>Bloco padronizado de evidências documentadas com destaque lateral em <code>--mint</code>.</p></div>',
    '</div>',
    '</section>',

    '<section class="section" id="sg-estados">',
    '<div class="eyebrow">06 · ESTADOS E ACESSIBILIDADE</div>',
    '<h2>Estado vazio, foco, movimento reduzido e alto contraste</h2>',
    '<div class="empty-state"><h3>Nenhum projeto encontrado</h3><p>Exemplo de estado vazio quando a combinação de filtros não retorna resultados.</p><button type="button" class="btn">Limpar filtros</button></div>',
    '<div class="sg-specimen">',
    '<h3>Critérios obrigatórios de acessibilidade</h3>',
    '<ul class="sg-checklist">',
    '<li>Foco visível em todos os elementos interativos (<code>3px solid var(--mint)</code> com <code>outline-offset: 4px</code>).</li>',
    '<li>Área mínima de toque de <code>44px</code> em botões e links no mobile.</li>',
    '<li>Suporte integral a <code>prefers-reduced-motion: reduce</code> e <code>forced-colors: active</code>.</li>',
    '<li>Contraste WCAG 2.1 AA validado automaticamente com <code>axe-core</code>.</li>',
    '<li>Funcionamento dos 15 projetos e estudos de caso preservado mesmo sem JavaScript.</li>',
    '</ul>',
    '</div>',
    '</section>',
    '</main>'
  ].join('');

  const footer =
    '<footer class="footer wrap"><span>Design System · Documento interno (noindex)</span><span><a href="/">Portfólio PT-BR</a> · <a href="/en/">Portfolio EN</a></span></footer><script src="/assets/site.js" defer></script>';

  return renderDocument({ lang: 'pt', head, bodyClass: 'page-style-guide', header, main, footer });
}
