/* محرك الأنميشن — مشترك بين المتاجر */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;
  doc.classList.add('js');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function raf(fn) { return window.requestAnimationFrame(fn); }

  /* ---------- 1. ظهور تدريجي مع السكرول + ستاجر ---------- */
  var revealSel = '[data-anim],[data-stagger]>*';
  function markStagger(root) {
    $$('[data-stagger]', root || document).forEach(function (box) {
      var kids = Array.prototype.slice.call(box.children);
      kids.forEach(function (k, i) {
        if (!k.hasAttribute('data-anim')) k.setAttribute('data-anim', box.getAttribute('data-stagger') || 'up');
        k.style.setProperty('--d', (i * (parseInt(box.getAttribute('data-step') || '70', 10))) + 'ms');
      });
    });
  }
  var io = null;
  function observe(el) {
    if (el.classList.contains('in')) return;
    if (reduce || !('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    if (!io) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    io.observe(el);
  }
  function sweep() {
    var vh = window.innerHeight || 800;
    $$('[data-anim]:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh - 40 && r.bottom > -120) el.classList.add('in');
    });
  }
  function scan(root) { markStagger(root); $$(revealSel, root || document).forEach(observe); sweep(); }
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('load', function () { scan(); setTimeout(sweep, 350); });
  setTimeout(sweep, 800);

  /* ---------- 2. الهيدر بيصغر مع السكرول ---------- */
  var hdr = $('.hdr');
  var last = 0;
  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    if (hdr) hdr.classList.toggle('is-shrunk', y > 30);
    doc.classList.toggle('scrolled', y > 10);
    /* parallax */
    $$('[data-parallax]').forEach(function (el) {
      var sp = parseFloat(el.getAttribute('data-parallax') || '0.15');
      var r = el.getBoundingClientRect();
      if (r.bottom > -200 && r.top < (window.innerHeight + 200)) {
        el.style.transform = 'translate3d(0,' + ((r.top * -sp).toFixed(1)) + 'px,0) scale(1.08)';
      }
    });
    last = y;
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    raf(function () { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  /* ---------- 3. عدادات الأرقام ---------- */
  function counters() {
    $$('[data-count]').forEach(function (el) {
      if (el.dataset.done) return;
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var pre = el.getAttribute('data-prefix') || '';
      var r = el.getBoundingClientRect();
      if (r.top > window.innerHeight - 60 || r.bottom < 0) return;
      el.dataset.done = '1';
      if (reduce) { el.textContent = pre + target.toLocaleString('ar-EG') + suffix; return; }
      var t0 = null, dur = 1100;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(target * e).toLocaleString('ar-EG') + suffix;
        if (p < 1) raf(step);
      }
      raf(step);
    });
  }
  window.addEventListener('scroll', counters, { passive: true });
  window.addEventListener('load', counters);
  setTimeout(counters, 900);

  /* ---------- 4. الماركيه ---------- */
  $$('[data-marquee]').forEach(function (m) {
    var track = $('.mq-track', m) || m.firstElementChild;
    if (!track) return;
    var inner = track.innerHTML;
    track.innerHTML = inner + inner + inner;
    m.classList.add('mq-ready');
  });

  /* ---------- 5. سلايدر أفقي بالسحب ---------- */
  $$('[data-rail]').forEach(function (rail) {
    var down = false, sx = 0, sl = 0, moved = 0;
    rail.addEventListener('pointerdown', function (e) {
      down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add('dragging');
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      var d = e.clientX - sx;
      moved = Math.abs(d);
      rail.scrollLeft = sl - d;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      rail.addEventListener(ev, function () { down = false; rail.classList.remove('dragging'); });
    });
    rail.addEventListener('click', function (e) { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
    $$('[data-rail-prev],[data-rail-next]', rail.parentNode || document).forEach(function (b) {
      b.addEventListener('click', function () {
        var step = Math.max(240, rail.clientWidth * 0.8);
        rail.scrollBy({ left: (b.hasAttribute('data-rail-next') ? -step : step), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  });

  /* ---------- 6. كويك فيو ---------- */
  var qv = $('[data-qv]');
  function openQv(btn) {
    if (!qv) return;
    var d = btn.dataset;
    $('[data-qv-img]', qv).src = d.img || '';
    $('[data-qv-cat]', qv).textContent = d.cat || '';
    $('[data-qv-name]', qv).textContent = d.name || '';
    $('[data-qv-blurb]', qv).textContent = d.blurb || '';
    $('[data-qv-price]', qv).textContent = d.price || '';
    var add = $('[data-qv-add]', qv);
    if (add) add.setAttribute('data-add', d.id || '');
    var link = $('[data-qv-link]', qv);
    if (link) link.href = d.href || 'shop.html';
    qv.classList.add('open');
    document.body.classList.add('qv-open');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-quick]') : null;
    if (t) { e.preventDefault(); openQv(t); return; }
    if (e.target.closest && e.target.closest('[data-qv-close]')) {
      qv.classList.remove('open'); document.body.classList.remove('qv-open');
    }
    if (qv && e.target === qv) { qv.classList.remove('open'); document.body.classList.remove('qv-open'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && qv) { qv.classList.remove('open'); document.body.classList.remove('qv-open'); }
  });

  /* ---------- 7. شريط الشراء اللازق في صفحة المنتج ---------- */
  var buy = $('[data-buybar]'), anchor = $('[data-buy-anchor]');
  if (buy && anchor && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { buy.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0); });
    }, { threshold: 0 }).observe(anchor);
  }

  /* ---------- 8. انتقال ناعم بين الصفحات ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a || reduce) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || a.target === '_blank' || href.indexOf('http') === 0 || href.indexOf('mailto') === 0 || href.indexOf('tel') === 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(function () { window.location.href = href; }, 190);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });

  /* ---------- 9. تبويبات ومودالات ولوحة الجوال ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest ? e.target.closest('[data-tab]') : null;
    if (tab) {
      var group = tab.closest('[data-tabs]');
      if (group) {
        $$('[data-tab]', group).forEach(function (b) { b.classList.remove('on'); });
        tab.classList.add('on');
        $$('[data-panel]', group).forEach(function (p) {
          p.classList.toggle('on', p.getAttribute('data-panel') === tab.getAttribute('data-tab'));
        });
      }
    }
  });

  window.ANIM = { scan: scan, counters: counters };
})();
