/* رمزو — الموقع: البيانات والهيدر والسلة وكل صفحة */
(function () {
  'use strict';
  var SUPA = 'https://synmqwwtpxarffkrhpkz.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN5bm1xd3d0cHhhcmZma3JocGt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTgzNzgsImV4cCI6MjExMzE3NDM3OH0.g0cvCsb8FfA7zJPsgdCg65FKiLKEyB9eb1SM6FUKVHQ';
  var CART = 'rimzo_cart_v3', FAV = 'rimzo_fav_v3';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  var D = { products: [], categories: [], zones: [], slides: [], promos: [], reviews: [], occasions: [], settings: {} };
  var SEED = window.RIMZO || {};

  function api(path) {
    return fetch(SUPA + '/rest/v1/' + path, { headers: H, cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
    });
  }
  function boot() {
    if (/[?&]still=1/.test(location.search)) document.documentElement.classList.add('still');
    buildChrome();
    var ready = Promise.all([
      api('products?select=*&order=sort_order.asc,id.asc'),
      api('categories?select=*&order=sort_order.asc,id.asc'),
      api('shipping?select=*&order=sort_order.asc,id.asc'),
      api('settings?select=key,value'),
      api('slides?select=*&order=sort_order.asc,id.asc'),
      api('promos?select=*&order=sort_order.asc,id.asc'),
      api('reviews?select=*&order=sort_order.asc,id.asc'),
      api('occasions?select=*&order=sort_order.asc,id.asc')
    ]).then(function (r) {
      D.products = r[0] || []; D.categories = r[1] || []; D.zones = r[2] || [];
      (r[3] || []).forEach(function (s) { D.settings[s.key] = s.value == null ? '' : s.value; });
      D.slides = r[4] || []; D.promos = r[5] || []; D.reviews = r[6] || []; D.occasions = r[7] || [];
    }).catch(function () { seed(); });
    return ready.then(function () {
      if (!D.products.length) seed();
      paintAll();
    });
  }
  function seed() {
    D.products = SEED.products || []; D.categories = SEED.categories || [];
    D.zones = (SEED.zones || []); D.reviews = (SEED.reviews || []).map(function (r) { return { name: r.n, city: r.c, body: r.t, stars: r.s }; });
    D.occasions = (SEED.occasions || []).map(function (n, i) { return { id: i, name: n }; });
    D.settings = Object.assign({}, SEED.settings || {});
  }
  function set(k, v) { if (v != null && v !== '') D.settings[k] = v; }
  function brand(k) { return D.settings['brand.' + k] || (SEED.brand || {})[k] || ''; }
  function txt(k, fb) { var v = D.settings[k]; return (v == null || v === '') ? (fb || '') : v; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return (Math.round(Number(n) || 0)).toLocaleString('en-US') + ' ج.م'; }
  function isUrl(s) { return /^(https?:|data:|\/)/.test(String(s || '')); }
  function img(name, size) { if (!name) return ''; return isUrl(name) ? name : 'assets/img/' + name + '-' + (size || 'c') + '.webp'; }
  function pic(name, alt, size, cls) {
    var s = img(name, size || 'c');
    if (!s) return '';
    var set = isUrl(name) ? '' : ' srcset="' + img(name, 'cs') + ' 300w, ' + img(name, 'c') + ' 600w, ' + img(name, 'f') + ' 800w" sizes="(min-width:900px) 22vw, 46vw"';
    return '<img src="' + esc(s) + '"' + set + ' alt="' + esc(alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + ' loading="lazy" decoding="async">';
  }
  function catName(id) { var c = D.categories.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ''; }
  function prods() { return D.products.filter(function (p) { return !p.hidden; }); }
  function byId(id) { return D.products.filter(function (p) { return p.id === id; })[0]; }
  function optsOf(p) {
    var o = p.opts; if (!o) return [];
    if (typeof o === 'string') { try { o = JSON.parse(o); } catch (e) { o = o.split(','); } }
    if (!Array.isArray(o)) return [];
    return o.map(function (x) {
      if (Array.isArray(x)) return { name: String(x[0]), add: Number(x[1]) || 0 };
      return { name: String(x), add: 0 };
    });
  }
  function wa() { var d = String(brand('whatsapp')).replace(/\D/g, ''); return (d && !/^2010+0*$/.test(d)) ? ('https://wa.me/' + d) : 'https://wa.me/'; }
  function waLink(m) { return wa() + '?text=' + encodeURIComponent(m); }

  /* ---------- السلة ---------- */
  function cart() { try { var a = JSON.parse(localStorage.getItem(CART) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveCart(a) { try { localStorage.setItem(CART, JSON.stringify(a)); } catch (e) {} paintCart(); }
  function cartCount() { return cart().reduce(function (n, l) { return n + (l.qty || 1); }, 0); }
  function lines() {
    return cart().map(function (l) {
      var p = byId(l.id); if (!p) return null;
      var op = optsOf(p).filter(function (o) { return o.name === l.size; })[0];
      var unit = (Number(p.price) || 0) + (op ? op.add : 0) + (l.wrap ? 25 : 0);
      return { p: p, size: l.size || '', wrap: !!l.wrap, card: l.card || '', qty: l.qty || 1, unit: unit, total: unit * (l.qty || 1) };
    }).filter(Boolean);
  }
  function subtotal() { return lines().reduce(function (n, l) { return n + l.total; }, 0); }
  function add(id, size, qty, wrap, card) {
    var a = cart();
    var f = a.filter(function (l) { return l.id === id && (l.size || '') === (size || '') && !!l.wrap === !!wrap; })[0];
    if (f) { f.qty += qty || 1; if (card) f.card = card; }
    else a.push({ id: id, size: size || '', qty: qty || 1, wrap: !!wrap, card: card || '' });
    saveCart(a);
  }
  function setQty(i, q) { var a = cart(); if (!a[i]) return; a[i].qty = q; saveCart(a.filter(function (l) { return l.qty > 0; })); }
  function favs() { try { return JSON.parse(localStorage.getItem(FAV) || '[]'); } catch (e) { return []; } }
  function toggleFav(id) {
    var f = favs(), i = f.indexOf(id);
    if (i > -1) f.splice(i, 1); else f.push(id);
    try { localStorage.setItem(FAV, JSON.stringify(f)); } catch (e) {}
    return f.indexOf(id) > -1;
  }
  function shipFor(gov) {
    var z = D.zones.filter(function (x) { return x.governorate === gov; })[0];
    return z ? { fee: Number(z.price) || 0, days: z.days || '' } : { fee: Number(D.settings['ship.def'] || 60), days: '' };
  }
  function freeOver() { return Number(D.settings['ship.free'] || 0); }

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function toast(m) { var el = $('#toast'); if (!el) return; el.textContent = m; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2400); }
  var I = {
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 7h10v9H3zM13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.4"/><circle cx="17" cy="18" r="1.4"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><path d="M4 10h16v10H4zM4 10l2-4h5l1 4M20 10l-2-4h-5l-1 4"/><path d="M12 6v14"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>'
  };
  window.RIMZO_SITE = { D: D, cart: cart, add: add, lines: lines, subtotal: subtotal, money: money, img: img, pic: pic, esc: esc, toast: toast, txt: txt, brand: brand, waLink: waLink, shipFor: shipFor, freeOver: freeOver, I: I, optsOf: optsOf, catName: catName, prods: prods, byId: byId, $$: $$, $: $, api: api };

  /* ---------- الهيدر والفوتر ---------- */
  function navCats() {
    return D.categories.filter(function (c) { return !c.hidden; }).map(function (c) {
      return '<a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + '</a>';
    }).join('');
  }
  function buildChrome() {
    var page = document.body.getAttribute('data-page') || '';
    var hdr = $('#hdr');
    if (hdr) {
      var ann = String(D.settings['announce.text'] || (SEED.announce || []).join('|')).split(/[|\n\r]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (!ann.length) ann = ['شحن مجاني للطلبات فوق 1500 ج.م', 'تغليف هدية وكارت إهداء مجانًا مع كل بوكس', 'توصيل لكل محافظات مصر'];
      hdr.innerHTML =
        (D.settings['announce.on'] === '0' ? '' : '<div class="marquee"><div class="track">' +
          ann.concat(ann).map(function (a) { return '<span><i>✦</i>' + esc(a) + '</span>'; }).join('') + '</div></div>') +
        '<header class="site"><div class="wrap">' +
        '<a class="logo" href="index.html"><span class="logo-mark">' + esc((brand('name') || 'رمزو').slice(0, 1)) + '</span>' +
        '<span class="logo-txt"><b>' + esc(brand('name') || 'رمزو') + '</b><small>' + esc(brand('tag') || 'هدايا هتفرّح') + '</small></span></a>' +
        '<nav class="main">' +
        '<a href="index.html"' + (page === 'index' ? ' class="on"' : '') + '>' + esc(txt('t.head.16', 'الرئيسية')) + '</a>' +
        '<a href="shop.html"' + (page === 'shop' ? ' class="on"' : '') + '>' + esc(txt('t.head.17', 'المتجر')) + '</a>' +
        '<span class="drop-wrap"><a href="shop.html">' + esc(txt('t.head.18', 'الأقسام')) + ' ▾</a><div class="drop">' + navCats() + '</div></span>' +
        '<a href="about.html"' + (page === 'about' ? ' class="on"' : '') + '>' + esc(txt('t.head.13', 'عننا')) + '</a>' +
        '<a href="contact.html"' + (page === 'contact' ? ' class="on"' : '') + '>' + esc(txt('t.head.14', 'تواصل معنا')) + '</a>' +
        '</nav>' +
        '<div class="h-acts">' +
        '<a class="icon-btn" href="shop.html" aria-label="' + esc(txt('t.shared.4', 'بحث')) + '">' + I.search + '</a>' +
        '<button class="icon-btn" id="cartBtn" type="button" aria-label="' + esc(txt('t.shared.1', 'السلة')) + '">' + I.cart + '<span class="cart-count" id="cartN">0</span></button>' +
        '</div></div></header>';
    }
    var ftr = $('#ftr');
    if (ftr) {
      var cats = D.categories.filter(function (c) { return !c.hidden; }).slice(0, 5);
      var soc = [['facebook', 'فيسبوك'], ['instagram', 'انستجرام'], ['tiktok', 'تيك توك']].filter(function (x) { return brand(x[0]); });
      ftr.innerHTML = '<footer class="site"><div class="wrap"><div class="f-grid">' +
        '<div class="f-brand"><b>' + esc(brand('name') || 'رمزو') + '</b><small>' + esc(brand('tag') || '') + '</small>' +
        '<p>' + esc(txt('t.footer.1', 'هدايا متغلفة بعناية: بوكسات شوكولاتة، ورد طبيعي، توزيعات سبوع وميلاد، وهدايا بالاسم. توصيل لكل محافظات مصر.')) + '</p>' +
        '<div class="socials">' + soc.map(function (x) { return '<a href="' + esc(brand(x[0])) + '" target="_blank" rel="noopener">' + x[1] + '</a>'; }).join('') +
        '<a href="' + esc(waLink('مرحبًا رمزو، عايز أطلب هدية')) + '" target="_blank" rel="noopener">واتساب</a></div></div>' +
        '<div class="f-col"><h4>' + esc(txt('t.footer.2', 'الأقسام')) + '</h4>' +
        cats.map(function (c) { return '<a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + '</a>'; }).join('') + '</div>' +
        '<div class="f-col"><h4>' + esc(txt('t.footer.3', 'روابط')) + '</h4>' +
        '<a href="shop.html">' + esc(txt('t.footer.4', 'كل المنتجات')) + '</a>' +
        '<a href="about.html">' + esc(txt('t.footer.5', 'عن المحل')) + '</a>' +
        '<a href="contact.html">' + esc(txt('t.footer.6', 'التوصيل')) + '</a>' +
        '<a href="contact.html#ret">' + esc(txt('t.footer.7', 'الاستبدال')) + '</a>' +
        '<a href="contact.html">' + esc(txt('t.footer.8', 'تواصل')) + '</a></div>' +
        '<div class="f-col"><h4>' + esc(txt('t.footer.9', 'مواعيد التوصيل')) + '</h4>' +
        '<span>' + esc(brand('hours')) + '</span><span>' + esc(brand('address')) + '</span>' +
        (brand('phone') ? '<a href="tel:' + esc(brand('phone')) + '">' + esc(brand('phone')) + '</a>' : '') +
        '<a href="' + esc(waLink('مرحبًا رمزو')) + '" target="_blank" rel="noopener">' + esc(txt('t.footer.10', 'اطلب على واتساب')) + '</a></div>' +
        '</div><div class="f-bottom"><span>' + esc(txt('t.footer.11', 'الدفع عند الاستلام · انستاباي · فودافون كاش')) + '</span>' +
        '<span>© ' + new Date().getFullYear() + ' ' + esc(brand('name') || 'رمزو') + '</span></div></div></footer>';
    }
    var mb = $('#mbar');
    if (mb) {
      mb.innerHTML = '<a href="index.html" class="' + (page === 'index' ? 'on' : '') + '">' + I.home + '<span>' + esc(txt('t.shared.2', 'الرئيسية')) + '</span></a>' +
        '<a href="shop.html" class="' + (page === 'shop' ? 'on' : '') + '">' + I.grid + '<span>' + esc(txt('t.shared.3', 'المتجر')) + '</span></a>' +
        '<a href="shop.html">' + I.search + '<span>' + esc(txt('t.shared.4', 'بحث')) + '</span></a>' +
        '<a href="#" id="mCart">' + I.cart + '<span>' + esc(txt('t.shared.1', 'السلة')) + '</span><span class="cart-count" id="cartN2">0</span></a>' +
        '<a href="' + esc(waLink('مرحبًا رمزو')) + '" target="_blank" rel="noopener">' + I.wa + '<span>' + esc(txt('t.shared.6', 'تواصل')) + '</span></a>';
    }
    var dr = $('#drawer');
    if (dr) {
      dr.innerHTML = '<div class="scrim" id="scrim"></div><aside class="drawer" id="drawerPanel">' +
        '<div class="drawer-head"><h3>' + esc(txt('t.cart.title', 'السلة')) + '</h3><button class="icon-btn" id="drClose" type="button">' + I.close + '</button></div>' +
        '<div class="drawer-body" id="drBody"></div>' +
        '<div class="drawer-foot"><div class="sum-row total" style="margin:0 0 12px"><span>' + esc(txt('t.cart.subtotal', 'المجموع')) + '</span><span id="drTotal">0</span></div>' +
        '<a class="btn btn--block" href="cart.html">' + esc(txt('t.cart.checkout', 'كمّل الطلب')) + '</a></div></aside>';
    }
    var t = document.createElement('div'); t.className = 'toast'; t.id = 'toast'; document.body.appendChild(t);
  }
  function paintCart() {
    var n = cartCount();
    $$('.cart-count').forEach(function (e) { e.textContent = n; e.classList.toggle('on', n > 0); });
    var body = $('#drBody');
    if (body) {
      var ls = lines();
      body.innerHTML = ls.length ? ls.map(function (l, i) {
        return '<div class="citem">' + pic(l.p.img, l.p.name, 'cs') +
          '<div><div class="nm">' + esc(l.p.name) + '</div><div class="sz">' + esc([l.size, l.wrap ? 'تغليف هدية' : ''].filter(Boolean).join(' · ')) + '</div>' +
          '<div class="qty" style="margin-top:6px"><button type="button" data-i="' + i + '" data-q="-1">−</button><span>' + l.qty + '</span><button type="button" data-i="' + i + '" data-q="1">+</button></div></div>' +
          '<div class="pr">' + money(l.total) + '</div></div>';
      }).join('') : '<div class="empty-cart">' + esc(txt('t.ui.emptycart', 'السلة فاضية')) + '</div>';
      $$('#drBody [data-q]').forEach(function (b) {
        b.onclick = function () { var i = Number(b.getAttribute('data-i')); var l = lines()[i]; if (l) setQty(i, l.qty + Number(b.getAttribute('data-q'))); };
      });
    }
    var tot = $('#drTotal'); if (tot) tot.textContent = money(subtotal());
  }
  function openDrawer(o) {
    var p = $('#drawerPanel'), s = $('#scrim'); if (!p) return;
    p.classList.toggle('on', !!o); if (s) s.classList.toggle('on', !!o);
    document.documentElement.style.overflow = o ? 'hidden' : '';
  }

  /* ---------- كروت ---------- */
  function card(p) {
    var off = p.compare_price && Number(p.compare_price) > Number(p.price);
    var isNew = false;
    if (p.created_at) { var d = new Date(p.created_at); isNew = (Date.now() - d.getTime()) < 1000 * 60 * 60 * 24 * 21; }
    var f = favs().indexOf(p.id) > -1;
    return '<article class="card" data-rv>' +
      '<div class="ph"><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + pic(p.img || p.image_url, p.name, 'c') + '</a>' +
      (off ? '<span class="tag">خصم ' + Math.round((1 - p.price / p.compare_price) * 100) + '%</span>' : (isNew ? '<span class="tag tag--new">جديد</span>' : '')) +
      '<button class="fav' + (f ? ' on' : '') + '" type="button" data-fav="' + esc(p.id) + '" aria-label="' + esc(txt('t.ui.addfav', 'أضف للمفضلة')) + '">' + I.heart + '</button></div>' +
      '<div class="body"><div class="cat-lbl">' + esc(catName(p.category_id)) + '</div>' +
      '<h3><a href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a></h3>' +
      '<div class="foot"><span class="price">' + money(p.price) + (off ? '<del>' + money(p.compare_price) + '</del>' : '') + '</span>' +
      '<button class="add" type="button" data-add="' + esc(p.id) + '" aria-label="' + esc(txt('t.ui.addcart', 'أضف للسلة')) + '">' + I.plus + '</button></div></div></article>';
  }
  function stars(n) { return '★'.repeat(Math.max(1, Math.min(5, Number(n) || 5))); }

  /* ---------- الرئيسية ---------- */
  function pageIndex() {
    var box = $('#page'); if (!box) return;
    var slides = D.slides.filter(function (s) { return !s.hidden; });
    var s0 = slides[0] || {};
    var occ = D.occasions.filter(function (o) { return !o.hidden; });
    var best = prods().slice(0, 8);
    var fresh = prods().slice().sort(function (a, b) { return String(b.created_at || '').localeCompare(String(a.created_at || '')); }).slice(0, 4);
    var html = '';

    html += '<section class="hero"><div class="wrap"><div class="hero-grid">' +
      '<div class="hero-copy">' +
      '<span class="kicker">' + esc(s0.kicker || txt('t.index.3', '✦ هدايا لكل مناسبة')) + '</span>' +
      '<h1>' + esc(s0.title || txt('t.index.4', 'هدية تفرّح اللي بتحبه')) + '</h1>' +
      '<p class="lead">' + esc(s0.description || txt('t.index.5', '')) + '</p>' +
      '<div class="hero-cta"><a class="btn" href="' + esc(s0.btn1_link || 'shop.html') + '">' + esc(s0.btn1_text || txt('t.index.6', 'تسوّق الهدايا')) + '</a>' +
      '<a class="btn btn--ghost" href="' + esc(s0.btn2_link || 'shop.html?cat=choco') + '">' + esc(s0.btn2_text || txt('t.index.7', 'بوكسات جاهزة')) + '</a></div>' +
      '<div class="hero-trust">' +
      '<div>' + I.truck + '<span><b>' + (D.zones.length || 27) + '</b> محافظة</span></div>' +
      '<div>' + I.cash + '<span>دفع عند الاستلام</span></div>' +
      '<div>' + I.gift + '<span>تغليف وكارت مجانًا</span></div>' +
      '</div></div>' +
      '<div class="hero-art"><div class="hero-frame"><img id="heroImg" src="' + esc(img(s0.image_url, 'w') || 'assets/img/hero.webp') + '" alt="' + esc(s0.title || '') + '" fetchpriority="high" decoding="async"></div>' +
      '<div class="hero-badge"><span class="ic">' + I.gift + '</span><div><b>' + esc(txt('t.index.14', 'بوكسات تتغلف على مزاجك')) + '</b><small>' + esc(txt('t.index.15', 'ومعاها كارت إهداء مجاني')) + '</small></div></div>' +
      (slides.length > 1 ? '<div class="hero-dots" id="dots">' + slides.map(function (_, i) { return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : '') + '></button>'; }).join('') + '</div>' : '') +
      '</div></div></div></section>';

    html += '<div class="strip"><div class="wrap">' +
      [['truck', 't.home.strip.1', 'توصيل لكل المحافظات'], ['cash', 't.home.strip.2', 'دفع عند الاستلام'], ['gift', 't.home.strip.3', 'تغليف وكارت مجانًا'], ['clock', 't.home.strip.4', 'اطلب قبل 4 العصر يوصلك بكرة']]
        .map(function (x) { return '<div class="strip-item">' + I[x[0]] + '<span>' + esc(txt(x[1], x[2])) + '</span></div>'; }).join('') +
      '</div></div>';

    /* مولّد الهدايا */
    html += '<section><div class="wrap"><div class="finder" data-rv>' +
      '<div class="finder-top"><div><h2>' + esc(txt('t.index.find.title', 'محتار في الهدية؟ خلينا نساعدك')) + '</h2>' +
      '<p class="sub">' + esc(txt('t.index.find.sub', 'اختار المناسبة ويوم التسليم، وهنقترح عليك هدايا مناسبة وبتوصل في الميعاد.')) + '</p></div></div>' +
      '<div class="finder-form">' +
      '<div class="f-in"><label>' + esc(txt('t.index.find.occ', 'المناسبة')) + '</label><select id="fOcc"><option value="">' + esc(txt('t.ui.alloccs', 'كل المناسبات')) + '</option>' +
      occ.map(function (o) { return '<option>' + esc(o.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="f-in"><label>' + esc(txt('t.index.find.date', 'يوم التسليم')) + '</label><input type="date" id="fDate"></div>' +
      '<div class="f-in" style="display:flex;align-items:flex-end"><button class="btn btn--gold btn--block" id="fGo" type="button">' + esc(txt('t.index.find.go', 'اقترح هدايا')) + '</button></div>' +
      '</div><div class="finder-result" id="fRes"></div><div class="fr-note" id="fNote"></div></div></div></section>';

    /* الأقسام */
    html += '<section style="padding-top:0"><div class="wrap"><div class="sec-head" data-rv><div><div class="lbl">' + esc(txt('t.home.cats.small', 'الأقسام')) + '</div><h2>' + esc(txt('t.home.cats.title', 'اختار القسم')) + '</h2></div>' +
      '<a class="more" href="shop.html">' + esc(txt('t.shop.title', 'كل المنتجات')) + ' ←</a></div>' +
      '<div class="cats">' + D.categories.filter(function (c) { return !c.hidden; }).map(function (c) {
        var n = prods().filter(function (p) { return p.category_id === c.id; }).length;
        return '<a class="cat" href="shop.html?cat=' + encodeURIComponent(c.id) + '" data-rv>' + pic(c.img, c.name, 'z1') +
          '<div class="in"><b>' + esc(c.name) + '</b><small>' + n + ' هدية</small></div></a>';
      }).join('') + '</div></div></section>';

    /* الأكثر طلبًا */
    html += '<section style="padding-top:0"><div class="wrap"><div class="sec-head" data-rv><div><div class="lbl">' + esc(txt('t.home.best.small', 'الأكثر مبيعًا')) + '</div><h2>' + esc(txt('t.home.best.title', 'اللي الناس بتطلبه')) + '</h2></div>' +
      '<a class="more" href="shop.html?sort=best">' + esc(txt('t.shop.title', 'شوف الكل')) + ' ←</a></div>' +
      '<div class="grid">' + best.map(card).join('') + '</div></div></section>';

    /* العروض */
    var promos = D.promos.filter(function (p) { return !p.hidden; });
    if (promos.length) {
      html += '<section style="padding-top:0"><div class="wrap"><div class="promos">' + promos.slice(0, 2).map(function (p) {
        return '<a class="promo" href="' + esc(p.href || 'shop.html') + '" data-rv>' + (p.image_url ? '<img src="' + esc(img(p.image_url, 'm')) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
          '<div class="in">' + (p.small ? '<small>' + esc(p.small) + '</small>' : '') + '<h3>' + esc(p.title) + '</h3>' +
          (p.body ? '<p>' + esc(p.body) + '</p>' : '') + '<span class="btn btn--sm">' + esc(txt('t.index.promo.btn', 'شوف العرض')) + '</span></div></a>';
      }).join('') + '</div></div></section>';
    }

    /* وصل جديد */
    html += '<section style="padding-top:0"><div class="wrap"><div class="sec-head" data-rv><div><div class="lbl">' + esc(txt('t.home.fresh.small', 'وصل جديد')) + '</div><h2>' + esc(txt('t.home.fresh.title', 'هدايا لسه واصلة')) + '</h2></div>' +
      '<a class="more" href="shop.html?sort=new">' + esc(txt('t.shop.title', 'شوف الكل')) + ' ←</a></div>' +
      '<div class="grid">' + fresh.map(card).join('') + '</div></div></section>';

    /* الخطوات */
    html += '<section style="padding-top:0"><div class="wrap"><div class="sec-head" data-rv><div><div class="lbl">' + esc(txt('t.home.steps.small', 'إزاي تطلب')) + '</div><h2>' + esc(txt('t.home.steps.title', '3 خطوات وخلاص')) + '</h2></div></div>' +
      '<div class="steps">' + ['1', '2', '3'].map(function (i) {
        return '<div class="step" data-rv><b>' + esc(txt('t.home.step' + i + '.t', '')) + '</b><p>' + esc(txt('t.home.step' + i + '.d', '')) + '</p></div>';
      }).join('') + '</div></div></section>';

    /* الآراء */
    var rv = D.reviews.filter(function (r) { return !r.hidden && (r.body || r.t); });
    if (rv.length) {
      html += '<section style="padding-top:0"><div class="wrap"><div class="sec-head" data-rv><div><div class="lbl">' + esc(txt('t.home.revs.small', 'آراء العملاء')) + '</div><h2>' + esc(txt('t.home.revs.title', 'كلام من ناس طلبت')) + '</h2></div></div>' +
        '<div class="revs">' + rv.slice(0, 3).map(function (r) {
          return '<div class="rev" data-rv><div class="stars">' + stars(r.stars || r.s) + '</div><p>' + esc(r.body || r.t || '') + '</p>' +
            '<div class="who"><span class="av">' + esc(String(r.name || r.n || '؟').slice(0, 1)) + '</span><div><b>' + esc(r.name || r.n || '') + '</b><small>' + esc(r.city || r.c || '') + '</small></div></div></div>';
        }).join('') + '</div></div></section>';
    }
    box.innerHTML = html;

    /* سلايدر */
    if (slides.length > 1) {
      var hi = $('#heroImg'), di = 0;
      var go = function (i) {
        di = i; var s = slides[i];
        hi.style.opacity = 0;
        setTimeout(function () { hi.src = img(s.image_url, 'w'); hi.style.opacity = 1; }, 220);
        var h1 = $('.hero h1'), ld = $('.hero .lead');
        if (h1) h1.textContent = s.title || '';
        if (ld) ld.textContent = s.description || '';
        $$('#dots button').forEach(function (b, n) { b.classList.toggle('on', n === i); });
      };
      $$('#dots button').forEach(function (b) { b.onclick = function () { go(Number(b.getAttribute('data-i'))); }; });
      setInterval(function () { if (!document.hidden) go((di + 1) % slides.length); }, 6500);
    }
    /* مولّد الهدايا */
    var fGo = $('#fGo');
    if (fGo) fGo.onclick = function () {
      var o = $('#fOcc').value, dt = $('#fDate').value;
      var list = prods().filter(function (p) {
        if (!o) return true;
        return (p.tags || []).indexOf(o) > -1 || (catName(p.category_id) || '').indexOf(o) > -1;
      }).slice(0, 3);
      if (!list.length) list = prods().slice(0, 3);
      $('#fRes').innerHTML = list.map(function (p) {
        return '<a class="fr-card" href="product.html?id=' + encodeURIComponent(p.id) + '">' + pic(p.img || p.image_url, p.name, 't') +
          '<div><div class="nm">' + esc(p.name) + '</div><div class="pr">' + money(p.price) + '</div></div></a>';
      }).join('');
      var note = '';
      if (dt) {
        var days = Math.round((new Date(dt) - new Date()) / 86400000);
        note = days <= 0 ? 'التاريخ ده النهارده أو فات — كلّمنا على واتساب ونشوف إيه المتاح.' :
          days === 1 ? 'طلب بكرة: محتاج تأكيد قبل 4 العصر.' : 'مفيش مشكلة، الطلب يوصل قبل ' + dt + ' بفترة كافية.';
      } else { note = 'اختار يوم التسليم وهنقولك الطلب يوصل إمتى.'; }
      $('#fNote').innerHTML = I.clock + '<span>' + esc(note) + '</span>';
    };
  }

  /* ---------- المتجر ---------- */
  function pageShop() {
    var box = $('#page'); if (!box) return;
    var q = new URLSearchParams(location.search);
    var state = { cat: q.get('cat') || '', occ: '', price: '', sort: q.get('sort') || 'best', search: '' };
    box.innerHTML = '<div class="shop-head"><div class="wrap">' +
      '<div class="crumbs"><a href="index.html">' + esc(txt('t.shared.2', 'الرئيسية')) + '</a><span>/</span><span>' + esc(txt('t.shop.title', 'كل المنتجات')) + '</span></div>' +
      '<div class="sec-head" style="margin-bottom:8px"><div><h2>' + esc(txt('t.shop.title', 'كل المنتجات')) + '</h2>' +
      '<p class="sub">' + esc(txt('t.shop.intro', '')) + '</p></div></div>' +
      '<div class="filters"><div class="chips" id="catChips"><button class="chip on" data-cat="">' + esc(txt('t.ui.allproducts', 'كل المنتجات')) + '</button>' +
      D.categories.filter(function (c) { return !c.hidden; }).map(function (c) { return '<button class="chip" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>'; }).join('') + '</div>' +
      '<div class="frow"><select class="sel" id="fOcc"><option value="">' + esc(txt('t.ui.alloccs', 'كل المناسبات')) + '</option>' +
      D.occasions.filter(function (o) { return !o.hidden; }).map(function (o) { return '<option>' + esc(o.name) + '</option>'; }).join('') + '</select>' +
      '<select class="sel" id="fPrice"><option value="">' + esc(txt('t.ui.anyprice', 'أي سعر')) + '</option><option value="0-300">' + esc(txt('t.ui.p1', 'أقل من 300')) + '</option><option value="300-600">300 - 600 ج.م</option><option value="600-1000">600 - 1000 ج.م</option><option value="1000-">' + esc(txt('t.ui.p4', 'فوق 1000')) + '</option></select>' +
      '<select class="sel" id="fSort"><option value="best">' + esc(txt('t.shop.7', 'الأكثر مبيعًا')) + '</option><option value="new">' + esc(txt('t.shop.8', 'الأحدث')) + '</option><option value="low">' + esc(txt('t.shop.9', 'السعر: الأقل أولًا')) + '</option><option value="high">' + esc(txt('t.shop.10', 'السعر: الأعلى أولًا')) + '</option></select>' +
      '<input class="inp" id="fSearch" type="search" placeholder="' + esc(txt('t.shared.4', 'بحث')) + '…"></div></div></div></div>' +
      '<section style="padding-top:22px"><div class="wrap"><div class="count" id="cnt"></div><div class="grid" id="grid"></div></div></section>';

    function paint() {
      var list = prods().slice();
      if (state.cat) list = list.filter(function (p) { return p.category_id === state.cat; });
      if (state.occ) list = list.filter(function (p) { return (p.tags || []).indexOf(state.occ) > -1; });
      if (state.price) {
        var r = state.price.split('-');
        list = list.filter(function (p) { return Number(p.price) >= Number(r[0]) && (!r[1] || Number(p.price) <= Number(r[1])); });
      }
      if (state.search) { var s = state.search.trim(); list = list.filter(function (p) { return (p.name + ' ' + (p.description || '') + ' ' + (p.tags || []).join(' ')).indexOf(s) > -1; }); }
      if (state.sort === 'low') list.sort(function (a, b) { return a.price - b.price; });
      else if (state.sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
      else if (state.sort === 'new') list.sort(function (a, b) { return String(b.created_at || '').localeCompare(String(a.created_at || '')); });
      $('#cnt').textContent = list.length + ' هدية';
      $('#grid').innerHTML = list.length ? list.map(card).join('') :
        '<div class="empty" style="grid-column:1/-1"><b>' + esc(txt('t.ui.noresults', 'مفيش نتايج للفلتر ده')) + '</b><button class="btn btn--ghost btn--sm" id="clr" type="button">' + esc(txt('t.ui.clearfilters', 'امسح الفلاتر')) + '</button></div>';
      var clr = $('#clr');
      if (clr) clr.onclick = function () { state.cat = state.occ = state.price = state.search = ''; $('#fOcc').value = ''; $('#fPrice').value = ''; $('#fSearch').value = ''; $$('#catChips .chip').forEach(function (c, i) { c.classList.toggle('on', i === 0); }); paint(); };
      reveal();
    }
    $$('#catChips .chip').forEach(function (b) {
      if (b.getAttribute('data-cat') === state.cat) { $$('#catChips .chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }
      b.onclick = function () { $$('#catChips .chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); state.cat = b.getAttribute('data-cat'); paint(); };
    });
    $('#fOcc').onchange = function () { state.occ = this.value; paint(); };
    $('#fPrice').onchange = function () { state.price = this.value; paint(); };
    $('#fSort').onchange = function () { state.sort = this.value; paint(); };
    var tmr; $('#fSearch').oninput = function () { var v = this.value; clearTimeout(tmr); tmr = setTimeout(function () { state.search = v; paint(); }, 180); };
    paint();
  }

  /* ---------- المنتج ---------- */
  function pageProduct() {
    var box = $('#page'); if (!box) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = byId(id);
    if (!p) { box.innerHTML = '<section><div class="wrap"><div class="empty"><b>' + esc(txt('t.ui.notfound', 'المنتج مش موجود')) + '</b><a class="btn btn--ghost btn--sm" href="shop.html">' + esc(txt('t.ui.backshop', 'رجوع للمتجر')) + '</a></div></div></section>'; return; }
    var gal = [p.img || p.image_url].concat(p.images || []).filter(Boolean);
    var ops = optsOf(p);
    var off = p.compare_price && Number(p.compare_price) > Number(p.price);
    var sim = prods().filter(function (x) { return x.category_id === p.category_id && x.id !== p.id; }).slice(0, 4);
    box.innerHTML = '<section style="padding-top:24px"><div class="wrap">' +
      '<div class="crumbs"><a href="index.html">' + esc(txt('t.shared.2', 'الرئيسية')) + '</a><span>/</span>' +
      '<a href="shop.html?cat=' + encodeURIComponent(p.category_id) + '">' + esc(catName(p.category_id)) + '</a><span>/</span><span>' + esc(p.name) + '</span></div>' +
      '<div class="pd"><div class="pd-media" data-rv="right">' +
      '<div class="pd-main"><img id="pdImg" src="' + esc(img(gal[0], 'f')) + '" alt="' + esc(p.name) + '" fetchpriority="high"></div>' +
      (gal.length > 1 ? '<div class="pd-thumbs" id="thumbs">' + gal.map(function (g, i) { return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : '') + '><img src="' + esc(img(g, 'cs')) + '" alt=""></button>'; }).join('') + '</div>' : '') +
      '</div>' +
      '<div class="pd-info" data-rv="left"><div class="cat-lbl">' + esc(catName(p.category_id)) + '</div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pd-price"><span class="price">' + money(p.price) + '</span>' + (off ? '<del style="color:#B9A99C">' + money(p.compare_price) + '</del>' : '') +
      (p.size ? '<span style="font-size:12.5px;color:var(--muted)">' + esc(p.size) + '</span>' : '') + '</div>' +
      '<p class="desc">' + esc(p.description || '') + '</p>' +
      (ops.length ? '<div class="opt-block"><span>' + esc(txt('t.ui.size', 'اختار المقاس')) + '</span><div class="opt-row" id="opts">' +
        ops.map(function (o, i) { return '<button class="opt' + (i === 0 ? ' on' : '') + '" type="button" data-name="' + esc(o.name) + '" data-add="' + o.add + '">' + esc(o.name) + (o.add ? ' +' + o.add : '') + '</button>'; }).join('') + '</div></div>' : '') +
      '<div class="gift-box" id="giftBox"><label><input type="checkbox" id="giftChk"> ' + esc(txt('t.product.gift', 'أضف تغليف هدية وكارت إهداء (+25 ج.م)')) + '</label>' +
      '<textarea class="inp" id="giftMsg" rows="2" placeholder="' + esc(txt('t.product.card', 'اكتب رسالة الكارت… هنكتبها بخط اليد')) + '"></textarea></div>' +
      '<div class="buy-row"><div class="qty"><button type="button" id="qm">−</button><span id="qn">1</span><button type="button" id="qp">+</button></div>' +
      '<button class="btn btn--block" id="addBtn" type="button">' + esc(txt('t.ui.addcart', 'أضف للسلة')) + '</button></div>' +
      '<div class="pd-meta"><div>' + I.truck + '<span>' + esc(txt('t.product.ship', 'التوصيل 60 ج.م داخل القاهرة والجيزة، ومجاني فوق 1500 ج.م')) + '</span></div>' +
      '<div>' + I.gift + '<span>' + esc(txt('t.product.wrap', 'تغليف هدية وكارت إهداء متاحين مع كل منتج')) + '</span></div>' +
      '<div>' + I.cash + '<span>' + esc(txt('t.product.pay', 'دفع عند الاستلام، أو انستاباي وفودافون كاش')) + '</span></div></div>' +
      '<a class="btn btn--wa btn--block" style="margin-top:14px" href="' + esc(waLink('مرحبًا، عايز أستفسر عن: ' + p.name)) + '" target="_blank" rel="noopener">' + esc(txt('t.product.ask', 'اسأل عن الهدية على واتساب')) + '</a>' +
      '</div></div></div></section>' +
      (sim.length ? '<section style="padding-top:0"><div class="wrap"><div class="sec-head"><div><div class="lbl">' + esc(txt('t.product.sim.small', 'ممكن يعجبك كمان')) + '</div></div></div><div class="grid">' + sim.map(card).join('') + '</div></div></section>' : '');
    var sz = ops.length ? ops[0].name : '', q = 1;
    $$('#thumbs button').forEach(function (b) { b.onclick = function () { $$('#thumbs button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); $('#pdImg').src = img(gal[Number(b.getAttribute('data-i'))], 'f'); }; });
    $$('#opts .opt').forEach(function (b) { b.onclick = function () { $$('#opts .opt').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); sz = b.getAttribute('data-name'); }; });
    $('#qp').onclick = function () { q++; $('#qn').textContent = q; };
    $('#qm').onclick = function () { if (q > 1) { q--; $('#qn').textContent = q; } };
    $('#giftChk').onchange = function () { $('#giftBox').classList.toggle('on', this.checked); };
    $('#addBtn').onclick = function () {
      var wrap = $('#giftChk').checked, msg = wrap ? $('#giftMsg').value.trim() : '';
      add(p.id, sz, q, wrap, msg); openDrawer(true);
    };
  }

  /* ---------- السلة ---------- */
  function pageCart() {
    var box = $('#page'); if (!box) return;
    var ls = lines();
    if (!ls.length) {
      box.innerHTML = '<section><div class="wrap"><div class="empty"><b>' + esc(txt('t.cart.empty', 'السلة فاضية')) + '</b><p>' + esc(txt('t.cart.empty2', 'اختار هدية من المتجر وابدأ الطلب.')) + '</p>' +
        '<a class="btn" style="margin-top:14px" href="shop.html">' + esc(txt('t.ui.backshop', 'رجوع للمتجر')) + '</a></div></div></section>';
      return;
    }
    box.innerHTML = '<section><div class="wrap"><div class="crumbs"><a href="index.html">' + esc(txt('t.shared.2', 'الرئيسية')) + '</a><span>/</span><span>' + esc(txt('t.cart.title', 'السلة')) + '</span></div>' +
      '<div class="sec-head" style="margin-bottom:18px"><div><h2>' + esc(txt('t.cart.title', 'السلة')) + '</h2></div></div>' +
      '<div class="two-col"><div class="panel" id="cartList">' + ls.map(function (l, i) {
        return '<div class="line">' + pic(l.p.img || l.p.image_url, l.p.name, 'cs') +
          '<div><div class="nm">' + esc(l.p.name) + '</div><div class="opt-lbl">' + esc([l.size, l.wrap ? 'تغليف هدية (+25)' : ''].filter(Boolean).join(' · ')) + '</div>' +
          (l.card ? '<div class="opt-lbl">كارت: ' + esc(l.card) + '</div>' : '') +
          '<div class="qty" style="margin-top:6px"><button type="button" data-i="' + i + '" data-q="-1">−</button><span>' + l.qty + '</span><button type="button" data-i="' + i + '" data-q="1">+</button></div>' +
          '<button class="rm" type="button" data-rm="' + i + '">' + esc(txt('t.cart.rm', 'امسح')) + '</button></div>' +
          '<div class="price">' + money(l.total) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="panel"><h2>' + esc(txt('t.cart.summary', 'ملخص الطلب')) + '</h2>' +
      '<div class="sum-row"><span>' + esc(txt('t.cart.subtotal', 'المجموع')) + '</span><span>' + money(subtotal()) + '</span></div>' +
      '<div class="sum-row"><span>' + esc(txt('t.cart.ship', 'الشحن')) + '</span><span id="shipV">' + (subtotal() >= freeOver() && freeOver() ? 'مجاني' : 'يتحدد في الدفع') + '</span></div>' +
      '<div class="sum-row total"><span>' + esc(txt('t.cart.total', 'الإجمالي')) + '</span><span id="totV">' + money(subtotal()) + '</span></div>' +
      '<a class="btn btn--block" style="margin-top:14px" href="checkout.html">' + esc(txt('t.cart.checkout', 'كمّل الطلب')) + '</a>' +
      '<p class="hint">' + esc(txt('t.cart.hint', 'الشحن بيتحدد حسب المحافظة في صفحة الدفع. الشحن مجاني فوق ' + freeOver() + ' ج.م.')) + '</p></div></div></div></section>';
    $$('#cartList [data-q]').forEach(function (b) { b.onclick = function () { var i = Number(b.getAttribute('data-i')); var l = lines()[i]; if (l) { setQty(i, l.qty + Number(b.getAttribute('data-q'))); pageCart(); } }; });
    $$('#cartList [data-rm]').forEach(function (b) { b.onclick = function () { setQty(Number(b.getAttribute('data-rm')), 0); pageCart(); }; });
  }

  /* ---------- الدفع ---------- */
  function pageCheckout() {
    var box = $('#page'); if (!box) return;
    var ls = lines();
    if (!ls.length) { box.innerHTML = '<section><div class="wrap"><div class="empty"><b>' + esc(txt('t.cart.empty', 'السلة فاضية')) + '</b><a class="btn" style="margin-top:14px" href="shop.html">' + esc(txt('t.ui.backshop', 'رجوع للمتجر')) + '</a></div></div></section>'; return; }
    var govs = D.zones.map(function (z) { return z.governorate; });
    box.innerHTML = '<section><div class="wrap"><div class="crumbs"><a href="cart.html">' + esc(txt('t.cart.title', 'السلة')) + '</a><span>/</span><span>' + esc(txt('t.checkout.title', 'إتمام الطلب')) + '</span></div>' +
      '<div class="sec-head" style="margin-bottom:18px"><div><h2>' + esc(txt('t.checkout.title', 'إتمام الطلب')) + '</h2><p class="sub">' + esc(txt('t.checkout.intro', '')) + '</p></div></div>' +
      '<form class="two-col" id="coForm" novalidate><div><div class="panel"><h2>' + esc(txt('t.checkout.3', 'بيانات المرسل')) + '</h2>' +
      '<div class="grid2"><div class="field"><label>' + esc(txt('t.checkout.4', 'اسمك')) + '</label><input class="inp" name="sender" required placeholder="' + esc(txt('t.checkout.5', 'اكتب الاسم')) + '"></div>' +
      '<div class="field"><label>' + esc(txt('t.checkout.6', 'تليفونك')) + '</label><input class="inp" name="senderPhone" inputmode="tel" required placeholder="01xxxxxxxxx" dir="ltr"></div></div></div>' +
      '<div class="panel" style="margin-top:14px"><h2>' + esc(txt('t.checkout.8', 'بيانات المستلم')) + '</h2>' +
      '<div class="grid2"><div class="field"><label>' + esc(txt('t.checkout.9', 'اسم المستلم')) + '</label><input class="inp" name="name" required placeholder="' + esc(txt('t.checkout.10', 'اكتب اسم المستلم')) + '"></div>' +
      '<div class="field"><label>' + esc(txt('t.checkout.11', 'تليفون المستلم')) + '</label><input class="inp" name="phone" inputmode="tel" required placeholder="01xxxxxxxxx" dir="ltr"></div></div>' +
      '<div class="grid2"><div class="field"><label>' + esc(txt('t.checkout.12', 'محافظة الشحن')) + '</label><select class="sel" name="zone" id="zone"><option value="">' + esc(txt('t.checkout.13', 'اختار المحافظة')) + '</option>' +
      govs.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label>' + esc(txt('t.checkout.14', 'تاريخ التسليم')) + '</label><input class="inp" type="date" name="date"></div></div>' +
      '<div class="field"><label>' + esc(txt('t.checkout.15', 'العنوان بالتفصيل')) + '</label><textarea class="inp" name="addr" rows="2" placeholder="' + esc(txt('t.checkout.16', 'اكتب العنوان')) + '"></textarea></div>' +
      '<div class="field"><label>' + esc(txt('t.checkout.17', 'ملاحظات (اختياري)')) + '</label><textarea class="inp" name="note" rows="2" placeholder="رسالة الكارت، وقت مناسب للتسليم…"></textarea></div></div>' +
      '<div class="panel" style="margin-top:14px"><h2>' + esc(txt('t.checkout.18', 'طريقة الدفع')) + '</h2><div class="seg">' +
      '<label><input type="radio" name="pay" value="دفع عند الاستلام" checked>' + esc(txt('t.checkout.19', 'تدفع للمندوب وقت التسليم')) + '</label>' +
      '<label><input type="radio" name="pay" value="انستاباي">' + esc(txt('t.checkout.20', 'هنبعتلك رقم التحويل على واتساب')) + '</label>' +
      '<label><input type="radio" name="pay" value="فودافون كاش">' + esc(txt('t.checkout.21', 'هنبعتلك رقم المحفظة على واتساب')) + '</label></div></div></div>' +
      '<div><div class="panel"><h2>' + esc(txt('t.cart.summary', 'ملخص الطلب')) + '</h2>' +
      ls.map(function (l) { return '<div class="sum-row"><span>' + esc(l.p.name) + ' ×' + l.qty + '</span><span>' + money(l.total) + '</span></div>'; }).join('') +
      '<div class="sum-row"><span>' + esc(txt('t.cart.subtotal', 'المجموع')) + '</span><span>' + money(subtotal()) + '</span></div>' +
      '<div class="sum-row"><span>' + esc(txt('t.cart.ship', 'الشحن')) + '</span><span id="shipV">—</span></div>' +
      '<div class="sum-row total"><span>' + esc(txt('t.cart.total', 'الإجمالي')) + '</span><span id="totV">' + money(subtotal()) + '</span></div>' +
      '<button class="btn btn--block btn--wa" type="submit" style="margin-top:14px">' + esc(txt('t.checkout.22', 'تأكيد الطلب وابعت على واتساب')) + '</button>' +
      '<p class="hint">' + esc(txt('t.checkout.note', '')) + '</p></div></div></form></div></section>';
    function recalc() {
      var g = $('#zone').value, sh = g ? shipFor(g) : null;
      var fee = sh ? (freeOver() && subtotal() >= freeOver() ? 0 : sh.fee) : null;
      $('#shipV').textContent = fee == null ? '—' : (fee === 0 ? 'مجاني' : money(fee));
      $('#totV').textContent = money(subtotal() + (fee || 0));
      return fee || 0;
    }
    $('#zone').onchange = recalc;
    var f = $('#coForm');
    f.onsubmit = function (e) {
      e.preventDefault();
      var d = {}; $$('input,select,textarea', f).forEach(function (x) { if (x.name && (x.type !== 'radio' || x.checked)) d[x.name] = x.value.trim(); });
      if (!d.sender || !d.senderPhone || !d.name || !d.phone || !d.zone || !d.addr) { toast(txt('t.checkout.err', 'كمّل البيانات المطلوبة')); return; }
      var fee = recalc(), total = subtotal() + fee;
      var order = {
        id: 'RZ-' + Date.now().toString(36).toUpperCase(), sender: d.sender, sender_phone: d.senderPhone, recipient: d.name,
        phone: d.phone, governorate: d.zone, address: d.addr, delivery_date: d.date || null, pay: d.pay, note: d.note || '',
        items: ls.map(function (l) { return { name: l.p.name, size: l.size, wrap: l.wrap, card: l.card, qty: l.qty, price: l.unit }; }),
        subtotal: subtotal(), fee: fee, total: total
      };
      var btn = $('button[type=submit]', f); btn.disabled = true;
      fetch(SUPA + '/rest/v1/orders', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H), body: JSON.stringify(order) }).catch(function () { }).then(function () {
        var msg = 'طلب جديد من رمزو\nرقم الطلب: ' + order.id + '\n\n' + ls.map(function (l) { return '• ' + l.p.name + (l.size ? ' (' + l.size + ')' : '') + (l.wrap ? ' + تغليف هدية' : '') + ' ×' + l.qty + ' = ' + money(l.total) + (l.card ? '\n   كارت: ' + l.card : ''); }).join('\n') +
          '\n\nالمجموع: ' + money(order.subtotal) + '\nالشحن: ' + (fee ? money(fee) : 'مجاني') + '\nالإجمالي: ' + money(total) +
          '\n\nالمرسل: ' + order.sender + ' — ' + order.sender_phone + '\nالمستلم: ' + order.recipient + ' — ' + order.phone +
          '\nالمحافظة: ' + order.governorate + '\nالعنوان: ' + order.address + (order.delivery_date ? '\nالتسليم: ' + order.delivery_date : '') +
          '\nالدفع: ' + order.pay + (order.note ? '\nملاحظات: ' + order.note : '');
        window.open(waLink(msg), '_blank');
        saveCart([]); btn.disabled = false;
        toast(txt('t.checkout.done', 'تم استلام طلبك'));
        setTimeout(function () { location.href = 'index.html'; }, 1000);
      });
    };
  }

  /* ---------- عننا وتواصل ---------- */
  function pageAbout() {
    var box = $('#page'); if (!box) return;
    box.innerHTML = '<section><div class="wrap"><div class="crumbs"><a href="index.html">' + esc(txt('t.shared.2', 'الرئيسية')) + '</a><span>/</span><span>' + esc(txt('t.about.title', 'عن رمزو')) + '</span></div>' +
      '<div class="sec-head"><div><div class="lbl">' + esc(txt('t.about.1', 'عننا')) + '</div><h2>' + esc(txt('t.about.head', 'بنجهز الهدية كأنها رايحة لحد من أهلنا')) + '</h2></div></div>' +
      '<div class="two-col"><div class="panel"><p style="color:var(--ink-2);line-height:2;margin-bottom:12px">' + esc(txt('t.about.p1', '')) + '</p>' +
      '<p style="color:var(--ink-2);line-height:2;margin-bottom:12px">' + esc(txt('t.about.p2', '')) + '</p>' +
      '<p style="color:var(--ink-2);line-height:2">' + esc(txt('t.about.p3', '')) + '</p></div>' +
      '<div><div class="panel">' + ['1', '2', '3'].map(function (i) {
        return '<div class="pd-meta" style="border:0;padding:10px 0;margin:0"><div>' + I.gift + '<div><b style="display:block;font-family:\'Messiri\';font-size:16px;color:var(--ink)">' + esc(txt('t.about.f' + i + '.t', '')) + '</b>' +
          '<span style="color:var(--muted);font-size:13px">' + esc(txt('t.about.f' + i + '.d', '')) + '</span></div></div></div>';
      }).join('') + '</div>' +
      '<div class="panel" style="margin-top:14px;background:var(--blush);border-color:var(--rose-3)"><b style="font-family:\'Messiri\';font-size:17px;display:block;margin-bottom:6px">' + esc(txt('t.about.cta.t', 'عايز هدية مخصوصة؟')) + '</b>' +
      '<p style="font-size:13.5px;color:#7B4A3A;line-height:1.8">' + esc(txt('t.about.cta.d', 'بنقدر نخصص الهدية بالاسم والتغليف والكارت. ابعتلنا على واتساب وهنرتبها معاك.')) + '</p>' +
      '<a class="btn btn--wa btn--block" style="margin-top:12px" href="' + esc(waLink('مرحبًا رمزو، عايز هدية مخصصة')) + '" target="_blank" rel="noopener">' + esc(txt('t.footer.10', 'اطلب على واتساب')) + '</a></div></div></div></div></section>';
  }
  function pageContact() {
    var box = $('#page'); if (!box) return;
    var govs = D.zones.slice(0, 30);
    box.innerHTML = '<section><div class="wrap"><div class="crumbs"><a href="index.html">' + esc(txt('t.shared.2', 'الرئيسية')) + '</a><span>/</span><span>' + esc(txt('t.contact.title', 'تواصل معنا')) + '</span></div>' +
      '<div class="sec-head"><div><div class="lbl">' + esc(txt('t.contact.2', 'تواصل معنا')) + '</div><h2>' + esc(txt('t.contact.3', 'تواصل وتوصيل')) + '</h2>' +
      '<p class="sub">' + esc(txt('t.contact.intro', '')) + '</p></div></div>' +
      '<div class="two-col"><div><div class="panel"><h2>' + esc(txt('t.contact.form.title', 'ابعتلنا رسالة')) + '</h2>' +
      '<form id="ctForm"><div class="grid2"><div class="field"><label>' + esc(txt('t.contact.5', 'اسمك')) + '</label><input class="inp" name="n" required></div>' +
      '<div class="field"><label>' + esc(txt('t.contact.6', 'تليفونك')) + '</label><input class="inp" name="p" inputmode="tel" dir="ltr" required></div></div>' +
      '<div class="field"><label>' + esc(txt('t.contact.7', 'رسالتك')) + '</label><textarea class="inp" name="m" rows="3" required></textarea></div>' +
      '<button class="btn btn--wa btn--block" type="submit">' + esc(txt('t.contact.8', 'ابعت على واتساب')) + '</button></form></div>' +
      '<div class="panel" id="ret" style="margin-top:14px"><h2>' + esc(txt('t.contact.ret.title', 'الاستبدال والإرجاع')) + '</h2><p style="font-size:13.5px;color:var(--ink-2);line-height:1.9">' + esc(txt('t.contact.ret.d', '')) + '</p></div></div>' +
      '<div><div class="panel"><h2>' + esc(txt('t.contact.ship.title', 'التوصيل')) + '</h2><p style="font-size:13.5px;color:var(--ink-2);line-height:1.9;margin-bottom:12px">' + esc(txt('t.contact.ship.d', '')) + '</p>' +
      '<div style="max-height:340px;overflow:auto;border:1px solid var(--line);border-radius:12px">' + govs.map(function (z) {
        return '<div class="sum-row" style="padding:8px 12px;border-bottom:1px solid var(--line-2)"><span>' + esc(z.governorate) + '</span><span>' + money(z.price) + ' · ' + esc(z.days || '') + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="panel" style="margin-top:14px"><h2>' + esc(txt('t.contact.shop.t', 'المحل')) + '</h2>' +
      '<div class="pd-meta" style="border:0;padding:0;margin:0"><div>' + I.pin + '<span>' + esc(brand('address')) + '</span></div>' +
      '<div>' + I.clock + '<span>' + esc(brand('hours')) + '</span></div>' +
      '<div>' + I.phone + '<span>' + (brand('phone') ? esc(brand('phone')) : 'واتساب') + '</span></div></div>' +
      '<a class="btn btn--block" style="margin-top:12px" href="' + esc(waLink('مرحبًا رمزو')) + '" target="_blank" rel="noopener">' + esc(txt('t.footer.10', 'اطلب على واتساب')) + '</a></div></div></div></div></section>';
    var f = $('#ctForm');
    f.onsubmit = function (e) {
      e.preventDefault();
      var d = {}; $$('input,textarea', f).forEach(function (x) { d[x.name] = x.value.trim(); });
      if (!d.n || !d.p || !d.m) { toast('كمّل البيانات'); return; }
      window.open(waLink('رسالة من ' + d.n + ' — ' + d.p + '\n' + d.m), '_blank');
    };
  }

  /* ---------- تشغيل ---------- */
  var io = null;
  function reveal() {
    if (!('IntersectionObserver' in window)) { $$('[data-rv]').forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });
    $$('[data-rv]').forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }
  function paintAll() {
    var page = document.body.getAttribute('data-page') || '';
    if (page === 'index' || page === 'home') pageIndex();
    else if (page === 'shop') pageShop();
    else if (page === 'product') pageProduct();
    else if (page === 'cart') pageCart();
    else if (page === 'checkout') pageCheckout();
    else if (page === 'about') pageAbout();
    else if (page === 'contact') pageContact();
    paintCart(); reveal();
    setTimeout(function () { $$('[data-rv]:not(.in)').forEach(function (e) { e.classList.add('in'); }); }, 1500);
    var h = $('header.site');
    var onScroll = function () { if (h) h.classList.toggle('scrolled', window.scrollY > 16); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest && e.target.closest('[data-add]');
      if (addBtn) {
        e.preventDefault();
        var p = byId(addBtn.getAttribute('data-add'));
        if (p) { var o = optsOf(p); add(p.id, o.length ? o[0].name : '', 1, false, ''); openDrawer(true); }
        return;
      }
      var fav = e.target.closest && e.target.closest('[data-fav]');
      if (fav) { e.preventDefault(); fav.classList.toggle('on', toggleFav(fav.getAttribute('data-fav'))); return; }
      if (e.target.closest && e.target.closest('#cartBtn,#mCart')) { e.preventDefault(); openDrawer(true); return; }
      if (e.target.closest && e.target.closest('#drClose,#scrim')) { openDrawer(false); return; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openDrawer(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
