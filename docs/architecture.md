# Arquitetura do Portfólio

Este documento descreve a organização do repositório, o fluxo de geração estática e a separação de responsabilidades adotada no portfólio.

## Princípios arquiteturais

1. **Entrega estática sem frameworks de runtime**: o navegador recebe HTML estático, uma folha de estilo consolidada (`assets/site.css`) e um script adiado (`assets/site.js`), além de `/assets/acesso.css` nas páginas compactas de acesso.
2. **Fonte única de verdade**: dados dos 15 projetos (`content/projects.mjs`) e configurações/traduções globais (`content/site.mjs`) alimentam todas as páginas, capas, imagens OG, busca global, projetos relacionados, `sitemap.xml` e `llms.txt`.
3. **Separação entre lógica pura e DOM**: regras de filtragem, ranqueamento de busca e cálculo de projetos relacionados ficam em `assets/js/core/` para permitir testes unitários diretos em Node.js sem navegador.
4. **Falha antecipada no build**: `scripts/build-site.mjs` valida schema, paridade PT-BR/EN e fronteiras de privacidade antes de gerar qualquer artefato.
5. **Degradação graciosa**: os 15 projetos, os 30 estudos de caso, o índice interno (TOC), os breadcrumbs, os projetos relacionados e as 12 páginas de acesso funcionam integralmente sem JavaScript.

## Estrutura de diretórios

```text
content/
  projects.mjs        Fonte única dos 15 projetos (PT-BR e EN)
  site.mjs            Identidade, experiência, competências e dicionário i18n
  cases.mjs           Visão de compatibilidade derivada de projects.mjs
  schema.mjs          Validação estrutural, paridade bilíngue e privacidade
assets/
  css/                8 módulos CSS ordenados (01-tokens.css a 08-responsive.css)
  js/
    core/             Lógica pura testável (filter-engine, search-index, related)
    modules/          Controladores de DOM (nav, filters, command-palette, lightbox, effects)
  acesso.css          Folha externa das 12 páginas /acesso/
  site.css            Bundle CSS gerado no build
  site.js             Bundle JS gerado no build
  search-index.json   Índice JSON carregado sob demanda na Command Palette
  og/                 Fontes SVG dos cards Open Graph
  profile/            Retratos WebP responsivos (480w e 840w)
  projects/           Capturas originais dos sistemas (mantidas intactas)
scripts/
  templates/          Geradores HTML (html, home, case-study, not-found, style-guide, feeds)
  build-site.mjs      Orquestrador do build estático para raiz sincronizada e dist/
  covers.mjs          Renderização das 28 capas padronizadas 1200x630
  png-indexed.mjs     Quantização PNG de 256 cores sem dependências externas
  validate-site.mjs   Validador estático completo de dist/
  check-demos.mjs     Checagem assíncrona das demonstrações externas
  serve-dist.mjs      Servidor HTTP local com 404 real e cabeçalhos CSP
  build-resumes.mjs   Gerador dos 4 PDFs profissionais
  resume-data.mjs     Dados compartilhados dos currículos
tests/
  unit/               Testes unitários em node:test
  *.spec.mjs          Suítes Playwright (desktop, tablet, mobile, axe-core, sem JS)
```

## Fluxo do pipeline de build (`npm run build`)

1. Executa `validateProjectsData` e `validateSiteData` em `content/schema.mjs`.
2. Concatena `assets/css/01-*.css` a `08-*.css` em `assets/site.css`.
3. Consolida `assets/js/core/` + `assets/js/modules/` + lista de IDs de `content/projects.mjs` em `assets/site.js`.
4. Gera HTML determinístico para:
   - `/` e `/en/` (2 páginas iniciais);
   - `/projetos/<id>/` e `/en/projetos/<id>/` (28 estudos de caso);
   - `/404.html` (página de erro personalizada, `noindex`);
   - `/style-guide/` (catálogo visual interno do Design System, `noindex`).
5. Gera `sitemap.xml` (com `xhtml:link`), `robots.txt`, `llms.txt`, `llms-full.txt` e `assets/search-index.json`.
6. Monta `dist/` excluindo diretórios fonte (`assets/css/`, `assets/js/`) e artefatos sem uso.
7. Renderiza 14 PNGs Open Graph (`1200x630`) em `dist/assets/og/` e 28 capas padronizadas (`1200x630`, PT e EN) em `dist/assets/covers/`.

## Registros de decisões arquiteturais (ADR)

- [ADR-001: Arquitetura estática em HTML, CSS e JavaScript](adr/ADR-001-static-html-architecture.md)
- [ADR-002: Fonte única de verdade e geração estática](adr/ADR-002-centralized-content-and-ssg.md)
- [ADR-003: Design System modular e Style Guide interno](adr/ADR-003-design-system-and-style-guide.md)
- [ADR-004: Segurança estática, CSP estrita e privacidade](adr/ADR-004-security-csp-and-privacy.md)
