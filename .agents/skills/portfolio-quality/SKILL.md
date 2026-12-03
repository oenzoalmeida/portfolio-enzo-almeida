---
name: portfolio-quality
description: Qualidade de código, ESLint, Prettier, EditorConfig, testes unitários, E2E, regressão visual e integração contínua do portfólio.
version: 2.1.0
---

# Skill: portfolio-quality

Consolida qualidade de código, automação de testes e regressão visual (incorporando `portfolio-visual-regression` para manter a governança de testes unificada).

## Objetivo
Garantir padrão consistente de código, cobertura automatizada útil em múltiplos níveis (unitário, integração, estático, E2E e regressão visual) e pipelines de CI objetivos e rápidos.

## Quando aplicar
- Antes de concluir qualquer alteração em JavaScript, CSS, templates, dados ou workflows.
- Ao configurar lint, formatação, validadores estáticos ou suítes de testes.
- Ao auditar regressões visuais em desktop, tablet e mobile.

## Procedimento
1. Mantenha formatação e análise estática alinhadas a `.editorconfig`, `.prettierrc.json` e `eslint.config.mjs`. Execute `npm run lint` e `npm run format:check` sem introduzir reformatações cosméticas desnecessárias fora do escopo.
2. Cubra regras puras (validação de schema, filtragem, busca, projetos relacionados) com testes unitários reais em `tests/unit/` usando `node --test`.
3. Execute `npm run build` e `npm run validate` para verificar integridade das páginas principais, páginas de acesso, 404, Style Guide, links internos, SEO, CSP e ativos.
4. Execute `npm test` (Playwright: desktop `1440x900`, tablet `820x1180` e mobile `375x812`) garantindo zero erros de página/console, zero requisições externas indevidas e cobertura funcional de busca global, filtros, lightbox, breadcrumbs, relacionados, 404, i18n e fallback sem JS.
5. Suites com projeto próprio no `playwright.config.mjs`, selecionadas por script:
   - `npm run test:cross`: `tests/cross-browser.spec.mjs` em Firefox e WebKit (fluxo principal, sem reexecutar a suíte inteira).
   - `npm run test:pointer`: efeitos de ponteiro fino em Chromium com janela real. No Linux, rode sob `xvfb-run -a`; em modo headless o runner reporta `(hover: hover) and (pointer: fine)` como falso e o teste é pulado, não aprovado.
   - `npm run test:visual`: regressão visual automatizada (ver item 6).
6. Regressão visual (`tests/visual.spec.mjs`): referências versionadas em `tests/visual/__screenshots__/<visual-desktop|visual-tablet|visual-mobile>/`, com animações desabilitadas e `reducedMotion: 'reduce'`. As referências são geradas no Linux do GitHub Actions, porque fontes diferentes entre sistemas operacionais alteram a renderização. Para atualizá-las, acione o workflow "CI" com `update_snapshots`, baixe o artefato `visual-referencias`, copie para `tests/visual/__screenshots__/` e faça commit na mesma PR da alteração visual. Um diff inesperado é regressão: investigue antes de atualizar a referência.
7. Consistência currículo x site: `tests/unit/resume-consistency.test.mjs` compara `scripts/resume-data.mjs` com `content/site.mjs` e `content/projects.mjs`. Divergências aceitas ficam declaradas em `KNOWN_DIVERGENCES`; não amplie essa lista sem decisão do mantenedor.
8. Não crie testes artificiais apenas para inflar contagem; cada teste deve validar um contrato real.

## Referências
- `eslint.config.mjs`, `.prettierrc.json`, `.editorconfig`
- `scripts/validate-site.mjs`, `tests/unit/`, `tests/*.spec.mjs`, `playwright.config.mjs`
- `.github/workflows/ci.yml` (empregos: qualidade, seguranca, navegadores, producao)
- `docs/testing.md`

## Validações obrigatórias
- `npm run lint` e `npm run format:check`
- `npm run test:unit`
- `npm run build`
- `npm run validate`
- `npm test`
- `npm run test:cross`
