# Histórico de Mudanças (Changelog)

Todas as alterações relevantes do portfólio são registradas neste documento.

## [2.2.0] - 2026-12-03

### Desempenho
- Capas e capturas entregues em AVIF e WebP responsivos com fallback PNG (`scripts/images.mjs`, `sharp` no build). Medido por `transferSize` no build local: página inicial em desktop de 857 KB para 175 KB, estudo de caso de 1.597 KB para 146 KB e página inicial em celular de 879 KB para 302 KB. Os PNG originais seguem intactos como fonte.
- Lightbox usa a variante WebP da captura ampliada quando o navegador aceita o formato.

### Estabilidade
- Busca global: nova tentativa automática quando o índice falha, aviso de indisponibilidade (em vez de "nenhum resultado") quando não há fallback local, não cacheia a falha em páginas de estudo de caso e ignora `Enter` durante composição de acentos.

### Testes e compatibilidade
- `tests/command-palette.spec.mjs` com 9 cenários de rede instável e entradas atípicas.
- Projeto `tablet` (`820x1180`) na suíte completa, fluxo principal em Firefox e WebKit (`npm run test:cross`) e efeito de ponteiro fino em janela real (`npm run test:pointer`).
- Regressão visual automatizada com referências versionadas geradas no Linux (`npm run test:visual`).
- Consistência automática entre currículos e site (`tests/unit/resume-consistency.test.mjs`). Registradas duas divergências conhecidas: Docker e Git constam do currículo e não do site.

### Automação e segurança
- `ci.yml` reorganizado como pipeline único: estático, segredos (gitleaks) e SBOM (CycloneDX), navegadores e regressão visual, e verificação semanal da produção (`scripts/check-production.mjs`).
- `lighthouse.yml` restrito ao Lighthouse, com falha abaixo de 90 em qualquer categoria.

## [2.1.0] - 2026-12-02

### Arquitetura e manutenção
- Centralização dos 14 projetos em `content/projects.mjs` como fonte única de verdade, mantendo `content/cases.mjs` como visão derivada de compatibilidade.
- Centralização de identidade, experiência, competências com evidências práticas e traduções PT-BR/EN em `content/site.mjs`.
- Adição de validação automatizada de schema, paridade PT-BR/EN, privacidade e regras editoriais em `content/schema.mjs`.
- Criação de templates reutilizáveis em `scripts/templates/` (`html.mjs`, `home.mjs`, `case-study.mjs`, `not-found.mjs`, `style-guide.mjs`, `feeds.mjs`) para geração determinística das páginas HTML, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` e `assets/search-index.json`.
- Modularização do JavaScript em `assets/js/core/` (lógica pura testável) e `assets/js/modules/` (controladores de DOM).
- Remoção de artefatos obsoletos no build (`cover-optimized.png` sem uso e cópia de fragmentos fonte `assets/css/` e `assets/js/` para `dist/`).

### Design System e catálogo visual
- Expansão de `assets/css/01-tokens.css` com tokens semânticos de superfícies, texto, bordas, tipografia, escala de espaçamento, elevação, camadas `z-index` e durações.
- Inclusão do módulo `assets/css/06-overlays.css` e consolidação dos 8 módulos CSS.
- Criação do Style Guide / Component Showcase interno em `/style-guide/` (`noindex, nofollow`, fora da navegação principal e bloqueado em `robots.txt`).
- Extração dos estilos das 12 páginas `/acesso/` para `assets/acesso.css`.

### Experiência do visitante
- Implementação de busca global via Command Palette (`Ctrl+K` / `Cmd+K` e botão visível na barra superior), com navegação por teclado, focus trap e carregamento sob demanda de `/assets/search-index.json`.
- Adição de breadcrumbs, retorno à categoria, preservação de filtros via URL/`sessionStorage`, projetos relacionados e indicador visual da seção ativa na navegação.
- Implementação de galeria Lightbox acessível para ampliar e navegar pelas capturas nos estudos de caso (teclado, mobile/swipe e selo explícito para captura real vs. representação ilustrativa).
- Criação da página personalizada `404.html` servida com status HTTP 404.
- Evolução da seção de competências técnicas com contagem real de projetos e painel de evidências práticas ligadas aos estudos de caso, sem percentuais arbitrários.

### Qualidade, SEO, segurança e automação
- Configuração de `.editorconfig`, `.prettierrc.json`, `eslint.config.mjs` e testes unitários em `tests/unit/` com `node --test`.
- Ampliação de metadados SEO (`twitter:title`, `twitter:description`, `twitter:image`, `og:site_name`, `BreadcrumbList`, `WebSite`, `SoftwareApplication`, `sitemap.xml` com `xhtml:link`, `llms.txt` e `llms-full.txt`).
- Endurecimento da CSP em `vercel.json` removendo `'unsafe-inline'` de `style-src`, adição de `Cross-Origin-Opener-Policy`, `X-Permitted-Cross-Domain-Policies` e `X-Robots-Tag` para `/style-guide/`.
- Inclusão de `.github/dependabot.yml` e `.github/workflows/codeql.yml`, além de integração de lint e testes unitários ao `ci.yml`.
- Evolução das 7 skills existentes, criação de 4 novas skills especializadas (`portfolio-architecture`, `portfolio-accessibility`, `portfolio-security`, `portfolio-project-onboarding`), atualização do `AGENTS.md` e criação da documentação completa em `docs/` e `docs/adr/`.

### Correções de 2026-12-03
- Command Palette: em conexão lenta, texto digitado antes de o índice de busca chegar era descartado. Agora a busca aplica o texto atual e exibe "carregando" até o índice chegar (teste de regressão em `tests/portfolio-ux.spec.mjs`).
- Workflow `lighthouse.yml`: usa o Chromium do Playwright como `CHROME_PATH` e `--headless=new`, porque a imagem atual do runner não inclui mais `google-chrome`.
- `tests/efeitos-visuais.spec.mjs`: o teste de efeitos de cursor é ignorado, e não aprovado, quando o navegador não reporta ponteiro fino (caso do Chromium headless no runner Linux). Ele executa e passa em ambientes com ponteiro fino.
- Observação: o workflow `ci.yml` está desabilitado manualmente no GitHub. As verificações de lint, testes unitários, build, validação e Playwright rodam no PR pelo `lighthouse.yml`.

## [2.0.0] - 2026-11-27

- Redesign estático bilíngue (PT-BR e EN) com 14 estudos de caso aprofundados, capas padronizadas 1200x630, efeitos visuais nativos (#221), design system modular inicial, 7 skills operacionais, 12 páginas compactas `/acesso/`, currículos PDF e suíte Playwright/axe-core.
