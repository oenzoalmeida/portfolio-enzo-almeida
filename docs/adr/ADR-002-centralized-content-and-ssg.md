# ADR-002: Fonte única de verdade em `content/` e geração estática por templates

- **Data**: 2026-12-02
- **Status**: Aceito

## Contexto

Na versão anterior, os dados dos 15 projetos estavam duplicados em mais de 10 arquivos manuais (`index.html`, `en/index.html`, 28 páginas de estudos de caso, `content/cases.mjs`, `scripts/build-site.mjs`, `scripts/covers.mjs`, `scripts/validate-site.mjs`, `scripts/check-demos.mjs`, `assets/site.js` e `sitemap.xml`). Além de dificultar a inclusão de novos projetos, a duplicação gerou divergências reais (como rótulos de currículo distintos entre home e estudos de caso) e exigia mutação de HTML via regex no build.

## Decisão

Centralizar os dados dos projetos em `content/projects.mjs` e textos/configurações globais em `content/site.mjs`, validar estrutura e paridade PT-BR/EN com `content/schema.mjs` e gerar todas as páginas HTML, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `assets/search-index.json` e capas `1200x630` a partir de templates reutilizáveis em `scripts/templates/`. Manter `content/cases.mjs` como visão derivada para compatibilidade com testes existentes.

## Consequências

- **Positivas**: adicionar um novo projeto passa a exigir uma única entrada em `content/projects.mjs` (mais capturas opcionais) e `npm run build`; paridade bilíngue e regras de privacidade são validadas automaticamente; código duplicado e scripts com regex frágil foram eliminados.
- **Trade-offs**: alterações manuais diretas em HTML gerado são sobrescritas no próximo build; colaboradores devem editar os arquivos em `content/` e `scripts/templates/`.
