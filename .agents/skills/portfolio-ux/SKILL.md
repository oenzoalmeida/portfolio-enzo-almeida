---
name: portfolio-ux
description: Fluxos de descoberta de projetos, busca, filtros combináveis, competências clicáveis, navegação entre estudos de caso e fallback sem JavaScript.
version: 1.0.0
---

# Skill: portfolio-ux

## Objetivo
Manter e evoluir a experiência dos visitantes em português e inglês com descoberta rápida de projetos, navegação clara entre estudos de caso, operação completa por teclado e acesso integral aos 14 projetos mesmo sem JavaScript.

## Quando aplicar
- Ao modificar busca, filtros de projetos, contagem de resultados ou estado vazio.
- Ao alterar a interação das competências técnicas clicáveis em `#tecnologias`.
- Ao ajustar o índice de seções (TOC) ou a navegação anterior/próximo nos estudos de caso.
- Ao revisar hierarquia de ações, menu móvel ou atalhos de teclado.

## Procedimento
1. Preserve a estrutura HTML estática com os 3 grupos `#projetos > .grid` (6, 5 e 3 cartões) para manter compatibilidade com os testes e com navegadores sem JavaScript.
2. Mantenha os controles de busca e filtros em `index.html` e `en/index.html` sincronizados nos dois idiomas, usando atributos semânticos (`aria-pressed`, `aria-live="polite"`, `label` associado).
3. Garanta que os filtros de categoria, disponibilidade, tecnologia e texto de busca sejam combináveis, atualizem a contagem dinamicamente e ofereçam botão de limpeza visível.
4. Quando nenhum projeto corresponder aos critérios, exiba o estado vazio com ação direta para limpar filtros e oculte cabeçalhos de grupos vazios.
5. Nas competências técnicas (`#tecnologias`), mantenha os botões vinculados às tecnologias presentes nos projetos, aplicando o filtro e rolando até `#projetos`.
6. Nos estudos de caso (`scripts/enrich-cases.mjs`), preserve o índice de seções (TOC) com âncoras válidas e a navegação sequencial entre estudos de caso.
7. Teste navegação por teclado (`Tab`, `Enter`, `Space`, `Escape` no menu móvel e na busca) e valide o carregamento com JavaScript desativado.

## Validações obrigatórias
- `npm run build` e `npm run validate`.
- `npx playwright test tests/portfolio-ux.spec.mjs tests/site.spec.mjs` em desktop e mobile, em PT e EN.
