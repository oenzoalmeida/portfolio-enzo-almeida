import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, projectsById } from '../../content/projects.mjs';
import { getRelatedProjects } from '../../assets/js/core/related.mjs';

test('getRelatedProjects retorna projetos distintos, deterministicos e relevantes', () => {
  for (const project of projects) {
    const related = getRelatedProjects(project, projects, 3);
    assert.equal(related.length, 3, project.id);
    assert.ok(!related.some((r) => r.id === project.id), `${project.id} nao deve se auto-relacionar`);
    assert.equal(new Set(related.map((r) => r.id)).size, 3, `${project.id} sem duplicados`);
  }

  const queueflowRelated = getRelatedProjects(projectsById.queueflow, projects, 3).map((p) => p.id);
  assert.ok(queueflowRelated.includes('ledgerflow'), 'QueueFlow deve relacionar LedgerFlow (backend + Java/Spring Boot)');
  assert.ok(queueflowRelated.includes('pentefino'), 'QueueFlow deve relacionar PenteFino (Java/Spring Boot/React)');
});
