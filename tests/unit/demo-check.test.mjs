import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const portfolioFixture = [
  { name: 'Demo disponível', links: { live: 'https://ok.example.test/demo/' } },
  { name: 'Demo indisponível', links: { live: 'https://error.example.test/demo/' } },
  { name: 'Projeto privado', isPrivate: true, links: { live: 'https://private.example.test/' } },
  { name: 'Projeto sem demo', links: {} }
];

function runCheck(t, { projects = portfolioFixture, args = [], allowMockedLive = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-demo-check-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'scripts'));
  mkdirSync(join(dir, 'content'));
  const checkPath = join(dir, 'scripts', 'check-demos.mjs');
  copyFileSync(new URL('../../scripts/check-demos.mjs', import.meta.url), checkPath);
  writeFileSync(join(dir, 'content', 'projects.mjs'), 'export const projects = ' + JSON.stringify(projects));
  const mockPath = join(dir, 'mock-fetch.mjs');
  writeFileSync(mockPath, `
    import { appendFileSync } from 'node:fs';
    globalThis.fetch = async (url) => {
      appendFileSync('fetch-calls', url + '\\n');
      if (!${allowMockedLive}) throw new Error('Requisição proibida no teste local');
      if (url.startsWith('https://error.')) throw new TypeError('Falha simulada');
      return {
        ok: true,
        status: 200,
        url,
        headers: new Headers({ 'content-type': 'text/html' }),
        body: null
      };
    };
  `);
  const result = spawnSync(process.execPath, ['--import', mockPath, checkPath, ...args], {
    cwd: dir,
    encoding: 'utf8'
  });
  const requestsPath = join(dir, 'fetch-calls');
  const reportPath = join(dir, 'demo-report.json');
  return {
    ...result,
    requests: existsSync(requestsPath) ? readFileSync(requestsPath, 'utf8').trim().split('\n') : [],
    report: existsSync(reportPath) ? JSON.parse(readFileSync(reportPath, 'utf8')) : null
  };
}

test('config-only valida demos públicas sem consultar nenhum destino', (t) => {
  const { status, requests, report } = runCheck(t, { args: ['--config-only'] });
  assert.equal(status, 0);
  assert.deepEqual(requests, []);
  assert.equal(report.mode, 'config-only');
  assert.deepEqual(
    report.results,
    portfolioFixture.slice(0, 2).map(({ name, links }) => ({
      project: name, url: links.live, configurationValid: true
    }))
  );
});

test('config-only recusa URL malformada ou sem HTTPS sem consultar destinos', (t) => {
  for (const url of ['endereço inválido', 'http://insecure.example.test/']) {
    const { status, requests, report } = runCheck(t, {
      projects: [{ name: 'Demo inválida', links: { live: url } }],
      args: ['--config-only']
    });
    assert.equal(status, 1);
    assert.deepEqual(requests, []);
    assert.equal(report, null);
  }
});

test('erro no argumento não aciona a checagem live', (t) => {
  const { status, requests, report, stderr } = runCheck(t, { args: ['--wrong-flag'] });
  assert.equal(status, 1);
  assert.match(stderr, /Uso:/);
  assert.deepEqual(requests, []);
  assert.equal(report, null);
});

test('checagem live continua registrando sucessos e falhas (fetch simulado)', (t) => {
  const { status, requests, report } = runCheck(t, { allowMockedLive: true });
  assert.equal(status, 0);
  assert.deepEqual(requests, portfolioFixture.slice(0, 2).map(({ links }) => links.live));
  assert.equal(report.mode, 'live');
  assert.equal(report.results[0].status, 200);
  assert.equal(report.results[0].reachable, true);
  assert.equal(report.results[0].html, true);
  assert.equal(report.results[1].reachable, false);
  assert.equal(report.results[1].error, 'TypeError');
});
