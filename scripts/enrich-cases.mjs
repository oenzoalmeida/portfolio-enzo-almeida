import { readFileSync, writeFileSync } from 'node:fs';
import { cases } from '../content/cases.mjs';
const L = {
 pt: { dir: 'projetos', h: ['Disponibilidade','Contexto e problema','Fluxo de funcionamento','Regras de negócio','Desafios técnicos e soluções','Segurança e privacidade','Testes e evidências','Aprendizados','Situação atual'], lab: ['Código-fonte','Demonstração','Estudo de caso','Situação'], app: 'Aplicação', challenge: 'Desafio', solution: 'Solução', flow: 'Fluxo de funcionamento', anchor: 'Evidências documentadas' },
 en: { dir: 'en/projetos', h: ['Availability','Context and problem','How it works','Business rules','Technical challenges and solutions','Security and privacy','Tests and evidence','Lessons learned','Current status'], lab: ['Source code','Demo','Case study','Status'], app: 'Application', challenge: 'Challenge', solution: 'Solution', flow: 'Simplified flow', anchor: 'Documented evidence' }
};
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ul = (a) => '<ul>' + a.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>';
const ALT = {
 'autociclo/inicio.png': ['Página inicial do AutoCiclo com a chamada "Seu carro em dia, sempre" e indicadores','AutoCiclo home page with the headline "Seu carro em dia, sempre" and indicators'],
 'autociclo/recursos.png': ['Seção de recursos do AutoCiclo: manutenções, revisões, quilometragem, gastos, documentos, alertas e histórico','AutoCiclo features section: maintenance, inspections, mileage, expenses, documents, alerts and history'],
 'conferevision/entrada.png': ['Tela de entrada do ConfereVision com campos de usuário e senha','ConfereVision sign-in screen with username and password fields'],
 'eventpass/area-publica.png': ['Área pública do EventPass com a lista de próximos eventos, vazia na captura','EventPass public area with the upcoming events list, empty in this capture'],
 'eventpass/entrada-painel.png': ['Tela de entrada no painel do organizador do EventPass','EventPass organizer panel sign-in screen'],
 'pratoja/inicio.png': ['Página inicial do PratoJá com a chamada "Seu cardápio, do seu jeito" e foto de prato','PratoJá home page with the headline "Seu cardápio, do seu jeito" and a dish photo'],
 'pratoja/cardapio.png': ['Cardápio do PratoJá com três pratos, preços e botões de personalizar e adicionar','PratoJá menu with three dishes, prices and customize and add buttons'],
 'pratoja/monte-seu-prato.png': ['Tela "Monte seu prato" do PratoJá com escolha de base, proteína e acompanhamentos','PratoJá "Monte seu prato" screen with base, protein and side choices'],
 'queueflow/02-dashboard.png': ['Painel do QueueFlow com indicadores de atendimento e a tabela das últimas senhas','QueueFlow dashboard with service indicators and a table of the latest tickets'],
 'queueflow/03-totem.png': ['Totem do QueueFlow com a escolha entre Atendimento Geral e Financeiro','QueueFlow kiosk with a choice between General Service and Financial'],
 'queueflow/04-totem-senha.png': ['Totem do QueueFlow exibindo a senha emitida A001 e o botão para emitir outra','QueueFlow kiosk showing issued ticket A001 and a button to issue another'],
 'calculadora-python/calculadora-web.png': ['Calculadora web com visor, teclado numérico e painel de histórico','Web calculator with display, number pad and history panel'],
 'consumo-energia/simulador.png': ['Simulador de consumo de energia com consumo por aparelho e lista de aparelhos cadastrados (dados de demonstração)','Energy consumption simulator with consumption per appliance and a list of registered appliances (demo data)'],
 'sistema-estoque/painel.png': ['Painel do controle de estoque com indicadores, lista de produtos e histórico de movimentações (dados de demonstração)','Inventory control panel with indicators, product list and movement history (demo data)'],
 'taskflow/login.png': ['Tela de entrada do TaskFlow com abas Entrar e Criar conta','TaskFlow sign-in screen with Sign in and Create account tabs']
};
function fixAlts(s, i) {
  return s.replace(/<img alt="[^"]*"([^>]*?)src="\/assets\/projects\/([^"]+)"/g, (m, mid, src) => ALT[src] ? '<img alt="' + esc(ALT[src][i]).replace(/"/g, '&quot;') + '"' + mid + 'src="/assets/projects/' + src + '"' : m);
}
export function block(id, lang) {
 const c = cases[id][lang], l = L[lang];
 const av = '<dl class="availability">' + c.avail.map((v, i) => '<div><dt>'  + (i === 1 && cases[id].appAccess ? l.app : l.lab[i]) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>';
 const flow = '<ol class="architecture-flow" aria-label="' + l.flow + '">' + c.flow.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>';
 const ch = '<ul class="challenges">' + c.challenges.map(([a, b]) => '<li><strong>' + l.challenge + ':</strong> ' + esc(a) + ' <strong>' + l.solution + ':</strong> ' + esc(b) + '</li>').join('') + '</ul>';
 return '<!--extra-->' + '<h2>' + l.h[0] + '</h2>' + av + '<h2>' + l.h[1] + '</h2><p>' + esc(c.ctx) + '</p><h2>' + l.h[2] + '</h2>' + flow + '<h2>' + l.h[3] + '</h2>' + ul(c.rules) + '<h2>' + l.h[4] + '</h2>' + ch + '<h2>' + l.h[5] + '</h2>' + ul(c.security) + '<h2>' + l.h[6] + '</h2>' + ul(c.tests) + '<h2>' + l.h[7] + '</h2>' + ul(c.learn) + '<h2>' + l.h[8] + '</h2><p>' + esc(c.status) + '</p><!--/extra-->';
}
export function applyEnrichment(root = '.') {
 const order = ['pentefino','queueflow','conferevision','eventpass','pratoja','autociclo','mountrack','dona-joana','cofre','taskflow','devjourney','sistema-estoque','consumo-energia','calculadora-python'];
 const titles = {
  pentefino: 'PenteFino', queueflow: 'QueueFlow', conferevision: 'ConfereVision', eventpass: 'EventPass',
  pratoja: 'PratoJá', autociclo: 'AutoCiclo', mountrack: 'MounTrack', 'dona-joana': 'Dona Joana Marmitaria',
  cofre: 'Cofre', taskflow: 'TaskFlow', devjourney: 'DevJourney', 'sistema-estoque': 'Sistema de Estoque',
  'consumo-energia': 'Consumo de Energia', 'calculadora-python': 'Calculadora Python'
 };
 const slugify = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
 for (const id of Object.keys(cases)) for (const lang of ['pt', 'en']) {
  const f = root + '/' + L[lang].dir + '/' + id + '/index.html';
  let s = readFileSync(f, 'utf8');
  s = s.replace(/<!--extra-->[\s\S]*?<!--\/extra-->/, '');
  s = s.replace(/<!--case-toc-->[\s\S]*?<!--\/case-toc-->/, '');
  s = s.replace(/<!--case-pager-->[\s\S]*?<!--\/case-pager-->/, '');
  s = s.replace(/<!--case-ld-->[\s\S]*?<!--\/case-ld-->/, '');
  const a = '<h2>' + L[lang].anchor + '</h2>';
  if (!s.includes(a)) throw Error('âncora ausente: ' + f);
  s = s.replace(a, block(id, lang) + a);
  s = fixAlts(s, lang === 'pt' ? 0 : 1);

  // Índice de seções (TOC) com âncoras válidas nos h2 do artigo.
  const headings = [];
  const usedIds = new Set();
  s = s.replace(/(<article>)([\s\S]*?)(<\/article>)/, (_, open, body, close) => {
   const updatedBody = body.replace(/<h2(?:\s+id="[^"]*")?>([^<]+)<\/h2>/g, (__, text) => {
    let hid = 'sec-' + slugify(text);
    let n = 2;
    while (usedIds.has(hid)) { hid = 'sec-' + slugify(text) + '-' + n; n += 1; }
    usedIds.add(hid);
    headings.push({ id: hid, text });
    return '<h2 id="' + hid + '">' + text + '</h2>';
   });
   const tocLabel = lang === 'en' ? 'Case study sections' : 'Seções do estudo de caso';
   const tocTitle = lang === 'en' ? 'On this page' : 'Neste estudo de caso';
   const toc = headings.length >= 4
    ? '<!--case-toc--><nav class="case-toc" aria-label="' + tocLabel + '"><p class="case-toc-title">' + tocTitle + '</p><ol>' + headings.map((h) => '<li><a href="#' + h.id + '">' + h.text + '</a></li>').join('') + '</ol></nav><!--/case-toc-->'
    : '';

   // Navegação sequencial entre estudos de caso.
   const idx = order.indexOf(id);
   const prevId = order[(idx - 1 + order.length) % order.length];
   const nextId = order[(idx + 1) % order.length];
   const base = lang === 'en' ? '/en/projetos/' : '/projetos/';
   const pagerLabel = lang === 'en' ? 'Navigate between case studies' : 'Navegação entre estudos de caso';
   const prevLab = lang === 'en' ? '← Previous case study' : '← Estudo anterior';
   const nextLab = lang === 'en' ? 'Next case study →' : 'Próximo estudo →';
   const pager = '<!--case-pager--><nav class="case-pager" aria-label="' + pagerLabel + '"><a href="' + base + prevId + '/"><small>' + prevLab + '</small><strong>' + esc(titles[prevId]) + '</strong></a><a class="pager-next" href="' + base + nextId + '/"><small>' + nextLab + '</small><strong>' + esc(titles[nextId]) + '</strong></a></nav><!--/case-pager-->';

   return open + toc + updatedBody + pager + close;
  });

  // Dados estruturados verificáveis do projeto (CreativeWork / SoftwareSourceCode).
  const descMatch = s.match(/<meta content="([^"]+)" name="description"/);
  const canonicalMatch = s.match(/rel="canonical" href="([^"]+)"/);
  const tags = [...s.matchAll(/<div class="case-intro">[\s\S]*?<\/div>\s*<\/div>/g)].flatMap((m) => [...m[0].matchAll(/<span>([^<]+)<\/span>/g)].map((x) => x[1]));
  const ld = {
   '@context': 'https://schema.org',
   '@type': 'SoftwareApplication',
   name: titles[id] || id,
   description: descMatch ? descMatch[1] : '',
   url: canonicalMatch ? canonicalMatch[1] : '',
   applicationCategory: 'DeveloperApplication',
   operatingSystem: 'Web',
   author: { '@type': 'Person', name: 'Enzo Almeida' },
   keywords: tags.join(', ')
  };
  s = s.replace('</head>', '<!--case-ld--><script type="application/ld+json">' + JSON.stringify(ld) + '</script><!--/case-ld--></head>');

  writeFileSync(f, s);
 }
 return Object.keys(cases).length * 2;
}
