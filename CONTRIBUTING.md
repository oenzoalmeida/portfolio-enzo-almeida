# Orientações para Contribuição

Este repositório mantém o portfólio profissional pessoal de Enzo Almeida. Qualquer alteração deve respeitar as diretrizes editoriais, técnicas e de privacidade definidas em `AGENTS.md` e nas skills em `.agents/skills/`.

## Regras básicas

1. Trabalhe sempre em branch dedicada a partir de `main` (`feat/...`, `fix/...`, `docs/...`).
2. Edite apenas arquivos fonte (`content/`, `assets/css/`, `assets/js/`, `scripts/`, `docs/`), nunca altere manualmente arquivos gerados sem rodar `npm run build`.
3. Preserve integralmente:
   - as versões em português (`pt-BR`) e inglês (`en`) sincronizadas;
   - os fatos verificáveis (sem inventar métricas, certificações ou percentuais de conhecimento);
   - as diretrizes editoriais de `AGENTS.md` (sem travessões como pontuação autoral e sem linguagem de busca de emprego);
   - a privacidade dos projetos restritos (`pentefino`, `mountrack`, `dona-joana`, `cofre`, `devjourney`).
4. Evite adicionar dependências de runtime no navegador ou reformatações massivas fora do escopo da mudança.

## Checklist antes de abrir Pull Request

- [ ] `npm run lint` aprovado sem erros ou avisos.
- [ ] `npm run test:unit` aprovado.
- [ ] `npm run build` executado com sucesso (mantendo artefatos sincronizados).
- [ ] `npm run validate` aprovado.
- [ ] `npm test` aprovado em desktop e mobile, com zero violações `axe-core`.
- [ ] `npm audit --omit=dev --audit-level=high` sem vulnerabilidades.
- [ ] Documentação (`README.md`, `docs/`, `CHANGELOG.md`) atualizada quando aplicável.
