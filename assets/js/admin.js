/* لوحة إدارة رمزو — كل التعديلات بتتحفظ في متصفح صاحب المحل (localStorage) */
(function () {
  'use strict';
  var R = window.RIMZO || { brand: {}, products: [], categories: [], zones: [], announce: [] };
  var KEY = 'rimzo_admin_v2', ORD = 'rimzo_orders_v1', SS = 'rimzo_admin_ok_v2';
  var PASS_SHA = 'e46332e8349f82ff463fb5fde92719e05788427b3cd1d6fd6b1e8ffe6a713d85';
  var state = { tab: 'products', q: '', cat: '', open: {}, editId: null, img: null };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return (Number(n) || 0).toLocaleString('en-US') + ' ج.م'; }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var toastT;
  function toast(m) { var t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2400); }
  function askConfirm(msg, cb) {
    var d = document.createElement('div');
    d.className = 'confirm';
    d.innerHTML = '<div class="confirm-box"><p>' + esc(msg) + '</p><div class="confirm-acts">' +
      '<button class="btn btn--block" type="button" data-yes>أيوه، كمّل</button>' +
      '<button class="btn btn--ghost btn--block" type="button" data-no>إلغاء</button></div></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      if (e.target.closest('[data-yes]')) { d.remove(); cb(true); }
      else if (e.target.closest('[data-no]') || e.target === d) { d.remove(); cb(false); }
    });
  }

  /* ---------- store ---------- */
  function seed() {
    var s = { v: 2, cats: [], products: [], zones: [], offers: [], settings: {} };
    s.cats = (R.categories || []).map(function (c) { return { id: c.id, name: c.name, img: c.img || '', hidden: false }; });
    s.products = (R.products || []).map(function (p) { var o = clone(p); o.hidden = !!o.hidden; return o; });
    s.zones = (R.zones || []).map(function (z) { return { name: z.name, fee: +z.fee || 0, days: z.days || '' }; });
    s.settings = {
      whatsapp: (R.brand || {}).whatsapp || '', phone: (R.brand || {}).phone || '',
      address: (R.brand || {}).address || '', hours: (R.brand || {}).hours || '',
      announce: (R.announce || []).join('|'), freeShip: +R.freeShip || 0, defShip: +R.defShip || 0
    };
    return s;
  }
  function norm(d) {
    d = d || {}; d.v = 2; d.cats = d.cats || []; d.products = d.products || [];
    d.zones = d.zones || []; d.offers = d.offers || []; d.settings = d.settings || {};
    return d;
  }
  var DB = (function () {
    try { var raw = localStorage.getItem(KEY); if (raw) { var d = JSON.parse(raw); if (d && d.products && d.cats) return norm(d); } } catch (e) { }
    return seed();
  })();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); localStorage.removeItem('rimzo_admin_v1'); localStorage.removeItem('rimzo_zones_v1'); return true; }
    catch (e) { toast('مساحة المتصفح اتملّت — امسح صورة كبيرة أو صدّر نسخة'); return false; }
  }
  function prod(id) { for (var i = 0; i < DB.products.length; i++) if (DB.products[i].id === id) return DB.products[i]; return null; }
  function prodIdx(id) { for (var i = 0; i < DB.products.length; i++) if (DB.products[i].id === id) return i; return -1; }
  function cat(id) { for (var i = 0; i < DB.cats.length; i++) if (DB.cats[i].id === id) return DB.cats[i]; return null; }
  function catName(id) { var c = cat(id); return c ? c.name : 'بدون قسم'; }
  var PH = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="375"><rect width="300" height="375" fill="#F4E9DC"/><text x="150" y="196" font-size="22" text-anchor="middle" fill="#8B7666" font-family="sans-serif">مفيش صورة</text></svg>');
  function imgSrc(img) { var m = String(img || ''); if (!m) return PH; return /^(data:|blob:|https?:|\/)/.test(m) ? m : 'assets/img/' + m + '-cs.webp'; }
  function offerFor(p) {
    var o = DB.offers.filter(function (x) {
      if (x.on === false) return false;
      if (x.type === 'prod-discount') return x.target === p.id;
      if (x.type === 'cat-discount') return x.target === p.cat;
      if (x.type === 'b2g1') return x.target === p.id || x.target === p.cat;
      return false;
    });
    if (!o.length) return '';
    var x = o[0];
    if (x.type === 'b2g1') return 'اشتري ٢ والتالت هدية';
    return 'خصم ' + (x.mode === 'amount' ? money(x.value) : ((+x.value || 0) + '%'));
  }

  /* ---------- auth ---------- */
  function sha256(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
      var a = new Uint8Array(b), o = '';
      for (var i = 0; i < a.length; i++) o += ('0' + a[i].toString(16)).slice(-2);
      return o;
    });
  }
  function showApp() { $('#gate').hidden = true; $('#app').hidden = false; render(); }
  function showGate() { $('#app').hidden = true; $('#gate').hidden = false; $('#pw').value = ''; $('#gateErr').textContent = ''; }
  $('#gateForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#pw').value;
    if (!v) { $('#gateErr').textContent = 'اكتب كلمة السر'; return; }
    if (!window.crypto || !crypto.subtle) { $('#gateErr').textContent = 'افتح الصفحة من لينك https'; return; }
    sha256(v).then(function (h) {
      if (h === PASS_SHA) { try { sessionStorage.setItem(SS, '1'); } catch (err) { } $('#gateErr').textContent = ''; showApp(); }
      else { $('#gateErr').textContent = 'كلمة السر غلط'; }
    }).catch(function () { $('#gateErr').textContent = 'حصلت مشكلة، جرّب تاني'; });
  });
  $('#logout').addEventListener('click', function () {
    try { sessionStorage.removeItem(SS); } catch (e) { }
    showGate();
    toast('خرجت من اللوحة');
  });

  /* ---------- shell ---------- */
  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (!b) return;
    state.tab = b.getAttribute('data-tab');
    render();
    window.scrollTo(0, 0);
  });
  function render() {
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === state.tab); });
    var v = $('#view');
    if (state.tab === 'products') v.innerHTML = viewProducts();
    else if (state.tab === 'cats') v.innerHTML = viewCats();
    else if (state.tab === 'offers') v.innerHTML = viewOffers();
    else if (state.tab === 'ship') v.innerHTML = viewShip();
    else if (state.tab === 'orders') v.innerHTML = viewOrders();
    else v.innerHTML = viewSettings();
    if (state.tab === 'offers') fillOfferTargets();
  }
  function renderKeep(sel) {
    var el = $(sel), pos = null;
    try { pos = el ? el.selectionStart : null; } catch (e) { }
    render();
    var n = $(sel);
    if (n) { n.focus(); if (pos != null) { try { n.setSelectionRange(pos, pos); } catch (e) { } } }
  }

  /* ---------- products ---------- */
  function viewProducts() {
    var q = state.q.trim().toLowerCase();
    var list = DB.products.filter(function (p) {
      if (state.cat && p.cat !== state.cat) return false;
      if (q && ((p.name || '') + ' ' + catName(p.cat) + ' ' + (p.desc || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var chips = '<div class="chips"><button type="button" data-fcat="" class="' + (state.cat ? '' : 'on') + '">الكل (' + DB.products.length + ')</button>' +
      DB.cats.map(function (c) {
        var n = DB.products.filter(function (p) { return p.cat === c.id; }).length;
        return '<button type="button" data-fcat="' + esc(c.id) + '" class="' + (state.cat === c.id ? 'on' : '') + '">' + esc(c.name) + ' (' + n + ')</button>';
      }).join('') + '</div>';
    var rows = list.map(productCard).join('');
    return '<div class="bar-row"><input class="search" id="pq" type="search" placeholder="دوّر على منتج…" value="' + esc(state.q) + '" aria-label="بحث في المنتجات"><button class="btn btn--sm" type="button" data-act="newprod">+ منتج</button></div>' +
      chips + (list.length ? rows : '<div class="empty"><b>مفيش منتجات بالبحث ده</b>جرّب كلمة تانية أو اختار «الكل».</div>') +
      '<div class="note">السعر بيتغيّر من الخانة اللي جانب كل منتج، وباقي التعديلات من «تعديل». أي حفظ بيظهر على الموقع على طول.</div>';
  }
  function productCard(p) {
    var deal = offerFor(p);
    return '<article class="pcard" data-id="' + esc(p.id) + '">' +
      '<img class="pimg" src="' + esc(imgSrc(p.img)) + '" alt="" loading="lazy" width="64" height="80">' +
      '<div class="pmain">' +
      '<span class="pname">' + esc(p.name) + '</span>' +
      '<div class="pmeta"><span class="pill">' + esc(catName(p.cat)) + '</span>' + (p.hidden ? '<span class="pill pill--off">مخفي</span>' : '') + (deal ? '<span class="pill pill--deal">' + esc(deal) + '</span>' : '') + '</div>' +
      '<div class="prow"><label class="price"><span>السعر</span><input type="number" inputmode="decimal" min="0" step="1" value="' + (+p.price || 0) + '" data-price="' + esc(p.id) + '" aria-label="سعر ' + esc(p.name) + '"></label></div>' +
      '<div class="pacts">' +
      '<button class="btn btn--sm" type="button" data-act="edit" data-id="' + esc(p.id) + '">تعديل</button>' +
      '<button class="btn btn--sm btn--ghost" type="button" data-act="up" data-id="' + esc(p.id) + '" aria-label="طلّع فوق">↑</button>' +
      '<button class="btn btn--sm btn--ghost" type="button" data-act="down" data-id="' + esc(p.id) + '" aria-label="نزّل تحت">↓</button>' +
      '<button class="btn btn--sm btn--danger" type="button" data-act="del" data-id="' + esc(p.id) + '">مسح</button>' +
      '</div></div></article>';
  }
  function moveProd(id, dir) {
    var i = prodIdx(id); if (i < 0) return;
    var p = DB.products[i], j = i + dir;
    while (j >= 0 && j < DB.products.length && DB.products[j].cat !== p.cat) j += dir;
    if (j < 0 || j >= DB.products.length) { toast('ده آخر منتج في القسم'); return; }
    var t = DB.products[i]; DB.products[i] = DB.products[j]; DB.products[j] = t;
    save(); toast('الترتيب اتغيّر'); render();
  }
  function delProd(id) {
    var p = prod(id); if (!p) return;
    askConfirm('تمسح «' + p.name + '» من الموقع؟', function (ok) {
      if (!ok) return;
      DB.products.splice(prodIdx(id), 1);
      save(); toast('المنتج اتمسح'); render();
    });
  }

  /* ---------- product form ---------- */
  function openForm(id) {
    var p = id ? prod(id) : null;
    state.editId = id || null;
    state.img = null;
    $('#fTitle').textContent = id ? 'تعديل منتج' : 'منتج جديد';
    $('#fName').value = p ? (p.name || '') : '';
    $('#fPrice').value = p && p.price ? p.price : '';
    $('#fOld').value = p && p.old ? p.old : '';
    $('#fSize').value = p ? (p.size || '') : '';
    $('#fDesc').value = p ? (p.desc || '') : '';
    $('#fHidden').checked = p ? !!p.hidden : false;
    $('#fCat').innerHTML = DB.cats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('');
    $('#fCat').value = p && p.cat ? p.cat : ((DB.cats[0] || {}).id || '');
    var order = 1;
    if (p) { order = DB.products.filter(function (x) { return x.cat === p.cat; }).indexOf(p) + 1; }
    else { order = DB.products.filter(function (x) { return x.cat === $('#fCat').value; }).length + 1; }
    $('#fOrder').value = order;
    $('#fImgPrev').src = p && p.img ? imgSrc(p.img) : imgSrc((DB.products[0] || {}).img || '');
    $('#fImgNote').textContent = 'أفضل مقاس مربع أو طولي، والصور بتتصغّر لوحدها.';
    $('#sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { try { $('#fName').focus(); } catch (e) { } }, 120);
  }
  function closeForm() { $('#sheet').hidden = true; document.body.style.overflow = ''; state.editId = null; state.img = null; }
  function saveProd() {
    var name = $('#fName').value.trim();
    var price = Math.round(+$('#fPrice').value || 0);
    var oldp = Math.round(+$('#fOld').value || 0);
    var catId = $('#fCat').value;
    if (!name) { toast('اكتب اسم المنتج'); $('#fName').focus(); return; }
    if (!(price > 0)) { toast('اكتب سعر أكبر من صفر'); $('#fPrice').focus(); return; }
    if (!catId) { toast('اختار القسم'); return; }
    var base = state.editId ? prod(state.editId) : null;
    var obj = base ? base : {
      id: uid('p'), name: '', cat: '', price: 0, old: 0, size: '', desc: '', tags: [], opts: null,
      img: (DB.products[0] || {}).img || ''
    };
    obj.name = name; obj.price = price; obj.old = oldp > price ? oldp : 0; obj.cat = catId;
    obj.size = $('#fSize').value.trim(); obj.desc = $('#fDesc').value.trim(); obj.hidden = $('#fHidden').checked;
    if (state.img !== null && state.img !== undefined) obj.img = state.img || PH;
    var isNew = !base;
    if (isNew) DB.products.push(obj);
    var want = Math.max(1, Math.round(+$('#fOrder').value || 1));
    var sameCat = DB.products.filter(function (x) { return x.cat === obj.cat && x.id !== obj.id; });
    var from = prodIdx(obj.id);
    DB.products.splice(from, 1);
    var anchor = sameCat[want - 1];
    var at = anchor ? prodIdx(anchor.id) : DB.products.length;
    DB.products.splice(at, 0, obj);
    if (!save()) { if (isNew) DB.products.splice(prodIdx(obj.id), 1); return; }
    closeForm();
    toast(isNew ? 'المنتج اتضاف' : 'التعديلات اتحفظت');
    state.tab = 'products';
    render();
  }
  $('#fSave').addEventListener('click', saveProd);
  $('#fCancel').addEventListener('click', closeForm);
  $('#fCat').addEventListener('change', function () {
    var cid = $('#fCat').value;
    var n = DB.products.filter(function (x) { return x.cat === cid && x.id !== state.editId; }).length;
    $('#fOrder').value = n + 1;
  });
  $('#fImgClear').addEventListener('click', function () {
    state.img = '';
    $('#fImgPrev').src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="84" height="104"><rect width="84" height="104" fill="#F4E9DC"/><text x="42" y="56" font-size="12" text-anchor="middle" fill="#8B7666">مفيش صورة</text></svg>');
    $('#fImgNote').textContent = 'الصورة هتتشال لما تحفظ.';
  });
  function readImage(file) {
    return new Promise(function (res, rej) {
      if (!file || !/^image\//.test(file.type || '')) return rej(new Error('اختار صورة من الموبايل'));
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
          var s = Math.min(1, 1000 / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * s)), ch = Math.max(1, Math.round(h * s));
          var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
          cv.getContext('2d').drawImage(im, 0, 0, cw, ch);
          var q = 0.82, out = cv.toDataURL('image/jpeg', q);
          while (out.length > 420000 && q > 0.5) { q -= 0.1; out = cv.toDataURL('image/jpeg', q); }
          res(out);
        };
        im.onerror = function () { rej(new Error('الصورة مش مقروءة')); };
        im.src = fr.result;
      };
      fr.onerror = function () { rej(new Error('مش قادر أقرا الملف')); };
      fr.readAsDataURL(file);
    });
  }
  $('#fImg').addEventListener('change', function () {
    var f = this.files && this.files[0];
    var el = this;
    if (!f) return;
    readImage(f).then(function (d) {
      state.img = d;
      $('#fImgPrev').src = d;
      $('#fImgNote').textContent = 'الصورة جاهزة (' + Math.round(d.length / 1024) + ' كيلوبايت) — اضغط حفظ.';
    }).catch(function (err) { toast(err.message || 'مشكلة في الصورة'); });
    el.value = '';
  });

  /* ---------- categories ---------- */
  function viewCats() {
    var html = '<div class="card"><h3>قسم جديد</h3><label for="ncName">اسم القسم</label>' +
      '<input id="ncName" type="text" placeholder="مثال: عرايس وزفاف">' +
      '<button class="btn btn--block" type="button" data-act="newcat" style="margin-top:12px">أضف القسم</button></div>';
    html += DB.cats.map(function (c) {
      var items = DB.products.filter(function (p) { return p.cat === c.id; });
      var open = !!state.open[c.id];
      return '<div class="ccard">' +
        '<div class="ccard-top"><input type="text" value="' + esc(c.name) + '" data-catname="' + esc(c.id) + '" aria-label="اسم القسم">' +
        '<button class="btn btn--sm btn--ghost" type="button" data-act="catopen" data-id="' + esc(c.id) + '">' + items.length + ' منتج ' + (open ? '▴' : '▾') + '</button></div>' +
        '<div class="ccard-acts">' +
        '<button class="btn btn--sm btn--ghost" type="button" data-act="catup" data-id="' + esc(c.id) + '">↑ فوق</button>' +
        '<button class="btn btn--sm btn--ghost" type="button" data-act="catdown" data-id="' + esc(c.id) + '">↓ تحت</button>' +
        '<button class="btn btn--sm btn--ghost" type="button" data-act="cathide" data-id="' + esc(c.id) + '">' + (c.hidden ? 'إظهار' : 'إخفاء') + '</button>' +
        '<button class="btn btn--sm btn--danger" type="button" data-act="catdel" data-id="' + esc(c.id) + '">مسح القسم</button>' +
        '</div>' +
        (open ? '<div class="sub-list">' + (items.length ? items.map(function (p) {
          return '<div class="sub-row"><span>' + esc(p.name) + '</span>' +
            '<button class="btn btn--sm btn--ghost" type="button" data-act="up" data-id="' + esc(p.id) + '" aria-label="فوق">↑</button>' +
            '<button class="btn btn--sm btn--ghost" type="button" data-act="down" data-id="' + esc(p.id) + '" aria-label="تحت">↓</button></div>';
        }).join('') : '<div class="muted">مفيش منتجات في القسم ده</div>') + '</div>' : '') +
        '</div>';
    }).join('');
    return html + '<div class="note">غيّر اسم أي قسم من الخانة اللي جانبه. ↑↓ بيرتّبوا الأقسام في الموقع. مسح قسم فيه منتجات مش مسموح — انقل منتجاته الأول.</div>';
  }
  function moveCat(id, dir) {
    var i = -1;
    for (var k = 0; k < DB.cats.length; k++) if (DB.cats[k].id === id) i = k;
    var j = i + dir;
    if (i < 0 || j < 0 || j >= DB.cats.length) { toast('ده آخر قسم'); return; }
    var t = DB.cats[i]; DB.cats[i] = DB.cats[j]; DB.cats[j] = t;
    save(); toast('ترتيب الأقسام اتغيّر'); render();
  }
  function addCat() {
    var el = $('#ncName');
    var name = el ? el.value.trim() : '';
    if (!name) { toast('اكتب اسم القسم'); if (el) el.focus(); return; }
    var exists = DB.cats.filter(function (c) { return c.name === name; }).length;
    if (exists) { toast('فيه قسم بنفس الاسم'); return; }
    var img = (DB.products[0] || {}).img || (DB.cats[0] || {}).img || '';
    DB.cats.push({ id: 'c' + Date.now().toString(36), name: name, img: img, hidden: false });
    save(); toast('القسم اتضاف'); render();
  }
  function delCat(id) {
    var c = cat(id); if (!c) return;
    var n = DB.products.filter(function (p) { return p.cat === id; }).length;
    if (n) { toast('فيه ' + n + ' منتج في القسم — انقلهم لقسم تاني الأول'); return; }
    askConfirm('تمسح قسم «' + c.name + '»؟', function (ok) {
      if (!ok) return;
      DB.cats = DB.cats.filter(function (x) { return x.id !== id; });
      save(); toast('القسم اتمسح'); render();
    });
  }

  /* ---------- offers ---------- */
  function offerLabel(o) {
    var t = o.type === 'b2g1' ? 'اشتري ٢ والتالت هدية' : (o.mode === 'amount' ? 'خصم ' + money(o.value) : 'خصم ' + (+o.value || 0) + '%');
    var who = o.type === 'cat-discount' ? 'قسم: ' + catName(o.target) : (function () { var p = prod(o.target); return p ? p.name : 'منتج متمسوح'; })();
    return t + ' — ' + who;
  }
  function viewOffers() {
    var html = '<div class="card"><h3>أضف عرض</h3>' +
      '<label for="ofType">نوع العرض</label><select id="ofType">' +
      '<option value="prod-discount">خصم على منتج</option><option value="cat-discount">خصم على قسم</option><option value="b2g1">اشتري ٢ والتالت هدية</option></select>' +
      '<label for="ofTarget">اختار</label><select id="ofTarget"></select>' +
      '<div id="ofValWrap"><div class="two"><div><label for="ofMode">نوع الخصم</label><select id="ofMode"><option value="percent">نسبة %</option><option value="amount">مبلغ ج.م</option></select></div>' +
      '<div><label for="ofVal">القيمة</label><input id="ofVal" type="number" inputmode="decimal" min="0" step="1" placeholder="20"></div></div></div>' +
      '<button class="btn btn--block" type="button" data-act="offadd" style="margin-top:14px">أضف العرض</button></div>';
    html += '<div class="card"><h3>العروض (' + DB.offers.length + ')</h3>' + (DB.offers.length ? DB.offers.map(function (o) {
      return '<div class="sub-row"><span>' + esc(offerLabel(o)) + (o.on === false ? ' (موقوف)' : '') + '</span>' +
        '<button class="btn btn--sm btn--ghost" type="button" data-act="offtoggle" data-id="' + esc(o.id) + '">' + (o.on === false ? 'تشغيل' : 'إيقاف') + '</button>' +
        '<button class="btn btn--sm btn--danger" type="button" data-act="offdel" data-id="' + esc(o.id) + '">مسح</button></div>';
    }).join('') : '<div class="muted">مفيش عروض لسه.</div>') + '</div>';
    return html + '<div class="note">الخصم بيظهر على الموقع بسعر جديد وسعر قديم مشطوب. «اشتري ٢ والتالت هدية» بيتحسب في السلة: كل ٣ قطع بتدفع تمن ٢.</div>';
  }
  function fillOfferTargets() {
    var t = $('#ofType'), s = $('#ofTarget'), w = $('#ofValWrap');
    if (!t || !s) return;
    var type = t.value;
    if (w) w.style.display = type === 'b2g1' ? 'none' : '';
    s.innerHTML = type === 'cat-discount'
      ? DB.cats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('')
      : DB.products.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; }).join('');
  }
  function addOffer() {
    var type = $('#ofType').value, target = $('#ofTarget').value;
    var mode = $('#ofMode') ? $('#ofMode').value : 'percent';
    var val = Math.round(+($('#ofVal') || {}).value || 0);
    if (!target) { toast('اختار المنتج أو القسم'); return; }
    if (type !== 'b2g1' && !(val > 0)) { toast('اكتب قيمة الخصم'); return; }
    if (type === 'b2g1' && DB.offers.some(function (o) { return o.type === 'b2g1' && o.target === target; })) { toast('فيه عرض هدية على المنتج ده بالفعل'); return; }
    DB.offers.push({ id: uid('o'), type: type, target: target, mode: mode, value: val, on: true });
    save(); toast('العرض اتضاف'); render();
  }

  /* ---------- shipping ---------- */
  function viewShip() {
    var s = DB.settings || {};
    var html = '<div class="card"><h3>إعدادات الشحن</h3><div class="two">' +
      '<div><label for="shDef">شحن افتراضي</label><input id="shDef" type="number" inputmode="decimal" min="0" value="' + (+s.defShip || 0) + '"></div>' +
      '<div><label for="shFree">شحن مجاني فوق</label><input id="shFree" type="number" inputmode="decimal" min="0" value="' + (+s.freeShip || 0) + '"></div></div>' +
      '<button class="btn btn--block" type="button" data-act="saveship" style="margin-top:12px">حفظ إعدادات الشحن</button></div>';
    html += '<h3 style="margin:18px 4px 10px">المحافظات (' + DB.zones.length + ')</h3>';
    html += DB.zones.map(function (z, i) {
      return '<div class="ccard"><div class="two">' +
        '<div><label>المحافظة</label><input type="text" value="' + esc(z.name) + '" data-zname="' + i + '" aria-label="اسم المحافظة"></div>' +
        '<div><label>السعر (ج.م)</label><input type="number" inputmode="decimal" min="0" value="' + (+z.fee || 0) + '" data-zfee="' + i + '" aria-label="سعر الشحن"></div></div>' +
        '<div class="two" style="margin-top:8px"><div><label>المدة</label><input type="text" value="' + esc(z.days) + '" data-zdays="' + i + '" aria-label="مدة الشحن"></div>' +
        '<div style="display:flex;align-items:flex-end"><button class="btn btn--danger btn--block" type="button" data-act="zdel" data-id="' + i + '">مسح</button></div></div></div>';
    }).join('');
    html += '<div class="card"><h3>أضف محافظة</h3><label for="znName">الاسم</label><input id="znName" type="text" placeholder="مثال: البحر الأحمر">' +
      '<div class="two"><div><label for="znFee">السعر</label><input id="znFee" type="number" inputmode="decimal" min="0" placeholder="100"></div>' +
      '<div><label for="znDays">المدة</label><input id="znDays" type="text" placeholder="3 أيام"></div></div>' +
      '<button class="btn btn--block" type="button" data-act="zadd" style="margin-top:12px">أضف المحافظة</button></div>';
    return html;
  }
  function saveShip() {
    DB.settings = DB.settings || {};
    DB.settings.defShip = Math.max(0, Math.round(+$('#shDef').value || 0));
    DB.settings.freeShip = Math.max(0, Math.round(+$('#shFree').value || 0));
    save(); toast('إعدادات الشحن اتحفظت');
  }
  function addZone() {
    var name = $('#znName').value.trim();
    if (!name) { toast('اكتب اسم المحافظة'); return; }
    DB.zones.push({ name: name, fee: Math.max(0, Math.round(+$('#znFee').value || 0)), days: $('#znDays').value.trim() || '2-3 أيام' });
    save(); toast('المحافظة اتضافت'); render();
  }

  /* ---------- orders ---------- */
  function orders() { try { return JSON.parse(localStorage.getItem(ORD) || '[]') || []; } catch (e) { return []; } }
  function viewOrders() {
    var list = orders();
    if (!list.length) return '<div class="empty"><b>مفيش طلبات لسه</b>الطلبات اللي بتوصل من صفحة الشراء بتظهر هنا.</div>';
    return list.map(function (o, i) {
      var items = (o.items || []).map(function (it) { var p = prod(it.pid); return (p ? p.name : it.pid) + ' × ' + it.qty; }).join('، ');
      return '<div class="card"><div class="orow"><b>' + esc(o.id) + '</b><span class="muted">' + esc(new Date(o.at).toLocaleString('ar-EG')) + '</span></div>' +
        '<div class="oitems">' + esc(o.sender || '') + ' → ' + esc(o.name || '') + ' · ' + esc(o.zone || '') + ' · ' + esc(o.phone || '') + '</div>' +
        '<div class="oitems">' + esc(items) + '</div>' +
        '<div class="orow"><b>' + money(o.total) + '</b><span class="muted">' + esc(o.pay || '') + '</span></div>' +
        '<div class="ccard-acts"><button class="btn btn--sm btn--ghost" type="button" data-act="ordcopy" data-id="' + i + '">انسخ الطلب</button>' +
        '<button class="btn btn--sm btn--danger" type="button" data-act="orddel" data-id="' + i + '">امسح</button></div></div>';
    }).join('');
  }
  function copyOrder(i) {
    var o = orders()[i]; if (!o) return;
    var txt = 'طلب ' + o.id + '\n' + (o.sender || '') + ' → ' + (o.name || '') + '\n' + (o.zone || '') + ' · ' + (o.phone || '') + '\n' +
      (o.items || []).map(function (it) { var p = prod(it.pid); return '• ' + it.qty + ' × ' + (p ? p.name : it.pid); }).join('\n') + '\nالإجمالي: ' + money(o.total);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('الطلب اتنسخ'); }, function () { toast('مش قادر أنسخ'); });
    else toast('النسخ مش مدعوم هنا');
  }
  function delOrder(i) {
    var list = orders(); if (!list[i]) return;
    askConfirm('تمسح الطلب ' + list[i].id + '؟', function (ok) {
      if (!ok) return;
      list.splice(i, 1);
      try { localStorage.setItem(ORD, JSON.stringify(list)); } catch (e) { }
      toast('الطلب اتمسح'); render();
    });
  }

  /* ---------- settings + data ---------- */
  function viewSettings() {
    var s = DB.settings || {};
    return '<div class="card"><h3>بيانات المحل</h3>' +
      '<label for="stWa">رقم واتساب (دولي من غير +)</label><input id="stWa" type="tel" inputmode="tel" dir="ltr" value="' + esc(s.whatsapp || '') + '">' +
      '<label for="stPhone">رقم التليفون</label><input id="stPhone" type="tel" inputmode="tel" dir="ltr" value="' + esc(s.phone || '') + '">' +
      '<label for="stAddr">العنوان</label><input id="stAddr" type="text" value="' + esc(s.address || '') + '">' +
      '<label for="stHours">المواعيد</label><input id="stHours" type="text" value="' + esc(s.hours || '') + '">' +
      '<label for="stAnn">الشريط العلوي (افصل بين الرسايل بـ |)</label><textarea id="stAnn" rows="3">' + esc(s.announce || '') + '</textarea>' +
      '<button class="btn btn--block" type="button" data-act="savesettings" style="margin-top:14px">حفظ البيانات</button></div>' +
      '<div class="card"><h3>النسخ الاحتياطي</h3><p class="muted">صدّر نسخة من كل بيانات المحل كملف، أو رجّع نسخة قديمة.</p>' +
      '<button class="btn btn--block" type="button" data-act="export" style="margin-top:12px">تصدير نسخة JSON</button>' +
      '<label class="filebtn" for="impFile" style="margin-top:10px">📥 استيراد نسخة JSON<input id="impFile" type="file" accept="application/json,.json" aria-label="استيراد نسخة"></label>' +
      '<button class="btn btn--danger btn--block" type="button" data-act="restore" style="margin-top:10px">رجوع للبيانات الأصلية</button>' +
      '<div class="note">«رجوع للبيانات الأصلية» بيمسح تعديلاتك كلها ويرجّع منتجات وأقسام الموقع الأصلية.</div></div>' +
      '<div class="note">اللوحة دي بتشتغل على المتصفح ده لوحده — التعديلات بتتحفظ على الجهاز اللي بتعدّل منه.</div>';
  }
  function saveSettings() {
    DB.settings = DB.settings || {};
    DB.settings.whatsapp = $('#stWa').value.replace(/\D/g, '');
    DB.settings.phone = $('#stPhone').value.trim();
    DB.settings.address = $('#stAddr').value.trim();
    DB.settings.hours = $('#stHours').value.trim();
    DB.settings.announce = $('#stAnn').value.trim();
    save(); toast('بيانات المحل اتحفظت');
  }
  function exportJSON() {
    try {
      var blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'rimzo-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) { } }, 2000);
      toast('النسخة نزلت كملف');
    } catch (e) { toast('مش قادر أعمل النسخة'); }
  }
  function importJSON(input) {
    var f = input.files && input.files[0];
    if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        if (!d || !d.products || !d.cats) throw new Error('bad');
        askConfirm('هتستبدل كل البيانات الحالية بالنسخة دي. تمام؟', function (ok) {
          if (!ok) return;
          DB = norm(d); save(); toast('النسخة اترجعت'); render();
        });
      } catch (e) { toast('الملف مش نسخة صالحة'); }
    };
    fr.onerror = function () { toast('مش قادر أقرا الملف'); };
    fr.readAsText(f);
    input.value = '';
  }
  function restoreDefaults() {
    askConfirm('هترجع المنتجات والأقسام والشحن للبيانات الأصلية، وكل تعديلاتك هتتمسح. تمام؟', function (ok) {
      if (!ok) return;
      try { localStorage.removeItem(KEY); } catch (e) { }
      DB = seed(); save(); toast('رجعت للبيانات الأصلية'); render();
    });
  }

  /* ---------- events ---------- */
  $('#view').addEventListener('click', function (e) {
    var f = e.target.closest('[data-fcat]');
    if (f) { state.cat = f.getAttribute('data-fcat') || ''; render(); return; }
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var a = b.getAttribute('data-act'), id = b.getAttribute('data-id');
    if (a === 'newprod') return openForm(null);
    if (a === 'edit') return openForm(id);
    if (a === 'del') return delProd(id);
    if (a === 'up') return moveProd(id, -1);
    if (a === 'down') return moveProd(id, 1);
    if (a === 'newcat') return addCat();
    if (a === 'catopen') { state.open[id] = !state.open[id]; return render(); }
    if (a === 'catup') return moveCat(id, -1);
    if (a === 'catdown') return moveCat(id, 1);
    if (a === 'cathide') { var c = cat(id); if (c) { c.hidden = !c.hidden; save(); toast(c.hidden ? 'القسم اتخبّى' : 'القسم ظهر'); render(); } return; }
    if (a === 'catdel') return delCat(id);
    if (a === 'offadd') return addOffer();
    if (a === 'offdel') { DB.offers = DB.offers.filter(function (o) { return o.id !== id; }); save(); toast('العرض اتمسح'); return render(); }
    if (a === 'offtoggle') { DB.offers.forEach(function (o) { if (o.id === id) o.on = (o.on === false); }); save(); toast('العرض اتحدّث'); return render(); }
    if (a === 'zadd') return addZone();
    if (a === 'zdel') { DB.zones.splice(+id, 1); save(); toast('المحافظة اتمسحت'); return render(); }
    if (a === 'saveship') return saveShip();
    if (a === 'savesettings') return saveSettings();
    if (a === 'export') return exportJSON();
    if (a === 'restore') return restoreDefaults();
    if (a === 'orddel') return delOrder(+id);
    if (a === 'ordcopy') return copyOrder(+id);
  });
  $('#view').addEventListener('input', function (e) {
    if (e.target.id === 'pq') { state.q = e.target.value; renderKeep('#pq'); }
  });
  $('#view').addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'ofType') { fillOfferTargets(); return; }
    if (t.id === 'impFile') { importJSON(t); return; }
    if (t.hasAttribute('data-price')) {
      var p = prod(t.getAttribute('data-price'));
      var v = Math.max(0, Math.round(+t.value || 0));
      if (p && v !== +p.price) { p.price = v; if (save()) toast('السعر بقى ' + money(v)); }
      return;
    }
    if (t.hasAttribute('data-catname')) {
      var c = cat(t.getAttribute('data-catname'));
      var nm = t.value.trim();
      if (c && nm && nm !== c.name) { c.name = nm; save(); toast('اسم القسم اتحدّث'); render(); }
      return;
    }
    if (t.hasAttribute('data-zname')) { var i1 = +t.getAttribute('data-zname'); if (DB.zones[i1]) { DB.zones[i1].name = t.value.trim(); save(); toast('المحافظة اتحدّثت'); } return; }
    if (t.hasAttribute('data-zfee')) { var i2 = +t.getAttribute('data-zfee'); if (DB.zones[i2]) { DB.zones[i2].fee = Math.max(0, Math.round(+t.value || 0)); save(); toast('سعر الشحن اتحدّث'); } return; }
    if (t.hasAttribute('data-zdays')) { var i3 = +t.getAttribute('data-zdays'); if (DB.zones[i3]) { DB.zones[i3].days = t.value.trim(); save(); toast('المدة اتحدّثت'); } return; }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#sheet').hidden) closeForm();
  });

  /* ---------- boot ---------- */
  try { if (sessionStorage.getItem(SS) === '1') showApp(); else showGate(); } catch (e) { showGate(); }
})();
