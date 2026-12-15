import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { renderCloudflareHeaders } from '../../scripts/hosting-headers.mjs';

const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
const rules = () => renderCloudflareHeaders(config).trim().split('\n\n').slice(1);

test('Cloudflare recebe as proteções globais sem alterar cache nem duplicar regras', () => {
  const [global, styleGuide, ...extra] = rules();
  assert.deepEqual(extra, []);
  const [wildcard, ...headerLines] = global.split('\n');
  assert.equal(wildcard, '/*');
  const actual = new Map(
    headerLines.map((line) => {
      const [, key, value] = line.match(/^ {2}([\w-]+): (.+)$/);
      return [key, value];
    })
  );
  assert.equal(actual.size, 7);
  assert.equal(actual.get('X-Frame-Options'), 'DENY');
  assert.equal(actual.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(actual.get('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(actual.get('Permissions-Policy'), 'camera=(), microphone=(), geolocation=()');
  assert.equal(actual.get('Cross-Origin-Opener-Policy'), 'same-origin');
  assert.equal(actual.get('X-Permitted-Cross-Domain-Policies'), 'none');
  const csp = actual.get('Content-Security-Policy');
  assert.match(csp, /script-src 'self'/);
  assert.match(csp, /style-src 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
  assert.equal(styleGuide, '/style-guide/*\n  X-Robots-Tag: noindex, nofollow');
  assert.doesNotMatch(
    renderCloudflareHeaders(config),
    /Cache-Control|Access-Control-Allow-Origin|Strict-Transport-Security/
  );
});

test('uma regra inválida não chega ao artefato de publicação', () => {
  const duplicate = structuredClone(config);
  duplicate.headers
    .find(({ source }) => source === '/(.*)')
    .headers.push({ key: 'x-frame-options', value: 'DENY' });
  assert.throws(() => renderCloudflareHeaders(duplicate), /duplicado/);
  const badLine = structuredClone(config);
  badLine.headers.find(({ source }) => source === '/(.*)').headers.push({ key: 'bad', value: 'one\ntwo' });
  assert.throws(() => renderCloudflareHeaders(badLine), /inválido/);
  const oversized = structuredClone(config);
  oversized.headers
    .find(({ source }) => source === '/(.*)')
    .headers.push({ key: 'long', value: 'x'.repeat(2000) });
  assert.throws(() => renderCloudflareHeaders(oversized), /limite/);
});
