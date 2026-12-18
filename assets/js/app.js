/* رمزو هدايا — app */
(function () {
  'use strict';
  var D = window.RIMZO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS = { cart: 'rimzo_cart_v1', fav: 'rimzo_fav_v1', admin: 'rimzo_admin_v1', orders: 'rimzo_orders_v1' };
  var money = function (n) { return Number(n || 0).toLocaleString('en-US') + ' ج.م'; };
  var read = function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var page = document.body.getAttribute('data-page') || 'home';

  /* ---------- catalog with admin overrides ---------- */
  function admin() { var a = read(LS.admin, {}); a.products = a.products || {}; a.added = a.added || []; a.cats = a.cats || {}; a.settings = a.settings || {}; return a; }
  function settings() {
    var a = admin();
    return Object.assign({ whatsapp: D.brand.whatsapp, freeShip: D.freeShip, defShip: D.defShip, address: D.brand.address, hours: D.brand.hours, announce: (D.announce || []).join('|') }, a.settings);
  }
  function catalog() {
    var a = admin();
    var cats = D.categories.map(function (c) {
      var o = a.cats[c.id] || {};
      return { id: c.id, name: o.name || c.name, img: c.img, hidden: !!o.hidden };
    });
    var prods = D.products.map(function (p) {
      var o = a.products[p.id] || {};
      return Object.assign({}, p, o);
    });
    a.added.forEach(function (p) { prods.push(p); });
    prods = prods.filter(function (p) { return !p.hidden; });
    return { cats: cats, prods: prods };
  }
  function findP(id) { return catalog().prods.filter(function (p) { return p.id === id; })[0]; }
  function catName(id) { var c = D.categories.filter(function (x) { return x.id === id; })[0]; var o = (admin().cats || {})[id]; return (o && o.name) || (c ? c.name : id); }
  function meta(p) {
    var h = 0; for (var i = 0; i < p.id.length; i++) h += p.id.charCodeAt(i) * (i + 3);
    return { sold: 35 + (h * 13) % 380, rating: (4.6 + ((h % 5) / 10)).toFixed(1) };
  }
  function disc(p) { return p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0; }
  function img(p, kind) { return 'assets/img/' + p.img + '-' + (kind || 'c') + '.webp'; }
  function gallery(p) {
    return [img(p, 'f'), img(p, 'z1'), img(p, 'z2')];
  }

  /* ---------- cart ---------- */
  function cart() { return read(LS.cart, []); }
  function saveCart(c) {
    save(LS.cart, c); paintCount(); paintDrawer();
    if (page === 'cart') renderCartPage();
    if (page === 'checkout') renderSummary();
  }
  function itemPrice(it) { var p = findP(it.pid); if (!p) return 0; return (p.price + (it.d || 0) + (it.wrap ? 50 : 0)) * it.qty; }
  function subtotal() { return cart().reduce(function (s, it) { return s + itemPrice(it); }, 0); }
  function zoneFee(name) {
    var st = settings(), z = D.zones.filter(function (z) { return z.name === name; })[0];
    var fee = z ? z.fee : st.defShip;
    if (subtotal() >= st.freeShip) return 0;
    return fee;
  }
  function addItem(it) {
    var c = cart(), ex = c.filter(function (x) { return x.k === it.k; })[0];
    if (ex) ex.qty += it.qty; else c.push(it);
    saveCart(c); openDrawer(); toast('اتضافت للسلة');
  }
  function paintCount() {
    var n = cart().reduce(function (s, i) { return s + i.qty; }, 0);
    $$('.cart-count, .tab-count').forEach(function (el) { el.textContent = n; el.classList.toggle('hide', n === 0); });
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.firstElementChild.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  /* ---------- cart drawer ---------- */
  function drawerEl() { return $('#drawer'); }
  function openDrawer() { var d = drawerEl(); if (!d) return; d.classList.add('is-open'); document.body.style.overflow = 'hidden'; paintDrawer(); }
  function closeDrawer() { var d = drawerEl(); if (!d) return; d.classList.remove('is-open'); document.body.style.overflow = ''; }
  function paintDrawer() {
    var d = drawerEl(); if (!d) return;
    var body = $('.drawer-body', d), ft = $('.drawer-ft', d), c = cart();
    if (!c.length) {
      body.innerHTML = '<div class="empty"><svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M6 6 5 3H2"/></svg><p>السلة فاضية</p><a class="btn btn--sm mt-2" href="shop.html">اختار هدية</a></div>';
      ft.innerHTML = '';
      return;
    }
    body.innerHTML = c.map(function (it) {
      var p = findP(it.pid); if (!p) return '';
      return '<div class="line-item"><img src="' + img(p) + '" alt="' + esc(p.name) + '" width="64" height="80">' +
        '<div class="li-main"><b>' + esc(p.name) + '</b><small>' + esc(it.opt || p.size) + (it.wrap ? ' · تغليف فاخر' : '') + '</small>' +
        '<div class="li-row"><div class="qty"><button data-q="-1" data-k="' + it.k + '" aria-label="تقليل">−</button><span>' + it.qty + '</span><button data-q="1" data-k="' + it.k + '" aria-label="زيادة">+</button></div>' +
        '<span class="li-price">' + money(itemPrice(it)) + '</span></div></div></div>';
    }).join('');
    var sub = subtotal();
    ft.innerHTML = '<div class="totals"><div><span>المجموع الفرعي</span><b>' + money(sub) + '</b></div>' +
      '<div><span>الشحن</span><span>' + (sub >= settings().freeShip ? 'مجاني' : 'بيتحدد حسب المحافظة') + '</span></div>' +
      '<div class="grand"><span>الإجمالي</span><span>' + money(sub) + '</span></div></div>' +
      '<a class="btn btn--block" href="checkout.html">إتمام الطلب</a>' +
      '<a class="btn btn--ghost btn--block mt-2" href="cart.html">شوف السلة</a>';
  }
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]');
    if (q) {
      var k = q.getAttribute('data-k'), d = +q.getAttribute('data-q'), c = cart();
      var it = c.filter(function (x) { return x.k === k; })[0]; if (!it) return;
      it.qty += d; if (it.qty < 1) c = c.filter(function (x) { return x.k !== k; });
      saveCart(c); e.preventDefault(); return;
    }
    if (e.target.closest('[data-close-drawer]') || e.target.classList.contains('drawer-bd')) closeDrawer();
    if (e.target.closest('[data-close-sheet]') || e.target.classList.contains('sheet-bd')) { var sh = $('#sheet'); if (sh) { sh.classList.remove('is-open'); document.body.style.overflow = ''; } }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); var s = $('#sheet'); if (s) s.classList.remove('is-open'); } });

  /* ---------- product card ---------- */
  function card(p) {
    var m = meta(p), d = disc(p), favs = read(LS.fav, []);
    return '<article class="card">' +
      '<a class="card-media" href="product.html?id=' + p.id + '" aria-label="' + esc(p.name) + '">' +
      '<img src="' + img(p) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="520" height="650">' +
      (d ? '<span class="badge">خصم ' + d + '%</span>' : '') +
      '</a>' +
      '<button class="fav' + (favs.indexOf(p.id) > -1 ? ' is-on' : '') + '" data-fav="' + p.id + '" aria-label="أضف للمفضلة"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.4 12 20 12 20z"/></svg></button>' +
      '<div class="card-body">' +
      '<span class="card-cat">' + esc(catName(p.cat)) + '</span>' +
      '<a class="card-name" href="product.html?id=' + p.id + '">' + esc(p.name) + '</a>' +
      '<span class="card-desc">' + esc(p.desc) + '</span>' +
      '<div class="price"><b>' + money(p.price) + '</b>' + (p.old && p.old > p.price ? '<s>' + money(p.old) + '</s>' : '') + '</div>' +
      '<button class="card-add" data-add="' + p.id + '"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg> أضف للسلة</button>' +
      '</div></article>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) {
      var p = findP(a.getAttribute('data-add')); if (!p) return;
      var opt = p.opts ? p.opts[0] : null;
      addItem({ k: p.id + '|' + (opt ? opt[0] : '') + '||', pid: p.id, opt: opt ? opt[0] : p.size, d: opt ? opt[1] : 0, qty: 1, wrap: false, gift: '' });
      e.preventDefault(); return;
    }
    var f = e.target.closest('[data-fav]');
    if (f) {
      var id = f.getAttribute('data-fav'), favs = read(LS.fav, []);
      var i = favs.indexOf(id); if (i > -1) { favs.splice(i, 1); f.classList.remove('is-on'); toast('اتشالت من المفضلة'); }
      else { favs.push(id); f.classList.add('is-on'); toast('اتضافت للمفضلة'); }
      save(LS.fav, favs); e.preventDefault();
    }
  });

  /* ---------- header ---------- */
  function initHeader() {
    var hdr = $('.hdr');
    if (hdr) {
      var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    var bg = $('[data-menu]'), sheet = $('#sheet');
    if (bg && sheet) bg.addEventListener('click', function () { sheet.classList.add('is-open'); document.body.style.overflow = 'hidden'; });
    if (sheet) $$('[data-close-sheet]', sheet).forEach(function (b) {
      b.addEventListener('click', function () { sheet.classList.remove('is-open'); document.body.style.overflow = ''; });
    });
    var cs = $('[data-open-cart]');
    if (cs) cs.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); });
    paintCount(); paintDrawer();
    $$('form[data-search]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = f.querySelector('input').value.trim();
        location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    });
  }

  /* ---------- home ---------- */
  function renderHome() {
    var st = settings(), c = catalog();
    var bars = $('#barTrack');
    if (bars) {
      var items = String(st.announce || '').split('|').filter(Boolean);
      bars.innerHTML = items.map(function (t) { return '<span><i>✦</i>' + esc(t) + '</span>'; }).join('');
    }
    var cats = $('#homeCats');
    if (cats) cats.innerHTML = c.cats.filter(function (x) { return !x.hidden; }).map(function (x) {
      return '<a class="cat" href="shop.html?cat=' + x.id + '"><img src="assets/img/' + x.img + '-s.webp" alt="' + esc(x.name) + '" loading="lazy" width="600" height="600"><b>' + esc(x.name) + '</b></a>';
    }).join('');
    var best = c.prods.slice().sort(function (a, b) { return meta(b).sold - meta(a).sold; }).slice(0, 8);
    var bestEl = $('#homeBest'); if (bestEl) bestEl.innerHTML = best.map(card).join('');
    var fresh = c.prods.slice(-4).reverse();
    var freshEl = $('#homeFresh'); if (freshEl) freshEl.innerHTML = fresh.map(card).join('');
    var promos = $('#homePromos');
    if (promos) {
      var box = best[0];
      promos.innerHTML =
        '<a class="promo" href="product.html?id=' + box.id + '"><img src="assets/img/' + D.offer.img + '-w.webp" alt="عرض الشهر" loading="lazy"><div class="promo-in"><small>عرض الشهر</small><h3>بوكس الشهر بخصم 15%</h3><p>بوكسات مختارة بتغليف فاخر وكارت إهداء مكتوب بخط اليد.</p><span class="btn btn--sm">شوف العرض</span></div></a>' +
        '<a class="promo promo--pink" href="shop.html?cat=saboo"><img src="assets/img/' + D.nameblock.img + '-w.webp" alt="هدايا بالاسم" loading="lazy"><div class="promo-in"><small>جديد</small><h3>هدايا بالاسم</h3><p>سلاسل ومج وبراويز بالاسم، بتتجهز في 48 ساعة.</p><span class="btn btn--sm btn--light">اتفرج</span></div></a>';
    }
    var revs = $('#homeRevs');
    if (revs) revs.innerHTML = D.reviews.slice(0, 3).map(function (r) {
      var stars = ''; for (var i = 0; i < 5; i++) stars += '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5 4.7 1.3 6.8L12 17.4 5.9 20.6 7.2 13.8l-5-4.7 6.9-.8z"/></svg>';
      return '<div class="rev"><div class="stars">' + stars + '</div><p>' + esc(r.t) + '</p><footer><span class="avatar">' + esc(r.n.charAt(0)) + '</span><div><b>' + esc(r.n) + '</b><span>' + esc(r.c) + '</span></div></footer></div>';
    }).join('');
  }

  /* ---------- shop ---------- */
  var F = { cat: '', occ: '', price: '', q: '', sort: 'best', fav: false };
  function priceBand(p) {
    if (p.price < 300) return 'a';
    if (p.price < 600) return 'b';
    if (p.price < 1000) return 'c';
    return 'd';
  }
  function renderShop() {
    var c = catalog(), favs = read(LS.fav, []);
    var list = c.prods.filter(function (p) {
      if (F.cat && p.cat !== F.cat) return false;
      if (F.occ && (p.tags || []).indexOf(F.occ) < 0) return false;
      if (F.price && priceBand(p) !== F.price) return false;
      if (F.fav && favs.indexOf(p.id) < 0) return false;
      if (F.q) {
        var t = (p.name + ' ' + p.desc + ' ' + catName(p.cat) + ' ' + (p.tags || []).join(' ')).toLowerCase();
        if (t.indexOf(F.q.toLowerCase()) < 0) return false;
      }
      return true;
    });
    if (F.sort === 'best') list.sort(function (a, b) { return meta(b).sold - meta(a).sold; });
    if (F.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
    if (F.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
    if (F.sort === 'new') list.reverse();
    var grid = $('#shopGrid');
    grid.innerHTML = list.length ? list.map(card).join('') :
      '<div class="empty" style="grid-column:1/-1"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><p>مفيش نتايج للفلتر ده</p><button class="btn btn--ghost btn--sm mt-2" data-clear>امسح الفلاتر</button></div>';
    $('#resCount').textContent = list.length + ' منتج';
    var title = F.cat ? catName(F.cat) : (F.q ? 'نتايج البحث: ' + F.q : 'كل المنتجات');
    $('#shopTitle').textContent = title;
    var params = new URLSearchParams();
    if (F.cat) params.set('cat', F.cat); if (F.q) params.set('q', F.q); if (F.occ) params.set('occ', F.occ);
    if (F.price) params.set('price', F.price); if (F.sort !== 'best') params.set('sort', F.sort); if (F.fav) params.set('fav', '1');
    history.replaceState(null, '', 'shop.html' + (params.toString() ? '?' + params.toString() : ''));
  }
  function buildChips() {
    var c = catalog();
    $('#fCats').innerHTML = '<button class="chip' + (!F.cat ? ' is-on' : '') + '" data-fcat="">الكل</button>' +
      c.cats.filter(function (x) { return !x.hidden; }).map(function (x) { return '<button class="chip' + (F.cat === x.id ? ' is-on' : '') + '" data-fcat="' + x.id + '">' + esc(x.name) + '</button>'; }).join('');
    $('#fOcc').innerHTML = '<button class="chip' + (!F.occ ? ' is-on' : '') + '" data-focc="">كل المناسبات</button>' +
      D.occasions.map(function (o) { return '<button class="chip' + (F.occ === o ? ' is-on' : '') + '" data-focc="' + esc(o) + '">' + esc(o) + '</button>'; }).join('');
    var bands = [['', 'أي سعر'], ['a', 'أقل من 300'], ['b', '300 - 600'], ['c', '600 - 1000'], ['d', 'فوق 1000']];
    $('#fPrice').innerHTML = bands.map(function (b) { return '<button class="chip' + (F.price === b[0] ? ' is-on' : '') + '" data-fprice="' + b[0] + '">' + b[1] + '</button>'; }).join('');
    var fb = $('[data-favfilter]');
    if (fb) fb.classList.toggle('btn--olive', F.fav);
  }
  function refreshShop() { buildChips(); renderShop(); }
  function initShop() {
    var p = new URLSearchParams(location.search);
    F.cat = p.get('cat') || ''; F.q = p.get('q') || ''; F.occ = p.get('occ') || '';
    F.price = p.get('price') || ''; F.sort = p.get('sort') || 'best'; F.fav = p.get('fav') === '1';
    buildChips();
    $('#shopSearch').value = F.q;
    $('#shopSort').value = F.sort;
    $('#shopSearch').addEventListener('input', function (e) { F.q = e.target.value.trim(); renderShop(); });
    $('#shopSort').addEventListener('change', function (e) { F.sort = e.target.value; renderShop(); });
    $('#shopGrid').addEventListener('click', function (e) {
      if (e.target.closest('[data-clear]')) { F = { cat: '', occ: '', price: '', q: '', sort: 'best', fav: false }; $('#shopSearch').value = ''; refreshShop(); }
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-fcat]');
      if (a) { F.cat = a.getAttribute('data-fcat'); refreshShop(); return; }
      var o = e.target.closest('[data-focc]');
      if (o) { F.occ = o.getAttribute('data-focc'); refreshShop(); return; }
      var pr = e.target.closest('[data-fprice]');
      if (pr) { F.price = pr.getAttribute('data-fprice'); refreshShop(); return; }
      if (e.target.closest('[data-ftoggle]')) { $('#filters').classList.toggle('is-open'); return; }
      if (e.target.closest('[data-favfilter]')) { F.fav = !F.fav; refreshShop(); }
    });
    renderShop();
  }

  /* ---------- product page ---------- */
  function initProduct() {
    var id = new URLSearchParams(location.search).get('id');
    var p = id ? findP(id) : null;
    var root = $('#pdp');
    if (!p) { root.innerHTML = '<div class="empty"><p>المنتج مش موجود</p><a class="btn btn--sm mt-2" href="shop.html">رجوع للمتجر</a></div>'; return; }
    document.title = p.name + ' | رمزو هدايا';
    var g = gallery(p), m = meta(p), d = disc(p);
    var opts = p.opts || null;
    var tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    root.innerHTML =
      '<div class="gal"><div class="gal-main"><div class="gal-track" id="galTrack">' +
      g.map(function (u, i) { return '<div class="gal-slide"><img src="' + u + '" alt="' + esc(p.name) + ' صورة ' + (i + 1) + '" width="900" height="1125"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"></div>'; }).join('') +
      '</div><button type="button" class="g-arrow g-prev" data-gprev aria-label="الصورة السابقة">›</button>' +
      '<button type="button" class="g-arrow g-next" data-gnext aria-label="الصورة التالية">‹</button>' +
      '<span class="g-count" id="galCount">1 / ' + g.length + '</span></div>' +
      '<div class="gal-thumbs">' + g.map(function (u, i) { return '<button type="button" class="' + (i === 0 ? 'is-on' : '') + '" data-thumb="' + i + '"><img src="' + u + '" alt="' + esc(p.name) + ' صورة ' + (i + 1) + '" loading="lazy" width="220" height="220"></button>'; }).join('') + '</div></div>' +
      '<div class="pdp-info">' +
      '<div class="crumbs"><a href="index.html">الرئيسية</a><span>›</span><a href="shop.html?cat=' + p.cat + '">' + esc(catName(p.cat)) + '</a><span>›</span><span>' + esc(p.name) + '</span></div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pdp-meta"><span>★ ' + m.rating + '</span><span>' + m.sold + ' عملية شراء</span><span>متاح</span></div>' +
      '<div class="pdp-price"><b id="pdpPrice">' + money(p.price) + '</b>' + (d ? '<s>' + money(p.old) + '</s><em>خصم ' + d + '%</em>' : '') + '</div>' +
      '<p class="pdp-desc">' + esc(p.desc) + ' المقاس: ' + esc(p.size) + '.</p>' +
      (opts ? '<div class="opt-group"><b>اختار المقاس</b><div class="opt-pills" id="optPills">' + opts.map(function (o, i) {
        return '<label><input type="radio" name="opt" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(o[0]) + (o[1] ? ' <small>+' + o[1] + '</small>' : '') + '</span></label>';
      }).join('') + '</div></div>' : '') +
      '<div class="giftbox">' +
      '<label class="switch"><input type="checkbox" id="giftOn"><span class="sw"></span> أضف كارت إهداء مجاني</label>' +
      '<div id="giftWrap" class="hide"><textarea id="giftMsg" maxlength="120" placeholder="اكتب رسالتك هنا... (120 حرف)"></textarea><small style="font-size:12px;color:var(--muted)">هنكتبها بخط اليد على الكارت.</small></div>' +
      '<label class="switch"><input type="checkbox" id="wrapOn"><span class="sw"></span> تغليف فاخر + شنطة هدية <span style="color:var(--copper);font-weight:800">+50 ج.م</span></label>' +
      '</div>' +
      '<div class="field"><label for="delivDate">تاريخ التسليم</label><input type="date" id="delivDate" min="' + tomorrow + '" value="' + tomorrow + '"><small>الطلبات اللي بتوصل قبل 4 العصر بتتجهز في نفس اليوم.</small></div>' +
      '<div class="buy-row"><div class="qty"><button id="qMinus" aria-label="تقليل">−</button><span id="qVal">1</span><button id="qPlus" aria-label="زيادة">+</button></div>' +
      '<button class="btn" id="addBtn"><svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M6 6 5 3H2"/></svg> أضف للسلة</button></div>' +
      '<div class="pdp-trust"><span><svg viewBox="0 0 24 24"><path d="M3 7h13v10H3z"/><path d="M16 10h4l1 3v4h-5"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg> توصيل لكل المحافظات</span><span><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.6 8-8 9-4.4-1-8-4-8-9V6z"/></svg> دفع عند الاستلام</span><span><svg viewBox="0 0 24 24"><path d="M4 7h16v11H4z"/><path d="M4 11h16"/></svg> استبدال خلال 3 أيام</span></div>' +
      '<div class="acc"><details open><summary>التفاصيل</summary><div class="acc-body">' + esc(p.desc) + ' المقاس ' + esc(p.size) + '. التغليف بيتضمن شنطة هدية وكارت مكتوب بخط اليد لو طلبت كارت الإهداء.</div></details>' +
      '<details><summary>الشحن والتوصيل</summary><div class="acc-body">التوصيل داخل القاهرة والجيزة من 60 ج.م وبيوصل في 1-2 يوم. باقي المحافظات من 75 لـ 140 ج.م حسب المحافظة. الشحن مجاني للطلبات فوق ' + money(settings().freeShip) + '.</div></details>' +
      '<details><summary>الاستبدال والإرجاع</summary><div class="acc-body">لو الهدية وصلت متضررة أو مش مطابقة، كلّمنا على واتساب خلال 3 أيام وبنستبدلها. الورد الطبيعي والتوزيعات المخصصة مش بترجع بعد التسليم.</div></details></div>' +
      '</div>' +
      '<div class="sticky-buy"><div class="sb-price"><span>السعر</span><b id="sbPrice">' + money(p.price) + '</b></div><button class="btn" id="addBtn2">أضف للسلة</button></div>';

    var qty = 1, optIdx = 0;
    function unit() { return p.price + (opts ? opts[optIdx][1] : 0); }
    function refresh() {
      var t = unit() * qty;
      $('#pdpPrice').textContent = money(unit());
      $('#sbPrice').textContent = money(unit());
      $('#qVal').textContent = qty;
    }
    var gTrack = $('#galTrack'), gSlides = $$('.gal-slide', gTrack), gThumbs = $$('.gal-thumbs button'), gCount = $('#galCount');
    function galIndex() {
      var mid = gTrack.scrollLeft + gTrack.clientWidth / 2, best = 0, bd = 1e9;
      gSlides.forEach(function (sl, k) {
        var c = sl.offsetLeft + sl.offsetWidth / 2, d = Math.abs(c - mid);
        if (d < bd) { bd = d; best = k; }
      });
      return best;
    }
    function galPaint() {
      var k = galIndex();
      gThumbs.forEach(function (b, n) { b.classList.toggle('is-on', n === k); });
      if (gCount) gCount.textContent = (k + 1) + ' / ' + gSlides.length;
    }
    function galGo(k) {
      k = Math.max(0, Math.min(gSlides.length - 1, k));
      gSlides[k].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    gTrack.addEventListener('scroll', function () { clearTimeout(gTrack._t); gTrack._t = setTimeout(galPaint, 60); }, { passive: true });
    gThumbs.forEach(function (b) { b.addEventListener('click', function () { galGo(+b.getAttribute('data-thumb')); }); });
    $$('[data-gprev]').forEach(function (b) { b.addEventListener('click', function () { galGo(galIndex() - 1); }); });
    $$('[data-gnext]').forEach(function (b) { b.addEventListener('click', function () { galGo(galIndex() + 1); }); });
    galPaint();
    if (opts) $$('#optPills input').forEach(function (r) { r.addEventListener('change', function () { optIdx = +r.value; refresh(); }); });
    $('#giftOn').addEventListener('change', function () { $('#giftWrap').classList.toggle('hide', !this.checked); });
    $('#qMinus').addEventListener('click', function () { qty = Math.max(1, qty - 1); refresh(); });
    $('#qPlus').addEventListener('click', function () { qty = Math.min(20, qty + 1); refresh(); });
    function add() {
      var wrap = $('#wrapOn').checked, gift = $('#giftOn').checked ? $('#giftMsg').value.trim() : '';
      var optLabel = opts ? opts[optIdx][0] : p.size;
      addItem({ k: p.id + '|' + optLabel + '|' + (wrap ? 'w' : '') + (gift ? 'g' : ''), pid: p.id, opt: optLabel, d: opts ? opts[optIdx][1] : 0, qty: qty, wrap: wrap, gift: gift, date: $('#delivDate').value });
    }
    $('#addBtn').addEventListener('click', add);
    $('#addBtn2').addEventListener('click', add);
    var rel = catalog().prods.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);
    $('#related').innerHTML = rel.map(card).join('');
    refresh();
  }

  /* ---------- cart page ---------- */
  function renderCartPage() {
    var c = cart(), wrap = $('#cartRows');
    if (!wrap) return;
    if (!c.length) {
      wrap.innerHTML = '<div class="empty"><svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M6 6 5 3H2"/></svg><p>السلة فاضية</p><a class="btn btn--sm mt-2" href="shop.html">اختار هدية</a></div>';
      $('#cartSummary').innerHTML = '';
      return;
    }
    wrap.innerHTML = c.map(function (it) {
      var p = findP(it.pid); if (!p) return '';
      return '<div class="cart-row"><img src="' + img(p) + '" alt="' + esc(p.name) + '" width="84" height="104">' +
        '<div><div class="cr-name">' + esc(p.name) + '</div><div class="cr-opts">' + esc(it.opt || p.size) + (it.wrap ? ' · تغليف فاخر' : '') + (it.gift ? ' · كارت: "' + esc(it.gift) + '"' : '') + '</div>' +
        '<div class="cr-actions"><div class="qty"><button data-q="-1" data-k="' + it.k + '">−</button><span>' + it.qty + '</span><button data-q="1" data-k="' + it.k + '">+</button></div>' +
        '<button class="li-del" data-rm="' + it.k + '">امسح</button></div></div>' +
        '<div class="cr-price">' + money(itemPrice(it)) + '<small>' + money(itemPrice(it) / it.qty) + ' للقطعة</small></div></div>';
    }).join('');
    wrap.querySelectorAll('[data-rm]').forEach(function (b) {
      b.addEventListener('click', function () { saveCart(cart().filter(function (x) { return x.k !== b.getAttribute('data-rm'); })); });
    });
    renderSummary();
  }
  function renderSummary() {
    var box = $('#cartSummary') || $('#coSummary'); if (!box) return;
    var c = cart(); if (!c.length) { box.innerHTML = ''; return; }
    var st = settings(), sub = subtotal();
    var sel = $('#zoneSel') || $('#coZone');
    var zone = sel ? sel.value : '';
    var fee = sub >= st.freeShip ? 0 : (zone ? (D.zones.filter(function (z) { return z.name === zone; })[0] || { fee: st.defShip }).fee : null);
    var total = sub + (fee || 0);
    box.innerHTML = '<h3>ملخص الطلب</h3>' + c.map(function (it) {
      var p = findP(it.pid); if (!p) return '';
      return '<div style="display:flex;justify-content:space-between;gap:10px;font-size:13.5px;padding:5px 0"><span>' + it.qty + ' × ' + esc(p.name) + '</span><b style="white-space:nowrap">' + money(itemPrice(it)) + '</b></div>';
    }).join('') +
      '<div class="totals" style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px">' +
      '<div><span>المجموع الفرعي</span><b>' + money(sub) + '</b></div>' +
      '<div><span>الشحن</span><span>' + (sub >= st.freeShip ? 'مجاني' : (fee === null ? 'اختار المحافظة' : money(fee))) + '</span></div>' +
      '<div class="grand"><span>الإجمالي</span><span>' + money(total) + '</span></div></div>' +
      (sub >= st.freeShip ? '<div class="notice" style="background:rgba(63,122,82,.09);border-color:#CFE3D5;color:#2F6B45">شحنك مجاني لأن طلبك فوق ' + money(st.freeShip) + '.</div>' : '<div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">باقي ' + money(st.freeShip - sub) + ' وتوصلك مجانًا.</div>') +
      (page === 'cart' ? '<a class="btn btn--block" href="checkout.html">إتمام الطلب</a>' : '');
  }

  /* ---------- checkout ---------- */
  function initCheckout() {
    var c = cart();
    if (!c.length) { $('#coMain').innerHTML = '<div class="empty"><p>السلة فاضية، اختار هدية الأول.</p><a class="btn btn--sm mt-2" href="shop.html">المتجر</a></div>'; return; }
    var z = $('#coZone');
    z.innerHTML = '<option value="">اختار المحافظة</option>' + D.zones.map(function (x) { return '<option value="' + esc(x.name) + '">' + esc(x.name) + ' — ' + money(x.fee) + '</option>'; }).join('');
    var t = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    $('#coDate').min = t; $('#coDate').value = t;
    z.addEventListener('change', renderSummary);
    $('#coForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = false;
      ['coSender', 'coSenderPhone', 'coName', 'coPhone', 'coZone', 'coAddr'].forEach(function (id) {
        var el = $('#' + id), f = el.closest('.field'), ok = el.value.trim().length > 0;
        if (id === 'coPhone' || id === 'coSenderPhone') ok = /^01[0-9]{9}$/.test(el.value.replace(/\D/g, ''));
        f.classList.toggle('has-err', !ok); if (!ok) bad = true;
      });
      if (bad) { toast('راجع البيانات الناقصة'); return; }
      var order = {
        id: 'RZ-' + String(Date.now()).slice(-6),
        at: new Date().toISOString(),
        sender: $('#coSender').value.trim(), senderPhone: $('#coSenderPhone').value.trim(),
        name: $('#coName').value.trim(), phone: $('#coPhone').value.trim(),
        zone: z.value, addr: $('#coAddr').value.trim(), date: $('#coDate').value,
        pay: (document.querySelector('input[name=pay]:checked') || {}).value || 'كاش عند الاستلام',
        note: $('#coNote').value.trim(), items: c, subtotal: subtotal(), fee: zoneFee(z.value)
      };
      order.total = order.subtotal + order.fee;
      var orders = read(LS.orders, []); orders.unshift(order); save(LS.orders, orders);
      var msg = waMessage(order);
      $('#coMain').innerHTML = '<div class="ok-card"><div class="tick"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg></div>' +
        '<h2>طلبك جاهز</h2><p>رقم الطلب ' + order.id + '. ابعته على واتساب عشان نأكده ونبدأ التجهيز.</p>' +
        '<div class="wa-preview">' + esc(msg) + '</div>' +
        '<a class="btn btn--block" target="_blank" rel="noopener" href="https://wa.me/' + String(settings().whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg) + '">ابعت الطلب على واتساب</a>' +
        '<a class="btn btn--ghost btn--block mt-2" href="index.html">رجوع للرئيسية</a></div>';
      saveCart([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    renderSummary();
  }
  function waMessage(o) {
    var lines = [];
    lines.push('طلب جديد من رمزو هدايا');
    lines.push('رقم الطلب: ' + o.id);
    lines.push('');
    lines.push('المرسل: ' + o.sender + ' — ' + o.senderPhone);
    lines.push('المستلم: ' + o.name + ' — ' + o.phone);
    lines.push('المحافظة: ' + o.zone);
    lines.push('العنوان: ' + o.addr);
    lines.push('تاريخ التسليم: ' + o.date);
    lines.push('');
    lines.push('الطلب:');
    o.items.forEach(function (it) {
      var p = findP(it.pid); if (!p) return;
      lines.push('• ' + it.qty + ' × ' + p.name + ' (' + (it.opt || p.size) + ')' + (it.wrap ? ' + تغليف فاخر' : '') + ' — ' + money(itemPrice(it)));
      if (it.gift) lines.push('  رسالة الكارت: "' + it.gift + '"');
    });
    lines.push('');
    lines.push('المجموع: ' + money(o.subtotal));
    lines.push('الشحن: ' + (o.fee ? money(o.fee) : 'مجاني'));
    lines.push('الإجمالي: ' + money(o.total));
    lines.push('طريقة الدفع: ' + o.pay);
    if (o.note) lines.push('ملاحظات: ' + o.note);
    return lines.join('\n');
  }

  /* ---------- contact form ---------- */
  function initContact() {
    var f = $('#contactForm'); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('#cName').value.trim(), ph = $('#cPhone').value.trim(), m = $('#cMsg').value.trim();
      var txt = 'استفسار من موقع رمزو\nالاسم: ' + n + '\nالتليفون: ' + ph + '\nالرسالة: ' + m;
      window.open('https://wa.me/' + String(settings().whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(txt), '_blank');
    });
    var z = $('#shipBody');
    if (z) z.innerHTML = D.zones.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td>' + money(x.fee) + '</td><td>' + esc(x.days) + '</td></tr>'; }).join('');
  }

  /* ---------- admin ---------- */
  function initAdmin() {
    var authed = sessionStorage.getItem('rimzo_admin_ok') === '1';
    function gate() {
      $('#adminApp').classList.add('hide'); $('#adminGate').classList.remove('hide');
    }
    if (!authed) { gate(); }
    else { $('#adminGate').classList.add('hide'); $('#adminApp').classList.remove('hide'); }
    $('#gateBtn').addEventListener('click', function () {
      if ($('#gatePass').value === 'rimzo2026') { sessionStorage.setItem('rimzo_admin_ok', '1'); $('#adminGate').classList.add('hide'); $('#adminApp').classList.remove('hide'); draw(); }
      else { $('#gateErr').textContent = 'كلمة السر غلط'; }
    });
    var tab = 'products';
    $$('[data-atab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-atab'); draw(); }); });
    function draw() {
      $$('[data-atab]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-atab') === tab); });
      var a = admin(), c = catalog();
      var box = $('#adminBody');
      if (tab === 'products') {
        box.innerHTML = '<table class="admin-table"><thead><tr><th>الصورة</th><th>الاسم</th><th>القسم</th><th>السعر</th><th>قبل الخصم</th><th>مخفي</th><th></th></tr></thead><tbody>' +
          c.prods.map(function (p) {
            return '<tr><td><img src="' + img(p) + '" alt=""></td>' +
              '<td><input class="tin" data-p="' + p.id + '" data-f="name" value="' + esc(p.name) + '"></td>' +
              '<td><select data-p="' + p.id + '" data-f="cat">' + D.categories.map(function (x) { return '<option value="' + x.id + '"' + (p.cat === x.id ? ' selected' : '') + '>' + esc(catName(x.id)) + '</option>'; }).join('') + '</select></td>' +
              '<td><input class="tin" type="number" data-p="' + p.id + '" data-f="price" value="' + p.price + '"></td>' +
              '<td><input class="tin" type="number" data-p="' + p.id + '" data-f="old" value="' + (p.old || 0) + '"></td>' +
              '<td><input type="checkbox" data-p="' + p.id + '" data-f="hidden"' + (p.hidden ? ' checked' : '') + '></td>' +
              '<td><div class="row-acts"><button data-del="' + p.id + '" title="امسح">✕</button></div></td></tr>';
          }).join('') + '</tbody></table>' +
          '<div class="mt-3 panel"><h3>أضف منتج</h3><div class="form-grid">' +
          '<div class="field"><label>الاسم</label><input class="tin" id="npName" placeholder="اسم المنتج"></div>' +
          '<div class="field"><label>القسم</label><select id="npCat">' + D.categories.map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('') + '</select></div>' +
          '<div class="field"><label>السعر</label><input class="tin" id="npPrice" type="number" placeholder="0"></div>' +
          '<div class="field"><label>الوصف</label><input class="tin" id="npDesc" placeholder="سطرين وصف"></div>' +
          '</div><button class="btn btn--sm" id="npAdd">أضف</button></div>';
      } else if (tab === 'cats') {
        box.innerHTML = '<table class="admin-table"><thead><tr><th>القسم</th><th>الاسم الظاهر</th><th>مخفي</th></tr></thead><tbody>' +
          D.categories.map(function (x) { var o = a.cats[x.id] || {}; return '<tr><td>' + esc(x.name) + '</td><td><input class="tin" data-c="' + x.id + '" value="' + esc(o.name || x.name) + '"></td><td><input type="checkbox" data-ch="' + x.id + '"' + (o.hidden ? ' checked' : '') + '></td></tr>'; }).join('') + '</tbody></table>';
      } else if (tab === 'offers') {
        var st = settings();
        box.innerHTML = '<div class="panel"><h3>الشريط العلوي</h3><div class="field"><label>الرسايل (افصل بينها بـ |)</label><input class="tin" id="setAnnounce" style="max-width:none;width:100%" value="' + esc(st.announce) + '"></div>' +
          '<div class="form-grid"><div class="field"><label>حد الشحن المجاني</label><input class="tin" id="setFree" type="number" value="' + st.freeShip + '"></div>' +
          '<div class="field"><label>شحن افتراضي</label><input class="tin" id="setDefShip" type="number" value="' + st.defShip + '"></div>' +
          '<div class="field"><label>واتساب</label><input class="tin" id="setWa" value="' + esc(st.whatsapp) + '"></div>' +
          '<div class="field"><label>العنوان</label><input class="tin" id="setAddr" value="' + esc(st.address) + '"></div>' +
          '<div class="field"><label>المواعيد</label><input class="tin" id="setHours" value="' + esc(st.hours) + '"></div></div>' +
          '<button class="btn btn--sm" id="saveSet">حفظ</button></div>';
      } else if (tab === 'ship') {
        box.innerHTML = '<table class="admin-table"><thead><tr><th>المحافظة</th><th>سعر الشحن</th><th>المدة</th></tr></thead><tbody>' +
          D.zones.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td><input class="tin" type="number" data-z="' + esc(x.name) + '" value="' + x.fee + '"></td><td>' + esc(x.days) + '</td></tr>'; }).join('') + '</tbody></table>' +
          '<div class="admin-note">أسعار الشحن دي افتراضية للعرض. غيّرها من هنا وسيتم حفظها في المتصفح.</div>';
      } else if (tab === 'orders') {
        var orders = read(LS.orders, []);
        box.innerHTML = orders.length ? orders.map(function (o) {
          return '<div class="panel" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>' + esc(o.id) + '</b><span>' + esc(new Date(o.at).toLocaleString('en-GB')) + '</span></div>' +
            '<div style="font-size:13.5px;color:var(--ink-2);margin-top:6px">' + esc(o.sender) + ' → ' + esc(o.name) + ' · ' + esc(o.zone) + ' · ' + esc(o.phone) + '</div>' +
            '<div style="font-size:13.5px;margin-top:4px">' + o.items.map(function (it) { var p = findP(it.pid); return p ? it.qty + '× ' + esc(p.name) : ''; }).join('، ') + '</div>' +
            '<div style="margin-top:6px"><b>' + money(o.total) + '</b> · ' + esc(o.pay) + '</div></div>';
        }).join('') : '<div class="empty"><p>مفيش طلبات لسه</p></div>';
      }
      wire();
    }
    function wire() {
      var a = admin();
      $$('#adminBody [data-p]').forEach(function (el) {
        el.addEventListener('change', function () {
          var id = el.getAttribute('data-p'), f = el.getAttribute('data-f');
          a.products[id] = a.products[id] || {};
          a.products[id][f] = f === 'hidden' ? el.checked : (f === 'price' || f === 'old') ? +el.value : el.value;
          if (el.type === 'checkbox') a.products[id].hidden = el.checked;
          save(LS.admin, a); toast('اتحفظ');
        });
      });
      $$('#adminBody [data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-del');
          a.products[id] = Object.assign({}, a.products[id], { hidden: true });
          save(LS.admin, a); toast('المنتج اتشال من العرض'); draw();
        });
      });
      $$('#adminBody [data-c]').forEach(function (el) {
        el.addEventListener('change', function () { a.cats[el.getAttribute('data-c')] = Object.assign({}, a.cats[el.getAttribute('data-c')], { name: el.value }); save(LS.admin, a); toast('اتحفظ'); });
      });
      $$('#adminBody [data-ch]').forEach(function (el) {
        el.addEventListener('change', function () { a.cats[el.getAttribute('data-ch')] = Object.assign({}, a.cats[el.getAttribute('data-ch')], { hidden: el.checked }); save(LS.admin, a); toast('اتحفظ'); });
      });
      $$('#adminBody [data-z]').forEach(function (el) {
        el.addEventListener('change', function () {
          var z = D.zones.filter(function (x) { return x.name === el.getAttribute('data-z'); })[0];
          if (z) { z.fee = +el.value; save('rimzo_zones_v1', D.zones); toast('اتحفظ'); }
        });
      });
      var add = $('#npAdd');
      if (add) add.addEventListener('click', function () {
        var nm = $('#npName').value.trim(), pr = +$('#npPrice').value, ct = $('#npCat').value;
        if (!nm || !pr) { toast('اكتب الاسم والسعر'); return; }
        var base = D.products.filter(function (p) { return p.cat === ct; })[0] || D.products[0];
        a.added.push({ id: 'x' + Date.now().toString().slice(-5), name: nm, cat: ct, price: pr, old: 0, size: 'وسط', desc: $('#npDesc').value.trim() || 'منتج جديد', tags: [], img: base.img, opts: null });
        save(LS.admin, a); toast('المنتج اتضاف'); draw();
      });
      var ss = $('#saveSet');
      if (ss) ss.addEventListener('click', function () {
        a.settings = Object.assign({}, a.settings, {
          announce: $('#setAnnounce').value, freeShip: +$('#setFree').value, defShip: +$('#setDefShip').value,
          whatsapp: $('#setWa').value, address: $('#setAddr').value, hours: $('#setHours').value
        });
        save(LS.admin, a); toast('اتحفظ');
      });
    }
    if (authed) draw();
  }

  /* ---------- hero slider ---------- */
  function initHero() {
    var root = $('#heroSlider'); if (!root) return;
    var track = $('#hTrack'), slides = $$('.h-slide', track), dotsBox = $('#hDots');
    if (!track || !slides.length) return;
    var i = 0, timer = null, W = root.clientWidth || 1;
    dotsBox.innerHTML = slides.map(function (_, k) {
      return '<button type="button" data-hdot="' + k + '" aria-label="سلايد ' + (k + 1) + '"' + (k === 0 ? ' class="is-on"' : '') + '></button>';
    }).join('');
    function set(k, anim) {
      i = (k + slides.length) % slides.length;
      if (!anim) track.classList.add('no-anim');
      track.style.transform = 'translateX(' + (i * 100) + '%)';
      $$('button', dotsBox).forEach(function (b, n) { b.classList.toggle('is-on', n === i); });
      if (!anim) requestAnimationFrame(function () { track.classList.remove('no-anim'); });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function play() { stop(); if (document.hidden) return; timer = setInterval(function () { set(i + 1, true); }, 5000); }
    var sx = 0, dx = 0, dragging = false;
    root.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a,button')) return;
      dragging = true; sx = e.clientX; dx = 0; W = root.clientWidth || 1;
      root.classList.add('is-drag'); track.classList.add('no-anim'); stop();
      if (root.setPointerCapture) { try { root.setPointerCapture(e.pointerId); } catch (_) {} }
    });
    root.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = e.clientX - sx;
      track.style.transform = 'translateX(calc(' + (i * 100) + '% + ' + (-dx) + 'px))';
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false; root.classList.remove('is-drag'); track.classList.remove('no-anim');
      var th = Math.min(120, W * 0.15);
      if (Math.abs(dx) > th) set(i + (dx < 0 ? 1 : -1), true); else set(i, true);
      dx = 0; play();
    }
    root.addEventListener('pointerup', endDrag);
    root.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);
    root.addEventListener('touchstart', function () { stop(); }, { passive: true });
    root.addEventListener('touchend', function () { play(); }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-hprev]')) { set(i - 1, true); play(); }
      if (e.target.closest('[data-hnext]')) { set(i + 1, true); play(); }
      var d = e.target.closest('[data-hdot]');
      if (d) { set(+d.getAttribute('data-hdot'), true); play(); }
    });
    set(0, false);
    var started = false;
    function start() { if (started) return; started = true; play(); }
    var imgs = slides.map(function (sl) { var im = sl.querySelector('img'); return im && im.decode ? im.decode().catch(function () {}) : Promise.resolve(); });
    Promise.all(imgs).then(start, start);
    setTimeout(start, 1200);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) play(); else stop(); }); }, { threshold: 0.15 }).observe(root);
    }
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    if (page === 'home') { renderHome(); initHero(); }
    if (page === 'shop') initShop();
    if (page === 'product') initProduct();
    if (page === 'cart') renderCartPage();
    if (page === 'checkout') initCheckout();
    if (page === 'contact') initContact();
    if (page === 'admin') initAdmin();
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
