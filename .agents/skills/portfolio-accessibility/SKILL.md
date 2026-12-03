---
name: portfolio-accessibility
description: Acessibilidade WCAG 2.1 AA, navegação por teclado, focus trap em modais (Command Palette e Lightbox), ARIA, redução de movimento, alto contraste e uso sem JavaScript.
version: 1.0.0
---

# Skill: portfolio-accessibility

## Objetivo
Garantir conformidade WCAG 2.1 AA sem violações em todas as páginas e componentes interativos do portfólio, assegurando operação integral por teclado, leitores de tela, dispositivos móveis e preferências de acessibilidade do sistema operacional.

## Quando aplicar
- Ao criar ou alterar componentes interativos (Command Palette, Lightbox, filtros, competências, menu móvel, breadcrumbs, links ou formulários).
- Ao revisar contraste de cores, hierarquia de cabeçalhos, atributos ARIA, texto alternativo (`alt`) ou preferências `prefers-reduced-motion` e `forced-colors`.

## Procedimento
1. Garanta estrutura semântica rigorosa em toda página: exatamente um `<main>`, um `<h1>`, link `.skip` funcional, `<nav>` com `aria-label` distinto e hierarquia de cabeçalhos coerente.
2. Em diálogos modais (Command Palette `#cmdk-dialog` e Lightbox `#lightbox-dialog`):
   - Utilize `role="dialog"` e `aria-modal="true"` com nome acessível (`aria-labelledby` ou `aria-label`).
   - Implemente focus trap completo com `Tab` / `Shift+Tab`, fechamento por `Escape` e restauração obrigatória do foco ao elemento acionador ao fechar.
   - Na Command Palette, mantenha `role="combobox"`, `aria-controls`, `aria-activedescendant`, `role="listbox"` / `role="option"` e região `aria-live="polite"`.
3. Em todas as imagens, forneça `alt` descritivo coerente com o idioma da página, diferenciando capturas reais de ilustrações conceituais.
4. Garanta foco visível (`:focus-visible` com `3px solid var(--mint)`), área mínima de toque de `44px` no mobile e contraste mínimo WCAG 2.1 AA.
5. Preserve o desligamento completo de animações e movimentos em `@media (prefers-reduced-motion: reduce)` e a compatibilidade com `@media (forced-colors: active)`.
6. Valide que o conteúdo principal e os 14 estudos de caso permanecem acessíveis com JavaScript desativado.

## Referências
- `assets/css/02-base.css`, `assets/css/06-overlays.css`, `assets/css/07-effects.css`
- `assets/js/modules/03-command-palette.js`, `assets/js/modules/04-lightbox.js`
- `tests/site.spec.mjs`, `tests/portfolio-ux.spec.mjs`, `tests/efeitos-visuais.spec.mjs`

## Validações obrigatórias
- Auditoria `axe-core` (`wcag2a`, `wcag2aa`, `wcag21aa`) com zero violações em desktop, tablet e mobile.
- Testes automatizados de teclado (`Tab`, `Enter`, `ArrowUp/Down/Left/Right`, `Escape`), `reducedMotion: 'reduce'` e `javaScriptEnabled: false`.
