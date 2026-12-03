---
name: portfolio-project-onboarding
description: Processo padronizado e simplificado para inclusão de novos projetos no portfólio a partir da fonte única de verdade em content/projects.mjs.
version: 1.0.0
---

# Skill: portfolio-project-onboarding

## Objetivo
Permitir a inclusão de novos projetos no portfólio com o mínimo de alterações manuais, mantendo geração automatizada de cartões, estudos de caso PT-BR/EN, capas 1200x630, imagens OG, busca global, projetos relacionados, sitemap e `llms.txt`.

## Quando aplicar
- Sempre que um novo projeto pessoal ou acadêmico for autorizado para entrar no portfólio.

## Procedimento
1. Confirme antes se o projeto é público ou privado (`isPrivate: true|false`) e se possui autorização para capturas reais. Se não houver captura autorizada, defina `coverSource: null` para gerar capa ilustrativa identificada.
2. Caso existam capturas reais autorizadas, limpe metadados EXIF/texto e salve os arquivos PNG em `assets/projects/<slug>/`. Não gere WebP/AVIF à mão: o build cria as variantes responsivas (`scripts/images.mjs`).
3. Adicione uma única entrada estruturada em `content/projects.mjs` contendo:
   - Identificação (`id` em kebab-case, `name`, `group`, `category`, `applicationCategory`, `accent`, `isPrivate`, `hasCompactAccess`, `coverSource`, `appAccess`).
   - `links` (`repo` e `live`/`liveLabel` apenas se público; `null` se privado).
   - `cardTags` (até 4 tags principais) e `tags` (stack completa do estudo de caso).
   - Blocos `pt` e `en` com paridade exata (`coverSubtitle`, `status`, `tagline`, `summary`, `metaDesc`, `ogDesc`, `eyebrow`, `lead`, `sections`, `evidence`, `screenshots`, `asideBlocks`, `caseStudy`).
4. Opcionalmente, adicione `assets/og/<slug>.svg` se desejar arte Open Graph dedicada (caso contrário, o build gera automaticamente a partir da capa padronizada 1200x630).
5. Caso o projeto utilize uma tecnologia nova ainda ausente em `#tecnologias`, inclua-a no grupo adequado em `content/site.mjs`.
6. Execute `npm run build` para gerar automaticamente:
   - Cartões em `index.html` e `en/index.html`;
   - Páginas `projetos/<slug>/index.html` e `en/projetos/<slug>/index.html`;
   - Capas `assets/covers/<slug>.png` e `<slug>-en.png` (1200x630), com variantes AVIF/WebP em 480, 720 e 1200 px;
   - Imagem OG `assets/og/<slug>.png` (1200x630);
   - Variantes AVIF/WebP das capturas em `dist/assets/projects/<slug>/` (960 px e original);
   - Entradas atualizadas em `sitemap.xml`, `llms.txt`, `llms-full.txt` e `assets/search-index.json`.
7. Atualize as contagens esperadas nos testes se o total de projetos ou grupos mudar (consulte `docs/adding-projects.md`).

## Referências
- `content/projects.mjs`, `content/site.mjs`, `content/schema.mjs`
- `docs/adding-projects.md`
- `scripts/build-site.mjs`, `scripts/images.mjs`, `scripts/covers.mjs`

## Validações obrigatórias
- `npm run test:unit` (valida schema e paridade PT/EN da nova entrada).
- `npm run build`, `npm run validate` e `npm test`.
- Se o projeto entrar no currículo, adicione-o em `scripts/resume-data.mjs` e rode `npm run test:unit` (consistência currículo x site) e `npm run resumes`.
