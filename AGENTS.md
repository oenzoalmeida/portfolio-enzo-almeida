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

- `portfolio-ui` (`.agents/skills/portfolio-ui/SKILL.md`): design tokens, módulos CSS em `assets/css/`, componentes, capas 1200x630, responsividade e efeitos visuais nativos.
- `portfolio-ux` (`.agents/skills/portfolio-ux/SKILL.md`): busca, filtros combináveis, competências clicáveis, índice e navegação entre estudos de caso e fallback sem JavaScript.
- `portfolio-content` (`.agents/skills/portfolio-content/SKILL.md`): revisão editorial PT-BR/EN, fatos verificáveis, vínculo profissional e regras de privacidade.
- `portfolio-quality` (`.agents/skills/portfolio-quality/SKILL.md`): acessibilidade WCAG 2.1 AA, segurança, organização de código e testes Playwright/axe-core.
- `portfolio-seo` (`.agents/skills/portfolio-seo/SKILL.md`): metadados Open Graph/Twitter, canonical, hreflang, sitemap e JSON-LD.
- `portfolio-performance` (`.agents/skills/portfolio-performance/SKILL.md`): orçamento de transferência, otimização de imagens, Core Web Vitals e zero dependências de runtime.
- `portfolio-release` (`.agents/skills/portfolio-release/SKILL.md`): fluxo de branches, homologação na Vercel, integração na `main` e sincronização pós-deploy.

Documentação técnica complementar do design system: `docs/design-system.md`.
