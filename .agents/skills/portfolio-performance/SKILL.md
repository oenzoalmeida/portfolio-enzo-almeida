---
name: portfolio-performance
description: Desempenho estático, Core Web Vitals, orçamento de transferência, otimização de imagens, carregamento progressivo e comparações reproduzíveis.
version: 2.1.0
---

# Skill: portfolio-performance

## Objetivo
Preservar carregamento rápido, CLS igual a zero, baixo peso de transferência (abaixo de 2 MB na página inicial) e zero dependências JavaScript externas no navegador.

## Quando aplicar
- Ao adicionar ou otimizar imagens, CSS, JavaScript, fontes ou cabeçalhos de cache.
- Ao analisar resultados do Lighthouse ou Core Web Vitals (LCP, INP, CLS).
- Ao ajustar efeitos visuais ou estratégia de carregamento de recursos.

## Procedimento
1. Preserve a arquitetura estática sem frameworks de runtime. Entregue um único CSS (`assets/site.css`) e um único JS adiado (`assets/site.js` com `defer`) nas páginas principais, sem publicar fragmentos fonte (`assets/css/`, `assets/js/`) em `dist/`.
2. Mantenha `fetchpriority="high"`, `<picture>` WebP responsivo e `width`/`height` explícitos no retrato do hero para proteger LCP e CLS.
3. Capas e capturas são entregues por `<picture>` (AVIF, WebP e PNG de fallback) com larguras menores geradas no build por `scripts/images.mjs` (`sharp`, dependência de desenvolvimento). Mantenha `width`/`height` explícitos, `loading="lazy"` e `decoding="async"` abaixo da dobra. Os PNG originais em `assets/` são a fonte e permanecem intactos: não os recomprima nem os substitua.
   - Não crie variantes à mão. Novas capturas entram como PNG em `assets/projects/<slug>/`; o build gera AVIF/WebP (e 960 px para larguras acima de 1400 px).
   - O atributo `sizes` vem de constantes calibradas por medição (`COVER_SIZES`, `SCREENSHOT_SIZES`, `ASIDE_COVER_SIZES`). Se o layout de uma imagem mudar, meça a largura CSS por breakpoint antes de alterar a constante.
   - `npm run validate` falha se algum PNG de conteúdo for entregue sem `<picture>` ou se alguma variante referenciada faltar em `dist/`.
4. Carregue `/assets/search-index.json` sob demanda apenas quando a Command Palette for aberta, sem onerar o carregamento inicial.
5. Anime apenas propriedades compostas (`transform`, `opacity`, variáveis CSS) com `requestAnimationFrame` e listeners `passive: true`; preserve o desligamento completo em `prefers-reduced-motion: reduce`.
6. Diferencie sempre métricas de laboratório (Lighthouse / Playwright) de dados de campo (visitantes reais / CrUX). Nunca apresente dados simulados como telemetria real.
7. Mantenha cabeçalhos `Cache-Control` adequados para `/assets/` em `vercel.json` sem comprometer revalidação das páginas HTML.

## Referências
- `scripts/build-site.mjs`, `scripts/images.mjs`, `scripts/covers.mjs`, `scripts/png-indexed.mjs`
- `vercel.json`
- `.github/workflows/lighthouse.yml`

## Validações obrigatórias
- `npm run build` e `npm run validate`.
- `npx playwright test tests/site.spec.mjs tests/portfolio-quality.spec.mjs` (orçamento de transferência `< 2 MB`, zero requisições externas e capas servidas por variante moderna abaixo de 120 KB).
- Execução reproduzível de Lighthouse em desktop e mobile comparando antes e depois. Para comparar bytes transferidos, meça `transferSize` por `performance.getEntriesByType('resource')` no build anterior (worktree) e no novo, em desktop 1x, desktop 2x e celular 3x.
- Referência medida em 2026-12-03 (build local, `transferSize`): página inicial desktop 857 KB para 175 KB; estudo de caso desktop 1.597 KB para 146 KB; inicial celular 879 KB para 302 KB.
