# ADR-003: Design System com tokens semânticos e Style Guide interno isolado

- **Data**: 2026-12-02
- **Status**: Aceito

## Contexto

Embora existissem 7 módulos CSS, dezenas de cores, bordas e espaçamentos permaneciam duplicados em valores hexadecimais literais nos componentes, e não havia um catálogo visual vivo para inspecionar tokens, estados interativos, formulários, modais e componentes compostos sem abrir múltiplas páginas.

## Decisão

Expandir `assets/css/01-tokens.css` com tokens semânticos (superfícies, texto, bordas, tipografia, escala de espaçamento, raios, elevação, camadas `z-index` e durações), organizar os estilos em 8 módulos (`01-tokens.css` a `08-responsive.css`), extrair `assets/acesso.css` para as páginas `/acesso/` e gerar um catálogo visual interno em `/style-guide/` isolado da navegação profissional principal.

## Consequências

- **Positivas**: maior previsibilidade visual, zero estilos inline no HTML, referência prática para validação visual e manutenção de componentes.
- **Proteção contra indexação**: `/style-guide/` recebe `<meta name="robots" content="noindex, nofollow">`, `Disallow: /style-guide/` em `robots.txt`, `X-Robots-Tag: noindex, nofollow` em `vercel.json` e é excluído de `sitemap.xml`.
