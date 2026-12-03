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
