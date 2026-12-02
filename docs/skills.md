# Catálogo de Skills do Repositório

As skills operacionais para desenvolvimento assistido por IA ficam em `.agents/skills/<nome>/SKILL.md`, seguindo o formato padrão com cabeçalho YAML (`name`, `description`, `version`) e seções objetivas (`Objetivo`, `Quando aplicar`, `Procedimento`, `Referências` e `Validações obrigatórias`).

## Skills ativas (11)

| Skill | Status | Responsabilidade principal |
| :--- | :--- | :--- |
| `portfolio-architecture` | Nova | Arquitetura estática, fonte única de verdade (`content/`), templates, modularização JS/CSS, ADRs e sincronia documental |
| `portfolio-ui` | Aprimorada + consolidada | Design system, tokens semânticos, componentes reutilizáveis, Style Guide `/style-guide/`, capas 1200x630, responsividade e efeitos `#221` |
| `portfolio-ux` | Aprimorada | Command Palette (`Ctrl+K`), busca e filtros com persistência, breadcrumbs, projetos relacionados, Lightbox, competências com evidências, 404 e fallback sem JS |
| `portfolio-content` | Aprimorada + consolidada | Revisão editorial, internacionalização PT-BR/EN, paridade bilíngue, fatos verificáveis, vínculo Zé Registra e privacidade |
| `portfolio-accessibility` | Nova | Conformidade WCAG 2.1 AA, teclado, focus trap em diálogos, ARIA, redução de movimento, alto contraste e navegação sem JS |
| `portfolio-security` | Nova | CSP estrita sem `unsafe-inline`, cabeçalhos HTTP, higiene de metadados, Dependabot, CodeQL e fronteiras de projetos privados |
| `portfolio-quality` | Aprimorada + consolidada | ESLint, Prettier, EditorConfig, testes unitários (`node --test`), E2E Playwright, regressão visual e CI |
| `portfolio-seo` | Aprimorada | Open Graph, Twitter Cards, canonical, hreflang, JSON-LD, sitemap automatizado, `robots.txt` e `llms*.txt` |
| `portfolio-performance` | Aprimorada | Orçamento de transferência, dimensões explícitas, carregamento sob demanda, Core Web Vitals (laboratório vs. campo) e zero runtime frameworks |
| `portfolio-project-onboarding` | Nova | Processo padronizado para incluir novos projetos a partir de `content/projects.mjs` |
| `portfolio-release` | Aprimorada | Fluxo de branches, homologação na Vercel, integração à `main` e validação de sincronia pós-deploy |

## Decisões de consolidação (evitando sobreposição)

Quatro especializações avaliadas foram conscientemente consolidadas em skills existentes em vez de gerar arquivos redundantes:

- `portfolio-components` -> consolidada em `portfolio-ui`, pois tokens, módulos CSS, componentes e Style Guide formam um único ciclo de manutenção visual.
- `portfolio-i18n` -> consolidada em `portfolio-content`, pois o conteúdo editorial PT-BR/EN, o dicionário `content/site.mjs` e a validação de paridade operam sobre os mesmos arquivos.
- `portfolio-visual-regression` -> consolidada em `portfolio-quality`, centralizando lint, testes unitários, E2E e regressão visual sob a mesma governança de qualidade.
- `portfolio-documentation` -> distribuída entre `portfolio-architecture` (ADRs e sincronia técnica) e `portfolio-content` (padronização editorial alinhada ao `AGENTS.md`).

Nenhuma skill externa foi importada sem auditoria; todas as instruções são autorais, auditáveis e mantidas no próprio repositório.
