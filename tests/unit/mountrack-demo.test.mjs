import { deepEqual, equal } from 'node:assert/strict';
import { test } from 'node:test';
import { apply, canAdd, exportJson, start } from '../../demo/mountrack/notebook.js';
import { projects } from '../../content/projects.mjs';

test('the demo has a bounded fictional notebook and fresh reset', () => {
  const initial = start();
  const full = apply(initial, 'add');
  deepEqual(full, [36, 44, 40, 53]);
  equal(canAdd(full), false);
  deepEqual(apply(full, 'add'), full);
  deepEqual(apply(full, 'remove'), initial);
  deepEqual(apply([], 'remove'), []);
  deepEqual(apply([], 'reset'), initial);
  deepEqual(initial, [36, 44, 40]);
});

test('export contains deterministic fictional data only', () => {
  deepEqual(JSON.parse(exportJson(start())), {
    fictional: true,
    entries: [{ order: 1, value: 36 }, { order: 2, value: 44 }, { order: 3, value: 40 }]
  });
});

test('private app and source stay unlinked; only the case has a local demo link', () => {
  const p = projects.find(({ id }) => id === 'mountrack');
  equal(p.isPrivate, true);
  equal(p.appAccess, false);
  equal(p.hasCompactAccess, false);
  deepEqual(p.links, { repo: null, live: null, liveLabel: null });
  for (const [lang, suffix] of [['pt', ''], ['en', 'en/']]) {
    deepEqual(p[lang].asideBlocks.filter(({ type }) => type === 'link').map(({ href }) => href),
      ['/demo/mountrack/' + suffix]);
  }
});
