import { test } from 'node:test';
import assert from 'node:assert/strict';
import { academicSemesters } from '../../content/academic.mjs';
import { projects } from '../../content/projects.mjs';
import { renderHomePage } from '../../scripts/templates/home.mjs';

test('chronology has six ascending semester references and only valid project IDs', () => {
  assert.deepEqual(
    academicSemesters.map(({ period }) => period),
    ['2024/1', '2024/2', '2025/1', '2025/2', '2026/1', '2026/2']
  );
  assert.deepEqual(
    academicSemesters.flatMap(({ projectId }) => (projectId ? [projectId] : [])),
    ['consumo-energia', 'sistema-estoque', 'tls-lab', 'conferevision']
  );
  for (const { projectId } of academicSemesters) {
    if (projectId) assert.ok(projects.some(({ id }) => id === projectId));
  }
});

test('both home pages have six timeline entries and six links without moving project cards', () => {
  for (const lang of ['pt', 'en']) {
    const page = renderHomePage(projects, lang);
    const section = page.match(/<section[^>]*id="cronologia-academica"[^>]*>.*?<\/section>/s)?.[0];
    assert.ok(section);
    assert.match(section, /class="academic-timeline"/);
    assert.equal([...page.matchAll(/class="timeline"/g)].length, 1);
    assert.equal([...section.matchAll(/role="listitem"/g)].length, 6);
    assert.equal([...section.matchAll(/href="/g)].length, 6);
    assert.equal([...page.matchAll(/class="project-cover-link"/g)].length, projects.length);
    for (const slug of ['guia-descarte-eletronicos', 'selo-digital']) {
      assert.ok(section.includes(`href="/academico/${slug}/" hreflang="pt-BR"`));
    }
    const prefix = lang === 'en' ? '/en/projetos/' : '/projetos/';
    for (const id of ['consumo-energia', 'sistema-estoque', 'tls-lab', 'conferevision']) {
      assert.ok(section.includes(`href="${prefix}${id}/"`));
    }
  }
});
