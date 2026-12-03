# ADR-004: Segurança estática, CSP estrita sem `unsafe-inline` e privacidade

- **Data**: 2026-12-02
- **Status**: Aceito

## Contexto

A versão anterior mantinha `'unsafe-inline'` em `style-src` da Content Security Policy devido a atributos `style="..."` em páginas HTML e blocos `<style>` embutidos nas 12 páginas `/acesso/`. Também não havia automação de análise de segurança estática (CodeQL) nem atualizações periódicas automatizadas de dependências (Dependabot).

## Decisão

1. Remover todos os atributos `style="..."` das páginas principais e migrar os estilos das páginas `/acesso/` para `/assets/acesso.css`.
2. Restringir `Content-Security-Policy` em `vercel.json` para `style-src 'self'` (eliminando `'unsafe-inline'`), adicionando `Cross-Origin-Opener-Policy: same-origin` e `X-Permitted-Cross-Domain-Policies: none`.
3. Validar automaticamente no build/CI a ausência de links privados em projetos restritos (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`), ausência de padrões de credenciais e presença de `rel="noopener noreferrer"` em todos os links `target="_blank"`.
4. Configurar `.github/dependabot.yml` e `.github/workflows/codeql.yml` (gratuitos em repositórios públicos).

## Consequências

- **Positivas**: superfície de ataque reduzida, conformidade estrita com CSP verificada automaticamente no servidor local de testes (`scripts/serve-dist.mjs`) e em produção na Vercel, e governança contínua de dependências e código sem custos adicionais.
- **Trade-offs**: qualquer novo ajuste de estilo deve ser feito via classes em `assets/css/` ou `assets/acesso.css`, nunca via atributo `style="..."` inline no HTML.
