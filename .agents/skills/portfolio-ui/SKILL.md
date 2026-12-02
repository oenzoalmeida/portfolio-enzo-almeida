---
name: portfolio-ui
description: Padronização visual, design tokens, componentes, capas de projetos, responsividade e efeitos CSS nativos do portfólio de Enzo Almeida.
version: 1.0.0
---

# Skill: portfolio-ui

## Objetivo
Garantir consistência visual, reutilização de design tokens e manutenção segura da folha de estilos modular (`assets/css/`) e do bundle gerado (`assets/site.css`), preservando a identidade visual, as capas padronizadas (1200x630) e os efeitos visuais nativos (#221).

## Quando aplicar
- Ao criar ou alterar componentes visuais (botões, cartões, filtros, cabeçalhos, rodapés, formulários e estados vazios).
- Ao ajustar breakpoints de desktop, tablet ou mobile.
- Ao refatorar CSS ou atualizar design tokens.

## Procedimento
1. Consulte `docs/design-system.md` antes de criar novas classes ou cores.
2. Edite os módulos em `assets/css/` (`tokens.css`, `base.css`, `layout.css`, `components.css`, `case-study.css`, `effects.css`, `responsive.css`) em vez de acrescentar regras soltas no final de `assets/site.css`.
3. Reutilize variáveis CSS de `:root` (`--bg`, `--panel`, `--text`, `--muted`, `--line`, `--blue`, `--mint`, raios e espaçamentos). Evite valores hexadecimais duplicados sem justificativa.
4. Preserve os efeitos visuais nativos (#221) com fallback obrigatório em `@media (prefers-reduced-motion: reduce)` e `@media (forced-colors: active)`.
5. Mantenha a proporção `1200/630` nas capas `.project-cover.uniform-cover` sem cortes e sem transbordamento horizontal.
6. Garanta área mínima de toque de `44px` em links e botões móveis e foco visível (`:focus-visible`) em todos os controles interativos.
7. Execute `npm run build` para regenerar `assets/site.css` e `dist/`.

## Validações obrigatórias
- `npm run build` e `npm run validate`.
- `npx playwright test tests/efeitos-visuais.spec.mjs tests/portfolio-quality.spec.mjs` sem regressões visuais, sem rolagem horizontal em 320px, 375px, 700px, 768px, 900px e 1440px, e com `prefers-reduced-motion` desligando animações.
