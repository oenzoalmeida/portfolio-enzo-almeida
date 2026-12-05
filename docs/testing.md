# Guia de Testes e Qualidade

O projeto adota uma estratégia em camadas para validar dados, geração estática, lógica de negócio, acessibilidade, regressão visual e experiência ponta a ponta em desktop, tablet e mobile.

## Camadas de verificação

### 1. Análise estática e formatação
```sh
npm run lint
npm run format:check
```
Valida `content/`, `scripts/`, `assets/js/` e `tests/` com ESLint 9 (`no-var`, `prefer-const`, `eqeqeq`, `no-unused-vars`) e Prettier.

### 2. Testes unitários (`node --test`)
```sh
npm run test:unit
```
Executa testes rápidos e determinísticos da lógica pura em `tests/unit/`:
- `schema.test.mjs`: integridade dos 15 projetos, paridade PT-BR/EN, detecção de violações de privacidade, travessões e URLs inseguras.
- `filter-engine.test.mjs`: normalização sem acentos, filtros combináveis (categoria, acesso, tecnologia, busca) e serialização/leitura de parâmetros de URL.
- `search-index.test.mjs`: geração do índice bilíngue e ranqueamento da Command Palette.
- `related.test.mjs`: seleção determinística de projetos relacionados por categoria e sobreposição de stack.

### 3. Validação estática do artefato final (`npm run validate`)
Valida o conteúdo gerado em `dist/`:
- schema centralizado e paridade PT/EN;
- cabeçalhos CSP estritos sem `unsafe-inline` em `vercel.json`;
- 30 páginas principais + 12 páginas de acesso + `404.html` + `/style-guide/`;
- links internos, âncoras, `width`/`height` e `alt` em imagens, `rel="noopener noreferrer"` em `target="_blank"`, sintaxe CSS, sintaxe JS e parse de JSON-LD;
- 14 PNGs Open Graph (`1200x630`), 28 capas (`1200x630`), 4 PDFs, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` e `assets/search-index.json`;
- ausência de fragmentos fonte (`assets/css/`, `assets/js/`) em `dist/`.

### 4. Testes E2E, acessibilidade e regressão visual (`npm test`)
Executa Playwright contra `dist/` servido por `scripts/serve-dist.mjs` (com CSP estrita e HTTP 404 real) nos perfis `desktop` (`1440x900`), `mobile` (`375x812`) e viewports dedicados (`320px`, `700px`, `720px`, `768px`, `820px`, `900px`):
- `tests/site.spec.mjs`: carregamento de todas as 30 páginas, `axe-core` WCAG 2.1 AA, zero erros de página, zero requisições externas, orçamento `< 2 MB`, links legados `/#estudo-*`, currículos PDF e fronteiras privadas.
- `tests/portfolio-ux.spec.mjs`: busca e filtros combináveis, persistência de filtros no retorno de estudos de caso, competências com evidências práticas, Command Palette (`Ctrl+K`, navegação por teclado, `Escape`, foco), Lightbox de capturas (ampliação, setas, `Escape`, foco), breadcrumbs, retorno à categoria, projetos relacionados, página 404 (status HTTP 404), funcionamento sem JavaScript e tablet `768x1024`.
- `tests/portfolio-quality.spec.mjs`: moldura `1200x630` das 15 capas, estrutura dos 30 estudos de caso, validação do `/style-guide/` (`noindex`, `axe-core`, zero overflow), cabeçalhos de segurança/CSP e checagem visual em desktop, tablet e mobile.
- `tests/efeitos-visuais.spec.mjs`: efeitos nativos `#221`, desligamento em `prefers-reduced-motion: reduce` e navegação responsiva em tablet.
- `tests/estudos-enriquecidos.spec.mjs`: 15 estudos enriquecidos, equivalência PT/EN, rótulos de acesso e ausência de segredos ou travessões.
- `tests/acesso.spec.mjs`: 12 páginas compactas `/acesso/` sem scripts, sem recursos externos e com `axe-core` limpo.

### 5. Desempenho e monitoramento externo
- Workflow `.github/workflows/lighthouse.yml` mede Lighthouse (Performance, Accessibility, Best Practices e SEO) em Pull Requests.
- `npm run check:demos` testa a disponibilidade das demonstrações externas separadamente em `demo-report.json`.
