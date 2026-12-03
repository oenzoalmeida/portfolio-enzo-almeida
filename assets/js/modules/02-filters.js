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
