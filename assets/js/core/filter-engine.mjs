// Logica pura de normalizacao, filtragem combinavel e serializacao de estado na URL.

export function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function hasTechnologyTag(tags, technology) {
  const requested = normalizeText(technology);
  return (
    requested !== '' &&
    tags.some((tag) => {
      const normalized = normalizeText(tag);
      return normalized === requested || (requested === 'java' && /^java\s+\d+(?:\.\d+)*$/.test(normalized));
    })
  );
}

export function createInitialFilterState() {
  return {
    query: '',
    category: 'all',
    availability: 'all',
    tech: ''
  };
}

export function hasActiveFilters(state) {
  return Boolean(
    normalizeText(state.query) ||
    (state.category && state.category !== 'all') ||
    (state.availability && state.availability !== 'all') ||
    normalizeText(state.tech)
  );
}

export function matchesProject(item, state) {
  const q = normalizeText(state.query);
  const techNorm = normalizeText(state.tech);
  const matchCategory = !state.category || state.category === 'all' || item.category === state.category;
  const matchAvailability =
    !state.availability ||
    state.availability === 'all' ||
    (state.availability === 'open-source' && item.hasRepo) ||
    (state.availability === 'demo' && item.hasDemo) ||
    (state.availability === 'private' && item.isPrivate);
  const matchTech = !techNorm || hasTechnologyTag(item.tags ?? [], techNorm);
  const matchQuery = !q || String(item.haystack || '').includes(q);
  return matchCategory && matchAvailability && matchTech && matchQuery;
}

const VALID_CATEGORIES = new Set(['all', 'backend', 'web', 'ia']);
const VALID_AVAILABILITIES = new Set(['all', 'open-source', 'demo', 'private']);

export function parseFilterParams(searchString) {
  const params = new URLSearchParams(searchString || '');
  const rawCategory = normalizeText(params.get('categoria') || params.get('cat') || 'all');
  const rawAvailability = normalizeText(params.get('acesso') || params.get('access') || 'all');
  return {
    query: (params.get('q') || '').trim(),
    category: VALID_CATEGORIES.has(rawCategory) ? rawCategory : 'all',
    availability: VALID_AVAILABILITIES.has(rawAvailability) ? rawAvailability : 'all',
    tech: (params.get('tech') || '').trim()
  };
}

export function serializeFilterParams(state) {
  const params = new URLSearchParams();
  if (state.query && state.query.trim()) params.set('q', state.query.trim());
  if (state.category && state.category !== 'all') params.set('cat', state.category);
  if (state.availability && state.availability !== 'all') params.set('access', state.availability);
  if (state.tech && state.tech.trim()) params.set('tech', state.tech.trim());
  return params.toString();
}
