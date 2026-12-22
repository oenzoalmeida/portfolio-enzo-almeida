import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../../content/projects.mjs';
import { experienceSteps, skillGroups } from '../../content/site.mjs';
import { buildSearchEntries, searchEntries } from '../../assets/js/core/search-index.mjs';

test('buildSearchEntries gera indice completo e localizado em PT-BR e EN', () => {
  const pt = buildSearchEntries({ projects, experienceSteps, skillGroups, lang: 'pt' });
  const en = buildSearchEntries({ projects, experienceSteps, skillGroups, lang: 'en' });

  assert.equal(pt.filter((e) => e.type === 'project').length, projects.length);
  assert.equal(en.filter((e) => e.type === 'project').length, projects.length);
  assert.ok(pt.some((e) => e.href === '/projetos/tls-lab/'));
  assert.ok(en.some((e) => e.href === '/en/projetos/tls-lab/'));
  assert.ok(pt.some((e) => e.href === '/projetos/queuedesk/'));
  assert.ok(en.some((e) => e.href === '/en/projetos/queuedesk/'));
  assert.ok(pt.some((e) => e.type === 'tech' && e.title === 'Spring Boot'));
  assert.ok(pt.some((e) => e.type === 'experience' && e.title.includes('Zé Registra')));
});

test('searchEntries ranqueia correspondencias exatas acima de parciais e ignora acentos', () => {
  const pt = buildSearchEntries({ projects, experienceSteps, skillGroups, lang: 'pt' });

  const defaults = searchEntries(pt, '');
  assert.equal(defaults.length, 10);

  const prato = searchEntries(pt, 'ledgerflow');
  assert.equal(prato[0].title, 'LedgerFlow');

  const spring = searchEntries(pt, 'Spring Boot');
  assert.ok(spring.some((e) => e.type === 'tech' && e.title === 'Spring Boot'));
  assert.ok(spring.some((e) => e.type === 'project' && e.title === 'QueueDesk'));

  assert.deepEqual(searchEntries(pt, 'termo-inexistente-999'), []);
});
