---
name: portfolio-release
description: Fluxo de branch, revisão, homologação na Vercel, integração na main e verificação pós-publicação entre GitHub e Vercel.
version: 1.0.0
---

# Skill: portfolio-release

## Objetivo
Garantir entregas rastreáveis, validadas em homologação (preview na Vercel) e sincronizadas corretamente entre GitHub e produção (`https://portfolio-enzo-almeida.vercel.app/`).

## Quando aplicar
- Ao preparar commits, abrir PR/preview, integrar alterações na `main` ou validar a publicação em produção.

## Procedimento
1. Antes de iniciar alterações, verifique `git status`, a branch atual e se ela está atualizada em relação a `origin/main`.
2. Trabalhe em branch dedicada (ex.: `feat/...`, `fix/...`), com commits pequenos e descritivos.
3. Antes do push, execute a bateria completa:
   - `npm run build`
   - `npm run validate`
   - `npm test`
4. Envie a branch para `origin` e valide a URL de preview da Vercel (ou status de deploy via GitHub/Vercel) em desktop e mobile.
5. Após aprovação técnica, integre à `main`, faça push e confirme que o deploy de produção em `https://portfolio-enzo-almeida.vercel.app/` reflete o último commit da `main`.
6. Nunca altere visibilidade de repositórios, sistemas individuais, bancos de dados ou projetos corporativos.

## Validações obrigatórias
- `git status` limpo após commit.
- Build, validação estática e Playwright aprovados.
- Confirmação HTTP/conteúdo na URL de preview e na URL de produção após integração.
