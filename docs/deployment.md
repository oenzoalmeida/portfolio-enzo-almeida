# Guia de Publicação, SEO e Monitoramento

## Publicação na Vercel

Produção: https://portfolio-enzo-almeida.vercel.app/

A configuração em `vercel.json` define:
- `framework: null` (site estático puro);
- `installCommand: "npm install --no-audit --no-fund"`;
- `buildCommand: "npm run build"`;
- `outputDirectory: "dist"`;
- página personalizada `dist/404.html` servida automaticamente com status HTTP `404` em rotas inexistentes;
- cabeçalhos de segurança (`Content-Security-Policy` com `style-src 'self'` sem `unsafe-inline`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`);
- `X-Robots-Tag: noindex, nofollow` para `/style-guide/(.*)`;
- `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` para `/assets/(.*)`.

### Fluxo recomendado de entrega

1. Desenvolva em branch dedicada (`feat/...` ou `fix/...`).
2. Valide localmente: `npm run check:all`, `npm test` e `npm audit --omit=dev --audit-level=high`.
3. Envie a branch ao GitHub e aguarde o deploy de homologação (Preview) da Vercel e os workflows de CI (`ci.yml`, `codeql.yml`, `lighthouse.yml`).
4. Inspecione a URL de homologação (rotas `/`, `/en/`, estudos de caso, `/acesso/`, `/404`, `/sitemap.xml`, `/llms.txt` e cabeçalhos HTTP).
5. Integre à branch `main` e confirme que a produção em https://portfolio-enzo-almeida.vercel.app/ reflete o commit mais recente da `main`.

## Integração gratuita com mecanismos de busca

O repositório já entrega `sitemap.xml` (com `hreflang`), `robots.txt`, URLs canônicas, dados estruturados JSON-LD, `llms.txt` e `llms-full.txt`. Para ativar o acompanhamento oficial sem custos:

1. **Google Search Console** (gratuito):
   - Adicione a propriedade `https://portfolio-enzo-almeida.vercel.app/` usando verificação por tag HTML (via PR controlado) ou arquivo de verificação na raiz de `dist/`.
   - Envie o sitemap `https://portfolio-enzo-almeida.vercel.app/sitemap.xml`.
   - Acompanhe cobertura de indexação, erros 404 legítimos e dados reais de Core Web Vitals (CrUX), diferenciando-os das métricas de laboratório do Lighthouse.
2. **Bing Webmaster Tools** (gratuito):
   - Permite importar a propriedade diretamente do Google Search Console após a verificação e enviar o mesmo `sitemap.xml`.

Nenhuma verificação de propriedade externa deve ser criada ou alterada sem autorização expressa do titular do domínio/conta.

## Alternativas gratuitas e compatíveis com privacidade para monitoramento

Considerando a natureza estática do portfólio e a prioridade de privacidade dos visitantes (sem cookies de rastreamento nem scripts de terceiros):

| Necessidade | Opção gratuita e proporcional | Observações de privacidade e custo |
| :--- | :--- | :--- |
| Disponibilidade (uptime) e links quebrados | GitHub Actions agendado (`schedule` semanal em `ci.yml` ou workflow dedicado) + `scripts/check-demos.mjs` | Zero custo no plano público do GitHub; zero impacto no navegador do visitante. |
| Regressões de desempenho e acessibilidade | `.github/workflows/lighthouse.yml` + Playwright/`axe-core` em Pull Requests | Métricas de laboratório reproduzíveis antes de chegar à produção. |
| Segurança de código e dependências | GitHub Dependabot (`.github/dependabot.yml`) + CodeQL (`.github/workflows/codeql.yml`) | Gratuitos em repositórios públicos do GitHub. |
| Métricas agregadas de acesso (opcional) | Vercel Web Analytics (plano gratuito Hobby, sem cookies) ou logs HTTP agregados da Vercel | Evitar trackers invasivos de terceiros; exige atenção à diretiva `script-src`/`connect-src` da CSP caso ativado futuramente. |
| Erros de cliente e disponibilidade de produção | Verificação pós-deploy (HTTP 200/404 e cabeçalhos) + UptimeRobot/Healthchecks (plano gratuito) monitorando `/` e `/en/` | Monitoramento passivo por requisições HTTP externas, sem coletar dados dos visitantes. |
