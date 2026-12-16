# Portfólio de Enzo Almeida

Site de apresentação profissional de Enzo Almeida, desenvolvedor de software júnior na Zé Registra e estudante de Ciência da Computação (UNIP). Reúne 16 projetos, com estudos de caso e currículos em português e inglês. Os projetos estão organizados por finalidade: autorais, de uso pessoal e familiar e da faculdade.

**[Abrir o portfólio oficial](https://portfolio-enzo-almeida.pages.dev/)** · [English version](https://portfolio-enzo-almeida.pages.dev/en/)

[![Página inicial com apresentação, currículo e entrada para os projetos](docs/portfolio-preview.webp)](https://portfolio-enzo-almeida.pages.dev/)

Captura da página inicial em desktop. O link acima abre a versão publicada.

## Arquitetura e fonte única de verdade

O projeto preserva HTML, CSS e JavaScript estáticos no navegador (zero dependências de runtime) com geração em Node.js ESM. O build escreve somente em `dist/`, a pasta publicada no Cloudflare Pages:

- `content/projects.mjs`: fonte única de verdade dos 16 projetos (metadados, links, stack, estudos de caso PT-BR e EN, capturas e fronteiras de privacidade).
- `content/site.mjs`: identidade profissional, experiência, competências técnicas com evidências práticas e dicionário de traduções PT-BR/EN.
- `content/schema.mjs`: validação automatizada de schema, paridade bilíngue, regras editoriais e privacidade.
- `scripts/templates/`: templates reutilizáveis para home (`/` e `/en/`), estudos de caso em português e inglês, página `404.html`, Style Guide interno (`/style-guide/`, `noindex`), 16 rotas compactas de acesso (oito por idioma) e feeds (`sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `assets/search-index.json`).
- `assets/css/` (`01-tokens.css` a `08-responsive.css`) e `assets/acesso.css`: design system modular consolidado em `assets/site.css` no build.
- `assets/js/core/` e `assets/js/modules/`: lógica pura testável (filtros, busca global e projetos relacionados) separada da camada de DOM (navegação, Command Palette `Ctrl+K`, Lightbox de capturas e efeitos visuais `#221`), consolidada em `assets/site.js`.

## Desenvolvimento

Requer Node.js 22.

```sh
npm ci
npm run check:all
node scripts/serve-dist.mjs
```

Acesse http://127.0.0.1:8000. Para os testes de navegador, instale o Chromium uma vez com `npx playwright install chromium` e execute `npm test` depois de encerrar o servidor local.

### Principais comandos

- `npm run build`: valida dados, gera bundles CSS/JS, gera as páginas HTML, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `search-index.json`, imagens OG e capas 1200x630 em `dist/`.
- `npm run validate`: valida schema, paridade PT/EN, semântica HTML, CSS, links internos, SEO/JSON-LD, CSP estrita, privacidade, 404, Style Guide, PDFs e páginas `/acesso/`.
- `npm run lint`: executa ESLint nos módulos de conteúdo, scripts, JavaScript e testes.
- `npm run format:check`: verifica formatação com Prettier.
- `npm run test:unit`: executa testes unitários nativos (`node --test`) da lógica pura.
- `npm test`: executa a suíte Playwright em desktop e mobile (funcional, teclado, Command Palette, Lightbox, 404, sem JavaScript, redução de movimento e acessibilidade WCAG 2.1 AA com `axe-core`).
- `npm run resumes`: regenera os quatro PDFs profissionais a partir de `scripts/resume-data.mjs`.
- `npm run check:demos`: verifica disponibilidade das demonstrações externas (gera `demo-report.json` separadamente sem reprovar o build do portfólio).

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

Projetos privados (`mountrack`, `dona-joana`, `cofre` e `tls-lab`) não apontam para repositórios privados nem ambientes internos. O PenteFino aponta apenas para uma cópia pública revisada do código, sem link para a instalação original. O Passaporte Área 51 permanece fora do portfólio até autorização específica de divulgação.
