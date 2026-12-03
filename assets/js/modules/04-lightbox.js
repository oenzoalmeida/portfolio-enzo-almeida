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
