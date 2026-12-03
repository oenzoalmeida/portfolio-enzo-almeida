// Bundle gerado automaticamente por scripts/build-site.mjs a partir de assets/js/.
// Nao edite diretamente; altere os modulos em assets/js/core/ ou assets/js/modules/.
(function () {
  'use strict';
  const PORTFOLIO_PROJECT_IDS = ["pentefino","queueflow","conferevision","eventpass","pratoja","autociclo","mountrack","dona-joana","cofre","taskflow","devjourney","sistema-estoque","consumo-energia","calculadora-python"];

// Logica pura de normalizacao, filtragem combinavel e serializacao de estado na URL.
function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
function createInitialFilterState() {
  return {
    query: '',
    category: 'all',
    availability: 'all',
    tech: ''
  };
}
function hasActiveFilters(state) {
  return Boolean(
    normalizeText(state.query) ||
    (state.category && state.category !== 'all') ||
    (state.availability && state.availability !== 'all') ||
    normalizeText(state.tech)
  );
}
function matchesProject(item, state) {
  const q = normalizeText(state.query);
  const techNorm = normalizeText(state.tech);
  const matchCategory = !state.category || state.category === 'all' || item.category === state.category;
  const matchAvailability =
    !state.availability ||
    state.availability === 'all' ||
    (state.availability === 'open-source' && item.hasRepo) ||
    (state.availability === 'demo' && item.hasDemo) ||
    (state.availability === 'private' && item.isPrivate);
  const matchTech =
    !techNorm ||
    (Array.isArray(item.tags) && item.tags.includes(techNorm)) ||
    String(item.haystack || '').includes(techNorm);
  const matchQuery = !q || String(item.haystack || '').includes(q);
  return matchCategory && matchAvailability && matchTech && matchQuery;
}

const VALID_CATEGORIES = new Set(['all', 'backend', 'web', 'ia']);
const VALID_AVAILABILITIES = new Set(['all', 'open-source', 'demo', 'private']);
function parseFilterParams(searchString) {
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
function serializeFilterParams(state) {
  const params = new URLSearchParams();
  if (state.query && state.query.trim()) params.set('q', state.query.trim());
  if (state.category && state.category !== 'all') params.set('cat', state.category);
  if (state.availability && state.availability !== 'all') params.set('access', state.availability);
  if (state.tech && state.tech.trim()) params.set('tech', state.tech.trim());
  return params.toString();
}
// Ranqueamento puro da busca global (Command Palette), usado em testes unitarios e no navegador.
function searchEntries(entries, rawQuery, limit = 12) {
  const q = normalizeText(rawQuery);
  if (!q) {
    const featured = entries.filter((e) => e.type === 'project').slice(0, 6);
    const secs = entries.filter((e) => e.type === 'section');
    return [...featured, ...secs].slice(0, limit);
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const title = normalizeText(entry.title);
    const subtitle = normalizeText(entry.subtitle);
    const meta = normalizeText(entry.meta);
    const keywords = normalizeText(entry.keywords);
    const haystack = `${title} ${subtitle} ${meta} ${keywords}`;

    if (!tokens.every((tok) => haystack.includes(tok))) continue;

    let score = 0;
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 70;
    else if (title.includes(q)) score += 45;

    if (entry.type === 'project') score += 12;
    else if (entry.type === 'tech') score += 8;
    else if (entry.type === 'section') score += 5;

    if (meta.includes(q)) score += 20;
    if (subtitle.includes(q)) score += 15;

    scored.push({ entry, score, index: i });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.entry);
}

// 01-nav.js: Menu movel, indicador de secao ativa, fallback de imagens, ano e redirect legado.
function initNavigation(projectIds) {
  const isEn = document.documentElement.lang === 'en';
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#navlinks');

  if (menu && nav) {
    const close = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu';
    };
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? (isEn ? 'Close' : 'Fechar') : 'Menu';
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        close();
        menu.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav')) close();
    });
  }

  // Ano dinamico no rodape
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Fallback seguro para imagens com falha de carregamento
  document.querySelectorAll('img').forEach((img) => {
    const fail = () => {
      if (img.closest('.visual')) {
        img.hidden = true;
      } else {
        const fig = img.closest('figure');
        if (fig) {
          img.hidden = true;
          const caption = fig.querySelector('figcaption');
          if (caption) {
            caption.textContent = isEn
              ? 'Screenshot unavailable. See the project repository.'
              : 'Captura indisponível. Consulte o repositório do projeto.';
          }
        }
      }
    };
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });

  // Indicador da secao atual na navegacao
  const navSectionLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  if (navSectionLinks.length > 0) {
    const path = location.pathname;
    if (/^\/(?:en\/)?projetos\//.test(path)) {
      navSectionLinks.forEach((link) => {
        const isProj = link.getAttribute('data-nav-section') === 'projetos';
        link.classList.toggle('is-active', isProj);
        if (isProj) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    } else if ('IntersectionObserver' in window) {
      const sectionIds = navSectionLinks.map((l) => l.getAttribute('data-nav-section')).filter(Boolean);
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      if (sections.length > 0) {
        const visibleRatios = new Map();
        const setActive = (activeId) => {
          navSectionLinks.forEach((link) => {
            const match = link.getAttribute('data-nav-section') === activeId;
            link.classList.toggle('is-active', match);
            if (match) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        };
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
            });
            let bestId = '';
            let bestRatio = 0;
            for (const [id, ratio] of visibleRatios.entries()) {
              if (ratio > bestRatio) {
                bestRatio = ratio;
                bestId = id;
              }
            }
            if (bestId) setActive(bestId);
          },
          { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] }
        );
        sections.forEach((sec) => observer.observe(sec));
      }
    }
  }

  // Preserva links legados /#estudo-<projeto>
  const legacyId = location.hash.slice(8);
  if (
    location.hash.startsWith('#estudo-') &&
    projectIds.includes(legacyId) &&
    /^(\/|\/index\.html)$/.test(location.pathname)
  ) {
    location.replace('/projetos/' + legacyId + '/');
  }
}
// 02-filters.js: Busca, filtros combinaveis, persistencia de filtros e evidencias praticas de competencias.
const FILTER_STORAGE_KEY = 'portfolio_active_filters_v1';

