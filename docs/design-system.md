# Design System do Portfólio de Enzo Almeida

Documentação técnica da arquitetura visual, dos design tokens semânticos e dos componentes reutilizáveis do portfólio. Os módulos fonte ficam em `assets/css/` e são consolidados em `assets/site.css` durante `npm run build`, mantendo uma única requisição CSS nas páginas principais e zero dependências externas.

Um catálogo visual interativo (Style Guide / Component Showcase) é gerado em `/style-guide/`, mantido fora da navegação profissional principal e marcado com `noindex, nofollow` (tanto em `<meta name="robots">`, quanto em `robots.txt` e cabeçalho HTTP `X-Robots-Tag`).

## 1. Arquitetura de CSS

Os oito módulos são concatenados em ordem determinística:

1. `assets/css/01-tokens.css`: design tokens semânticos (superfícies, texto, bordas, acentos, tipografia, escala de espaçamento, raios, elevação, camadas `z-index` e durações).
2. `assets/css/02-base.css`: reset leve, tipografia base, bloqueio de rolagem em modais (`.modal-open`), foco visível e utilitários de acessibilidade (`.visually-hidden`, `.skip`).
3. `assets/css/03-layout.css`: contêiner `.wrap`, barra superior fixa `.top`, navegação `.nav` com indicador de seção ativa (`.is-active`), hero `.hero`, seções `.section`, grade `.grid`, trajetória `.experience`, competências `.skillgrid` e rodapé `.footer`.
4. `assets/css/04-components.css`: botões, barra de busca e filtros combináveis, cartões de projeto, capas `1200x630`, tags clicáveis, painel de evidências práticas de competências (`.skill-evidence-panel`), estado vazio e cartão de contato.
5. `assets/css/05-case-study.css`: breadcrumbs (`.breadcrumb`), retorno à categoria, índice de seções (`.case-toc`), fluxo de arquitetura (`.architecture-flow`), grade de disponibilidade (`.availability`), evidências, capturas com gatilho de Lightbox, projetos relacionados (`.related-projects`) e paginação sequencial (`.case-pager`).
6. `assets/css/06-overlays.css`: gatilho e modal da Command Palette (`Ctrl+K`), galeria Lightbox acessível, página `404.html` e layout do `/style-guide/`.
7. `assets/css/07-effects.css`: efeitos visuais nativos (#221) com fallback para `prefers-reduced-motion: reduce` e `forced-colors: active`.
8. `assets/css/08-responsive.css`: breakpoints consolidados para desktop, tablet largo (`768px` a `960px`), tablet estreito (`700px` a `767px`) e mobile (`<= 680px` e `<= 420px`).

As 16 páginas compactas de `/acesso/` utilizam `assets/acesso.css`, eliminando blocos `<style>` inline e viabilizando `Content-Security-Policy` com `style-src 'self'`.

## 2. Design Tokens Semânticos

### Superfícies e cores

| Token | Valor | Uso principal |
| :--- | :--- | :--- |
| `--bg` | `#0b101b` | Fundo principal da página |
| `--bg-elevated` | `#0e1725` | Menu móvel, Command Palette e Lightbox |
| `--panel` | `#141d2b` | Cartões de projeto, filtros, relacionados e contato |
| `--panel-2` | `#151f30` | Superfícies secundárias |
| `--panel-subtle` | `#121b29` | Cartões de competências e painéis auxiliares |
| `--surface-interactive` | `#1a2639` | Fundo padrão de botões secundários e hover de cartões |
| `--surface-interactive-hover` | `#253752` | Estado hover de botões secundários |
| `--surface-input` | `#0e1624` | Campos de entrada de busca |
| `--surface-tag` | `#1b2a3c` | Tags de tecnologia e competências |
| `--text` | `#f0f3fa` | Texto principal de alto contraste |
| `--text-body-case` | `#b9c7d8` | Texto de leitura longa em estudos de caso |
| `--muted` | `#aab6c9` | Texto secundário, descrições e legendas |
| `--line` | `#2a3850` | Bordas padrão e divisores de seção |
| `--line-interactive` | `#3b506a` | Bordas de campos, chips e gatilhos interativos |
| `--line-strong` | `#476081` | Bordas de destaque, retratos e diálogos |
| `--blue` | `#9fb5ff` | Destaque de cargo, links e bordas em hover |
| `--blue-bright` | `#c5d0ff` | Fundo de CTA principal (`.btn.main`) |
| `--mint` | `#9de7d3` | Eyebrow, foco visível, seção ativa, marcadores e badges |
| `--ink-dark` | `#0a152c` | Texto escuro sobre `--blue-bright` ou `--mint` |

### Escalas de espaçamento, raios e elevação

- **Espaçamento**: `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`24px`), `--space-6` (`32px`), `--space-7` (`48px`), `--space-8` (`64px`).
- **Raios**: `--radius-sm` (`6px`), `--radius-md` (`10px`), `--radius-lg` (`12px`), `--radius-xl` (`20px`), `--radius-pill` (`999px`).
- **Sombras e elevação**: `--shadow-sm`, `--shadow-md` (hover de cartões), `--shadow-lg` (retrato, Command Palette e Lightbox) e `--shadow-focus`.
- **Camadas (`z-index`)**: `--z-sticky: 40`, `--z-skip: 200`, `--z-modal: 300`.

## 3. Tipografia

- **Família principal (`--font-sans`)**: `system-ui, -apple-system, 'Segoe UI', Arial, sans-serif` (zero fontes externas, preservando LCP e CLS).
- **Monoespaçada (`--font-mono`)**: usada em atalhos (`<kbd>`) e amostras de tokens no Style Guide.
- **Corpo**: `16px`, altura de linha `1.65`.
- **Títulos**: `letter-spacing: -0.047em`, `line-height: 1.12`.
  - Hero `h1`: `clamp(52px, 8vw, 100px)`, `letter-spacing: -0.065em`.
  - Cargo `.hero .role`: `clamp(24px, 4vw, 42px)`, peso `650`. No mobile, usa `clamp(22px, 6vw, 32px)` para manter o cargo e as ações antes do retrato.
  - Seções `.section h2`: `clamp(32px, 4vw, 48px)`.
  - Estudos de caso `.case-hero h1`: `clamp(48px, 6vw, 76px)` (`clamp(28px, 8.2vw, 44px)` em mobile).

## 4. Catálogo de Componentes

- **Botões (`.btn`, `.btn.main`, `.btn.tonal`, `.btn-clear`)**: altura mínima de `44px` no mobile, contraste WCAG AA/AAA.
- **Cartões de projeto (`.tile`) e capas `1200x630` (`.project-cover.uniform-cover`)**: dimensões explícitas `width="1200" height="630"` com `height: auto`, `object-fit: contain` e distinção visual entre captura real e capa ilustrativa.
- **Atalhos de projeto (`.project-shortcuts`)**: links compactos para grupos, cronologia e estudos em destaque, com área de toque de pelo menos `44px`. Continuam disponíveis sem JavaScript.
- **Busca e filtros (`.project-controls`)**: busca textual, chips combináveis de categoria e disponibilidade (`aria-pressed`), pílula de tecnologia ativa, sincronização via URL/`sessionStorage` e estado vazio `.empty-state`.
- **Competências técnicas (`.skill`, `.skill-tag`, `.skill-evidence-panel`)**: cada tecnologia exibe contagem real de projetos vinculados e painel de evidências práticas ligadas aos estudos de caso, sem percentuais arbitrários.
- **Estudos de caso**: `.breadcrumb`, `.case-back-actions`, `.case-toc`, `.architecture-flow`, `.availability`, `.evidence`, `.screenshot-trigger`, `.related-projects` e `.case-pager`.
- **Command Palette (`.cmdk-panel`)**: busca global acionada por `#cmdk-trigger` ou `Ctrl+K`/`Cmd+K`, com combobox/listbox ARIA, navegação por teclado e carregamento sob demanda de `/assets/search-index.json`.
- **Galeria Lightbox (`.lightbox-panel`)**: ampliação e navegação entre capturas com `ArrowLeft`/`ArrowRight`/`Escape`, toque/swipe no mobile e selo explícito de captura real vs. representação ilustrativa.

## 5. Acessibilidade e Movimento

- `:focus-visible` com `outline: 3px solid var(--mint); outline-offset: 4px`.
- Efeitos de cursor restritos a `@media (hover: hover) and (pointer: fine)`.
- `@media (prefers-reduced-motion: reduce)` desliga todas as animações, transições, inclinação 3D e deslocamento magnético, mantendo a linha do tempo com preenchimento estático (`--p: 1`).
- `@media (forced-colors: active)` remove camadas decorativas e reforça bordas dos diálogos modais.
