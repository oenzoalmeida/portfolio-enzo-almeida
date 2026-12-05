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

// Indice de secoes: recolhido por padrao em telas estreitas.
(function collapseCaseToc() {
  const toc = document.querySelector('[data-case-toc]');
  if (toc && window.matchMedia('(max-width: 720px)').matches) toc.removeAttribute('open');
})();
