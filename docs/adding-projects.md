# Guia de Inclusão de Novos Projetos

A centralização em `content/projects.mjs` permite adicionar um novo projeto ao portfólio alterando o mínimo possível de arquivos.

## Passo a passo

1. **Verifique privacidade e autorização**:
   - Projetos públicos (`isPrivate: false`) podem informar `links.repo` (em `https://github.com/oenzoalmeida/...`) e opcionalmente `links.live` + `links.liveLabel` (`pt` e `en`).
   - Projetos privados (`isPrivate: true`) devem manter `links.repo: null`, `links.live: null` e `links.liveLabel: null`, sem qualquer link para repositório ou ambiente interno.
2. **Prepare capturas (quando autorizadas)**:
   - Remova metadados EXIF/texto sensíveis e salve as imagens PNG em `assets/projects/<slug>/`.
   - Caso não haja captura autorizada, defina `coverSource: null` para que o build gere uma capa ilustrativa identificada automaticamente.
3. **Adicione a entrada em `content/projects.mjs`**:
   - Escolha um `id` único em `kebab-case` (ex.: `meu-projeto`).
   - Defina `group` (`authorial` para projetos autorais, `personal` para uso pessoal e familiar ou `academic` para faculdade), `category` (`backend`, `web` ou `ia`), `applicationCategory`, `accent` (hex `#rrggbb`), `cardTags` (até 4 tags principais) e `tags` (stack completa).
   - Se o projeto fizer parte da seleção editorial de Destaques, acrescente seu ID em `featuredProjectIds` no arquivo `content/site.mjs`. O destaque é um atalho e não substitui o grupo.
   - Preencha os objetos `pt` e `en` com paridade estrutural (`sections`, `screenshots`, `caseStudy.flow`, `rules`, `challenges`, `security`, `tests`, `learn` e `avail` com 4 itens).
   - Siga as regras de escrita do `AGENTS.md`: fatos verificáveis, sem travessões (`—`) e sem linguagem de busca de emprego.
4. **Atualize competências (se houver tecnologia nova)**:
   - Caso introduza uma tecnologia ainda ausente da seção `#tecnologias`, inclua-a no grupo correspondente em `content/site.mjs`.
5. **Imagem Open Graph (opcional)**:
   - Se quiser arte OG dedicada, adicione `assets/og/<slug>.svg` (`1200x630`).
   - Se o arquivo não existir, `scripts/build-site.mjs` gera automaticamente `dist/assets/og/<slug>.png` a partir da capa padronizada `1200x630`.
6. **Gere e valide tudo**:

```sh
npm run lint
npm run test:unit
npm run build
npm run validate
npm test
```

## O que o build gera automaticamente para o novo projeto

- Cartão na página inicial em `/` e `/en/` (no grupo definido em `group`).
- Páginas completas de estudo de caso em `/projetos/<slug>/` e `/en/projetos/<slug>/`, com breadcrumbs, TOC, galeria Lightbox, projetos relacionados e navegação anterior/próximo.
- Capas padronizadas `1200x630` em PT-BR e EN (`assets/covers/<slug>.png` e `<slug>-en.png`).
- Imagem Open Graph `1200x630` (`assets/og/<slug>.png`).
- Entrada bilíngue no `sitemap.xml` com `hreflang`.
- Entradas em `llms.txt`, `llms-full.txt` e `assets/search-index.json` (Command Palette).
- Inclusão automática em `scripts/check-demos.mjs` (se público e com `links.live`) e redirecionamento legado `/#estudo-<slug>`.

> Nota: caso o total de projetos deixe de ser 15 ou a distribuição por grupo (`6, 5, 3`) mude, atualize as asserções de contagem nos testes em `tests/site.spec.mjs`, `tests/portfolio-ux.spec.mjs`, `tests/portfolio-quality.spec.mjs` e `tests/estudos-enriquecidos.spec.mjs`.
