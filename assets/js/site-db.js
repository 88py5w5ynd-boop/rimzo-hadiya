/* =========================================================
   رمزو — تحميل بيانات الموقع من قاعدة البيانات
   ---------------------------------------------------------
   بيقرا المنتجات والأقسام وبيانات المحل والشحن والتقييمات
   والمناسبات من Supabase قبل ما الصفحة تترسم، ولو أي حاجة
   فشلت بيرجع لبيانات data.js زي ما هي (الموقع مايقفش أبدًا).
   ========================================================= */
(function () {
  'use strict';
  var CFG = window.RIMZO_CONFIG || {};
  var BASE = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
  var KEY = CFG.SUPABASE_ANON_KEY || '';
  var R = window.RIMZO;
  if (!R || !BASE || !KEY || !window.fetch) return;

  function get(p) {
    return fetch(BASE + '/rest/v1/' + p, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
      .then(function (r) { if (!r.ok) throw new Error('db'); return r.json(); });
  }

  var Q = [
    'products?select=*&order=sort_order.asc,id.asc',
    'categories?select=*&order=sort_order.asc,id.asc',
    'settings?select=key,value',
    'shipping?select=*&order=sort_order.asc,id.asc',
    'reviews?select=*&order=sort_order.asc,id.asc',
    'occasions?select=*&order=sort_order.asc,id.asc'
  ];

  window.RIMZO_DB_READY = Promise.all(Q.map(get)).then(function (res) {
    var prods = res[0], cats = res[1], setts = res[2], ship = res[3], revs = res[4], occ = res[5];
    var S = {};
    (setts || []).forEach(function (r) { S[r.key] = r.value == null ? '' : r.value; });

    /* ---------- المنتجات ---------- */
    if (Array.isArray(prods) && prods.length) {
      R.products = prods.filter(function (p) { return !p.hidden; }).map(function (p) {
        return {
          id: p.id,
          name: p.name,
          cat: p.category_id || '',
          price: Number(p.price) || 0,
          old: p.compare_price ? Number(p.compare_price) : undefined,
          size: p.size || '',
          desc: p.description || '',
          tags: p.tags || [],
          img: p.image_url || '',
          images: p.images || [],
          video: p.video || '',
          opts: (p.opts && p.opts.length) ? p.opts : null,
          sort: Number(p.sort_order) || 100
        };
      });
    }

    /* ---------- الأقسام ---------- */
    if (Array.isArray(cats) && cats.length) {
      R.categories = cats.filter(function (c) { return !c.hidden; }).map(function (c) {
        return { id: c.id, name: c.name, img: c.img || '' };
      });
    }

    /* ---------- بيانات المحل والإعلان والشحن ---------- */
    if (S['brand.name']) R.brand.name = S['brand.name'];
    if (S['brand.tag']) R.brand.tag = S['brand.tag'];
    if (S['brand.whatsapp']) R.brand.whatsapp = S['brand.whatsapp'];
    if (S['brand.phone']) R.brand.phone = S['brand.phone'];
    if (S['brand.email']) R.brand.email = S['brand.email'];
    if (S['brand.address']) R.brand.address = S['brand.address'];
    if (S['brand.hours']) R.brand.hours = S['brand.hours'];
    if (S['brand.city']) R.brand.city = S['brand.city'];
    if (S['brand.area']) R.brand.area = S['brand.area'];
    if (S['brand.facebook']) R.brand.facebook = S['brand.facebook'];
    if (S['brand.instagram']) R.brand.instagram = S['brand.instagram'];
    if (S['brand.tiktok']) R.brand.tiktok = S['brand.tiktok'];

    if (S['announce.text']) {
      var lines = String(S['announce.text']).split('|').filter(Boolean);
      if (lines.length) R.announce = lines;
    }
    R.announceOn = S['announce.on'] !== '0';

    if (S['ship.free'] && !isNaN(Number(S['ship.free']))) R.freeShip = Number(S['ship.free']);
    if (S['ship.def'] && !isNaN(Number(S['ship.def']))) R.defShip = Number(S['ship.def']);

    /* ---------- الشحن ---------- */
    if (Array.isArray(ship) && ship.length) {
      R.zones = ship.map(function (z) {
        return { name: z.governorate, fee: Number(z.price) || 0, days: z.days || '' };
      });
    }

    /* ---------- التقييمات ---------- */
    if (Array.isArray(revs) && revs.length) {
      R.reviews = revs.filter(function (v) { return !v.hidden; }).map(function (v) {
        return { n: v.name || '', c: v.city || '', t: v.body || '', s: Number(v.stars) || 5 };
      });
    }

    /* ---------- المناسبات ---------- */
    if (Array.isArray(occ) && occ.length) {
      var names = occ.filter(function (o) { return !o.hidden; }).map(function (o) { return o.name; }).filter(Boolean);
      if (names.length) R.occasions = names;
    }

    return true;
  }).catch(function () { return false; });
})();
