document.addEventListener('DOMContentLoaded', () => {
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

  document.querySelectorAll('[data-year]').forEach((x) => {
    x.textContent = new Date().getFullYear();
  });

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

  // Busca, filtros combináveis e competências clicáveis (somente na página inicial).
  const projectsSection = document.querySelector('#projetos');
  const searchInput = document.querySelector('#project-search');
  const resultsCount = document.querySelector('#results-count');
  const activeTechPill = document.querySelector('#active-tech-pill');
  const clearButtons = Array.from(document.querySelectorAll('[data-clear-filters]'));
  const emptyState = document.querySelector('#empty-projects');
  if (projectsSection && searchInput && resultsCount) {
    const norm = (s) =>
      String(s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

    const grids = Array.from(projectsSection.querySelectorAll(':scope > .grid'));
    const tiles = Array.from(projectsSection.querySelectorAll('.tile'));
    const categoryButtons = Array.from(projectsSection.querySelectorAll('[data-filter-category]'));
    const availabilityButtons = Array.from(projectsSection.querySelectorAll('[data-filter-availability]'));
    const skillButtons = Array.from(document.querySelectorAll('#tecnologias .skill-tag[data-tech]'));

    const tileMeta = tiles.map((tile) => {
      const links = Array.from(tile.querySelectorAll('.tilelinks a[href]')).map((a) => a.getAttribute('href') || '');
      const hasRepo = links.some((h) => h.includes('github.com/oenzoalmeida/'));
      const hasDemo = links.some((h) => /^https?:\/\//.test(h) && !h.includes('github.com/oenzoalmeida/'));
      const isPrivate = !hasRepo;
      const tags = Array.from(tile.querySelectorAll('.tags span')).map((el) => norm(el.textContent));
      const title = norm(tile.querySelector('h3')?.textContent);
      const tagline = norm(tile.querySelector('.tagline')?.textContent);
      const desc = norm(tile.querySelector('p')?.textContent);
      return {
        el: tile,
        category: norm(tile.dataset.category || ''),
        hasRepo,
        hasDemo,
        isPrivate,
        tags,
        haystack: [title, tagline, desc, tags.join(' ')].join(' ')
      };
    });

    const state = {
      query: '',
      category: 'all',
      availability: 'all',
      tech: ''
    };

    const setPressed = (buttons, attr, activeValue) => {
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute(attr) === activeValue));
      });
    };

    const applyFilters = () => {
      const q = norm(state.query);
      const techNorm = norm(state.tech);
      let visible = 0;

      tileMeta.forEach((item) => {
        const matchCategory = state.category === 'all' || item.category === state.category;
        const matchAvailability =
          state.availability === 'all' ||
          (state.availability === 'open-source' && item.hasRepo) ||
          (state.availability === 'demo' && item.hasDemo) ||
          (state.availability === 'private' && item.isPrivate);
        const matchTech = !techNorm || item.tags.includes(techNorm) || item.haystack.includes(techNorm);
        const matchQuery = !q || item.haystack.includes(q);
        const show = matchCategory && matchAvailability && matchTech && matchQuery;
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
        ? 'Showing <strong>' + visible + '</strong> of <strong>' + total + '</strong> projects'
        : 'Exibindo <strong>' + visible + '</strong> de <strong>' + total + '</strong> projetos';

      if (activeTechPill) {
        if (state.tech) {
          activeTechPill.textContent = (isEn ? 'Tech: ' : 'Tecnologia: ') + state.tech;
          activeTechPill.hidden = false;
        } else {
          activeTechPill.textContent = '';
          activeTechPill.hidden = true;
        }
      }

      const hasActive = Boolean(q || state.category !== 'all' || state.availability !== 'all' || state.tech);
      clearButtons.forEach((btn) => {
        if (btn.id === 'clear-filters') btn.hidden = !hasActive;
      });
      if (emptyState) emptyState.hidden = visible > 0;

      skillButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(norm(btn.dataset.tech) === techNorm && Boolean(techNorm)));
      });
    };

    const resetFilters = () => {
      state.query = '';
      state.category = 'all';
      state.availability = 'all';
      state.tech = '';
      searchInput.value = '';
      setPressed(categoryButtons, 'data-filter-category', 'all');
      setPressed(availabilityButtons, 'data-filter-availability', 'all');
      applyFilters();
    };

    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      applyFilters();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        state.query = '';
        applyFilters();
      }
    });

    categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-filter-category') || 'all';
        setPressed(categoryButtons, 'data-filter-category', state.category);
        applyFilters();
      });
    });

    availabilityButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.availability = btn.getAttribute('data-filter-availability') || 'all';
        setPressed(availabilityButtons, 'data-filter-availability', state.availability);
        applyFilters();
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
        state.tech = norm(state.tech) === norm(chosen) ? '' : chosen;
        applyFilters();
        projectsSection.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      });
    });

    applyFilters();
  }
});

