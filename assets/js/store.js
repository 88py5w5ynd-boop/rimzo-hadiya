/* رمزو — طبقة البيانات: Supabase، ومعاها fallback للبيانات الثابتة في data.js */
(function () {
  'use strict';
  var SUPA = 'https://synmqwwtpxarffkrhpkz.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN5bm1xd3d0cHhhcmZma3JocGt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTgzNzgsImV4cCI6MjExMzE3NDM3OH0.g0cvCsb8FfA7zJPsgdCg65FKiLKEyB9eb1SM6FUKVHQ';
  var R = null;
  /* data.js بيعمل window.RIMZO من جديد، فبنربط بالكائن النهائي وقت التشغيل */
  function bind() { R = window.RIMZO || (window.RIMZO = {}); }
  /* نلغي أي بيانات قديمة محفوظة في متصفح صاحب المحل من اللوحة القديمة */
  window.RIMZO_V2 = 1;
  try { localStorage.removeItem('rimzo_admin_v2'); localStorage.removeItem('rimzo_zones_v1'); } catch (e) {}

  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  function get(path) {
    return fetch(SUPA + '/rest/v1/' + path, { headers: H, cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function isURL(s) { return /^(https?:|data:|blob:|\/)/.test(String(s || '')); }
  /* الصور: إما اسم ملف في assets/img (بيانات قديمة) أو رابط كامل من Storage */
  function img(s, size) { s = String(s || ''); if (!s) return ''; return isURL(s) ? s : 'assets/img/' + s + '-' + (size || 'c') + '.webp'; }
  function imgset(s, a, wa, b, wb) { if (isURL(s) || !s) return ''; return img(s, a) + ' ' + wa + 'w, ' + img(s, b) + ' ' + wb + 'w'; }

  var S = {}; /* settings */

  function applyCats(rows) {
    if (!rows || !rows.length) return;
    R.categories = rows.map(function (c) {
      return { id: c.id, name: c.name, img: c.img || '', hidden: !!c.hidden };
    });
  }
  function applyProducts(rows) {
    if (!rows || !rows.length) return;
    R.products = rows.map(function (p) {
      var o = {
        id: p.id, name: p.name, cat: p.category_id || '', price: num(p.price),
        size: p.size || '', desc: p.description || '', img: (p.images && p.images.length ? p.images[0] : (p.image_url || '')),
        tags: p.tags || [], opts: p.opts || null, hidden: !!p.hidden
      };
      if (p.compare_price != null && num(p.compare_price) > num(p.price)) o.old = num(p.compare_price);
      if (p.images && p.images.length) o.images = p.images;
      return o;
    });
  }
  function applyZones(rows) {
    if (!rows || !rows.length) return;
    R.zones = rows.map(function (z) { return { name: z.governorate, fee: num(z.price), days: z.days || '' }; });
  }
  function applySettings(rows) {
    (rows || []).forEach(function (r) { S[r.key] = r.value == null ? '' : r.value; });
    var b = (R.brand = R.brand || {});
    ['name', 'tag', 'whatsapp', 'phone', 'email', 'address', 'hours', 'city', 'area'].forEach(function (k) {
      if (S['brand.' + k]) b[k] = S['brand.' + k];
    });
    if (S['ship.free']) R.freeShip = num(S['ship.free']);
    if (S['ship.def']) R.defShip = num(S['ship.def']);
    R.announceOn = S['announce.on'] !== '0';
    if (S['announce.text']) R.announce = S['announce.text'].split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    R.texts = {};
    Object.keys(S).forEach(function (k) { if (k.indexOf('t.') === 0) R.texts[k] = S[k]; });
    R.settings = S;
  }

  /* العروض: خصم منتج/قسم، أو اشتري ٢ والتالت هدية */
  function applyOffers(rows) {
    var list = (R.products || []).map(function (p) { return Object.assign({}, p); });
    var promos = [];
    (rows || []).forEach(function (o) {
      if (o.active === false) return;
      var v = num(o.value), t = o.target_id || '';
      if (o.type === 'product') {
        list.forEach(function (p) {
          if (p.id !== t || v <= 0) return;
          if (!p.old || p.old < p.price) p.old = p.price;
          p.price = Math.max(1, Math.round(p.price * (1 - v / 100)));
          promos.push({ small: 'عرض على منتج', title: 'خصم ' + v + '% على ' + p.name, text: p.desc, href: 'product.html?id=' + encodeURIComponent(p.id), img: p.img });
        });
      } else if (o.type === 'category') {
        var cat = (R.categories || []).filter(function (c) { return c.id === t; })[0] || {};
        list.forEach(function (p) {
          if (p.cat !== t || v <= 0) return;
          if (!p.old || p.old < p.price) p.old = p.price;
          p.price = Math.max(1, Math.round(p.price * (1 - v / 100)));
        });
        if (v > 0) promos.push({ small: 'عرض القسم', title: 'خصم ' + v + '% على ' + (cat.name || 'قسم'), text: 'العرض ساري على كل منتجات القسم.', href: 'shop.html?cat=' + encodeURIComponent(t), img: cat.img, pink: true });
      } else if (o.type === 'b2g1') {
        var c2 = (R.categories || []).filter(function (c) { return c.id === t; })[0] || {};
        list.forEach(function (p) { if (!t || t === 'all' || p.cat === t) p.b2g1 = true; });
        promos.push({ small: 'هدية', title: 'اشتري ٢ والتالت هدية', text: t && t !== 'all' ? 'على كل منتجات ' + (c2.name || 'القسم') : 'على كل المنتجات', href: t && t !== 'all' ? 'shop.html?cat=' + encodeURIComponent(t) : 'shop.html', img: c2.img || '' });
      }
    });
    R.products = list;
    R.promos = promos;
  }

  function renderSlides(rows) {
    var track = document.getElementById('hTrack');
    var list = (rows || []).filter(function (s) { return !s.hidden; });
    if (!track || !list.length) return;
    track.innerHTML = list.map(function (s, i) {
      var src = img(s.image_url, 'm'), ss = imgset(s.image_url, 'm', 800, 'w', 1200);
      var pv = img(s.image_url, 'p');
      return '<div class="h-slide"><picture>' + (pv ? '<source media="(max-width:760px)" srcset="' + esc(pv) + '">' : '') +
        '<img src="' + esc(src) + '"' + (ss ? ' srcset="' + ss + '" sizes="100vw"' : '') +
        ' alt="' + esc(s.title || '') + '" width="1200" height="686"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async"></picture>' +
        '<div class="h-in">' + (s.kicker ? '<span class="kicker">' + esc(s.kicker) + '</span>' : '') +
        '<h1>' + esc(s.title || '') + '</h1>' + (s.description ? '<p>' + esc(s.description) + '</p>' : '') +
        '<div class="hero-cta">' +
        (s.btn1_text ? '<a class="btn" href="' + esc(s.btn1_link || '#') + '">' + esc(s.btn1_text) + '</a>' : '') +
        (s.btn2_text ? '<a class="btn btn--light" href="' + esc(s.btn2_link || '#') + '">' + esc(s.btn2_text) + '</a>' : '') +
        '</div></div></div>';
    }).join('');
  }

  function applyReviews(rows) {
    if (!rows || !rows.length) return;
    R.reviews = rows.filter(function (r) { return !r.hidden; }).map(function (r) {
      return { n: r.name || '', c: r.city || '', t: r.body || '', s: Math.max(1, Math.min(5, num(r.stars) || 5)) };
    });
  }
  function applyOccasions(rows) {
    if (!rows) return;
    var list = rows.filter(function (o) { return !o.hidden; }).map(function (o) { return o.name; }).filter(Boolean);
    if (list.length) R.occasions = list;
  }
  function applyPromoRows(rows) {
    R.promoRows = (rows || []).filter(function (p) { return !p.hidden; });
  }

  window.RIMZO_READY = Promise.all([
    get('categories?select=*&order=sort_order.asc,id.asc'),
    get('products?select=*&order=sort_order.asc,id.asc'),
    get('slides?select=*&order=sort_order.asc,id.asc'),
    get('offers?select=*&order=sort_order.asc,id.asc'),
    get('shipping?select=*&order=sort_order.asc,id.asc'),
    get('settings?select=*'),
    get('reviews?select=*&order=sort_order.asc,id.asc'),
    get('promos?select=*&order=sort_order.asc,id.asc'),
    get('occasions?select=*&order=sort_order.asc,id.asc')
  ]).then(function (res) {
    bind();
    applyCats(res[0]);
    applyProducts(res[1]);
    applySettings(res[5]);
    applyZones(res[4]);
    applyReviews(res[6]);
    applyOccasions(res[8]);
    applyPromoRows(res[7]);
    applyOffers(res[3]);
    renderSlides(res[2]);
    window.RIMZO_LIVE = 1;
  }).catch(function (err) {
    window.RIMZO_LIVE = 0;
    try { console.warn('[rimzo] seed data in use:', err && err.message); } catch (e) {}
  });

  /* ---- بعد ما app.js يرسم الصفحة: نصوص وأقسام وهوية من قاعدة البيانات ---- */
  function applyTexts() {
    var T = R.texts || {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
      var v = T[el.getAttribute('data-t')];
      if (v == null || v === '') return;
      if (el.tagName === 'TITLE') { document.title = v; return; }
      if (el.querySelector('svg')) {
        for (var i = 0; i < el.childNodes.length; i++) {
          var n = el.childNodes[i];
          if (n.nodeType === 3 && n.nodeValue.trim()) { n.nodeValue = v + ' '; break; }
        }
      } else { el.innerHTML = v; }
    });
  }

  function applyNav() {
    var cats = (R.categories || []).filter(function (c) { return !c.hidden; });
    if (!cats.length) return;
    var links = cats.map(function (c) { return '<a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + '</a>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.drop, .sheet-cats'), function (el) { el.innerHTML = links; });
    var fu = document.querySelector('.ftr-grid > div:nth-child(2) ul');
    if (fu) fu.innerHTML = cats.slice(0, 5).map(function (c) { return '<li><a href="shop.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + '</a></li>'; }).join('');
  }

  function applyBrand() {
    var b = R.brand || {};
    Array.prototype.forEach.call(document.querySelectorAll('.logo-txt b'), function (e) { if (b.name) e.textContent = b.name; });
    Array.prototype.forEach.call(document.querySelectorAll('.logo-txt small'), function (e) { if (b.tag) e.textContent = b.tag; });
    var fa = document.querySelector('.ftr-about');
    if (fa && R.texts && R.texts['t.footer.about']) fa.innerHTML = R.texts['t.footer.about'];
    var d = String(b.whatsapp || '').replace(/\D/g, '');
    if (d) Array.prototype.forEach.call(document.querySelectorAll('a[href^="https://wa.me/"]'), function (a) { a.setAttribute('href', 'https://wa.me/' + d); });
    if (b.phone) Array.prototype.forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) { a.setAttribute('href', 'tel:' + b.phone); });
    var ph = document.querySelector('[data-t="brand.phone"]');
    if (ph && b.phone) ph.textContent = b.phone;
    /* سوشيال */
    var soc = [['facebook', 'فيسبوك'], ['instagram', 'انستجرام'], ['tiktok', 'تيك توك']].filter(function (x) { return b[x[0]]; });
    if (soc.length) {
      var col = document.querySelectorAll('.ftr-grid > div')[3];
      var ul = col && col.querySelector('ul');
      if (ul) ul.innerHTML = ul.innerHTML + soc.map(function (x) { return '<li><a href="' + esc(b[x[0]]) + '" target="_blank" rel="noopener">' + x[1] + '</a></li>'; }).join('');
    }
    /* اللوجو */
    if (b.logo) {
      Array.prototype.forEach.call(document.querySelectorAll('.logo-mark'), function (m) {
        m.innerHTML = '<img src="' + esc(b.logo) + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';
      });
    }
  }

  function applyPromos() {
    var box = document.getElementById('homePromos');
    if (!box || !window.RIMZO_LIVE) return;
    var rows = R.promoRows || [];
    if (rows.length) {
      box.innerHTML = rows.slice(0, 3).map(function (p, i) {
        var src = img(p.image_url, 'm'), ss = imgset(p.image_url, 'm', 800, 'w', 1200);
        return '<a class="promo' + (p.pink || i === 1 ? ' promo--pink' : '') + '" href="' + esc(p.href || 'shop.html') + '">' +
          (src ? '<img src="' + esc(src) + '"' + (ss ? ' srcset="' + ss + '"' : '') + ' sizes="100vw" alt="' + esc(p.title) + '" loading="lazy" decoding="async" width="1200" height="686">' : '') +
          '<div class="promo-in">' + (p.small ? '<small>' + esc(p.small) + '</small>' : '') +
          '<h3>' + esc(p.title) + '</h3>' + (p.body ? '<p>' + esc(p.body) + '</p>' : '') +
          '<span class="btn btn--sm' + (p.pink || i === 1 ? ' btn--light' : '') + '">' + esc(p.btn || 'شوف العرض') + '</span></div></a>';
      }).join('');
      return;
    }
    var pr = R.promos || [];
    if (!pr.length) return; /* مفيش عروض: نسيب عرض الموقع الأصلي زي ما هو */
    box.innerHTML = pr.slice(0, 2).map(function (p) {
      var src = img(p.img || '', 'm'), ss = imgset(p.img || '', 'm', 800, 'w', 1200);
      return '<a class="promo' + (p.pink ? ' promo--pink' : '') + '" href="' + esc(p.href) + '">' +
        (src ? '<img src="' + esc(src) + '"' + (ss ? ' srcset="' + ss + '" sizes="100vw"' : '') + ' alt="' + esc(p.title) + '" loading="lazy" decoding="async" width="1200" height="686">' : '') +
        '<div class="promo-in"><small>' + esc(p.small) + '</small><h3>' + esc(p.title) + '</h3><p>' + esc(p.text || '') + '</p><span class="btn btn--sm">شوف العرض</span></div></a>';
    }).join('');
  }

  /* شريط الإعلانات فوق: كل سطر من الإعدادات */
  function applyBar() {
    var bar = document.querySelector('.bar');
    if (R.announceOn === false) { if (bar) bar.style.display = 'none'; return; }
    var track = document.getElementById('barTrack');
    if (!track || !window.RIMZO_LIVE) return;
    var items = R.announce || [];
    if (!items.length) { if (bar) bar.style.display = 'none'; return; }
    track.innerHTML = items.map(function (t) { return '<span><i>✦</i>' + esc(t) + '</span>'; }).join('');
  }

  /* صور الصفحات من الإعدادات: data-img="img.about" */
  function applyImgs() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-img]'), function (el) {
      var v = S[el.getAttribute('data-img')];
      if (!v) return;
      var src = isURL(v) ? v : 'assets/img/' + v + (el.tagName === 'IMG' ? '-w.webp' : '');
      if (el.tagName === 'IMG') {
        var ss = isURL(v) ? '' : img(v, 'm') + ' 800w, ' + img(v, 'w') + ' 1200w';
        el.setAttribute('src', src);
        if (ss) el.setAttribute('srcset', ss);
      } else { el.style.backgroundImage = 'url(' + src + ')'; }
    });
  }


  /* نصوص جوّه الكروت والزرار اللي app.js بيرسمها: بنبدّلها بعد الرسم من الإعدادات */
  var UI = [
    ['أضف للسلة', 't.ui.addcart'], ['أضف للمفضلة', 't.ui.addfav'], ['السلة فاضية', 't.ui.emptycart'],
    ['شوف السلة', 't.ui.viewcart'], ['مفيش نتايج للفلتر ده', 't.ui.noresults'], ['امسح الفلاتر', 't.ui.clearfilters'],
    ['كل المنتجات', 't.ui.allproducts'], ['كل المناسبات', 't.ui.alloccs'], ['أي سعر', 't.ui.anyprice'],
    ['أقل من 300', 't.ui.p1'], ['فوق 1000', 't.ui.p4'], ['اختار المقاس', 't.ui.size'],
    ['المنتج مش موجود', 't.ui.notfound'], ['رجوع للمتجر', 't.ui.backshop']
  ];
  function applyUi() {
    if (!window.RIMZO_LIVE) return;
    var T = R.texts || {}, map = {};
    UI.forEach(function (u) { var v = T[u[1]]; if (v) map[u[0]] = v; });
    if (!Object.keys(map).length) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var t = n.nodeValue.trim();
      if (!t || !map[t]) continue;
      var p = n.parentNode;
      if (!p || (p.closest && p.closest('[data-t]'))) continue;
      if (/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.nodeName)) continue;
      n.nodeValue = n.nodeValue.replace(t, map[t]);
    }
  }

  window.RIMZO_AFTER = function () {
    bind();
    applyTexts();
    applyBrand();
    applyNav();
    applyBar();
    applyImgs();
    applyPromos();
    applyUi();
    document.addEventListener('click', function () { setTimeout(applyUi, 30); }, true);
  };

  /* الطلبات بتتحفظ في قاعدة البيانات كمان (جدول store_orders) */
  window.RIMZO_SEND_ORDER = function (o) {
    if (!o || !window.RIMZO_LIVE) return;
    var C = window.RIMZO_CONFIG || {};
    var table = C.ORDERS_TABLE || 'store_orders';
    var base = String(C.SUPABASE_URL || SUPA).replace(/\/+$/, '');
    var row = {
      id: o.id,
      customer: {
        sender: o.sender, sender_phone: o.senderPhone,
        recipient: o.name, phone: o.phone,
        governorate: o.zone, address: o.addr,
        delivery_date: o.date || null, pay: o.pay, note: o.note || ''
      },
      items: o.items,
      total: o.total,
      status: 'pending'
    };
    fetch(base + '/rest/v1/' + table, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H),
      body: JSON.stringify(row)
    }).catch(function () {});
  };

  /* نخلي app.js يستنى البيانات قبل ما يرسم */
  var add = document.addEventListener.bind(document);
  document.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded' && typeof fn === 'function') {
      return add(type, function (e) {
        (window.RIMZO_READY || Promise.resolve()).then(function () {
          try { fn(e); } finally { try { window.RIMZO_AFTER && window.RIMZO_AFTER(); } catch (x) {} }
        });
      }, opts);
    }
    return add(type, fn, opts);
  };
})();
