---
name: portfolio-quality
description: Qualidade de código, ESLint, Prettier, EditorConfig, testes unitários, E2E, regressão visual e integração contínua do portfólio.
version: 2.0.0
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
4. Execute `npm test` (Playwright em desktop e mobile) garantindo zero erros de página/console, zero requisições externas indevidas e cobertura funcional de busca global, filtros, lightbox, breadcrumbs, relacionados, 404, i18n e fallback sem JS.
5. Para regressão visual, valide capturas em desktop (`1440x900`), tablet (`768x1024`) e mobile (`375x812`) com animações desabilitadas (`animations: 'disabled'`), conferindo enquadramento das capas 1200x630, ausência de overflow horizontal e estabilidade de layout.
6. Não crie testes artificiais apenas para inflar contagem; cada teste deve validar um contrato real.

## Referências
- `eslint.config.mjs`, `.prettierrc.json`, `.editorconfig`
- `scripts/validate-site.mjs`, `tests/unit/`, `tests/*.spec.mjs`
- `.github/workflows/ci.yml`
- `docs/testing.md`

## Validações obrigatórias
- `npm run lint`
- `npm run test:unit`
- `npm run build`
- `npm run validate`
- `npm test`
