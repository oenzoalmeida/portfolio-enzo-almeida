---
name: portfolio-seo
description: SEO técnico, metadados Open Graph e Twitter, canonical, hreflang, JSON-LD, sitemap automatizado, robots.txt e arquivos llms.txt.
version: 2.0.0
---

# Skill: portfolio-seo

## Objetivo
Manter indexação limpa, metadados sociais completos, dados estruturados válidos e descoberta estruturada em todas as páginas públicas do portfólio, isolando páginas internas de desenvolvimento (`noindex`).

## Quando aplicar
- Ao criar ou editar templates HTML, títulos, descrições, imagens Open Graph ou blocos JSON-LD.
- Ao alterar rotas, `sitemap.xml`, `robots.txt`, `llms.txt` ou `llms-full.txt`.
- Ao revisar requisitos para Google Search Console ou Bing Webmaster Tools.

## Procedimento
1. Garanta que cada página pública possui exatamente um `<h1>`, `<title>`, `<meta name="description">`, `<link rel="canonical">` para `https://portfolio-enzo-almeida.vercel.app/...` e pares `<link rel="alternate" hreflang="pt-BR|en|x-default">`.
2. Garanta metadados sociais completos: `og:type`, `og:site_name`, `og:locale`, `og:locale:alternate`, `og:title`, `og:description`, `og:url`, `og:image` (1200x630 existente em `dist/`), `og:image:alt`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` e `twitter:image:alt`.
3. Nos blocos JSON-LD:
   - Home (`/` e `/en/`): `Person` (com `worksFor: Zé Registra` e `sameAs` para GitHub/LinkedIn) e `WebSite`.
   - Estudos de caso: `Person`, `BreadcrumbList` e `SoftwareApplication` (com `applicationCategory` adequado e `sameAs` para o repositório apenas em projetos públicos).
4. Mantenha `sitemap.xml` gerado automaticamente por `scripts/templates/feeds.mjs` contendo apenas as rotas canônicas públicas com links `xhtml:link` de `hreflang`.
5. Mantenha `/style-guide/` e `404.html` com `<meta name="robots" content="noindex, nofollow">`, fora do `sitemap.xml`, e `/style-guide/` com `Disallow: /style-guide/` em `robots.txt` e cabeçalho `X-Robots-Tag: noindex, nofollow` em `vercel.json`.
6. Gere `llms.txt` e `llms-full.txt` exclusivamente com informações públicas e autorizadas de `content/`, sem tratar esses arquivos como garantia de indexação ou ranqueamento.
7. Nunca altere configurações externas (Google Search Console, Bing Webmaster Tools, DNS) sem autorização explícita.

## Referências
- `scripts/templates/html.mjs`, `scripts/templates/case-study.mjs`, `scripts/templates/feeds.mjs`
- `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`
- `docs/deployment.md`

## Validações obrigatórias
- `npm run build` e `npm run validate` (valida canonical, hreflang, Twitter/OG, parse de JSON-LD, sitemap, robots e `llms*.txt`).
- Auditoria de categoria SEO no Lighthouse (`>= 95`, meta `100`).
