(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* hero entrance: photo settles, headline lines rise from their masks, line draws, then copy and buttons */
  const startHero = () => requestAnimationFrame(() => root.classList.add('hero-in'));
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 700))]).then(startHero);
  } else startHero();

  /* header: transparent over the hero, solid after it; active section in nav */
  const header = $('.site-header');
  const hero = $('.hero');
  const mbar = $('#mbar');
  const onScroll = () => {
    const past = window.scrollY > (hero ? hero.offsetHeight - 90 : 40);
    header.classList.toggle('is-solid', past || menuOpen);
    if (mbar) mbar.classList.add('is-on');
  };
  let menuOpen = false;
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('nav[aria-label="Main"] .navlink');
  if ('IntersectionObserver' in window) {
    const secIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        navLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'work', 'booking', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) secIO.observe(el); });
  }

  /* mobile menu */
  const menuBtn = $('#menuBtn'), menu = $('#menu');
  const setMenu = open => {
    menuOpen = open;
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    onScroll();
  };
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(!menuOpen));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) { setMenu(false); menuBtn.focus(); } });
  }
  onScroll();

  /* scroll reveals, once */
  const revealEls = $$('[data-reveal], [data-curtain]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target._curtain || e.target;
        el.classList.add('is-in'); io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // a clipped element never reports as visible, so curtains watch their parent
    revealEls.forEach(el => {
      if (el.hasAttribute('data-curtain')) { el.parentElement._curtain = el; io.observe(el.parentElement); }
      else io.observe(el);
    });
  } else revealEls.forEach(el => el.classList.add('is-in'));

  /* the wall: stones are laid course by course as the intro scrolls through the screen */
  const wallWrap = $('#wallWrap');
  const stones = $$('.wall .st');
  if (wallWrap && stones.length) {
    // order: bottom course first, left to right, with a little jitter so it reads as hand-laid
    const order = stones.map((s, i) => ({ s, c: +s.dataset.c, i }))
      .sort((a, b) => a.c - b.c || a.i - b.i);
    const n = order.length;
    order.forEach((o, k) => { o.start = k / n * 0.78; });
    if (reduce) stones.forEach(s => s.style.setProperty('--o', 1));
    else {
      let ticking = false, visible = false;
      const update = () => {
        ticking = false;
        const r = wallWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when the wall's top enters the bottom of the screen, 1 when it is around 40% up
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.62 + r.height * 0.3)));
        order.forEach(o => {
          const v = Math.max(o.v || 0, Math.min(1, Math.max(0, (p - o.start) / 0.14))); o.v = v;
          o.s.style.setProperty('--o', v.toFixed(3));
        });
      };
      const req = () => { if (visible && !ticking) { ticking = true; requestAnimationFrame(update); } };
      new IntersectionObserver(es => { visible = es[0].isIntersecting; req(); }, { rootMargin: '100px 0px' }).observe(wallWrap);
      window.addEventListener('scroll', req, { passive: true });
      window.addEventListener('resize', req);
      update();
    }
  }

  /* services explorer */
  const rows = $$('.svc-row');
  const figs = $$('.svc-panel figure');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const activate = (row, toggle) => {
    const already = row.classList.contains('is-active');
    rows.forEach(r => { r.classList.remove('is-active'); r.querySelector('.svc-btn').setAttribute('aria-expanded', 'false'); });
    if (toggle && already && !desktop.matches) return;
    row.classList.add('is-active');
    row.querySelector('.svc-btn').setAttribute('aria-expanded', 'true');
    figs.forEach(f => f.classList.toggle('is-active', f.dataset.for === row.dataset.svc));
  };
  rows.forEach(row => {
    const btn = row.querySelector('.svc-btn');
    btn.addEventListener('click', () => activate(row, true));
    btn.addEventListener('mouseenter', () => { if (desktop.matches) activate(row); });
    btn.addEventListener('focus', () => { if (desktop.matches) activate(row); });
  });

  /* recent work strip: drag on desktop, arrows, touch scroll on phones */
  const strip = $('#strip');
  if (strip) {
    const prev = $('#stripPrev'), next = $('#stripNext');
    const step = () => Math.max(280, strip.clientWidth * 0.7);
    prev && prev.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    next && next.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    const syncArrows = () => {
      if (!prev) return;
      prev.disabled = strip.scrollLeft < 8;
      next.disabled = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8;
    };
    strip.addEventListener('scroll', syncArrows, { passive: true });
    syncArrows();
    let down = false, sx = 0, sl = 0, moved = false;
    strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 5) { moved = true; strip.classList.add('is-drag'); }
      strip.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => strip.classList.remove('is-drag'), 0); });
    strip.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  }

  /* lightbox */
  const lb = $('#lightbox');
  const links = $$('[data-lb]');
  if (lb && links.length) {
    const img = $('#lbImg'), cap = $('#lbCap');
    let idx = 0, lastFocus = null;
    const show = i => {
      idx = (i + links.length) % links.length;
      const a = links[idx], t = a.querySelector('img');
      img.style.opacity = 0;
      img.onload = () => { img.style.opacity = 1; };
      img.src = a.getAttribute('href');
      img.alt = t.alt;
      cap.textContent = a.dataset.cap + '  ·  ' + (idx + 1) + ' of ' + links.length;
    };
    const open = i => { lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; $('#lbClose').focus(); };
    const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
    links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); open(i); }));
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', () => show(idx - 1));
    $('#lbNext').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb || e.target.parentElement === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'Tab') { // keep focus inside
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let tx = null;
    lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (tx === null) return;
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      tx = null;
    });
  }

  /* quote form: inline validation and a sending state */
  const form = $('#quoteForm');
  if (form) {
    const check = field => {
      const input = field.querySelector('input, textarea, select');
      if (!input || !input.required) return true;
      const ok = input.value.trim() !== '' && (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
      field.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    const fields = $$('.field', form);
    fields.forEach(f => {
      const input = f.querySelector('input, textarea, select');
      input && input.addEventListener('blur', () => { if (input.value) check(f); });
      input && input.addEventListener('input', () => { if (f.classList.contains('is-invalid')) check(f); });
    });
    form.addEventListener('submit', e => {
      const bad = fields.filter(f => !check(f));
      if (bad.length) { e.preventDefault(); bad[0].querySelector('input, textarea').focus(); return; }
      const btn = form.querySelector('button[type="submit"]');
      btn.setAttribute('aria-busy', 'true');
      btn.firstChild.textContent = 'Sending… ';
    });
  }
})();
