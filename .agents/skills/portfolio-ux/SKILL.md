---
name: portfolio-ux
description: Experiência do visitante, Command Palette (Ctrl+K), busca e filtros com persistência, breadcrumbs, projetos relacionados, galeria Lightbox, competências com evidências, página 404 e fallback sem JavaScript.
version: 2.0.0
---

# Skill: portfolio-ux

## Objetivo
Oferecer navegação fluida, descoberta rápida de projetos e leitura aprofundada dos estudos de caso em português e inglês, preservando operação completa por teclado, dispositivos móveis e acesso integral aos 15 projetos sem JavaScript.

## Quando aplicar
- Ao evoluir busca global (Command Palette), filtros combináveis, contagem de resultados, estado vazio ou persistência de filtros na URL/`sessionStorage`.
- Ao alterar breadcrumbs, retorno por categoria, projetos relacionados, paginação anterior/próximo ou indicador da seção ativa.
- Ao modificar a galeria modal (Lightbox) das capturas de tela ou a seção de competências técnicas com evidências práticas.
- Ao ajustar a página de erro 404 ou o menu móvel.

## Procedimento
1. Preserve a estrutura HTML estática com os 3 grupos `#projetos > .grid` (6, 5 e 3 cartões) para manter navegação completa sem JavaScript.
2. Mantenha a lógica pura de filtros e busca em `assets/js/core/` (`filter-engine.mjs`, `search-index.mjs`, `related.mjs`) e os comportamentos de DOM em `assets/js/modules/`.
3. Na Command Palette (`03-command-palette.js`), garanta abertura por botão visível e `Ctrl+K` / `Cmd+K`, carregamento sob demanda de `/assets/search-index.json`, navegação por setas/Home/End/Enter, fechamento por `Escape` ou clique fora, focus trap e restauração de foco.
4. Nos filtros (`02-filters.js`), sincronize parâmetros na URL (`?q=&cat=&access=&tech=`) e em `sessionStorage` para preservar filtros ao voltar de um estudo de caso via `[data-back-projects]`.
5. Nas competências técnicas (`#tecnologias`), exiba contagem real de projetos por tecnologia e evidências práticas vinculadas diretamente aos estudos de caso reais, sem porcentagens arbitrárias.
6. Na galeria Lightbox (`04-lightbox.js`), permita ampliar e navegar pelas capturas com teclado (`ArrowLeft`, `ArrowRight`, `Escape`), toque/swipe no mobile e distinção clara entre captura real e representação ilustrativa.
7. Na página `404.html`, ofereça retorno claro à home PT/EN, listagem de projetos, atalhos principais e abertura da Command Palette, garantindo resposta HTTP 404 real.

## Referências
- `assets/js/core/filter-engine.mjs`, `assets/js/core/search-index.mjs`, `assets/js/core/related.mjs`
- `assets/js/modules/01-nav.js` a `04-lightbox.js`
- `scripts/templates/home.mjs`, `scripts/templates/case-study.mjs`, `scripts/templates/not-found.mjs`

## Validações obrigatórias
- `npm run test:unit`, `npm run build` e `npm run validate`.
- `npx playwright test tests/portfolio-ux.spec.mjs tests/site.spec.mjs` em desktop e mobile, em PT-BR e EN, incluindo validação com JavaScript desativado.
