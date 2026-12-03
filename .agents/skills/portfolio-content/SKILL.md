---
name: portfolio-content
description: Revisão editorial, internacionalização (PT-BR e EN), paridade bilíngue, fatos verificáveis, vínculo profissional e regras de privacidade do portfólio.
version: 2.0.0
---

# Skill: portfolio-content

Consolida revisão editorial e internacionalização (`portfolio-i18n`), pois todo o conteúdo bilíngue e as traduções residem nas mesmas fontes centralizadas (`content/projects.mjs`, `content/site.mjs` e `scripts/resume-data.mjs`).

## Objetivo
Assegurar que todos os textos do portfólio, estudos de caso, traduções de interface, currículos e documentação sejam precisos, naturais, verificáveis e sincronizados entre português (`pt-BR`) e inglês (`en`), respeitando integralmente o `AGENTS.md`.

## Quando aplicar
- Ao editar textos de projetos, estudos de caso, experiência, formação, competências ou traduções em `content/projects.mjs`, `content/site.mjs` ou `scripts/resume-data.mjs`.
- Ao atualizar documentação técnica (`README.md`, `docs/*.md`, `CHANGELOG.md`, `CONTRIBUTING.md`) ou arquivos `llms.txt` / `llms-full.txt`.
- Ao revisar paridade estrutural entre rotas PT-BR e EN.

## Procedimento
1. Aplique integralmente as diretrizes de escrita de `AGENTS.md`: sem travessões (`—`) como pontuação autoral, sem clichês, sem elogios vazios, sem contrastes artificiais e sem estrangeirismos dispensáveis.
2. Utilize apenas fatos verificáveis. Nunca invente funcionalidades, certificações, percentuais de domínio, métricas, resultados ou experiências.
3. Preserve o vínculo profissional atual com a Zé Registra (`worksFor`) e diferencie claramente a atuação na empresa dos projetos pessoais e independentes.
4. Evite qualquer expressão que sinalize busca de emprego, disponibilidade para contratação ou "open to work" (verificado automaticamente por `content/schema.mjs` e `scripts/validate-site.mjs`).
5. Atualize sempre os blocos `pt` e `en` em conjunto e mantenha paridade exata de seções, listas, capturas, rótulos de acesso e chaves de `translations` em `content/site.mjs`.
6. Mantenha os 5 projetos privados (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`) sem links para repositórios privados ou ambientes internos. Mantenha o PenteFino somente com as informações técnicas autorizadas.
7. Ao alterar dados profissionais, sincronize `content/site.mjs` e `scripts/resume-data.mjs` (executando `npm run resumes` quando os PDFs precisarem ser regenerados).

## Referências
- `AGENTS.md`
- `content/projects.mjs`, `content/site.mjs`, `content/schema.mjs`
- `scripts/resume-data.mjs`
- `docs/i18n.md`

## Validações obrigatórias
- `npm run test:unit` (valida schema e paridade PT/EN).
- `npm run build` e `npm run validate`.
- `npx playwright test tests/estudos-enriquecidos.spec.mjs tests/acesso.spec.mjs`.
