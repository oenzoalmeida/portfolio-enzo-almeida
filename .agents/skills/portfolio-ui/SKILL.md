---
name: portfolio-ui
description: Design system, tokens semânticos, componentes reutilizáveis, Style Guide interno, capas 1200x630, responsividade e efeitos CSS nativos do portfólio de Enzo Almeida.
version: 2.0.0
---

# Skill: portfolio-ui

Consolida a governança de interface visual e componentes reutilizáveis (incorporando o escopo de `portfolio-components` para evitar sobreposição).

## Objetivo
Garantir consistência visual, uso disciplinado de design tokens semânticos, reutilização de componentes e manutenção segura da folha de estilos modular (`assets/css/`), preservando a identidade visual, as capas padronizadas 1200x630 e os efeitos visuais nativos (#221).

## Quando aplicar
- Ao criar ou alterar componentes visuais (botões, cartões, capas, badges, filtros, formulários, breadcrumbs, modais de Command Palette e Lightbox, página 404 ou estados vazios).
- Ao evoluir tokens de cor, tipografia, espaçamento, bordas, sombras ou camadas em `assets/css/01-tokens.css`.
- Ao ajustar breakpoints em desktop, tablet ou mobile.
- Ao atualizar o catálogo visual interno em `/style-guide/`.

## Procedimento
1. Consulte `docs/design-system.md` e `/style-guide/` antes de introduzir novas classes ou tokens.
2. Edite exclusivamente os módulos fonte em `assets/css/`:
   - `01-tokens.css` (tokens semânticos)
   - `02-base.css` (reset, tipografia, foco e utilitários)
   - `03-layout.css` (estrutura, navegação, hero, seções, linha do tempo e rodapé)
   - `04-components.css` (botões, filtros, cartões, capas, competências e contato)
   - `05-case-study.css` (breadcrumbs, TOC, fluxo, disponibilidade, capturas, relacionados e paginação)
   - `06-overlays.css` (Command Palette, Lightbox, 404 e Style Guide)
   - `07-effects.css` (efeitos nativos #221, `prefers-reduced-motion` e `forced-colors`)
   - `08-responsive.css` (breakpoints consolidados)
3. Nunca adicione atributos `style="..."` ou blocos `<style>` no HTML (a CSP restringe `style-src 'self'`). Para páginas `/acesso/`, utilize `assets/acesso.css`.
4. Reutilize variáveis de `01-tokens.css` para cores, superfícies, bordas, espaçamentos, raios e elevação.
5. Mantenha a proporção `1200/630` nas capas `.project-cover.uniform-cover` com `width="1200" height="630"` e `height: auto` no CSS, sem cortes nem rolagem horizontal.
6. Preserve área mínima de toque de `44px` no mobile, barra de navegação em linha única de `768px` a `960px` (`height < 60px`) e ausência de overflow horizontal a partir de `320px`.
7. Atualize `scripts/templates/style-guide.mjs` e `docs/design-system.md` sempre que adicionar ou alterar um componente reutilizável.
8. Execute `npm run build` para regenerar `assets/site.css` e `dist/`.

## Referências
- `docs/design-system.md`
- `assets/css/01-tokens.css` a `assets/css/08-responsive.css`
- `assets/acesso.css`
- `scripts/templates/style-guide.mjs`

## Validações obrigatórias
- `npm run build` e `npm run validate`.
- `npx playwright test tests/efeitos-visuais.spec.mjs tests/portfolio-quality.spec.mjs` sem regressões em 320px, 375px, 700px, 768px, 900px e 1440px, incluindo `/style-guide/` e `prefers-reduced-motion`.
