# Portfólio de Enzo Almeida

Site de apresentação profissional de Enzo Almeida, desenvolvedor de software júnior na Zé Registra e estudante de Ciência da Computação (UNIP). Reúne 14 estudos de caso de projetos pessoais e acadêmicos em português (`pt-BR`) e inglês (`en`), 12 páginas compactas de acesso (`/acesso/`), currículos nos dois idiomas e arquitetura estática sem frameworks de runtime.

Produção: https://portfolio-enzo-almeida.vercel.app/

## Arquitetura e fonte única de verdade

O projeto preserva HTML, CSS e JavaScript estáticos no navegador (zero dependências de runtime) com geração determinística em Node.js ESM:

- `content/projects.mjs`: fonte única de verdade dos 14 projetos (metadados, links, stack, estudos de caso PT-BR e EN, capturas e fronteiras de privacidade).
- `content/site.mjs`: identidade profissional, experiência, competências técnicas com evidências práticas e dicionário de traduções PT-BR/EN.
- `content/schema.mjs`: validação automatizada de schema, paridade bilíngue, regras editoriais e privacidade.
- `scripts/templates/`: templates reutilizáveis para home (`/` e `/en/`), estudos de caso (28 páginas), página `404.html`, Style Guide interno (`/style-guide/`, `noindex`) e feeds (`sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `assets/search-index.json`).
- `assets/css/` (`01-tokens.css` a `08-responsive.css`) e `assets/acesso.css`: design system modular consolidado em `assets/site.css` no build.
- `assets/js/core/` e `assets/js/modules/`: lógica pura testável (filtros, busca global e projetos relacionados) separada da camada de DOM (navegação, Command Palette `Ctrl+K`, Lightbox de capturas e efeitos visuais `#221`), consolidada em `assets/site.js`.

## Desenvolvimento

Requer Node.js 22.

```sh
npm install
npm run lint
npm run test:unit
npm run build
npm run validate
node scripts/serve-dist.mjs
```

Acesse http://127.0.0.1:8000 (ou http://127.0.0.1:8000/style-guide/ para o catálogo interno de componentes).

### Principais comandos

- `npm run build`: valida dados, gera bundles CSS/JS, gera as páginas HTML, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `search-index.json`, 14 imagens OG e 28 capas 1200x630 em `dist/`.
- `npm run validate`: valida schema, paridade PT/EN, semântica HTML, CSS, links internos, SEO/JSON-LD, CSP estrita, privacidade, 404, Style Guide, PDFs e páginas `/acesso/`.
- `npm run lint`: executa ESLint nos módulos de conteúdo, scripts, JavaScript e testes.
- `npm run format:check`: verifica formatação com Prettier.
- `npm run test:unit`: executa testes unitários nativos (`node --test`) da lógica pura.
- `npm test`: executa a suíte Playwright em desktop, tablet e mobile (funcional, teclado, Command Palette, Lightbox, 404, sem JavaScript, redução de movimento e acessibilidade WCAG 2.1 AA com `axe-core`).
- `npm run test:cross`: fluxo principal em Firefox e WebKit.
- `npm run test:pointer`: efeito de ponteiro fino em janela real (`xvfb-run -a` no Linux).
- `npm run test:visual`: regressão visual com referências versionadas em `tests/visual/__screenshots__/` (ver `docs/testing.md`).
- `npm run resumes`: regenera os quatro PDFs profissionais a partir de `scripts/resume-data.mjs`.
- `npm run check:demos`: verifica disponibilidade das demonstrações externas (gera `demo-report.json` separadamente sem reprovar o build do portfólio).
- `npm run check:production`: verifica a produção publicada (sitemap, links internos, ativos e cabeçalhos de segurança).

## Documentação técnica

- [Arquitetura](docs/architecture.md) e [Registros ADR](docs/adr/)
- [Design System](docs/design-system.md)
- [Guia de desenvolvimento](docs/development.md)
- [Inclusão de novos projetos](docs/adding-projects.md)
- [Internacionalização (PT-BR e EN)](docs/i18n.md)
- [Guia de testes](docs/testing.md)
- [Publicação, SEO e monitoramento](docs/deployment.md)
- [Skills especializadas](docs/skills.md)
- [Histórico de mudanças](CHANGELOG.md) e [Contribuição](CONTRIBUTING.md)

## Diretriz editorial e privacidade

O portfólio documenta a atuação profissional atual na Zé Registra, a formação na UNIP e os projetos pessoais e acadêmicos do autor. Em ambos os idiomas, diferencia os projetos pessoais da atuação na empresa e evita linguagem que sinalize busca de emprego ou disponibilidade para contratação.

Projetos privados (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`) não apontam para repositórios privados nem ambientes internos. O PenteFino mantém apenas informações técnicas autorizadas. O Passaporte Área 51 permanece fora do portfólio até autorização específica de divulgação.
