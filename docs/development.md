# Guia de Desenvolvimento

Orientações práticas para configurar o ambiente local, editar módulos e validar alterações antes de abrir revisão ou integrar à branch principal.

## Pré-requisitos

- Node.js 22 ou superior (`node -v`).
- Git configurado com acesso ao repositório.
- Navegador Chromium gerenciado pelo Playwright (`npx playwright install chromium`) para a suíte E2E.

## Instalação e execução local

```sh
npm install
npm run build
npm run validate
node scripts/serve-dist.mjs
```

O servidor local sobe em http://127.0.0.1:8000 servindo `dist/` com cabeçalhos CSP estritos e resposta HTTP 404 real usando `dist/404.html`.

Rotas úteis durante o desenvolvimento:
- Home PT-BR: http://127.0.0.1:8000/
- Home EN: http://127.0.0.1:8000/en/
- Style Guide interno (`noindex`): http://127.0.0.1:8000/style-guide/
- Teste de página 404: http://127.0.0.1:8000/rota-inexistente

## Onde editar cada tipo de alteração

| Objetivo | Arquivo(s) fonte | Gerado automaticamente pelo build |
| :--- | :--- | :--- |
| Conteúdo de projeto ou estudo de caso | `content/projects.mjs` | `index.html`, `en/index.html`, `projetos/*/index.html`, `en/projetos/*/index.html`, capas, `sitemap.xml`, `llms*.txt`, `assets/search-index.json` |
| Textos globais, experiência, skills ou traduções | `content/site.mjs` | Páginas PT-BR/EN, `404.html`, `llms*.txt`, `assets/search-index.json` |
| Estilos visuais ou tokens | `assets/css/01-*.css` a `08-*.css` | `assets/site.css` |
| Estilos das páginas compactas `/acesso/` | `assets/acesso.css` | Copiado para `dist/assets/acesso.css` |
| Lógica pura (filtros, busca, relacionados) | `assets/js/core/*.mjs` | Integrado em `assets/site.js` |
| Interações de DOM e efeitos | `assets/js/modules/*.js` | Integrado em `assets/site.js` |
| Templates HTML ou feeds | `scripts/templates/*.mjs` | Todas as páginas HTML e feeds |
| Dados dos currículos em PDF | `scripts/resume-data.mjs` | `assets/*.pdf` (via `npm run resumes`) |

Evite editar manualmente arquivos gerados (`index.html`, `en/index.html`, `projetos/*/index.html`, `assets/site.css`, `assets/site.js`, `sitemap.xml`, `llms.txt`), pois o próximo `npm run build` sobrescreve esses arquivos a partir das fontes.

## Rotina de verificação antes do commit

```sh
npm run check:all
npm test
npm audit --omit=dev --audit-level=high
```

`npm run check:all` executa em sequência: `eslint`, testes unitários (`node --test`), `npm run build` e `npm run validate`.