function initProjectFilters() {
  const isEn = document.documentElement.lang === 'en';
  const langKey = isEn ? 'en' : 'pt';
  const projectsSection = document.querySelector('#projetos');
  const searchInput = document.querySelector('#project-search');
  const resultsCount = document.querySelector('#results-count');
  const activeTechPill = document.querySelector('#active-tech-pill');
  const clearButtons = Array.from(document.querySelectorAll('[data-clear-filters]'));
  const emptyState = document.querySelector('#empty-projects');
  const evidencePanel = document.querySelector('#skill-evidence-panel');

  // Nas paginas de estudo de caso, atualiza links de retorno para preservar filtros ativos.
  if (!projectsSection || !searchInput || !resultsCount) {
    try {
      const savedRaw = sessionStorage.getItem(FILTER_STORAGE_KEY);
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        if (saved && saved.lang === langKey && saved.queryString) {
          document.querySelectorAll('[data-back-projects]').forEach((link) => {
            const base = isEn ? '/en/' : '/';
            link.setAttribute('href', `${base}?${saved.queryString}#projetos`);
          });
        }
      }
    } catch {
      // sessionStorage pode estar indisponivel em navegacao privada restrita.
    }
    return;
  }

  const grids = Array.from(projectsSection.querySelectorAll(':scope > .grid'));
  const tiles = Array.from(projectsSection.querySelectorAll('.tile'));
  const categoryButtons = Array.from(projectsSection.querySelectorAll('[data-filter-category]'));
  const availabilityButtons = Array.from(projectsSection.querySelectorAll('[data-filter-availability]'));
  const skillButtons = Array.from(document.querySelectorAll('#tecnologias .skill-tag[data-tech]'));

  let cachedTileMeta = null;
  const getTileMeta = () => {
    if (cachedTileMeta) return cachedTileMeta;
    cachedTileMeta = tiles.map((tile) => {
      const links = Array.from(tile.querySelectorAll('.tilelinks a[href]')).map(
        (a) => a.getAttribute('href') || ''
      );
      const hasRepo = links.some((h) => h.includes('github.com/oenzoalmeida/'));
      const hasDemo = links.some((h) => /^https?:\/\//.test(h) && !h.includes('github.com/oenzoalmeida/'));
      const isPrivate = !hasRepo;
      const rawTags = [
        ...Array.from(tile.querySelectorAll('.tags span')).map((el) => el.textContent || ''),
        ...String(tile.dataset.techs || '')
          .split('|')
          .filter(Boolean)
      ];
      const tags = Array.from(new Set(rawTags.map((t) => normalizeText(t))));
      const titleText = (tile.querySelector('h3')?.textContent || '').trim();
      const taglineText = (tile.querySelector('.tagline')?.textContent || '').trim();
      const descText = (tile.querySelector('p')?.textContent || '').trim();
      const caseHref = tile.querySelector('.project-cover-link')?.getAttribute('href') || '#projetos';
      return {
        el: tile,
        titleText,
        taglineText,
        descText,
        caseHref,
        category: normalizeText(tile.dataset.category || ''),
        hasRepo,
        hasDemo,
        isPrivate,
        tags,
        haystack: [
          normalizeText(titleText),
          normalizeText(taglineText),
          normalizeText(descText),
          tags.join(' ')
        ].join(' ')
      };
    });
    return cachedTileMeta;
  };

  const state = createInitialFilterState();
  const initialFromUrl = parseFilterParams(location.search);
  Object.assign(state, initialFromUrl);

  const setPressed = (buttons, attr, activeValue) => {
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute(attr) === activeValue));
    });
  };

  const syncUrlAndStorage = () => {
    const qs = serializeFilterParams(state);
    try {
      if (qs) {
        sessionStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify({ lang: langKey, queryString: qs }));
      } else {
        sessionStorage.removeItem(FILTER_STORAGE_KEY);
      }
    } catch {
      // Ignora erro de armazenamento em modo privado.
    }

    const hash = location.hash || '';
    const nextUrl = qs ? `${location.pathname}?${qs}${hash}` : `${location.pathname}${hash}`;
    const currentUrl = `${location.pathname}${location.search}${location.hash}`;
    if (nextUrl !== currentUrl && history.replaceState) {
      history.replaceState(null, '', nextUrl);
    }
  };

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const renderSkillEvidence = () => {
    if (!evidencePanel) return;
    const techNorm = normalizeText(state.tech);
    if (!techNorm) {
      evidencePanel.hidden = true;
      evidencePanel.textContent = '';
      return;
    }
    const matched = getTileMeta().filter(
      (item) => item.tags.includes(techNorm) || item.haystack.includes(techNorm)
    );
    const heading = isEn
      ? `Practical evidence with ${state.tech} (${matched.length})`
      : `Evidências práticas com ${state.tech} (${matched.length})`;
    const listItems = matched
      .map(
        (item) =>
          `<li><a href="${escapeHtml(item.caseHref)}"><strong>${escapeHtml(item.titleText)}</strong><span>${escapeHtml(item.taglineText)}: ${escapeHtml(item.descText)}</span></a></li>`
      )
      .join('');
    evidencePanel.innerHTML =
      `<div class="skill-evidence-head"><h3>${escapeHtml(heading)}</h3>` +
      `<button type="button" class="btn-clear" data-clear-tech>${isEn ? 'Clear technology' : 'Limpar tecnologia'}</button></div>` +
      `<ul class="skill-evidence-list">${listItems}</ul>`;
    evidencePanel.hidden = false;
    const clearTechBtn = evidencePanel.querySelector('[data-clear-tech]');
    if (clearTechBtn) {
      clearTechBtn.addEventListener('click', () => {
        state.tech = '';
        applyFilters(true);
      });
    }
  };

  const applyFilters = (sync = true) => {
    const tileMeta = getTileMeta();
    const techNorm = normalizeText(state.tech);
    let visible = 0;

    tileMeta.forEach((item) => {
      const show = matchesProject(item, state);
      item.el.hidden = !show;
      if (show) visible += 1;
    });

    grids.forEach((grid) => {
      const hasVisible = Array.from(grid.querySelectorAll('.tile')).some((t) => !t.hidden);
      grid.hidden = !hasVisible;
      const prev = grid.previousElementSibling;
      if (prev && prev.classList.contains('group-title')) {
        prev.hidden = !hasVisible;
      }
    });

    const total = tileMeta.length;
    resultsCount.innerHTML = isEn
      ? `Showing <strong>${visible}</strong> of <strong>${total}</strong> projects`
      : `Exibindo <strong>${visible}</strong> de <strong>${total}</strong> projetos`;

    if (activeTechPill) {
      if (state.tech) {
        activeTechPill.textContent = (isEn ? 'Tech: ' : 'Tecnologia: ') + state.tech;
        activeTechPill.hidden = false;
      } else {
        activeTechPill.textContent = '';
        activeTechPill.hidden = true;
      }
    }

    const active = hasActiveFilters(state);
    clearButtons.forEach((btn) => {
      if (btn.id === 'clear-filters') btn.hidden = !active;
    });
    if (emptyState) emptyState.hidden = visible > 0;

    skillButtons.forEach((btn) => {
      btn.setAttribute(
        'aria-pressed',
        String(normalizeText(btn.dataset.tech) === techNorm && Boolean(techNorm))
      );
    });

    renderSkillEvidence();
    if (sync) syncUrlAndStorage();
  };

  const resetFilters = () => {
    Object.assign(state, createInitialFilterState());
    searchInput.value = '';
    setPressed(categoryButtons, 'data-filter-category', 'all');
    setPressed(availabilityButtons, 'data-filter-availability', 'all');
    applyFilters(true);
  };

  // Sincroniza controles com parametros iniciais da URL
  if (state.query) searchInput.value = state.query;
  setPressed(categoryButtons, 'data-filter-category', state.category);
  setPressed(availabilityButtons, 'data-filter-availability', state.availability);

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    applyFilters(true);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchInput.value) {
      searchInput.value = '';
      state.query = '';
      applyFilters(true);
    }
  });

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-filter-category') || 'all';
      setPressed(categoryButtons, 'data-filter-category', state.category);
      applyFilters(true);
    });
  });

  availabilityButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.availability = btn.getAttribute('data-filter-availability') || 'all';
      setPressed(availabilityButtons, 'data-filter-availability', state.availability);
      applyFilters(true);
    });
  });

  clearButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      resetFilters();
      searchInput.focus();
    });
  });

  skillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.tech || '';
      state.tech = normalizeText(state.tech) === normalizeText(chosen) ? '' : chosen;
      applyFilters(true);
      projectsSection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'
      });
    });
  });

  // Permite que a Command Palette aplique filtro de tecnologia diretamente na home
  window.__applyPortfolioTechFilter = (tech) => {
    state.tech = tech || '';
    applyFilters(true);
    projectsSection.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'
    });
  };

  // Evita mutacao e reflow no carregamento inicial quando nao ha filtros ativos na URL
  if (hasActiveFilters(state)) {
    applyFilters(false);
  }
}
// 03-command-palette.js: Busca global (Command Palette) acessivel por botao e Ctrl+K / Cmd+K.
function initCommandPalette() {
  const isEn = document.documentElement.lang === 'en';
  const langKey = isEn ? 'en' : 'pt';
  const triggers = Array.from(document.querySelectorAll('#cmdk-trigger, [data-open-cmdk]'));
  if (triggers.length === 0) return;

  let indexCache = null;
  let indexUnavailable = false;
  let dialogEl = null;
  let inputEl = null;
  let listEl = null;
  let statusEl = null;
  let lastFocus = null;
  let activeIndex = 0;
  let currentResults = [];

  const copy = isEn
    ? {
        title: 'Global search',
        placeholder: 'Search projects, technologies, experience or sections...',
        close: 'Close',
        empty: 'No matching results found.',
        hint: 'Use ↑↓ to navigate, Enter to open and Esc to close.',
        loading: 'Loading search index...',
        unavailable: 'Search is unavailable right now. Check your connection and try again.'
      }
    : {
        title: 'Busca global',
        placeholder: 'Buscar projetos, tecnologias, experiência ou seções...',
        close: 'Fechar',
        empty: 'Nenhum resultado encontrado para o termo informado.',
        hint: 'Use ↑↓ para navegar, Enter para abrir e Esc para fechar.',
        loading: 'Carregando índice de busca...',
        unavailable: 'Busca indisponível no momento. Verifique sua conexão e tente novamente.'
      };

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const ensureDialog = () => {
    if (dialogEl) return dialogEl;
    const wrapper = document.createElement('div');
    wrapper.id = 'cmdk-dialog';
    wrapper.className = 'overlay-backdrop cmdk-backdrop';
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-modal', 'true');
    wrapper.setAttribute('aria-labelledby', 'cmdk-title');
    wrapper.hidden = true;
    wrapper.innerHTML =
      '<div class="cmdk-panel">' +
      '<div class="cmdk-header">' +
      `<h2 id="cmdk-title" class="visually-hidden">${escapeHtml(copy.title)}</h2>` +
      '<svg class="icon-search" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="2"/><path d="M13.5 13.5L17.5 17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      `<input id="cmdk-input" class="cmdk-input" type="text" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="cmdk-results" placeholder="${escapeHtml(copy.placeholder)}" autocomplete="off"/>` +
      `<button type="button" class="overlay-close" data-cmdk-close aria-label="${escapeHtml(copy.close)}">×</button>` +
      '</div>' +
      '<div id="cmdk-status" class="visually-hidden" aria-live="polite"></div>' +
      '<ul id="cmdk-results" class="cmdk-results" role="listbox"></ul>' +
      `<div class="cmdk-footer"><span>${escapeHtml(copy.hint)}</span><kbd>Esc</kbd></div>` +
      '</div>';

    document.body.appendChild(wrapper);
    dialogEl = wrapper;
    inputEl = wrapper.querySelector('#cmdk-input');
    listEl = wrapper.querySelector('#cmdk-results');
    statusEl = wrapper.querySelector('#cmdk-status');

    wrapper.addEventListener('click', (e) => {
      if (e.target === wrapper || e.target.closest('[data-cmdk-close]')) {
        closePalette();
      }
    });

    inputEl.addEventListener('input', () => {
      activeIndex = 0;
      renderResults(inputEl.value);
    });

    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentResults.length > 0) {
          activeIndex = (activeIndex + 1) % currentResults.length;
          updateActiveOption();
        }
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentResults.length > 0) {
          activeIndex = (activeIndex - 1 + currentResults.length) % currentResults.length;
          updateActiveOption();
        }
        return;
      }
      if (e.key === 'Home') {
        if (currentResults.length > 0) {
          e.preventDefault();
          activeIndex = 0;
          updateActiveOption();
        }
        return;
      }
      if (e.key === 'End') {
        if (currentResults.length > 0) {
          e.preventDefault();
          activeIndex = currentResults.length - 1;
          updateActiveOption();
        }
        return;
      }
      // Enter durante composicao (acentos via IME) confirma o texto, nao o resultado ativo.
      if (e.key === 'Enter' && !e.isComposing && currentResults[activeIndex]) {
        e.preventDefault();
        activateResult(currentResults[activeIndex]);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(
          wrapper.querySelectorAll('input, button, a[href], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.hidden && el.offsetParent !== null);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });

    return dialogEl;
  };

  const loadIndex = async () => {
    if (indexCache) return indexCache;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch('/assets/search-index.json');
        if (response.ok) {
          const data = await response.json();
          indexCache = data[langKey] || data.pt || [];
          return indexCache;
        }
      } catch {
        // Rede instavel: tenta uma segunda vez antes de usar o fallback local.
      }
    }
    const domFallback = Array.from(document.querySelectorAll('#projetos .tile')).map((tile) => ({
      id: tile.id,
      type: 'project',
      group: isEn ? 'Case studies' : 'Estudos de caso',
      title: tile.querySelector('h3')?.textContent?.trim() || tile.id,
      subtitle: tile.querySelector('.tagline')?.textContent?.trim() || '',
      meta: Array.from(tile.querySelectorAll('.tags span'))
        .map((s) => s.textContent)
        .join(' · '),
      href: tile.querySelector('.project-cover-link')?.getAttribute('href') || '/',
      keywords: tile.textContent || ''
    }));
    // Fora da pagina inicial o fallback e vazio: nao o guarda em cache, para tentar de novo na proxima abertura.
    if (domFallback.length > 0) indexCache = domFallback;
    else indexUnavailable = true;
    return domFallback;
  };

  const updateActiveOption = () => {
    const options = Array.from(listEl.querySelectorAll('[role="option"]'));
    options.forEach((opt, idx) => {
      const selected = idx === activeIndex;
      opt.setAttribute('aria-selected', String(selected));
      opt.classList.toggle('is-active', selected);
      if (selected) {
        inputEl.setAttribute('aria-activedescendant', opt.id);
        opt.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  const activateResult = (entry) => {
    closePalette(false);
    if (entry.type === 'tech' && entry.tech && typeof window.__applyPortfolioTechFilter === 'function') {
      window.__applyPortfolioTechFilter(entry.tech);
      return;
    }
    location.href = entry.href;
  };

  const renderResults = (query) => {
    // Enquanto o indice nao chega, manter a mensagem de carregamento (e nao "nenhum resultado").
    if (!indexCache) {
      const message = indexUnavailable ? copy.unavailable : copy.loading;
      listEl.innerHTML = `<li class="cmdk-empty">${escapeHtml(message)}</li>`;
      inputEl.removeAttribute('aria-activedescendant');
      statusEl.textContent = message;
      return;
    }
    const entries = indexCache;
    currentResults = searchEntries(entries, query, 12);
    if (currentResults.length === 0) {
      listEl.innerHTML = `<li class="cmdk-empty">${escapeHtml(copy.empty)}</li>`;
      inputEl.removeAttribute('aria-activedescendant');
      statusEl.textContent = copy.empty;
      return;
    }

    let lastGroup = '';
    const html = [];
    currentResults.forEach((entry, idx) => {
      if (entry.group !== lastGroup) {
        lastGroup = entry.group;
        html.push(`<li class="cmdk-group" role="presentation">${escapeHtml(entry.group)}</li>`);
      }
      const optId = `cmdk-opt-${idx}`;
      html.push(
        `<li id="${optId}" class="cmdk-item${idx === activeIndex ? ' is-active' : ''}" role="option" aria-selected="${idx === activeIndex ? 'true' : 'false'}" data-cmdk-idx="${idx}">` +
          '<div class="cmdk-item-main">' +
          `<strong>${escapeHtml(entry.title)}</strong>` +
          `<span>${escapeHtml(entry.subtitle)}</span>` +
          '</div>' +
          (entry.meta ? `<span class="cmdk-item-meta">${escapeHtml(entry.meta)}</span>` : '') +
          '</li>'
      );
    });
    listEl.innerHTML = html.join('');
    statusEl.textContent = isEn
      ? `${currentResults.length} results available`
      : `${currentResults.length} resultados disponíveis`;

    listEl.querySelectorAll('[data-cmdk-idx]').forEach((itemEl) => {
      itemEl.addEventListener('click', () => {
        const idx = Number(itemEl.getAttribute('data-cmdk-idx'));
        if (currentResults[idx]) activateResult(currentResults[idx]);
      });
      itemEl.addEventListener('mousemove', () => {
        const idx = Number(itemEl.getAttribute('data-cmdk-idx'));
        if (idx !== activeIndex) {
          activeIndex = idx;
          updateActiveOption();
        }
      });
    });
    updateActiveOption();
  };

  const openPalette = async () => {
    const el = ensureDialog();
    lastFocus = document.activeElement;
    el.hidden = false;
    document.body.classList.add('modal-open');
    inputEl.value = '';
    activeIndex = 0;
    indexUnavailable = false;
    listEl.innerHTML = `<li class="cmdk-empty">${escapeHtml(copy.loading)}</li>`;
    inputEl.focus();
    await loadIndex();
    // Em conexao lenta o visitante pode digitar antes do indice chegar: aplicar o texto atual,
    // em vez de descartar a busca com a lista padrao.
    renderResults(inputEl.value);
  };

  const closePalette = (restoreFocus = true) => {
    if (!dialogEl || dialogEl.hidden) return;
    dialogEl.hidden = true;
    document.body.classList.remove('modal-open');
    if (restoreFocus && lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  triggers.forEach((btn) => btn.addEventListener('click', openPalette));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl && !dialogEl.hidden) closePalette();
      else openPalette();
    }
  });
}
// 04-lightbox.js: Galeria modal acessivel para ampliacao e navegacao das capturas de tela.
function initLightbox() {
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));
  if (triggers.length === 0) return;

  const isEn = document.documentElement.lang === 'en';
  const copy = isEn
    ? {
        title: 'Screenshot viewer',
        close: 'Close gallery',
        prev: 'Previous image',
        next: 'Next image',
        real: 'Real screenshot',
        illustrative: 'Illustrative representation'
      }
    : {
        title: 'Visualizador de capturas',
        close: 'Fechar galeria',
        prev: 'Imagem anterior',
        next: 'Próxima imagem',
        real: 'Captura real',
        illustrative: 'Representação ilustrativa'
      };

  const items = triggers.map((btn) => ({
    btn,
    src: btn.getAttribute('data-lightbox-src') || '',
    webp: btn.getAttribute('data-lightbox-webp') || '',
    alt: btn.getAttribute('data-lightbox-alt') || '',
    caption: btn.getAttribute('data-lightbox-caption') || '',
    kind: btn.getAttribute('data-lightbox-kind') || 'real'
  }));

  let dialogEl = null;
  let imgEl = null;
  let captionEl = null;
  let badgeEl = null;
  let counterEl = null;
  let prevBtn = null;
  let nextBtn = null;
  let closeBtn = null;
  let currentIndex = 0;
  let lastTrigger = null;
  let touchStartX = null;

  let webpSupport = null;

  // Deteccao sincrona de suporte a WebP (canvas), avaliada uma unica vez.
  const supportsWebP = () => {
    if (webpSupport === null) {
      webpSupport = document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp');
    }
    return webpSupport;
  };

  const ensureDialog = () => {
    if (dialogEl) return dialogEl;
    const el = document.createElement('div');
    el.id = 'lightbox-dialog';
    el.className = 'overlay-backdrop lightbox-backdrop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', copy.title);
    el.hidden = true;
    el.innerHTML =
      '<div class="lightbox-panel">' +
      '<div class="lightbox-toolbar">' +
      '<div class="lightbox-meta"><span class="lightbox-badge" data-lb-badge></span><span class="lightbox-counter" data-lb-counter></span></div>' +
      `<button type="button" class="overlay-close" data-lb-close aria-label="${copy.close}">×</button>` +
      '</div>' +
      '<div class="lightbox-stage">' +
      `<button type="button" class="lightbox-nav lightbox-prev" data-lb-prev aria-label="${copy.prev}">‹</button>` +
      '<img class="lightbox-img" data-lb-img alt=""/>' +
      `<button type="button" class="lightbox-nav lightbox-next" data-lb-next aria-label="${copy.next}">›</button>` +
      '</div>' +
      '<p class="lightbox-caption" data-lb-caption></p>' +
      '</div>';

    document.body.appendChild(el);
    dialogEl = el;
    imgEl = el.querySelector('[data-lb-img]');
    captionEl = el.querySelector('[data-lb-caption]');
    badgeEl = el.querySelector('[data-lb-badge]');
    counterEl = el.querySelector('[data-lb-counter]');
    prevBtn = el.querySelector('[data-lb-prev]');
    nextBtn = el.querySelector('[data-lb-next]');
    closeBtn = el.querySelector('[data-lb-close]');

    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-lb-close]')) closeLightbox();
    });
    prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

    el.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX ?? null;
      },
      { passive: true }
    );
    el.addEventListener(
      'touchend',
      (e) => {
        if (touchStartX === null || items.length < 2) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 45) showSlide(currentIndex + (dx < 0 ? 1 : -1));
      },
      { passive: true }
    );

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        showSlide(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        showSlide(currentIndex + 1);
      } else if (e.key === 'Tab') {
        const focusables = [closeBtn, prevBtn, nextBtn].filter((b) => b && !b.hidden);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });

    return el;
  };

  const showSlide = (idx) => {
    currentIndex = (idx + items.length) % items.length;
    const item = items[currentIndex];
    // Quando o navegador aceita WebP, a versao ampliada usa a variante leve em vez do PNG original.
    imgEl.src = item.webp && supportsWebP() ? item.webp : item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.caption || item.alt;
    badgeEl.textContent = item.kind === 'illustrative' ? copy.illustrative : copy.real;
    badgeEl.classList.toggle('is-illustrative', item.kind === 'illustrative');
    counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
    const multi = items.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
  };

  const openLightbox = (idx, triggerBtn) => {
    const el = ensureDialog();
    lastTrigger = triggerBtn;
    showSlide(idx);
    el.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!dialogEl || dialogEl.hidden) return;
    dialogEl.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  triggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openLightbox(idx, btn));
  });
}
// 05-effects.js: Efeitos visuais nativos (#221) sem dependencias externas.
// Cursor apenas em ponteiro fino; movimento desligado quando prefers-reduced-motion: reduce.
function initVisualEffects() {
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)');
  const calm = window.matchMedia('(prefers-reduced-motion:reduce)');
  let raf = 0;
  let last = null;
  const REACH = 70;
  const magnets = Array.from(document.querySelectorAll('.hero .btn.main,.contact .btn.main'));

  const reset = (btn) => {
    btn.style.removeProperty('--tx');
    btn.style.removeProperty('--ty');
  };

  const apply = () => {
    raf = 0;
    const e = last;
    if (!e) return;
    const target = e.target && e.target.closest ? e.target : null;
    if (target) {
      const host = target.closest('.tile,.skill,.contact');
      if (host) {
        const rect = host.getBoundingClientRect();
        host.style.setProperty('--mx', e.clientX - rect.left + 'px');
        host.style.setProperty('--my', e.clientY - rect.top + 'px');
      }
      const cover = target.closest('.project-cover-link');
      if (cover && !calm.matches) {
        const rect = cover.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const media = cover.querySelector('.uniform-cover-media');
        if (media) {
          media.style.setProperty('--ry', (px * 10).toFixed(2) + 'deg');
          media.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg');
        }
      }
    }

    magnets.forEach((btn) => {
      if (calm.matches) {
        reset(btn);
        return;
      }
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const out = Math.hypot(
        Math.max(Math.abs(dx) - rect.width / 2, 0),
        Math.max(Math.abs(dy) - rect.height / 2, 0)
      );
      if (out > REACH) {
        reset(btn);
        return;
      }
      const k = 1 - Math.min(1, Math.max(0, (out - REACH * 0.5) / (REACH * 0.5)));
      btn.style.setProperty('--tx', (dx * 0.1 * k).toFixed(1) + 'px');
      btn.style.setProperty('--ty', (dy * 0.16 * k).toFixed(1) + 'px');
    });
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!fine.matches || e.pointerType === 'touch') return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const target = e.target;
      if (!target || !target.closest || (e.relatedTarget && target.contains(e.relatedTarget))) return;
      const cover = target.closest('.project-cover-link');
      if (cover && !(e.relatedTarget && cover.contains(e.relatedTarget))) {
        const media = cover.querySelector('.uniform-cover-media');
        if (media) {
          media.style.removeProperty('--rx');
          media.style.removeProperty('--ry');
        }
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerleave',
    () => {
      magnets.forEach(reset);
    },
    { passive: true }
  );

  const timeline = document.querySelector('.timeline');
  let tick = 0;
  const trace = () => {
    tick = 0;
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const h = window.innerHeight;
    const p = calm.matches ? 1 : Math.max(0, Math.min(1, (h * 0.65 - rect.top) / rect.height));
    timeline.style.setProperty('--p', p.toFixed(3));
  };

  if (timeline) {
    if (calm.matches) {
      timeline.style.setProperty('--p', '1');
    } else {
      requestAnimationFrame(trace);
    }
    window.addEventListener(
      'scroll',
      () => {
        if (!tick) tick = requestAnimationFrame(trace);
      },
      { passive: true }
    );
    window.addEventListener('resize', trace, { passive: true });
  }
}

  const boot = () => {
    initNavigation(PORTFOLIO_PROJECT_IDS);
    initProjectFilters();
    initCommandPalette();
    initLightbox();
    initVisualEffects();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
