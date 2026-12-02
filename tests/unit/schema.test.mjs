import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../../content/projects.mjs';
import { experienceSteps, siteConfig, skillGroups, translations } from '../../content/site.mjs';
import { validateProjectsData, validateSiteData } from '../../content/schema.mjs';

test('catalogo centralizado de 14 projetos e dados do site passam sem erros de schema', () => {
  assert.equal(projects.length, 14);
  assert.deepEqual(validateProjectsData(projects), []);
  assert.deepEqual(validateSiteData(siteConfig, translations, experienceSteps, skillGroups), []);

  const counts = projects.reduce((acc, p) => {
    acc[p.group] = (acc[p.group] || 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, { featured: 6, complementary: 5, academic: 3 });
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
