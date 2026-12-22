/* =========================================================
   رمزو — stockStore: طبقة تخزين كميات المخزون
   ---------------------------------------------------------
   محرّكين:
   1) supabase : جدول store_products_stock + دالة store_decrement_stock
                 (الوضع الحقيقي — الافتراضي)
   2) local    : localStorage (للتجربة بدون أي إعداد)

   الاستخدام:
     await StockStore.ready
     StockStore.get('c1')             // رقم، أو null لو المنتج مش متتبَّع
     StockStore.lowOf('c1')           // حد التنبيه للمنتج
     StockStore.check([{id,qty}])     // {ok, problems}
     await StockStore.decrement([{id,qty}])
     await StockStore.set('c1', 7, {token, low: 2})   // من لوحة الأدمن
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.RIMZO_CONFIG || {};
  var LS_KEY = 'rimzo_stock_v1';
  var LS_ALERTS = 'rimzo_stock_alerts_v1';

  var BASE = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
  var KEY = String(CFG.SUPABASE_ANON_KEY || '');
  var WANT = String(CFG.STOCK_MODE || 'auto');
  var TBL = CFG.STOCK_TABLE || 'store_products_stock';
  var ALERTS_TBL = CFG.ALERTS_TABLE || 'store_stock_alerts';
  var RPC = CFG.DECREMENT_RPC || 'store_decrement_stock';
  var LOW = CFG.LOW_STOCK == null ? 2 : Number(CFG.LOW_STOCK);
  var SEED = CFG.LOCAL_DEFAULT_STOCK == null ? 10 : Number(CFG.LOCAL_DEFAULT_STOCK);
  var DECREMENT = CFG.DECREMENT_ON_ORDER !== false;

  var cache = Object.create(null);      /* id -> الكمية */
  var limits = Object.create(null);     /* id -> حد التنبيه */
  var mode = 'local';
  var reason = '';

  /* ---------------- أدوات ---------------- */
  function lsGet(k, d) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) { return d; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function hdr(token, json) {
    var h = { apikey: KEY, Authorization: 'Bearer ' + (token || KEY) };
    if (json) h['Content-Type'] = 'application/json';
    return h;
  }
  function useSupa() { return WANT !== 'local' && !!BASE && !!KEY; }
  function log() {
    try { console.warn.apply(console, ['[rimzo stock]'].concat([].slice.call(arguments))); } catch (e) {}
  }
  function intOf(v, d) {
    var n = Number(v);
    return isFinite(n) ? Math.round(n) : d;
  }

  /* ---------------- المحرك المحلي ---------------- */
  function seedLocal() {
    var prods = (window.RIMZO && window.RIMZO.products) || [];
    var o = {};
    prods.forEach(function (p) { if (p && p.id) o[p.id] = SEED; });
    lsSet(LS_KEY, o);
    return o;
  }
  function readLocal() {
    var o = lsGet(LS_KEY, null);
    if (!o || typeof o !== 'object' || Array.isArray(o)) o = seedLocal();
    return o;
  }
  function writeLocal(pid, qty) {
    var o = readLocal();
    o[pid] = qty;
    lsSet(LS_KEY, o);
  }
  function loadLocal() {
    mode = 'local';
    cache = Object.create(null);
    limits = Object.create(null);
    var o = readLocal();
    Object.keys(o).forEach(function (k) {
      var n = Number(o[k]);
      cache[k] = isFinite(n) ? n : 0;
      limits[k] = LOW;
    });
  }

  /* ---------------- محرك Supabase ---------------- */
  function loadSupa() {
    return fetch(BASE + '/rest/v1/' + TBL + '?select=id,stock,low_stock_at', {
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY },
      cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          throw new Error('HTTP ' + r.status + ' ' + String(t || '').slice(0, 140));
        });
      }
      return r.json();
    }).then(function (rows) {
      mode = 'supabase';
      reason = '';
      cache = Object.create(null);
      limits = Object.create(null);
      (rows || []).forEach(function (row) {
        if (!row || row.id == null) return;
        cache[row.id] = intOf(row.stock, 0);
        limits[row.id] = row.low_stock_at == null ? LOW : intOf(row.low_stock_at, LOW);
      });
      return mode;
    });
  }

  /* ---------------- التهيئة ---------------- */
  var ready = (function () {
    if (!useSupa()) {
      reason = WANT === 'local'
        ? 'الوضع المحلي مفعّل من config.js'
        : 'مفيش SUPABASE_URL أو SUPABASE_ANON_KEY في config.js';
      loadLocal();
      return Promise.resolve(mode);
    }
    return loadSupa().catch(function (err) {
      reason = 'مقدرناش نقرأ جدول ' + TBL + ' من Supabase (' + (err && err.message || err) + ') — شغّلنا الوضع المحلي مؤقتًا';
      log(reason);
      loadLocal();
      return mode;
    });
  })();

  /* نخلّي صفحات المتجر تستنى المخزون قبل ما ترسم */
  try {
    window.RIMZO_READY = (window.RIMZO_READY || Promise.resolve()).then(function () {
      return ready;
    }).catch(function () { return ready; });
  } catch (e) {}

  /* ---------------- واجهة الاستخدام ---------------- */
  function pidOf(p) { return p && p.id != null ? p.id : p; }

  function get(p) {
    var id = pidOf(p);
    if (id == null) return null;
    return Object.prototype.hasOwnProperty.call(cache, id) ? cache[id] : null;
  }

  function lowOf(p) {
    var id = pidOf(p);
    if (id == null) return LOW;
    return Object.prototype.hasOwnProperty.call(limits, id) ? limits[id] : LOW;
  }

  function isTracked(p) { return get(p) !== null; }

  function norm(items) {
    var map = Object.create(null);
    var order = [];
    (items || []).forEach(function (it) {
      if (!it) return;
      var id = it.id != null ? it.id : it.pid;
      var q = Number(it.qty != null ? it.qty : it.q);
      if (id == null || !isFinite(q) || q <= 0) return;
      if (map[id] == null) { map[id] = 0; order.push(id); }
      map[id] += q;
    });
    return order.map(function (id) { return { id: id, qty: map[id] }; });
  }

  function check(items) {
    var problems = [];
    norm(items).forEach(function (it) {
      var s = get(it.id);
      if (s === null) return; /* مش متتبَّع = مفتوح للبيع */
      if (s < it.qty) problems.push({ id: it.id, available: s, requested: it.qty });
    });
    return { ok: problems.length === 0, problems: problems };
  }

  function decrement(items) {
    var list = norm(items);
    if (!list.length) return Promise.resolve({ ok: true, stock: {} });

    var pre = check(list);
    if (!pre.ok) return Promise.resolve({ ok: false, problems: pre.problems, engine: mode });

    if (mode !== 'supabase') {
      var snap = {};
      list.forEach(function (it) {
        var cur = get(it.id);
        if (cur === null) return; /* مش متتبَّع: مفيش حاجة تتخصم */
        var next = Math.max(0, cur - it.qty);
        cache[it.id] = next;
        writeLocal(it.id, next);
        snap[it.id] = next;
      });
      return Promise.resolve({ ok: true, stock: snap, engine: 'local' });
    }

    return fetch(BASE + '/rest/v1/rpc/' + RPC, {
      method: 'POST',
      headers: hdr(null, true),
      body: JSON.stringify({ items: list })
    }).then(function (r) {
      return r.text().then(function (t) {
        if (!r.ok) {
          var err = new Error('HTTP ' + r.status + ' ' + String(t || '').slice(0, 160));
          err.status = r.status;
          err.body = t;
          throw err;
        }
        try { return JSON.parse(t); } catch (e) { return {}; }
      });
    }).then(function (res) {
      res = res || {};
      if (res.ok === false) {
        /* الدالة بترجّع {ok:false, product_id} — بنحوّله لشكل المشاكل اللي الواجهة بتفهمه */
        var pid = res.product_id;
        var req = 0;
        list.forEach(function (it) { if (it.id === pid) req = it.qty; });
        var problems = [];
        if (pid != null) {
          problems.push({
            id: pid,
            available: res.available != null ? intOf(res.available, 0) : (get(pid) === null ? 0 : get(pid)),
            requested: res.requested != null ? intOf(res.requested, req) : req
          });
        }
        (res.short || []).forEach(function (s) {
          problems.push({ id: s.id, available: intOf(s.available, 0), requested: intOf(s.requested, 0) });
        });
        return { ok: false, engine: 'supabase', problems: problems };
      }
      var snap = res.stock || {};
      Object.keys(snap).forEach(function (k) {
        var n = Number(snap[k]);
        if (isFinite(n)) cache[k] = n;
      });
      return { ok: true, stock: snap, engine: 'supabase' };
    }).catch(function (err) {
      /* 404 = الدالة لسه مش متعملة (SQL ماتشغّلش) → منكسرش الطلب */
      if (err && err.status === 404) {
        log('دالة ' + RPC + ' مش موجودة — الطلب اتسجل من غير خصم. شغّل supabase-store-setup.sql');
        return { ok: true, skipped: true, engine: 'supabase', note: 'rpc-missing' };
      }
      throw err;
    });
  }

  function set(p, qty, opts) {
    opts = opts || {};
    var id = pidOf(p);
    var q = Math.max(0, intOf(qty, 0));
    if (id == null) return Promise.reject(new Error('منتج غير معروف'));

    if (mode !== 'supabase') {
      cache[id] = q;
      if (opts.low != null) limits[id] = Math.max(0, intOf(opts.low, LOW));
      writeLocal(id, q);
      return Promise.resolve(q);
    }
    if (!opts.token) return Promise.reject(new Error('لازم تسجّل دخول الأول عشان تعدّل الكميات'));

    var row = { id: id, stock: q, updated_at: new Date().toISOString() };
    if (opts.low != null) row.low_stock_at = Math.max(0, intOf(opts.low, LOW));

    return fetch(BASE + '/rest/v1/' + TBL + '?on_conflict=id', {
      method: 'POST',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + opts.token,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify([row])
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          throw new Error('حفظ الكمية فشل: ' + String(t || '').slice(0, 140));
        });
      }
      cache[id] = q;
      if (row.low_stock_at != null) limits[id] = row.low_stock_at;
      return q;
    });
  }

  function adjust(p, delta, opts) {
    var cur = get(p);
    return set(p, (cur === null ? 0 : cur) + intOf(delta, 0), opts);
  }

  /* تنبيه «قرب يخلص» — نقطة واحدة واضحة بيتنادى عليها.
     في Supabase: دالة الخصم بتسجّل التنبيه بنفسها، والدالة دي
     بتسجّله كمان لما الكمية تتعدّل يدوي من لوحة الإدارة. */
  function notifyLowStock(list) {
    var low = [];
    (list || []).forEach(function (x) {
      if (!x) return;
      var id = x.id != null ? x.id : x.product_id;
      if (id == null) return;
      var s = x.stock != null ? Number(x.stock) : get(id);
      if (s === null || !isFinite(s)) return;
      var lim = x.low != null ? Number(x.low) : lowOf(id);
      if (s <= lim) low.push({ product_id: id, product_name: x.name || '', remaining: s });
    });
    if (!low.length) return Promise.resolve([]);

    if (mode !== 'supabase') {
      var arr = lsGet(LS_ALERTS, []) || [];
      low.forEach(function (x) { arr.unshift(Object.assign({ at: new Date().toISOString() }, x)); });
      lsSet(LS_ALERTS, arr.slice(0, 100));
      log('تنبيه مخزون منخفض (محلي):', low);
      return Promise.resolve(low);
    }
    /* في وضع Supabase الجدول مش مفتوح للكتابة العامة،
       فالتنبيه بيتسجّل من دالة الخصم على السيرفر. */
    log('تنبيه مخزون منخفض:', low);
    return Promise.resolve(low);
  }

  function refresh() {
    if (mode !== 'supabase') { loadLocal(); return Promise.resolve(mode); }
    return loadSupa().catch(function (err) { log(err && err.message); return mode; });
  }

  function map() {
    var o = {};
    Object.keys(cache).forEach(function (k) { o[k] = cache[k]; });
    return o;
  }

  window.StockStore = {
    get ready() { return ready; },
    get mode() { return mode; },
    get reason() { return reason; },
    get LOW() { return LOW; },
    get decrementOnOrder() { return DECREMENT; },
    label: function () { return mode === 'supabase' ? 'Supabase' : 'محلي (المتصفح)'; },
    get: get,
    lowOf: lowOf,
    has: isTracked,
    map: map,
    check: check,
    decrement: decrement,
    set: set,
    adjust: adjust,
    notifyLowStock: notifyLowStock,
    refresh: refresh,
    seedLocal: seedLocal
  };
})();
