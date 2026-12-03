import test from 'node:test';
import assert from 'node:assert/strict';
import * as resume from '../../scripts/resume-data.mjs';
import { siteConfig, experienceSteps, skillGroups } from '../../content/site.mjs';
import { projects } from '../../content/projects.mjs';

// Consistencia automatica entre os curriculos (scripts/resume-data.mjs) e o site
// (content/site.mjs e content/projects.mjs): o que divergence aqui precisa de edicao em uma das fontes.

const siteText = JSON.stringify({ siteConfig, experienceSteps, skillGroups, projects }).toLowerCase();
const onSite = (term) =>
  new RegExp(
    '(^|[^a-z0-9])' + term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])'
  ).test(siteText);

// Divergencias conhecidas e aceitas: constam do curriculo mas nao de nenhum texto do site.
// Para remove-las da lista, registrar a competencia no site (se fiel a realidade) ou retira-la do curriculo.
const KNOWN_DIVERGENCES = ['Docker', 'Git'];
const siteProjectNames = new Set(projects.map((p) => p.name));

test('identidade e contatos do curriculo iguais aos do site', () => {
  assert.equal(resume.identity.name, siteConfig.author.name);
  assert.equal(resume.identity.contacts.email, siteConfig.author.email);
  assert.equal(resume.identity.contacts.github, siteConfig.author.github);
  assert.equal(resume.identity.contacts.linkedin, siteConfig.author.linkedin);
  assert.equal(resume.identity.contacts.portfolio, siteConfig.baseUrl + '/');
});

test('cada competencia do curriculo e citada em algum ponto do site', () => {
  const orphan = resume.skills
    .flatMap((g) => g.items)
    .filter((item) => !onSite(item) && !KNOWN_DIVERGENCES.includes(item));
  assert.deepEqual(orphan, [], 'Competencias so no curriculo: ' + orphan.join(', '));
});

test('cada projeto do curriculo e um projeto do site, com stack citada no site', () => {
  for (const rp of resume.projects) {
    assert.ok(siteProjectNames.has(rp.name), 'Projeto do curriculo ausente do site: ' + rp.name);
    const missing = rp.stack.filter((tech) => !onSite(tech));
    assert.deepEqual(
      missing,
      [],
      `${rp.name}: tecnologias do curriculo sem registro no site: ${missing.join(', ')}`
    );
  }
});

test('experiencia e formacao do curriculo espelham a linha do tempo do site', () => {
  const timeline = JSON.stringify(experienceSteps).toLowerCase();
  for (const step of [...resume.experience, ...resume.education]) {
    // Empresas: nucleo do nome (antes de complementos como "do setor ...").
    // Formacao: sigla entre parenteses ou nome da instituicao.
    const full = (step.company ? step.company.pt : step.school.pt).toLowerCase();
    const candidates = step.company
      ? [full.split(' do ')[0]]
      : [/\(([^)]+)\)/.exec(full)?.[1], full.split(' (')[0]].filter(Boolean);
    assert.ok(
      candidates.some((c) => timeline.includes(c)),
      'Etapa do curriculo ausente da linha do tempo do site: ' + full
    );
  }
  assert.equal(resume.experience[0].company.pt, 'Zé Registra');
});

test('curriculo sem travessao autoral nem linguagem de busca por emprego', () => {
  const text = JSON.stringify(resume);
  assert.doesNotMatch(text, /\u2014|\u2013/);
  assert.doesNotMatch(
    text,
    /procurando emprego|buscando emprego|aberto a oportunidades|open to work|seeking (?:a job|new opportunities)|job hunting/i
  );
  assert.doesNotMatch(text, /\d+\s?%/);
});
