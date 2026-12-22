import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialFilterState,
  hasActiveFilters,
  hasTechnologyTag,
  matchesProject,
  normalizeText,
  parseFilterParams,
  serializeFilterParams
} from '../../assets/js/core/filter-engine.mjs';

test('normalizeText remove acentos, maiusculas e espacos extras', () => {
  assert.equal(normalizeText('  Coração  '), 'coracao');
  assert.equal(normalizeText('Código Aberto'), 'codigo aberto');
  assert.equal(normalizeText(null), '');
});

test('matchesProject aplica filtros combinaveis de categoria, acesso, tecnologia e busca', () => {
  const pentefino = {
    category: 'ia',
    hasRepo: false,
    hasDemo: false,
    isPrivate: true,
    tags: ['java', 'spring boot', 'react', 'gemini'],
    haystack: 'pentefino revisao assistida de pdfs java spring boot react gemini'
  };
  const queuedesk = {
    category: 'backend',
    hasRepo: true,
    hasDemo: true,
    isPrivate: false,
    tags: ['java', 'spring boot', 'websocket', 'react', 'postgresql'],
    haystack: 'queuedesk atendimento em tempo real java spring boot websocket react postgresql'
  };

  assert.equal(matchesProject(pentefino, createInitialFilterState()), true);
  assert.equal(
    matchesProject(pentefino, { query: '', category: 'ia', availability: 'private', tech: 'Spring Boot' }),
    true
  );
  assert.equal(
    matchesProject(queuedesk, { query: '', category: 'ia', availability: 'private', tech: 'Spring Boot' }),
    false
  );
  assert.equal(
    matchesProject(queuedesk, {
      query: 'tempo real',
      category: 'backend',
      availability: 'demo',
      tech: 'postgresql'
    }),
    true
  );
});

test('parseFilterParams e serializeFilterParams preservam e higienizam parametros de URL', () => {
  const state = { query: 'QueueDesk', category: 'backend', availability: 'open-source', tech: 'Spring Boot' };
  const qs = serializeFilterParams(state);
  assert.equal(hasActiveFilters(state), true);
  assert.deepEqual(parseFilterParams('?' + qs), state);

  const sanitized = parseFilterParams('?cat=invalida&access=qualquer&q=react');
  assert.deepEqual(sanitized, { query: 'react', category: 'all', availability: 'all', tech: '' });
  assert.equal(serializeFilterParams(createInitialFilterState()), '');
  assert.equal(hasActiveFilters(createInitialFilterState()), false);
});

test('Java agrupa versões documentadas sem incluir JavaScript ou texto fora das tags', () => {
  assert.equal(hasTechnologyTag(['Java 21'], 'Java'), true);
  assert.equal(hasTechnologyTag(['JavaScript', 'TypeScript'], 'Java'), false);
  assert.equal(hasTechnologyTag(['Java 21'], 'Java 17'), false);
  assert.equal(hasTechnologyTag(['Flyway'], '  flyway  '), true);
  assert.equal(hasTechnologyTag(['PWA'], ''), false);
  const project = {
    category: 'web',
    tags: ['JavaScript'],
    haystack: 'javascript processamento java'
  };
  assert.equal(matchesProject(project, { ...createInitialFilterState(), tech: 'Java' }), false);
  assert.equal(matchesProject(project, { ...createInitialFilterState(), query: 'processamento' }), true);
});
