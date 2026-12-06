(function () {
  'use strict';
  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT = 'ru';
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- helpers ---------- */
  function rng(seed) { // deterministic pseudo-random so the scenery is stable
    var s = seed;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- scenery ---------- */
  function buildStars() {
    var g = document.getElementById('stars'), r = rng(42);
    for (var i = 0; i < 110; i++) {
      var s = el('circle', {
        cx: Math.round(r() * 1440), cy: Math.round(r() * 640),
        r: (0.8 + r() * 1.9).toFixed(1), fill: '#ffffff', 'class': 'twinkle'
      }, g);
      s.style.animationDelay = (r() * 3.2).toFixed(2) + 's';
      s.style.animationDuration = (2.4 + r() * 2.6).toFixed(1) + 's';
    }
  }
  function buildFlowers() {
    var g = document.getElementById('flowers'), r = rng(7);
    var pinks = ['#f9a8c9', '#f48fb1', '#fbc4dc', '#f6b8d4', '#ee7fa8', '#fcd6e6'];
    for (var i = 0; i < 70; i++) {
      var x = Math.round(r() * 1440), y = 700 + Math.round(r() * 180), size = 10 + r() * 16;
      var f = el('g', { 'class': 'sway' }, g);
      f.style.animationDelay = (r() * 4).toFixed(2) + 's';
      el('line', { x1: x, y1: y, x2: x, y2: y + size * 2.6, stroke: '#7fb36b', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, f);
      var col = pinks[Math.floor(r() * pinks.length)];
      for (var p = 0; p < 5; p++) {
        var a = p * 72 * Math.PI / 180;
        el('circle', { cx: (x + Math.cos(a) * size * 0.55).toFixed(1), cy: (y + Math.sin(a) * size * 0.55).toFixed(1), r: (size * 0.42).toFixed(1), fill: col, opacity: .95 }, f);
      }
      el('circle', { cx: x, cy: y, r: (size * 0.26).toFixed(1), fill: '#ffe08a' }, f);
    }
  }
  function buildMeadowDots() {
    var g = document.getElementById('meadowDots'), r = rng(99);
    var cols = ['#ffffff', '#ffe68a', '#d9c2ff', '#ffc4d6'];
    for (var i = 0; i < 60; i++) {
      el('circle', { cx: Math.round(r() * 1440), cy: 700 + Math.round(r() * 190), r: (1.5 + r() * 2.2).toFixed(1), fill: cols[Math.floor(r() * cols.length)] }, g);
    }
  }

  /* ---------- language ---------- */
  function detectLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.indexOf(q) > -1) return q;
    try {
      var s = localStorage.getItem('lang');
      if (SUPPORTED.indexOf(s) > -1) return s;
    } catch (e) { /* storage can be blocked: ignore */ }
    return DEFAULT;
  }

  function fillList(id, items, tpl) {
    var box = document.getElementById(id);
    box.innerHTML = '';
    items.forEach(function (it) {
      var n = document.createElement('article');
      n.className = 'card';
      n.innerHTML = tpl(it);
      box.appendChild(n);
    });
  }

  function render(lang) {
    var t = I18N[lang];
    var root = document.documentElement;
    root.lang = lang;
    root.setAttribute('data-theme', lang);
    document.title = t.page_title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.meta_description);

    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n'); if (t[k] !== undefined) n.textContent = t[k];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) {
      var k = n.getAttribute('data-i18n-aria'); if (t[k] !== undefined) n.setAttribute('aria-label', t[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (n) {
      var k = n.getAttribute('data-i18n-alt'); if (t[k] !== undefined) n.setAttribute('alt', t[k]);
    });

    var card = function (x) { return '<h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p>'; };
    fillList('subjectsList', t.subjects, card);
    fillList('skillsList', t.skills, card);
    fillList('certsList', t.certs, card);
    fillList('projectsList', t.projects, card);

    document.getElementById('photoFallback').textContent = t.initial;

    var mail = document.getElementById('mailLink'), gh = document.getElementById('ghLink');
    mail.hidden = !CONTACT.email; if (CONTACT.email) mail.href = 'mailto:' + CONTACT.email;
    gh.hidden = !CONTACT.github; if (CONTACT.github) gh.href = CONTACT.github;

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem('lang', lang); } catch (e) { }
  }

  /* ---------- init ---------- */
  buildStars(); buildFlowers(); buildMeadowDots();

  var photo = document.getElementById('photo');
  photo.addEventListener('error', function () {
    photo.hidden = true;
    document.getElementById('photoFallback').hidden = false; // graceful fallback if photo.jpg is missing
  });

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      render(l);
      var u = new URL(location.href); u.searchParams.set('lang', l);
      history.replaceState(null, '', u);
    });
  });

  var btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });

  render(detectLang());
})();
