# Orientações de escrita e comunicação

Estas regras complementam as instruções técnicas e de segurança do projeto. Não autorizam alterações funcionais, acesso a dados sensíveis ou publicação em produção.

- Escreva de forma natural, direta e adequada ao público. Preserve o idioma de cada conteúdo e use termos técnicos quando necessários.
- Não use travessões como pontuação autoral. Preserve sintaxe, nomes oficiais, citações, licenças, símbolos funcionais e identificadores.
- Evite contrastes artificiais, clichês, elogios vazios, enumerações retóricas, introduções genéricas, conclusões repetitivas e estrangeirismos dispensáveis. Use títulos, listas e recursos visuais somente quando úteis.
- Confirme funcionalidades, dependências, tecnologias, limitações, métricas e estágio do projeto antes de descrevê-los. Diferencie implementação, planejamento e resultados comprovados. Não invente informações.
- Preserve conteúdo correto, precisão técnica, instruções de execução, contratos, variáveis, endpoints, chaves de tradução e registros históricos. Não reescreva apenas para padronizar.
- Verifique consistência entre README, documentação, interfaces, notificações, metadados, GitHub e plataformas autorizadas. Registre divergências não verificáveis.
- Antes de alterar, confira a branch, mudanças existentes e regras de proteção. Use revisão isolada, respeite controles de segurança e não publique nem exponha credenciais sem autorização.
- Antes de entregar, revise ortografia, pontuação, clareza, Markdown, links e textos cortados. Execute testes, lint, builds e validação visual pertinentes; preserve cópias sincronizadas e informe exatamente o que foi validado ou ficou pendente.

# Skills especializadas do repositório

As instruções operacionais reutilizáveis estão versionadas em `.agents/skills/<nome>/SKILL.md` (compatíveis com agentes que utilizam o padrão `SKILL.md`). Consulte a skill correspondente ao escopo da tarefa antes de modificar arquivos:

- `portfolio-architecture` (`.agents/skills/portfolio-architecture/SKILL.md`): arquitetura estática, fonte única de verdade em `content/`, templates em `scripts/templates/`, modularização JS/CSS, ADRs e sincronia documental.
- `portfolio-ui` (`.agents/skills/portfolio-ui/SKILL.md`): design system, tokens semânticos, componentes reutilizáveis, Style Guide interno (`/style-guide/`), capas 1200x630, responsividade e efeitos visuais nativos (#221).
- `portfolio-ux` (`.agents/skills/portfolio-ux/SKILL.md`): Command Palette (`Ctrl+K`), busca, filtros combináveis com persistência, breadcrumbs, projetos relacionados, galeria Lightbox, competências com evidências, página 404 e fallback sem JavaScript.
- `portfolio-content` (`.agents/skills/portfolio-content/SKILL.md`): revisão editorial, internacionalização PT-BR/EN, paridade bilíngue, fatos verificáveis, vínculo profissional e privacidade.
- `portfolio-accessibility` (`.agents/skills/portfolio-accessibility/SKILL.md`): acessibilidade WCAG 2.1 AA, teclado, focus trap em diálogos, ARIA, `prefers-reduced-motion`, `forced-colors` e uso sem JavaScript.
- `portfolio-security` (`.agents/skills/portfolio-security/SKILL.md`): CSP estrita sem `unsafe-inline`, cabeçalhos HTTP, higiene de metadados, Dependabot, CodeQL e fronteiras de projetos privados.
- `portfolio-quality` (`.agents/skills/portfolio-quality/SKILL.md`): ESLint, Prettier, EditorConfig, testes unitários (`node --test`), E2E Playwright, regressão visual e integração contínua.
- `portfolio-seo` (`.agents/skills/portfolio-seo/SKILL.md`): metadados Open Graph/Twitter, canonical, hreflang, JSON-LD (`Person`, `WebSite`, `BreadcrumbList`, `SoftwareApplication`), sitemap automatizado, `robots.txt` e `llms.txt`.
- `portfolio-performance` (`.agents/skills/portfolio-performance/SKILL.md`): orçamento de transferência, dimensões explícitas, carregamento sob demanda, Core Web Vitals, distinção laboratório vs. campo e zero dependências de runtime.
- `portfolio-project-onboarding` (`.agents/skills/portfolio-project-onboarding/SKILL.md`): inclusão padronizada de novos projetos a partir de `content/projects.mjs`.
- `portfolio-release` (`.agents/skills/portfolio-release/SKILL.md`): fluxo de branches, homologação na Vercel, integração na `main` e sincronização pós-deploy entre GitHub e Vercel.

Documentação técnica complementar: `docs/architecture.md`, `docs/design-system.md`, `docs/development.md`, `docs/adding-projects.md`, `docs/i18n.md`, `docs/testing.md`, `docs/deployment.md`, `docs/skills.md` e `docs/adr/`.
