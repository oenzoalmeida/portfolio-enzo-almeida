---
name: portfolio-seo
description: SEO técnico, metadados Open Graph e Twitter, canonical, hreflang, sitemap, robots.txt e dados estruturados JSON-LD.
version: 1.0.0
---

# Skill: portfolio-seo

## Objetivo
Manter indexação limpa, metadados sociais completos e dados estruturados válidos em todas as 42 páginas do portfólio (PT-BR e EN).

## Quando aplicar
- Ao criar ou editar páginas HTML, títulos, descrições, imagens OG ou dados estruturados JSON-LD.
- Ao alterar rotas, `sitemap.xml` ou `robots.txt`.

## Procedimento
1. Verifique que cada página possui exatamente um `<h1>`, `<title>` descritivo, `<meta name="description">`, `<link rel="canonical">` apontando para `https://portfolio-enzo-almeida.vercel.app/...` e pares `<link rel="alternate" hreflang="pt-BR|en|x-default">`.
2. Confirme que `og:title`, `og:description`, `og:url`, `og:image` (1200x630 existente em `dist/`), `og:image:alt` e `twitter:card` estão preenchidos e coerentes com o idioma da página.
3. Nos dados estruturados JSON-LD:
   - Preserve `@type: "Person"` com `worksFor: { "@type": "Organization", "name": "Zé Registra" }` e `sameAs` (GitHub e LinkedIn).
   - Nos estudos de caso, mantenha o bloco `SoftwareSourceCode` / `CreativeWork` com dados verificáveis (nome, descrição, URL, tecnologias e autor).
4. Garanta que todas as URLs canônicas das páginas principais constam em `sitemap.xml` e que `robots.txt` referencia o sitemap corretamente.

## Validações obrigatórias
- `npm run build` e `npm run validate` (valida canonical, hreflang, og:image, sitemap e `worksFor`).
- Conferência de sintaxe JSON-LD sem erros de parse.
