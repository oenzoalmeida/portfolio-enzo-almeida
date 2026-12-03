---
name: portfolio-release
description: Fluxo de branches, validação pré-deploy, homologação na Vercel, integração na main, verificação pós-publicação e sincronização GitHub/Vercel.
version: 2.1.0
---

# Skill: portfolio-release

## Objetivo
Garantir entregas rastreáveis, validadas em homologação (preview da Vercel), publicadas com segurança em produção (`https://portfolio-enzo-almeida.vercel.app/`) e confirmadamente sincronizadas entre GitHub e Vercel.

## Quando aplicar
- Ao preparar commits, abrir PR ou branch de preview, integrar alterações à `main` ou confirmar a publicação em produção.
- Ao revisar integração entre GitHub Actions e Vercel ou checar disponibilidade de rotas pós-deploy.

## Procedimento
1. Antes de editar, confira `git status`, a branch atual e a sincronia com `origin/main`. Nunca trabalhe diretamente na `main`.
2. Organize alterações em commits claros e coerentes em branch dedicada (`feat/...`, `fix/...`, `docs/...`).
3. Antes do push, execute a bateria completa:
   - `npm run lint` e `npm run format:check`
   - `npm run test:unit`
   - `npm run build`
   - `npm run validate`
   - `npm test`
   - `npm run test:cross`
   - `npm audit --omit=dev --audit-level=high`
4. Envie a branch para `origin` e valide a URL de homologação (preview da Vercel) conferindo HTTP 200 nas rotas principais, HTTP 404 na página `404.html`, cabeçalhos de segurança/CSP, ausência de regressões visuais e funcionamento interativo em desktop e mobile. O preview da Vercel pode exigir login da conta do mantenedor (SSO): nesse caso a homologação visual e funcional é feita no build local (`node scripts/serve-dist.mjs`, que aplica a mesma CSP) mais o CI, e a verificação completa roda em produção após a publicação.
5. Corrija qualquer inconsistência encontrada na homologação antes de integrar à `main`.
6. Após merge na `main` e push, confirme que o deploy de produção em `https://portfolio-enzo-almeida.vercel.app/` reflete o último commit da `main`: `node scripts/check-production.mjs` (sitemap, links internos, ativos, canonical, cabeçalhos) e a comparação byte a byte dos artefatos de `dist/` com a resposta de produção.
7. O workflow "CI" também roda semanalmente (`schedule`) contra a produção (links e demos públicos). Uma falha notificada lá é um defeito de produção ou de dependência externa, não do código recém-alterado.
7. Nunca altere visibilidade de repositórios, sistemas individuais, bancos de dados, LinkedIn ou serviços pagos.

## Referências
- `vercel.json`
- `.github/workflows/ci.yml`, `.github/workflows/lighthouse.yml`, `.github/workflows/codeql.yml`
- `docs/deployment.md`

## Validações obrigatórias
- `git status` limpo e commits rastreáveis.
- Todos os checks locais e de CI aprovados.
- Confirmação objetiva das respostas HTTP e conteúdo em homologação e produção.