// Preserve links shared before the redesign.
const legacyProjects = ['queueflow', 'pratoja', 'conferevision', 'autociclo', 'eventpass', 'pentefino', 'taskflow', 'consumo-energia', 'sistema-estoque', 'calculadora-python', 'mountrack', 'devjourney', 'dona-joana', 'cofre'];
const legacyId = location.hash.slice(8);
if (location.hash.startsWith('#estudo-') && legacyProjects.includes(legacyId) && /^(\/|\/index\.html)$/.test(location.pathname)) {
  location.replace('/projetos/' + legacyId + '/');
}

// #221: efeitos de interface sem dependências. Cursor só com ponteiro fino; sem movimento se o usuário pedir menos movimento.
(function () {
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)'),
    calm = window.matchMedia('(prefers-reduced-motion:reduce)'),
    raf = 0,
    last = null,
    REACH = 70;
  var magnets = Array.prototype.slice.call(document.querySelectorAll('.hero .btn.main,.contact .btn.main'));
  function reset(b) {
    b.style.removeProperty('--tx');
    b.style.removeProperty('--ty');
  }
  function apply() {
    raf = 0;
    var e = last;
    if (!e) return;
    var t = e.target && e.target.closest ? e.target : null;
    if (t) {
      var host = t.closest('.tile,.skill,.contact');
      if (host) {
        var r = host.getBoundingClientRect();
        host.style.setProperty('--mx', e.clientX - r.left + 'px');
        host.style.setProperty('--my', e.clientY - r.top + 'px');
      }
      var cv = t.closest('.project-cover-link');
      if (cv && !calm.matches) {
        var c = cv.getBoundingClientRect(),
          px = (e.clientX - c.left) / c.width - 0.5,
          py = (e.clientY - c.top) / c.height - 0.5,
          m = cv.querySelector('.uniform-cover-media');
        if (m) {
          m.style.setProperty('--ry', (px * 10).toFixed(2) + 'deg');
          m.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg');
        }
      }
    }
    magnets.forEach(function (b) {
      if (calm.matches) {
        reset(b);
        return;
      }
      var q = b.getBoundingClientRect(),
        dx = e.clientX - (q.left + q.width / 2),
        dy = e.clientY - (q.top + q.height / 2),
        out = Math.hypot(Math.max(Math.abs(dx) - q.width / 2, 0), Math.max(Math.abs(dy) - q.height / 2, 0));
      if (out > REACH) {
        reset(b);
        return;
      }
      var k = 1 - Math.min(1, Math.max(0, (out - REACH * 0.5) / (REACH * 0.5)));
      b.style.setProperty('--tx', (dx * 0.1 * k).toFixed(1) + 'px');
      b.style.setProperty('--ty', (dy * 0.16 * k).toFixed(1) + 'px');
    });
  }
  document.addEventListener(
    'pointermove',
    function (e) {
      if (!fine.matches || e.pointerType === 'touch') return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    },
    { passive: true }
  );
  document.addEventListener(
    'pointerout',
    function (e) {
      var t = e.target;
      if (!t || !t.closest || (e.relatedTarget && t.contains(e.relatedTarget))) return;
      var m = t.closest('.project-cover-link');
      if (m && !(e.relatedTarget && m.contains(e.relatedTarget))) {
        var x = m.querySelector('.uniform-cover-media');
        if (x) {
          x.style.removeProperty('--rx');
          x.style.removeProperty('--ry');
        }
      }
    },
    { passive: true }
  );
  document.addEventListener(
    'pointerleave',
    function () {
      magnets.forEach(reset);
    },
    { passive: true }
  );
  var tl = document.querySelector('.timeline'),
    tick = 0;
  function trace() {
    tick = 0;
    if (!tl) return;
    var r = tl.getBoundingClientRect(),
      h = window.innerHeight,
      p = calm.matches ? 1 : Math.max(0, Math.min(1, (h * 0.65 - r.top) / r.height));
    tl.style.setProperty('--p', p.toFixed(3));
  }
  if (tl) {
    trace();
    window.addEventListener(
      'scroll',
      function () {
        if (!tick) tick = requestAnimationFrame(trace);
      },
      { passive: true }
    );
    window.addEventListener('resize', trace, { passive: true });
  }
})();
