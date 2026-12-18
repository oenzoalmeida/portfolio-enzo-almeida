// Valida a configuração das demos e, fora do modo local, consulta os endereços publicados.
import { writeFileSync } from 'node:fs';
import { projects } from '../content/projects.mjs';

const args = process.argv.slice(2);
const configOnly = args.length === 1 && args[0] === '--config-only';
if (args.length > 0 && !configOnly) {
  throw new Error('Uso: node scripts/check-demos.mjs [--config-only]');
}

const targets = projects
  .filter((p) => !p.isPrivate && p.links?.live)
  .map((p) => [p.name, p.links.live]);

for (const [, url] of targets) {
  if (new URL(url).protocol !== 'https:') {
    throw Error('URL de demonstração inválida: ' + url);
  }
}

const results = configOnly
  ? targets.map(([project, url]) => ({ project, url, configurationValid: true }))
  : await checkLiveTargets();

writeFileSync(
  'demo-report.json',
  JSON.stringify({ mode: configOnly ? 'config-only' : 'live', checkedAt: new Date().toISOString(), results }, null, 2)
);
console.log(JSON.stringify(results, null, 2));

async function checkLiveTargets() {
  return Promise.all(
    targets.map(async ([project, url]) => {
      const start = performance.now();
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(25000),
          redirect: 'follow',
          headers: { 'user-agent': 'PortfolioLinkCheck/1.0' }
        });
        const status = response.status;
        const type = response.headers.get('content-type') || '';
        await response.body?.cancel();
        return {
          project,
          url,
          finalUrl: response.url,
          status,
          type,
          elapsedMs: Math.round(performance.now() - start),
          reachable: response.ok,
          html: type.includes('text/html')
        };
      } catch (e) {
        return {
          project,
          url,
          reachable: false,
          elapsedMs: Math.round(performance.now() - start),
          error: String(e.cause?.code || e.name)
        };
      }
    })
  );
}
