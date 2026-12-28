/* فابريكا — interactions + cart */
(function () {
  var d = document, w = window;

  /* ---------- cart core ---------- */
  var KEY = 'fap_cart_v1';
  function readCart() {
    try { var c = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(c) ? c : []; }
    catch (e) { return []; }
  }
  function writeCart(c) {
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    paintCounts();
  }
  function money(n) { return n + ' ج.م'; }
  function count(c) { return c.reduce(function (a, b) { return a + (+b.qty || 0); }, 0); }
  function total(c) { return c.reduce(function (a, b) { return a + (+b.price || 0) * (+b.qty || 0); }, 0); }

  function paintCounts() {
    var n = count(readCart());
    var bs = d.querySelectorAll('.bag b');
    for (var i = 0; i < bs.length; i++) {
      bs[i].textContent = n;
      bs[i].style.display = n ? 'grid' : 'none';
    }
  }

  function toast(msg, href) {
    var t = d.getElementById('toast');
    if (!t) {
      t = d.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      d.body.appendChild(t);
    }
    t.innerHTML = '<span>' + msg + '</span>' + (href ? '<a href="' + href + '">افتح السلة</a>' : '');
    t.classList.add('on');
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }

  function addItem(it) {
    var c = readCart();
    var found = null;
    for (var i = 0; i < c.length; i++) {
      if (c[i].slug === it.slug && c[i].opt === it.opt) { found = c[i]; break; }
    }
    if (found) { found.qty = (+found.qty || 1) + 1; }
    else { c.push({ slug: it.slug, name: it.name, price: +it.price, img: it.img, opt: it.opt || 'كلاسيك', qty: 1 }); }
    writeCart(c);
    toast('اتضاف للسلة: ' + it.name + ' (' + (it.opt || 'كلاسيك') + ')', 'cart.html');
  }

  /* product page: add buttons + option chips */
  var adds = d.querySelectorAll('[data-add]');
  for (var ai = 0; ai < adds.length; ai++) {
    adds[ai].addEventListener('click', function () {
      var on = d.querySelector('.chips button.on');
      addItem({
        slug: this.getAttribute('data-slug'),
        name: this.getAttribute('data-name'),
        price: this.getAttribute('data-price'),
        img: this.getAttribute('data-img'),
        opt: on ? on.getAttribute('data-opt') : 'كلاسيك'
      });
    });
  }

  /* ---------- cart page render ---------- */
  var list = d.getElementById('cartList');
  if (list) {
    renderCart();
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var row = btn.closest('.ci');
      var idx = +row.getAttribute('data-i');
      var c = readCart();
      if (!c[idx]) return;
      if (btn.hasAttribute('data-del')) {
        var nm = c[idx].name;
        c.splice(idx, 1);
        writeCart(c); renderCart();
        toast('اتشال من السلة: ' + nm);
        return;
      }
      if (btn.hasAttribute('data-q')) {
        var delta = +btn.getAttribute('data-q');
        var q = (+c[idx].qty || 1) + delta;
        if (q < 1) { c.splice(idx, 1); writeCart(c); renderCart(); toast('اتشال من السلة'); return; }
        c[idx].qty = q;
        writeCart(c); renderCart();
      }
    });
  }

  function renderCart() {
    var c = readCart();
    var empty = d.getElementById('cartEmpty');
    var sum = d.getElementById('cartSum');
    var act = d.getElementById('cartAct');
    var n = count(c), t = total(c);

    if (!c.length) {
      list.innerHTML = '';
      if (empty) empty.hidden = false;
      if (sum) sum.hidden = true;
      if (act) act.hidden = true;
      paintCounts();
      return;
    }
    if (empty) empty.hidden = true;
    if (sum) sum.hidden = false;
    if (act) act.hidden = false;

    var html = '';
    for (var i = 0; i < c.length; i++) {
      var it = c[i];
      html += '<div class="ci" data-i="' + i + '">' +
        '<a class="ci-img" href="' + it.slug + '.html"><img src="img/' + it.img + '" alt="' + it.name + '"></a>' +
        '<div class="in">' +
          '<div class="ci-h"><h3>' + it.name + '</h3>' +
            '<button class="del" data-del aria-label="حذف">' +
              '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
            '</button></div>' +
          '<small>' + it.opt + '</small>' +
          '<div class="row2">' +
            '<div class="qty"><button data-q="-1" aria-label="أقل">−</button><span>' + it.qty + '</span><button data-q="1" aria-label="أكتر">+</button></div>' +
            '<span class="pr">' + money(it.price * it.qty) + '</span>' +
          '</div>' +
        '</div></div>';
    }
    list.innerHTML = html;

    var cn = d.getElementById('cnt'), tot = d.getElementById('tot');
    if (cn) cn.textContent = n;
    if (tot) tot.textContent = money(t);

    var wa = d.getElementById('waBtn');
    if (wa) {
      var msg = 'استفسار عن معاينة موقع لمتجر فابريكا\n\nالطلب (معاينة):\n';
      for (var k = 0; k < c.length; k++) {
        msg += '• ' + c[k].name + ' (' + c[k].opt + ') × ' + c[k].qty + ' = ' + money(c[k].price * c[k].qty) + '\n';
      }
      msg += 'المجموع: ' + money(t) + '\nالمناسبة: ';
      wa.href = 'https://wa.me/201285877968?text=' + encodeURIComponent(msg);
    }
    paintCounts();
  }
  paintCounts();

  /* ---------- drawer ---------- */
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

  /* ---------- header shadow ---------- */
  var hd = d.getElementById('hd');
  if (hd) w.addEventListener('scroll', function () { hd.classList.toggle('stuck', w.scrollY > 8); }, { passive: true });

  /* ---------- reveal ---------- */
  var rv = [].slice.call(d.querySelectorAll('.rv'));
  if ('IntersectionObserver' in w) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- counters ---------- */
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

  /* ---------- hero slider ---------- */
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
    var p = d.getElementById('slP'), n2 = d.getElementById('slN');
    if (p) p.addEventListener('click', function () { go(i - 1); auto(); });
    if (n2) n2.addEventListener('click', function () { go(i + 1); auto(); });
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

  /* ---------- accordion ---------- */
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

  /* ---------- pdp gallery ---------- */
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

  /* ---------- chips (single choice) ---------- */
  d.querySelectorAll('.chips').forEach(function (box) {
    if (box.id === 'flt') return;
    box.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        box.querySelectorAll('button').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
      });
    });
  });

  /* ---------- shop filter ---------- */
  var flt = d.getElementById('flt');
  if (flt) {
    flt.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        flt.querySelectorAll('button').forEach(function (o) { o.classList.remove('on'); });
        b.classList.add('on');
        var f = b.getAttribute('data-f');
        d.querySelectorAll('#shopGrid .card').forEach(function (c) {
          var cat = c.querySelector('.sub').textContent.trim();
          c.style.display = (f === 'all' || cat === f) ? '' : 'none';
        });
      });
    });
  }

  /* ---------- sticky buy bar ---------- */
  var buy = d.getElementById('buy');
  if (buy) {
    var on = false;
    w.addEventListener('scroll', function () {
      var should = w.scrollY > 260;
      if (should !== on) { on = should; buy.classList.toggle('on', should); }
    }, { passive: true });
  }

  /* ---------- order form helper ---------- */
  var f = d.getElementById('orderForm');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var nm = f.nm.value.trim() || '—', oc = f.oc.value, dt = f.dt.value.trim() || '—';
      var out = d.getElementById('out');
      out.hidden = false;
      out.textContent = 'الطلب: ' + oc + ' · الاسم: ' + nm + ' · التفاصيل: ' + dt + ' — انسخ الرسالة دي وابعتها على واتساب، وبنرد عليك بالسعر.';
      out.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
