---
name: portfolio-architecture
description: Arquitetura estática em HTML/CSS/JS, fonte única de verdade em content/, templates reutilizáveis, modularização JS/CSS, registros ADR e sincronia documental.
version: 1.0.0
---

# Skill: portfolio-architecture

Consolida decisões arquiteturais e sincronia de documentação técnica (incorporando a governança técnica de `portfolio-documentation`).

## Objetivo
Manter o portfólio como aplicação estática simples, previsível e sustentável em HTML, CSS e JavaScript puro, centralizando dados e geração de páginas sem introduzir frameworks de runtime desnecessários.

## Quando aplicar
- Ao alterar a estrutura de `content/`, `scripts/templates/`, `scripts/build-site.mjs`, `assets/js/core/` ou `assets/js/modules/`.
- Ao propor mudanças estruturais relevantes que exijam registro em `docs/adr/`.
- Ao revisar duplicação de dados, acoplamento entre scripts ou sincronia entre código e documentação técnica (`docs/architecture.md`, `README.md`, `CHANGELOG.md`).

## Procedimento
1. Preserve a arquitetura estática sem migrar para frameworks (React, Next.js ou equivalentes) sem justificativa técnica comprovada.
2. Mantenha `content/projects.mjs` e `content/site.mjs` como fontes únicas de verdade; derive qualquer visão auxiliar (`content/cases.mjs`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `assets/search-index.json`, `scripts/covers.mjs`, `scripts/check-demos.mjs`) a partir delas.
3. Mantenha lógica pura e determinística em `assets/js/core/` (testável via `node --test`) separada da camada de DOM em `assets/js/modules/`.
4. Mantenha templates HTML reutilizáveis em `scripts/templates/` (`html.mjs`, `home.mjs`, `case-study.mjs`, `not-found.mjs`, `style-guide.mjs`, `feeds.mjs`), sem gerar código duplicado ou estilos inline.
5. Nunca publique fragmentos fonte (`assets/css/`, `assets/js/`) ou artefatos sem uso dentro de `dist/`.
6. Para decisões arquiteturais relevantes, registre ou atualize um ADR em `docs/adr/` e sincronize `docs/architecture.md` e `README.md`.

## Referências
- `content/projects.mjs`, `content/site.mjs`, `content/schema.mjs`
- `scripts/build-site.mjs`, `scripts/templates/`
- `docs/architecture.md`, `docs/adr/`

## Validações obrigatórias
- `npm run test:unit` (valida schema, filtros, busca e relacionados).
- `npm run build` e `npm run validate`.
- Revisão de consistência entre arquivos gerados e `docs/architecture.md`.
