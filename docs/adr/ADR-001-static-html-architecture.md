# ADR-001: Arquitetura estática em HTML, CSS e JavaScript puro

- **Data**: 2026-12-02
- **Status**: Aceito

## Contexto

O portfólio possui 42 páginas públicas (2 páginas iniciais, 28 estudos de caso e 12 páginas compactas de acesso), além de página 404 personalizada e Style Guide interno. A experiência exige carregamento rápido, acessibilidade WCAG 2.1 AA, funcionamento sem JavaScript e manutenção simples por longo prazo.

## Decisão

Preservar a entrega estática pura em HTML, CSS e JavaScript no navegador, sem migrar para frameworks SPA/SSR de runtime (como React ou Next.js), utilizando Node.js ESM apenas em tempo de build para geração determinística dos artefatos.

## Consequências

- **Positivas**: zero dependências de runtime no cliente, bundle JS leve, CLS zero, LCP previsível, compatibilidade nativa com navegação sem JavaScript e manutenção de dependências mínima (apenas `@resvg/resvg-js` em produção de build).
- **Trade-offs**: interações ricas (Command Palette, Lightbox e persistência de filtros) exigem disciplina manual de acessibilidade (ARIA, focus trap, restauração de foco), mitigada por módulos dedicados e cobertura Playwright/`axe-core`.
