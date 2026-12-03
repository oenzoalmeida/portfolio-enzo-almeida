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
