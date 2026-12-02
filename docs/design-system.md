# Design System do Portfólio de Enzo Almeida

Documentação técnica da arquitetura visual, dos tokens e dos componentes reutilizáveis do portfólio. Os arquivos fonte de estilo ficam em `assets/css/` e são consolidados em `assets/site.css` durante `npm run build`, mantendo uma única requisição CSS em produção e zero dependências externas.

## 1. Arquitetura de CSS

Os módulos são concatenados em ordem determinística:

1. `assets/css/01-tokens.css`: variáveis globais (`:root`), paleta, superfícies, tipografia, espaçamentos, raios e elevação.
2. `assets/css/02-base.css`: reset leve, tipografia base, links, foco visível e utilitários de acessibilidade (`.visually-hidden`, `.skip`).
3. `assets/css/03-layout.css`: contêiner `.wrap`, barra superior `.top`, navegação `.nav`, hero `.hero`, seções `.section`, grade de projetos `.grid`, experiência `.experience`, competências `.skillgrid` e rodapé `.footer`.
4. `assets/css/04-components.css`: botões, cartões de projeto, capas 1200x630, barra de busca e filtros combináveis, estado vazio, competências clicáveis e cartão de contato.
5. `assets/css/05-case-study.css`: cabeçalho, layout em duas colunas, índice de seções (TOC), fluxo de arquitetura, grade de disponibilidade, evidências, capturas e navegação anterior/próximo.
6. `assets/css/06-effects.css`: efeitos visuais nativos (#221) com fallback para `prefers-reduced-motion: reduce` e `forced-colors: active`.
7. `assets/css/07-responsive.css`: regras responsivas consolidadas para desktop, tablet e mobile.

## 2. Design Tokens e Paleta de Cores

| Token | Valor | Uso principal |
| :--- | :--- | :--- |
| `--bg` | `#0b101b` | Fundo principal da página |
| `--bg-elevated` | `#0e1725` | Menu móvel e fundos elevados |
| `--panel` | `#141d2b` | Cartões de projeto, contato e blocos |
| `--panel-2` | `#151f30` | Superfícies secundárias e barras de filtro |
| `--panel-subtle` | `#121b29` | Cartões de competências e painéis auxiliares |
| `--text` | `#f0f3fa` | Texto principal (alto contraste sobre `--bg`) |
| `--muted` | `#aab6c9` | Texto secundário, descrições e legendas |
| `--line` | `#2a3850` | Bordas padrão e divisores de seção |
| `--line-strong` | `#476081` | Bordas de destaque (retrato, foco e cartões) |
| `--blue` | `#9fb5ff` | Destaque de cargo, links e bordas interativas |
| `--blue-bright` | `#c5d0ff` | Fundo do botão principal (`.btn.main`) |
| `--mint` | `#9de7d3` | Eyebrow, foco visível, marcadores e detalhes |
| `--ink-dark` | `#0a152c` | Texto escuro sobre `--blue-bright` |

## 3. Tipografia

- **Família**: `system-ui, -apple-system, Segoe UI, Arial, sans-serif` (zero fontes externas, proteção direta de LCP e CLS).
- **Corpo**: `16px`, altura de linha `1.65`.
- **Títulos**: `letter-spacing: -0.047em`, `line-height: 1.12`.
  - Hero `h1`: `clamp(52px, 8vw, 100px)`, `letter-spacing: -0.065em`.
  - Cargo `.hero .role`: `clamp(24px, 4vw, 42px)`, peso `650`.
  - Seções `.section h2`: `clamp(32px, 4vw, 48px)`.
  - Estudos de caso `.case-hero h1`: `clamp(48px, 6vw, 76px)` (ajustado para `clamp(28px, 8.2vw, 44px)` em telas estreitas).
  - Eyebrow `.eyebrow`: `11px`, caixa alta, `letter-spacing: 0.19em`, peso `800`, cor `--mint`.

## 4. Espaçamentos, Bordas e Elevação

- **Largura máxima**: `--max: 1120px`, com margem lateral de `24px` (desktop/tablet) e `16px` (mobile).
- **Ritmo de seções**: `padding: 64px 0` no desktop e `44px 0` no mobile, separadas por `border-top: 1px solid var(--line)`.
- **Raios de borda**:
  - `--radius-sm: 6px` (tags, switch de idioma)
  - `--radius-md: 10px` (cartões de competência, campos de busca, disponibilidade)
  - `--radius-lg: 12px` (cartões de projeto, contato, aside)
  - `--radius-xl: 20px` (retrato do hero)
  - `--radius-pill: 999px` (chips de filtro)
- **Elevação**: barra superior fixa (`.top`) com `backdrop-filter: blur(18px)`; retrato do hero com sombra profunda (`0 18px 60px #0007, 0 0 38px #9fb5ff20`); cartões com brilho sutil no hover.

## 5. Componentes

### Botões (`.btn`)
- **Primário (`.btn.main`)**: fundo `--blue-bright`, texto `--ink-dark`. Usado na ação principal do hero, do contato e do aside do estudo de caso.
- **Secundário (`.btn`)**: fundo `#1a2639`, borda `#52627e`, texto `#e8efff`. Usado em currículos e código-fonte.
- **Tonal (`.btn.tonal`)**: fundo `#17283a`. Usado em perfis externos (GitHub e LinkedIn).
- **Contorno de navegação (`.navlinks .outline`)**: borda `#53627c`, raio `9px`, usado para o link de contato no cabeçalho.
- Todos os botões mantêm altura mínima de toque de `44px` em dispositivos móveis.

### Cartões de Projeto (`.tile`)
- Grade de 3 colunas no desktop, 2 no tablet (`<= 900px`) e 1 no mobile (`<= 680px`).
- Estrutura: link da capa (`.project-cover-link`) + corpo (`.tilebody`) com status opcional (`.project-status`), subtítulo (`.tagline`), título `h3`, resumo, `.tags` e `.tilelinks`.
- Os cartões permanecem agrupados em 3 grades diretas (`#projetos > .grid`) para preservar a organização editorial e o acesso completo sem JavaScript.

### Capas de Projetos (`.project-cover.uniform-cover`)
- Proporção fixa `1200/630` em largura total do cartão, sem cortes (`object-fit: contain`) e com fundo escuro `#0b1220`.
- O cabeçalho textual `.uniform-cover-heading` fica acessível para leitores de tela sem sobrepor a arte da capa.
- Projetos sem captura pública (como `cofre` e `devjourney`) utilizam `.cover-illustration` padronizada.

### Formulários, Busca e Filtros (`.project-controls`)
- **Campo de busca (`.search-input`)**: `type="search"` com rótulo visível/acessível, busca em tempo real por nome, resumo e tecnologias.
- **Chips combináveis (`.chip`)**: filtros de categoria (`Todos`, `Backend`, `Web`, `IA`) e disponibilidade (`Todos`, `Código aberto`, `Demo online`, `Privado`), usando `aria-pressed="true|false"`.
- **Filtro ativo de tecnologia**: acionado ao clicar em uma competência em `#tecnologias` ou em uma tag de tecnologia.
- **Barra de status (`.results-bar`)**: contagem dinâmica com `aria-live="polite"` e botão `.btn-clear` para limpar todos os filtros.
- **Estado vazio (`.empty-state`)**: exibido somente quando a combinação de filtros retorna zero projetos, oferecendo ação direta para restaurar a listagem.
- **Fallback sem JavaScript**: sem JS, a barra interativa não bloqueia a página e todos os 14 projetos permanecem visíveis e navegáveis normalmente.

### Competências Técnicas (`.skillgrid` e `.skill-tag`)
- Grade de 2 colunas no desktop e 1 no mobile.
- Cada tecnologia é um botão interativo (`.skill-tag`) vinculado aos projetos correspondentes; ao clicar, aplica o filtro de tecnologia em `#projetos` e rola até a seção.

### Estudos de Caso (`.case`)
- Layout em duas colunas (`1fr 280px`) com `<aside>` fixo (`position: sticky; top: 105px`). Em telas `<= 900px`, o `<aside>` sobe para a primeira linha para priorizar o acesso rápido à aplicação e ao repositório.
- **Índice de seções (`.case-toc`)**: navegação interna gerada automaticamente no build a partir dos `<h2>` do estudo de caso.
- **Navegação entre estudos de caso (`.case-pager`)**: links para o estudo anterior e o próximo ao final do artigo.

## 6. Estados Interativos, Responsividade e Acessibilidade

- **Foco visível**: `:focus-visible` com `outline: 3px solid var(--mint); outline-offset: 4px`.
- **Pular para o conteúdo**: `.skip` visível ao receber foco de teclado.
- **Breakpoints**:
  - Desktop: `> 900px`
  - Tablet largo: `768px` a `900px` (navegação em linha compacta)
  - Tablet estreito: `700px` a `767px` (menu retrátil)
  - Mobile: `<= 680px` (coluna única, alvo de toque `>= 44px`)
- **Contraste e alto contraste**: conformidade WCAG 2.1 AA validada via `axe-core`; regra `@media (forced-colors: active)` remove gradientes de texto e camadas decorativas.

## 7. Animações e Redução de Movimento

Os efeitos visuais nativos (#221) incluem aurora sutil no hero, brilho no cargo, borda cônica animada no retrato/contato/CTA principal, iluminação por cursor nos cartões, inclinação 3D nas capas, magnetismo leve no CTA principal e feixe progressivo na linha do tempo.

- Efeitos de cursor só executam em `@media (hover: hover) and (pointer: fine)`.
- Em `@media (prefers-reduced-motion: reduce)`: todas as animações, transições, transformações e deslocamentos magnéticos são desativados, e a linha do tempo exibe preenchimento estático (`--p: 1`).
