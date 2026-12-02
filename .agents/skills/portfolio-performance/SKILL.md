---
name: portfolio-performance
description: Desempenho estático, Core Web Vitals, orçamento de transferência, otimização de imagens e ausência de dependências de runtime.
version: 1.0.0
---

# Skill: portfolio-performance

## Objetivo
Preservar carregamento rápido, baixo custo de transferência (abaixo de 2 MB na página inicial) e ausência total de dependências JavaScript externas no navegador.

## Quando aplicar
- Ao adicionar imagens, CSS, JavaScript ou cabeçalhos de cache.
- Ao investigar métricas de Lighthouse ou Core Web Vitals (LCP, CLS, INP).

## Procedimento
1. Não adicione frameworks ou bibliotecas de runtime no frontend. Mantenha HTML estático, um único arquivo CSS (`assets/site.css`) e um único script adiado (`assets/site.js` com `defer`).
2. Preserve `fetchpriority="high"` e dimensões explícitas (`width`, `height`) na imagem do hero (`.hero-photo img`, WebP responsivo) para proteger LCP e CLS.
3. Mantenha `loading="lazy"` e `decoding="async"` nas capas de projetos e capturas abaixo da dobra, usando as miniaturas otimizadas geradas por `scripts/build-site.mjs`.
4. Evite animações que disparem layout thrashing; anime apenas `transform`, `opacity` e propriedades compostas, usando `requestAnimationFrame` com listeners `passive: true`.
5. Configure cabeçalhos de cache adequados em `vercel.json` para ativos estáticos em `/assets/` sem comprometer a atualização de páginas HTML.

## Validações obrigatórias
- `npm run build` (verifica dimensões e tamanhos de thumbnails e OG).
- `npx playwright test tests/site.spec.mjs` (valida orçamento de transferência < 2 MB e zero requisições externas).
- Workflow `.github/workflows/lighthouse.yml` em Pull Requests.
