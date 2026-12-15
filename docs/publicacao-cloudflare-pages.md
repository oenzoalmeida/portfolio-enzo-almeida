# Publicação no Cloudflare Pages

O site é publicado em https://portfolio-enzo-almeida.pages.dev (projeto Pages `portfolio-enzo-almeida`, upload direto, sem custo).

## Como funciona

1. Um push na `main` roda o CI "Validar portfólio estático".
2. Se o CI passa, o fluxo "Publicar no Cloudflare Pages" (`workflow_run`) gera o site do mesmo commit e publica com `wrangler pages deploy`.
3. O fluxo confere se a página publicada tem o mesmo `index.html` do build. Se não conferir, o job falha.

Pull requests e forks nunca recebem o token: ele só é lido no fluxo que roda pela branch padrão depois de um CI verde.

## Cabeçalhos de resposta

O build gera `dist/_headers` a partir das regras globais de segurança e do `noindex` do Style Guide em `vercel.json`. O arquivo é interpretado pelo [Cloudflare Pages para respostas estáticas](https://developers.cloudflare.com/pages/configuration/headers/). O cache do Cloudflare e as regras de publicação da Vercel não são alterados. Não edite `dist/_headers` diretamente.

Depois de uma publicação autorizada, use requisições GET para conferir os cabeçalhos na home PT/EN, em um estudo de caso, em uma demo estática e em `/style-guide/`. O último deve enviar também `X-Robots-Tag: noindex, nofollow`. Para conferir localmente no runtime do Pages, primeiro gere o build e depois rode `npx wrangler@4 pages dev dist --ip 127.0.0.1`. Esse comando não publica.

## Reverter

- Rápido: no painel Cloudflare, Workers e Pages, projeto `portfolio-enzo-almeida`, Deployments, escolha uma publicação boa anterior e use Rollback.
- Pelo repositório: Actions, "Publicar no Cloudflare Pages", Run workflow, informe o SHA do commit bom.

## Token da Cloudflare (renovação, sem segredo neste arquivo)

- Segredo do repositório: `CLOUDFLARE_API_TOKEN`. Token `github-actions-pages-deploy-portfolio`, permissão única "Cloudflare Pages: Edit", só na conta da Cloudflare do portfólio, validade de 90 dias (criado em 08/12/2026, renovar antes de 08/03/2027).
- Renovar: Cloudflare, Profile, API Tokens, crie um token com a mesma permissão e escopo (ou use Roll no token existente), atualize o segredo em Settings, Secrets and variables, Actions, e apague o token antigo.
- Nunca coloque o token em código, logs ou mensagens.
