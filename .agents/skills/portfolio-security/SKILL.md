---
name: portfolio-security
description: Segurança estática, Content Security Policy sem unsafe-inline, cabeçalhos HTTP, privacidade de projetos restritos, higiene de metadados de imagem, Dependabot e CodeQL.
version: 1.0.0
---

# Skill: portfolio-security

## Objetivo
Manter postura de segurança proporcional e rigorosa para a arquitetura estática do portfólio, protegendo visitantes, credenciais, metadados e fronteiras de privacidade dos projetos restritos.

## Quando aplicar
- Ao alterar `vercel.json`, workflows em `.github/workflows/`, dependências em `package.json`, links externos, imagens ou conteúdo de projetos privados.
- Ao executar auditorias periódicas de segurança, privacidade ou dependências.

## Procedimento
1. Preserve a Content Security Policy estrita em `vercel.json` sem `'unsafe-inline'` ou `'unsafe-eval'`:
   `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`.
2. Preserve os demais cabeçalhos de proteção: `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none` e `Permissions-Policy`.
3. Em todos os links com `target="_blank"`, utilize `rel="noopener noreferrer"`. Todo link externo de demonstração ou repositório deve usar `https://`.
4. Escape rigorosamente qualquer texto inserido em templates HTML (`esc` / `escAttr`) ou DOM dinâmico (`escapeHtml` / `textContent`), evitando injeção de HTML/XSS.
5. Nunca versione credenciais, tokens, chaves privadas ou dados pessoais desnecessários. Verifique imagens adicionadas para garantir ausência de metadados EXIF/tEXt sensíveis.
6. Garanta que projetos privados (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`) nunca exponham URLs de repositórios privados ou ambientes internos, mantendo o PenteFino restrito às informações técnicas autorizadas.
7. Mantenha permissões mínimas (`permissions: contents: read`) nos workflows do GitHub Actions, `persist-credentials: false` no checkout, `.github/dependabot.yml` e `.github/workflows/codeql.yml` ativos.
8. Nunca execute testes invasivos em aplicações externas nem altere sistemas individuais ou visibilidade de repositórios.
9. O emprego `seguranca` do workflow `ci.yml` roda a varredura de segredos (gitleaks, sobre o histórico completo) e gera o SBOM CycloneDX das dependências (artefato `sbom`) a cada push e Pull Request. Um achado de segredo é bloqueante: remova o segredo do histórico e revogue a credencial, não apenas do commit.
10. `sharp` é dependência de desenvolvimento usada apenas no build. Nenhum código de dependência roda no navegador do visitante.

## Referências
- `vercel.json`
- `content/schema.mjs`, `scripts/validate-site.mjs`
- `.github/dependabot.yml`, `.github/workflows/ci.yml`, `.github/workflows/codeql.yml`

## Validações obrigatórias
- `npm audit --omit=dev --audit-level=high` com zero vulnerabilidades críticas/altas.
- `npm run build` e `npm run validate` (verifica CSP sem `unsafe-inline`, zero estilos inline e fronteiras de projetos privados).
- Testes Playwright sob cabeçalhos CSP estritos sem violações nem requisições externas inesperadas.
