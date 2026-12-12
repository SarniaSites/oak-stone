/* Oak&Stone: menu, header, hero entrance, services tabs, drawings, gallery lightbox, form */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* Header shadow + active nav */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('header-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav-link');
  if ('IntersectionObserver' in window && navLinks.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }

  /* Mobile menu */
  const btn = $('[data-menu-btn]');
  const menu = $('[data-menu]');
  const setMenu = (open) => {
    if (!btn || !menu) return;
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('[data-icon-open]', btn).classList.toggle('hidden', open);
    $('[data-icon-close]', btn).classList.toggle('hidden', !open);
  };
  btn && btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu && $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); } });

  /* Hero entrance + slow drift on desktop */
  const hero = $('[data-hero]');
  if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  const photo = $('[data-drift]');
  if (photo && !reduce && window.matchMedia('(min-width: 1024px)').matches && photo.animate) {
    photo.animate([{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 9000, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
  }

  /* Line drawings: measure paths, draw once when seen */
  const prepDrawing = (svg) => {
    $$('.d', svg).forEach((p) => {
      try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2); } catch (_) { /* keep default */ }
    });
  };
  const drawings = $$('svg.draw');
  drawings.forEach(prepDrawing);
  const draw = (svg) => svg.classList.add('is-drawn');
  if (reduce || !('IntersectionObserver' in window)) {
    drawings.forEach(draw);
  } else {
    const dio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { draw(e.target); dio.unobserve(e.target); } });
    }, { threshold: 0.35 });
    drawings.forEach((s) => dio.observe(s));
  }

  /* Scroll reveals for images (once) */
  const reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const rio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => rio.observe(el));
  }

  /* Services tabs (WAI-ARIA tabs pattern) */
  const tabs = $$('[role="tab"]');
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      if (on) {
        panel.hidden = false;
        if (!reduce) {
          panel.classList.add('is-entering');
          requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('is-entering')));
          const svg = $('svg.draw', panel);
          if (svg) { svg.classList.remove('is-drawn'); prepDrawing(svg); void svg.getBoundingClientRect(); requestAnimationFrame(() => draw(svg)); }
        }
      } else {
        panel.hidden = true;
      }
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  /* Lightbox */
  const lb = $('[data-lb]');
  const items = $$('[data-lb-item]');
  if (lb && items.length) {
    const img = $('[data-lb-img]', lb);
    const cap = $('[data-lb-cap]', lb);
    let idx = 0;
    let lastFocus = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const a = items[idx];
      const thumb = $('img', a);
      img.style.opacity = '0';
      img.onload = () => { img.style.opacity = '1'; };
      img.src = a.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = a.dataset.caption || '';
    };
    const open = (i) => {
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      $('[data-lb-close]', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };
    items.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(i); }));
    $('[data-lb-close]', lb).addEventListener('click', close);
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'Tab') {
        const f = $$('button', lb);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* Form: inline validation + sending state */
  const form = $('[data-form]');
  if (form) {
    const fields = $$('[required]', form);
    const check = (f) => {
      const ok = f.checkValidity() && f.value.trim() !== '';
      f.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    };
    fields.forEach((f) => {
      f.addEventListener('blur', () => { if (f.value) check(f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
    });
    form.addEventListener('submit', (e) => {
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      const b = $('[data-submit]', form);
      b.disabled = true;
      b.classList.add('opacity-90');
      $('[data-label]', b).textContent = 'Sending…';
      $('[data-spinner]', b).classList.remove('hidden');
    });
  }
})();
