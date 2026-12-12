/* Oak&Stone — menu, header, hero entrance, scroll reveals, the drawn stone wall, services explorer, lightbox, form */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* Hero entrance */
  requestAnimationFrame(function () { requestAnimationFrame(function () { doc.body.classList.add('loaded'); }); });

  /* Header shadow on scroll */
  var header = doc.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mobile menu */
  var btn = doc.getElementById('menu-btn'), menu = doc.getElementById('menu');
  function setMenu(open) {
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
  }
  if (btn) {
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); } });
  }

  /* The stone wall: courses of drawn stones that build as you scroll down the page */
  function rng(seed) { var s = seed % 2147483647 || 1; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function stonePath(x, y, w, h, r) {
    var j = function (n) { return (r() - 0.5) * n; };
    var c = Math.min(7, h / 3);
    var x1 = x + j(2), x2 = x + w + j(2), y1 = y + j(2.5), y2 = y + h + j(1.5);
    return 'M' + (x1 + c) + ' ' + y1 + ' L' + (x2 - c) + ' ' + (y1 + j(2)) + ' Q' + x2 + ' ' + y1 + ' ' + (x2 + j(1)) + ' ' + (y1 + c) +
      ' L' + (x2 + j(2)) + ' ' + (y2 - c) + ' Q' + x2 + ' ' + y2 + ' ' + (x2 - c) + ' ' + y2 + ' L' + (x1 + c) + ' ' + (y2 + j(2)) +
      ' Q' + x1 + ' ' + y2 + ' ' + x1 + ' ' + (y2 - c) + ' L' + (x1 + j(2)) + ' ' + (y1 + c) + ' Q' + x1 + ' ' + y1 + ' ' + (x1 + c) + ' ' + y1 + 'Z';
  }
  function buildWall(svg) {
    var W = Math.max(320, Math.round(svg.parentNode.clientWidth - parseFloat(getComputedStyle(svg.parentNode).paddingLeft) * 2));
    var courses = +svg.getAttribute('data-courses') || 1, r = rng(+svg.getAttribute('data-seed') || 5);
    var small = W < 700, H = small ? 24 : 34, gap = small ? 5 : 7, NS = 'http://www.w3.org/2000/svg';
    var total = courses * (H + gap), out = '', n = 0;
    for (var c = 0; c < courses; c++) {
      var y = total - (c + 1) * (H + gap) + gap, x = (c % 2) ? -(small ? 28 : 46) * r() : 0, ch = H - (c === courses - 1 && courses > 2 ? 4 : 0);
      while (x < W) {
        var w = (small ? 34 : 52) + r() * (small ? 52 : 86);
        if (x + w > W - 20 && x + w < W + 20) w = W - x;
        var d = (c * 260 + Math.max(0, x) / W * 900) | 0;
        out += '<path class="st' + (r() > 0.55 ? ' f' : '') + '" pathLength="1" style="--d:' + d + 'ms" d="' + stonePath(x, y, w, ch, r) + '"/>';
        x += w + gap; n++;
      }
    }
    svg.setAttribute('viewBox', '0 -4 ' + W + ' ' + (total + 6));
    svg.setAttribute('preserveAspectRatio', 'xMinYMax slice');
    svg.innerHTML = out;
  }
  var walls = doc.querySelectorAll('[data-wall]');
  walls.forEach(buildWall);
  var lastW = window.innerWidth;
  window.addEventListener('resize', function () { if (Math.abs(window.innerWidth - lastW) > 120) { lastW = window.innerWidth; walls.forEach(buildWall); } });

  /* Scroll reveals (once) */
  var targets = doc.querySelectorAll('.rv-up, .rv-clip, .draw:not(.amp)');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { (en.target._rv || en.target).classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    /* a clipped element reports no intersection, so watch its parent instead */
    targets.forEach(function (t) { if (t.classList.contains('rv-clip')) { t.parentNode._rv = t; io.observe(t.parentNode); } else io.observe(t); });
  } else { targets.forEach(function (t) { t.classList.add('in'); }); }

  /* Leaf sway only while on screen */
  var sway = doc.querySelector('.sway');
  if (sway && 'IntersectionObserver' in window && !reduce) {
    new IntersectionObserver(function (en) { sway.classList.toggle('run', en[0].isIntersecting); }).observe(sway);
  }

  /* Gentle parallax on the about photo (fine pointers only) */
  var px = doc.querySelector('[data-parallax]');
  if (px && finePointer && !reduce) {
    px.style.transform = 'scale(1.06)';
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        var b = px.parentNode.getBoundingClientRect(), vh = window.innerHeight;
        if (b.bottom > 0 && b.top < vh) { var p = (b.top + b.height / 2 - vh / 2) / vh; px.style.transform = 'translateY(' + (p * -18).toFixed(1) + 'px) scale(1.06)'; }
        tick = false;
      });
    }, { passive: true });
  }

  /* Services explorer: tabs + photo that follows the hovered/focused service */
  var tabs = doc.querySelectorAll('[role="tab"]');
  var photos = doc.querySelectorAll('.svc-photo img');
  function showPhoto(key) { photos.forEach(function (im) { im.classList.toggle('is-on', im.getAttribute('data-key') === key); }); }
  function activate(li) {
    if (!li) return;
    li.parentNode.querySelectorAll('.svc').forEach(function (s) { s.classList.toggle('is-active', s === li); });
    showPhoto(li.getAttribute('data-img'));
  }
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab, panel = doc.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; panel.hidden = !on;
      if (on) {
        var items = panel.querySelectorAll('.svc');
        items.forEach(function (s, i) { s.classList.remove('in'); s.classList.add('rv-up'); s.style.setProperty('--d', (i * 70) + 'ms'); });
        requestAnimationFrame(function () { requestAnimationFrame(function () { items.forEach(function (s) { s.classList.add('in'); }); }); });
        activate(panel.querySelector('.svc'));
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true); }
    });
  });
  doc.querySelectorAll('.svc').forEach(function (li) {
    li.addEventListener('mouseenter', function () { activate(li); });
    li.addEventListener('focus', function () { activate(li); });
    li.addEventListener('click', function () { activate(li); });
  });

  /* Lightbox */
  var lb = doc.getElementById('lb'), lbImg = doc.getElementById('lb-img'), lbCap = doc.getElementById('lb-cap');
  var items = Array.prototype.slice.call(doc.querySelectorAll('#gallery .g-item')), cur = 0, opener = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var it = items[cur], thumb = it.querySelector('img');
    lbImg.src = it.getAttribute('data-full'); lbImg.alt = thumb.alt;
    lbImg.width = thumb.width; lbImg.height = thumb.height;
    lbCap.textContent = it.getAttribute('data-cap') + '  ·  ' + (cur + 1) + ' of ' + items.length;
  }
  function openLb(i) { opener = items[i]; show(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); doc.body.style.overflow = 'hidden'; doc.getElementById('lb-close').focus(); }
  function closeLb() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); doc.body.style.overflow = ''; if (opener) opener.focus(); }
  if (lb) {
    items.forEach(function (it, i) { it.addEventListener('click', function () { openLb(i); }); });
    doc.getElementById('lb-close').addEventListener('click', closeLb);
    doc.getElementById('lb-prev').addEventListener('click', function () { show(cur - 1); });
    doc.getElementById('lb-next').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    doc.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') {
        var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
  }

  /* Quote form: inline validation + sending state */
  var form = doc.getElementById('quote-form');
  if (form) {
    var fields = form.querySelectorAll('input[required], select[required], textarea[required]');
    function check(el) { var ok = el.checkValidity() && el.value.trim() !== ''; el.closest('.field').classList.toggle('invalid', !ok); el.setAttribute('aria-invalid', String(!ok)); return ok; }
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) check(el); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) check(el); });
    });
    form.addEventListener('submit', function (e) {
      var ok = true, first = null;
      fields.forEach(function (el) { if (!check(el)) { ok = false; first = first || el; } });
      if (!ok) { e.preventDefault(); first.focus(); doc.getElementById('form-status').textContent = 'Please check the highlighted fields.'; return; }
      var b = form.querySelector('button[type="submit"]');
      b.classList.add('is-sending'); b.disabled = true; b.querySelector('.lbl').textContent = 'Sending…';
      doc.getElementById('form-status').textContent = '';
    });
  }
})();
