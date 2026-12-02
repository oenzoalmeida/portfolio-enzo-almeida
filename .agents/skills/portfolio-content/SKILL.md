---
name: portfolio-content
description: Revisão editorial, precisão técnica, bilinguismo (PT-BR e EN), preservação de fatos verificáveis e regras de confidencialidade do portfólio.
version: 1.0.0
---

# Skill: portfolio-content

## Objetivo
Assegurar que todos os textos do portfólio, estudos de caso, currículos e documentação sejam precisos, verificáveis, naturais e consistentes entre português e inglês, respeitando as diretrizes editoriais e de privacidade.

## Quando aplicar
- Ao editar textos de apresentação, experiência, formação, competências ou estudos de caso (`index.html`, `en/index.html`, `content/cases.mjs`, `projetos/`, `en/projetos/`, `scripts/resume-data.mjs`).
- Ao revisar rótulos de botões, links de acesso, descrições de capturas (`alt`) e documentação.

## Procedimento
1. Siga integralmente as diretrizes de escrita de `AGENTS.md`: sem travessões como pontuação autoral, sem clichês, sem elogios vazios e sem contrastes artificiais.
2. Utilize apenas fatos verificáveis. Nunca invente certificações, percentuais de domínio, métricas, resultados ou experiências profissionais.
3. Preserve o vínculo profissional atual com a Zé Registra (`worksFor`) e diferencie claramente a atuação profissional dos projetos pessoais e independentes.
4. Evite qualquer linguagem que sinalize busca de emprego, disponibilidade para contratação ou "open to work" (validado automaticamente por `scripts/validate-site.mjs`).
5. Mantenha projetos privados (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`) sem links para repositórios privados ou ambientes internos. Mantenha o PenteFino somente com as informações técnicas autorizadas.
6. Atualize sempre as versões em português e inglês de forma sincronizada.

## Validações obrigatórias
- `npm run build` e `npm run validate` (inclui checagem de posicionamento editorial e links privados).
- `npx playwright test tests/estudos-enriquecidos.spec.mjs tests/acesso.spec.mjs`.
