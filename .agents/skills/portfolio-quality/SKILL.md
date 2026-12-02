---
name: portfolio-quality
description: Auditoria de qualidade técnica, acessibilidade WCAG 2.1 AA, segurança, organização de código e testes automatizados com Playwright e axe-core.
version: 1.0.0
---

# Skill: portfolio-quality

## Objetivo
Garantir alta qualidade interna do repositório, acessibilidade WCAG 2.1 AA sem violações, segurança estática e cobertura de testes de regressão em desktop, tablet e mobile.

## Quando aplicar
- Antes de concluir qualquer alteração funcional, estrutural ou visual.
- Ao adicionar ou ajustar scripts de build, validação, testes ou cabeçalhos de segurança.

## Procedimento
1. Verifique a integridade do build estático (`npm run build`) e do validador (`npm run validate`), garantindo as 30 páginas principais, as 12 páginas de acesso compactas, os 4 PDFs e as 14 imagens OG.
2. Execute a suíte completa do Playwright (`npm test`), incluindo auditoria `axe-core` (`wcag2a`, `wcag2aa`, `wcag21aa`), verificação de ausência de erros de console/página e ausência de requisições externas indevidas.
3. Revise os cabeçalhos de segurança em `vercel.json` (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) e certifique-se de que nenhum script inline ou dependência externa foi introduzida.
4. Mantenha `npm audit --omit=dev --audit-level=high` limpo.
5. Para cada nova funcionalidade de UX ou correção relevante, adicione teste de regressão correspondente em `tests/`.

## Validações obrigatórias
- `npm run build`
- `npm run validate`
- `npm test`
- `npm audit --omit=dev --audit-level=high`
