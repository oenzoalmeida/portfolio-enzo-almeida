import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../../content/projects.mjs';
import {
  experienceSteps,
  getFeaturedProjects,
  siteConfig,
  skillGroups,
  translations
} from '../../content/site.mjs';
import { validateProjectsData, validateSiteData } from '../../content/schema.mjs';

test('catalogo centralizado de 16 projetos e dados do site passam sem erros de schema', () => {
  assert.equal(projects.length, 16);
  assert.deepEqual(validateProjectsData(projects), []);
  assert.deepEqual(validateSiteData(siteConfig, translations, experienceSteps, skillGroups), []);

  const counts = projects.reduce((acc, p) => {
    acc[p.group] = (acc[p.group] || 0) + 1;
    return acc;
  }, {});
  assert.ok(projects.some((p) => p.id === 'tls-lab' && p.group === 'academic' && !p.links.live));
  assert.ok(projects.some((p) => p.id === 'conferevision' && p.group === 'academic'));
  assert.deepEqual(counts, { authorial: 7, personal: 4, academic: 5 });
});

test('Destaques mantém a seleção editorial sem interferir no grupo de finalidade', () => {
  assert.deepEqual(
    getFeaturedProjects(projects).map(({ id, group }) => [id, group]),
    [
      ['pentefino', 'authorial'],
      ['queueflow', 'authorial'],
      ['syncflow', 'authorial'],
      ['ledgerflow', 'authorial'],
      ['autociclo', 'personal']
    ]
  );
});

test('validador detecta violacao de privacidade em projeto privado', () => {
  const cloned = structuredClone(projects);
  const priv = cloned.find((p) => p.isPrivate);
  priv.links.repo = 'https://github.com/oenzoalmeida/privado';
  const errors = validateProjectsData(cloned);
  assert.ok(errors.some((e) => e.includes('projeto privado nao pode expor links.repo')));
});

test('validador detecta divergencia PT-BR/EN, travessao e linguagem proibida', () => {
  const cloned = structuredClone(projects);
  cloned[0].en.caseStudy.rules.pop();
  cloned[1].pt.summary += ' \u2014 teste';
  cloned[2].en.summary += ' open to work';
  const errors = validateProjectsData(cloned);
  assert.ok(errors.some((e) => e.includes('divergencia PT/EN em caseStudy.rules')));
  assert.ok(errors.some((e) => e.includes('travessao')));
  assert.ok(errors.some((e) => e.includes('busca de emprego')));
});

test('validador detecta URL nao HTTPS em demonstracao publica', () => {
  const cloned = structuredClone(projects);
  const pub = cloned.find((p) => !p.isPrivate && p.links.live);
  pub.links.live = 'http://insecure.example.com';
  const errors = validateProjectsData(cloned);
  assert.ok(errors.some((e) => e.includes('links.live deve usar HTTPS')));
});

test('validador exige tipo de acesso para links publicos e rejeita tipo sem link', () => {
  const cloned = structuredClone(projects);
  const [missing, invalid] = cloned.filter((project) => project.links?.live);
  const unlinked = cloned.find((project) => !project.links?.live);
  delete missing.links.liveKind;
  invalid.links.liveKind = 'externo';
  unlinked.links.liveKind = 'demo';

  const errors = validateProjectsData(cloned);
  for (const project of [missing, invalid]) {
    assert.ok(errors.includes(`${project.id}: links.liveKind deve ser demo, login ou presentation`));
  }
  assert.ok(errors.includes(`${unlinked.id}: links.liveKind exige links.live`));
});
