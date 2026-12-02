---
name: portfolio-performance
description: Desempenho estático, Core Web Vitals, orçamento de transferência, otimização de imagens, carregamento progressivo e comparações reproduzíveis.
version: 2.0.0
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
3. Inclua `width` e `height` explícitos em todas as capas (`1200x630`) e capturas de tela (lidos automaticamente no build), com `loading="lazy"` e `decoding="async"` abaixo da dobra.
4. Carregue `/assets/search-index.json` sob demanda apenas quando a Command Palette for aberta, sem onerar o carregamento inicial.
5. Anime apenas propriedades compostas (`transform`, `opacity`, variáveis CSS) com `requestAnimationFrame` e listeners `passive: true`; preserve o desligamento completo em `prefers-reduced-motion: reduce`.
6. Diferencie sempre métricas de laboratório (Lighthouse / Playwright) de dados de campo (visitantes reais / CrUX). Nunca apresente dados simulados como telemetria real.
7. Mantenha cabeçalhos `Cache-Control` adequados para `/assets/` em `vercel.json` sem comprometer revalidação das páginas HTML.

## Referências
- `scripts/build-site.mjs`, `scripts/covers.mjs`, `scripts/png-indexed.mjs`
- `vercel.json`
- `.github/workflows/lighthouse.yml`

## Validações obrigatórias
- `npm run build` e `npm run validate`.
- `npx playwright test tests/site.spec.mjs` (orçamento de transferência `< 2 MB` e zero requisições externas).
- Execução reproduzível de Lighthouse em desktop e mobile comparando antes e depois.
