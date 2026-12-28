/* فابريكا — interactions */
(function () {
  var d = document, w = window;

  /* ---- drawer ---- */
  var dr = d.getElementById('dr'), burger = d.getElementById('burger');
  function setDr(open) {
    if (!dr) return;
    dr.classList.toggle('open', open);
    dr.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    d.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { setDr(true); });
  d.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', function () { setDr(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDr(false); });

  /* ---- header shadow ---- */
  var hd = d.getElementById('hd');
  if (hd) w.addEventListener('scroll', function () { hd.classList.toggle('stuck', w.scrollY > 8); }, { passive: true });

  /* ---- reveal ---- */
  var rv = [].slice.call(d.querySelectorAll('.rv'));
  if ('IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  /* ---- counters ---- */
  var cs = [].slice.call(d.querySelectorAll('[data-c]'));
  function runCount(el) {
    var to = +el.getAttribute('data-c'), t0 = 0, dur = 900;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.textContent = v;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (cs.length && 'IntersectionObserver' in w) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); io2.unobserve(e.target); } });
    }, { threshold: 0.6 });
    cs.forEach(function (el) { io2.observe(el); });
  } else { cs.forEach(function (el) { el.textContent = el.getAttribute('data-c'); }); }

  /* ---- hero slider ---- */
  var sl = d.getElementById('sl');
  if (sl) {
    var track = d.getElementById('slT'), slides = [].slice.call(track.children),
        dots = [].slice.call(d.getElementById('slD').children), i = 0, timer;
    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (i * 100) + '%)';
      slides.forEach(function (s, k) { s.classList.toggle('act', k === i); });
      dots.forEach(function (dd, k) { dd.classList.toggle('on', k === i); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 4200); }
    dots.forEach(function (dd, k) { dd.addEventListener('click', function () { go(k); auto(); }); });
    var p = d.getElementById('slP'), n = d.getElementById('slN');
    if (p) p.addEventListener('click', function () { go(i - 1); auto(); });
    if (n) n.addEventListener('click', function () { go(i + 1); auto(); });
    var x0 = null;
    sl.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    sl.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 42) go(i + (dx < 0 ? 1 : -1));
      x0 = null; auto();
    }, { passive: true });
    auto();
  }

  /* ---- accordion ---- */
  d.querySelectorAll('.acc-h').forEach(function (h) {
    h.addEventListener('click', function () {
      var item = h.parentElement, body = item.querySelector('.acc-b'), open = item.classList.contains('open');
      item.parentElement.querySelectorAll('.acc-i.open').forEach(function (o) {
        o.classList.remove('open'); o.querySelector('.acc-b').style.maxHeight = '0px';
      });
      if (!open) { item.classList.add('open'); body.style.maxHeight = body.scrollHeight + 40 + 'px'; }
    });
  });
  d.querySelectorAll('.acc-i.open .acc-b').forEach(function (b) { b.style.maxHeight = b.scrollHeight + 40 + 'px'; });

  /* ---- pdp gallery ---- */
  var gm = d.getElementById('gm');
  if (gm) {
    d.querySelectorAll('.gthumbs button').forEach(function (b) {
      b.addEventListener('click', function () {
        d.querySelectorAll('.gthumbs button').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
        gm.style.opacity = '0';
        setTimeout(function () { gm.src = b.getAttribute('data-src'); gm.style.opacity = '1'; }, 140);
      });
    });
  }

  /* ---- chips (single choice) ---- */
  d.querySelectorAll('.chips').forEach(function (box) {
    if (box.id === 'flt') return;
    box.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        box.querySelectorAll('button').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
      });
    });
  });

  /* ---- shop filter ---- */
  var flt = d.getElementById('flt');
  if (flt) {
    flt.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        flt.querySelectorAll('button').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
        var f = b.getAttribute('data-f');
        d.querySelectorAll('#shopGrid .card').forEach(function (c) {
          var cat = c.querySelector('.sub').textContent.trim();
          var show = (f === 'all' || cat === f);
          c.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- cart qty + totals ---- */
  var cis = [].slice.call(d.querySelectorAll('.ci'));
  function recalc() {
    var sub = 0, cnt = 0;
    cis.forEach(function (c) {
      var pr = +c.getAttribute('data-price'), q = +c.getAttribute('data-qty');
      sub += pr * q; cnt += q;
    });
    var el = d.getElementById('sub'), tot = d.getElementById('tot'), cn = d.getElementById('cnt');
    if (el) el.textContent = sub + ' ج.م';
    if (tot) tot.textContent = sub + ' ج.م';
    if (cn) cn.textContent = cnt;
  }
  cis.forEach(function (c) {
    var span = c.querySelector('.qty span');
    c.querySelectorAll('.qty button').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = Math.max(1, (+span.textContent) + (+b.getAttribute('data-q')));
        span.textContent = v;
        c.setAttribute('data-qty', v);
        recalc();
      });
    });
  });
  if (cis.length) recalc();

  /* ---- sticky buy bar ---- */
  var buy = d.getElementById('buy');
  if (buy) {
    var on = false;
    w.addEventListener('scroll', function () {
      var should = w.scrollY > 260;
      if (should !== on) { on = should; buy.classList.toggle('on', should); }
    }, { passive: true });
  }

  /* ---- order form helper ---- */
  var f = d.getElementById('orderForm');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = f.nm.value.trim() || '—', oc = f.oc.value, dt = f.dt.value.trim() || '—';
      var out = d.getElementById('out');
      out.hidden = false;
      out.textContent = 'الطلب: ' + oc + ' · الاسم: ' + nm + ' · التفاصيل: ' + dt + ' — انسخ الرسالة دي وابعتها على إنستجرام، وبنرد عليك بالسعر.';
      out.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
