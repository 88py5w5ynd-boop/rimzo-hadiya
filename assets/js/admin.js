/* لوحة إدارة رمزو — Supabase (Auth + Database + Storage) */
(function () {
  'use strict';
  var SUPA = 'https://synmqwwtpxarffkrhpkz.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN5bm1xd3d0cHhhcmZma3JocGt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTgzNzgsImV4cCI6MjExMzE3NDM3OH0.g0cvCsb8FfA7zJPsgdCg65FKiLKEyB9eb1SM6FUKVHQ';
  var BUCKET = 'product-images';
  var SESS_KEY = 'rimzo_sess_v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var toastT;
  function toast(m) {
    var t = $('#toast'); t.textContent = m; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function confirmBox(msg) {
    return new Promise(function (res) {
      var host = $('#confirmHost');
      host.innerHTML = '<div class="confirm"><div class="confirm-box"><p>' + esc(msg) + '</p><div class="confirm-acts">' +
        '<button class="btn btn--danger" id="cYes" type="button">أيوه، امسح</button>' +
        '<button class="btn btn--ghost" id="cNo" type="button">إلغاء</button></div></div></div>';
      $('#cYes').onclick = function () { host.innerHTML = ''; res(true); };
      $('#cNo').onclick = function () { host.innerHTML = ''; res(false); };
    });
  }

  /* ---------------- session ---------------- */
  function sess() { try { return JSON.parse(localStorage.getItem(SESS_KEY) || 'null'); } catch (e) { return null; } }
  function setSess(s) { try { localStorage.setItem(SESS_KEY, JSON.stringify(s)); } catch (e) {} }
  function clearSess() { try { localStorage.removeItem(SESS_KEY); } catch (e) {} }

  function normSess(j) {
    return { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: (j.user && j.user.email) || '' };
  }
  async function signIn(email, pass) {
    var r = await fetch(SUPA + '/auth/v1/token?grant_type=password', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: pass })
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error_description || j.msg || j.error || 'بيانات الدخول غلط');
    setSess(normSess(j));
  }
  async function refresh() {
    var s = sess(); if (!s || !s.refresh_token) throw new Error('لازم تدخل تاني');
    var r = await fetch(SUPA + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) { clearSess(); throw new Error('لازم تدخل تاني'); }
    setSess(normSess(j));
  }
  async function api(path, opts) {
    opts = opts || {};
    var s = sess(); if (!s) throw new Error('لازم تدخل تاني');
    if (s.expires_at && Date.now() > s.expires_at - 60000) { await refresh(); s = sess(); }
    var h = Object.assign({ apikey: KEY, Authorization: 'Bearer ' + s.access_token }, opts.headers || {});
    var r = await fetch(SUPA + '/rest/v1/' + path, Object.assign({}, opts, { headers: h }));
    if (r.status === 401) { await refresh(); s = sess(); h.Authorization = 'Bearer ' + s.access_token; r = await fetch(SUPA + '/rest/v1/' + path, Object.assign({}, opts, { headers: h })); }
    if (!r.ok) { var tx = await r.text(); throw new Error('خطأ ' + r.status + ': ' + tx.slice(0, 140)); }
    var ct = r.headers.get('content-type') || '';
    return ct.indexOf('json') > -1 ? r.json() : null;
  }

  /* ---------------- images ---------------- */
  function resize(file, max, q) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height, s = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.round(w * s); c.height = Math.round(h * s);
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { b ? res(b) : rej(new Error('الصورة مش مقروءة')); }, 'image/jpeg', q || 0.82);
      };
      img.onerror = function () { rej(new Error('الصورة مش مقروءة')); };
      img.src = URL.createObjectURL(file);
    });
  }
  async function upload(file) {
    var blob = await resize(file, 1400, 0.82);
    var name = Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.jpg';
    var s = sess();
    var r = await fetch(SUPA + '/storage/v1/object/' + BUCKET + '/' + name, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'image/jpeg', 'x-upsert': 'true' },
      body: blob
    });
    if (!r.ok) { var t = await r.text(); throw new Error('رفع الصورة فشل: ' + t.slice(0, 100)); }
    return SUPA + '/storage/v1/object/public/' + BUCKET + '/' + name;
  }

  /* ---------------- state ---------------- */
  var DB = { settings: {}, categories: [], products: [], slides: [], offers: [], shipping: [], orders: [] };
  var TAB = 'products';
  var tmp = {};

  function sget(k) { return DB.settings[k] == null ? '' : DB.settings[k]; }

  async function loadAll() {
    var res = await Promise.all([
      api('settings?select=*'),
      api('categories?select=*&order=sort_order.asc,id.asc'),
      api('products?select=*&order=sort_order.asc,id.asc'),
      api('slides?select=*&order=sort_order.asc,id.asc'),
      api('offers?select=*&order=sort_order.asc,id.asc'),
      api('shipping?select=*&order=sort_order.asc,id.asc')
    ]);
    DB.settings = {};
    (res[0] || []).forEach(function (r) { DB.settings[r.key] = r.value == null ? '' : r.value; });
    DB.categories = res[1] || []; DB.products = res[2] || []; DB.slides = res[3] || [];
    DB.offers = res[4] || []; DB.shipping = res[5] || [];
  }
  async function reload(t) {
    if (t === 'settings') { DB.settings = {}; (await api('settings?select=*') || []).forEach(function (r) { DB.settings[r.key] = r.value == null ? '' : r.value; }); return; }
    var order = 'sort_order.asc,id.asc';
    DB[t] = await api(t + '?select=*&order=' + order) || [];
  }
  async function saveSettings(pairs) {
    await api('settings?on_conflict=key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(pairs)
    });
    pairs.forEach(function (p) { DB.settings[p.key] = p.value; });
  }

  /* ---------------- views ---------------- */
  function catName(id) {
    var c = DB.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '';
  }
  function thumb(src) {
    if (!src) return 'assets/favicon.svg';
    return /^https?:/.test(src) ? src : 'assets/img/' + src + '-cs.webp';
  }
  function money(n) { return Number(n || 0).toLocaleString('en-US'); }

  function viewProducts() {
    var q = (tmp.q || '').trim();
    var list = DB.products.filter(function (p) { return !q || (p.name + ' ' + (p.category_id || '')).indexOf(q) > -1; });
    var html = '<div class="bar-row"><input class="search" id="q" type="search" placeholder="دوّر على منتج" value="' + esc(q) + '"><button class="btn" id="addP" type="button">+ جديد</button></div>' +
      '<p class="muted" style="margin:0 0 10px">' + list.length + ' منتج · الترتيب بالأرقام الأصغر الأول</p>';
    html += list.map(function (p) {
      return '<div class="pcard"><img class="pimg" src="' + esc(thumb(p.images && p.images[0] || p.image_url)) + '" alt="">' +
        '<div class="pmain"><b class="pname">' + esc(p.name) + '</b>' +
        '<div class="pmeta"><span class="pill">' + esc(catName(p.category_id) || 'بدون قسم') + '</span>' +
        '<span class="pill pill--deal">' + money(p.price) + ' ج.م</span>' +
        (p.compare_price ? '<span class="pill">قبل: ' + money(p.compare_price) + '</span>' : '') +
        (p.hidden ? '<span class="pill pill--off">مخفي</span>' : '') +
        (p.sort_order ? '<span class="pill">#' + p.sort_order + '</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + esc(p.id) + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + esc(p.id) + '" type="button">مسح</button></div></div></div>';
    }).join('');
    if (!list.length) html += '<div class="empty"><b>مفيش منتجات</b>اضغط «+ جديد»</div>';
    $('#view').innerHTML = html;
    $('#q').oninput = function () { tmp.q = this.value; viewProducts(); $('#q').focus(); };
    $('#addP').onclick = function () { formProduct(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formProduct(DB.products.filter(function (x) { return x.id === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-del');
        if (!await confirmBox('تمسح المنتج ده خلاص؟')) return;
        try { await api('products?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); await reload('products'); viewProducts(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }

  var PRODUCT_FIELDS = [
    { k: 'name', label: 'اسم المنتج', type: 'text', req: 1 },
    { k: 'category_id', label: 'القسم', type: 'select', opts: function () { return DB.categories.map(function (c) { return [c.id, c.name]; }); } },
    { k: 'price', label: 'السعر (ج.م)', type: 'num' },
    { k: 'compare_price', label: 'قبل الخصم (اختياري)', type: 'num' },
    { k: 'size', label: 'المقاس / الكمية', type: 'text' },
    { k: 'description', label: 'الوصف', type: 'textarea', rows: 4 },
    { k: 'images', label: 'صور المنتج', type: 'images' },
    { k: 'tags', label: 'المناسبات (بينهم فاصلة)', type: 'text' },
    { k: 'sort_order', label: 'الترتيب (رقم)', type: 'num' },
    { k: 'hidden', label: 'مخفي من الموقع', type: 'check' }
  ];

  function formProduct(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', name: '', category_id: '', price: 0, compare_price: '', size: '', description: '', images: [], tags: [], sort_order: 100, hidden: false };
    tmp.imgs = (row && row.images && row.images.length ? row.images.slice() : (row && row.image_url ? [row.image_url] : []));
    openSheet(row ? 'تعديل منتج' : 'منتج جديد', PRODUCT_FIELDS, tmp.row, async function () {
      var o = readForm(PRODUCT_FIELDS, tmp.row);
      if (!o.name) { toast('اكتب اسم المنتج'); return false; }
      var body = {
        id: tmp.row.id || ('p' + Date.now().toString(36)),
        name: o.name, category_id: o.category_id || null, price: Number(o.price) || 0,
        compare_price: o.compare_price === '' ? null : Number(o.compare_price),
        size: o.size || '', description: o.description || '',
        images: tmp.imgs, image_url: tmp.imgs[0] || '',
        tags: String(o.tags || '').split(/[,،]/).map(function (s) { return s.trim(); }).filter(Boolean),
        sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden
      };
      if (tmp.row.id) await api('products?id=eq.' + encodeURIComponent(tmp.row.id), { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('products', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('products'); viewProducts(); toast('اتحفظ');
      return true;
    });
  }

  function viewCats() {
    var html = '<div class="bar-row"><button class="btn" id="addC" type="button">+ قسم جديد</button></div>';
    html += DB.categories.map(function (c) {
      return '<div class="ccard"><div class="ccard-top"><img class="pimg" style="width:52px;height:52px" src="' + esc(thumb(c.img)) + '" alt=""><b style="flex:1 1 auto">' + esc(c.name) + '</b>' +
        (c.hidden ? '<span class="pill pill--off">مخفي</span>' : '') + '<span class="pill">#' + (c.sort_order || 0) + '</span></div>' +
        '<div class="ccard-acts"><button class="btn btn--sm" data-edit="' + esc(c.id) + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + esc(c.id) + '" type="button">مسح</button></div></div>';
    }).join('');
    $('#view').innerHTML = html;
    $('#addC').onclick = function () { formCat(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formCat(DB.categories.filter(function (x) { return x.id === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-del');
        var n = DB.products.filter(function (p) { return p.category_id === id; }).length;
        if (!await confirmBox('تمسح القسم ده؟' + (n ? ' فيه ' + n + ' منتج هيبقوا بدون قسم.' : ''))) return;
        try { await api('categories?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); await reload('categories'); viewCats(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var CAT_FIELDS = [
    { k: 'name', label: 'اسم القسم', type: 'text', req: 1 },
    { k: 'img', label: 'صورة القسم', type: 'images' },
    { k: 'sort_order', label: 'الترتيب', type: 'num' },
    { k: 'hidden', label: 'مخفي من الموقع', type: 'check' }
  ];
  function formCat(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', name: '', img: '', sort_order: 100, hidden: false };
    tmp.imgs = row && row.img ? [row.img] : [];
    openSheet(row ? 'تعديل قسم' : 'قسم جديد', CAT_FIELDS, tmp.row, async function () {
      var o = readForm(CAT_FIELDS, tmp.row);
      if (!o.name) { toast('اكتب اسم القسم'); return false; }
      var body = { id: tmp.row.id || ('cat' + Date.now().toString(36)), name: o.name, img: tmp.imgs[0] || '', sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden };
      if (tmp.row.id) await api('categories?id=eq.' + encodeURIComponent(tmp.row.id), { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('categories', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('categories'); viewCats(); toast('اتحفظ');
      return true;
    });
  }

  function viewSlides() {
    var html = '<div class="bar-row"><button class="btn" id="addS" type="button">+ شريحة جديدة</button></div>';
    html += DB.slides.map(function (s) {
      return '<div class="pcard"><img class="pimg" src="' + esc(thumb(s.image_url)) + '" alt="">' +
        '<div class="pmain"><b class="pname">' + esc(s.title || 'بدون عنوان') + '</b>' +
        '<div class="pmeta"><span class="pill">#' + (s.sort_order || 0) + '</span>' + (s.hidden ? '<span class="pill pill--off">مخفي</span>' : '') +
        (s.btn1_text ? '<span class="pill">' + esc(s.btn1_text) + '</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + s.id + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + s.id + '" type="button">مسح</button></div></div></div>';
    }).join('');
    if (!DB.slides.length) html += '<div class="empty"><b>مفيش شرائح</b>السلايدر هيستخدم الشرائح الثابتة القديمة.</div>';
    $('#view').innerHTML = html;
    $('#addS').onclick = function () { formSlide(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formSlide(DB.slides.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح الشريحة دي؟')) return;
        try { await api('slides?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('slides'); viewSlides(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var SLIDE_FIELDS = [
    { k: 'image_url', label: 'صورة الشريحة', type: 'images' },
    { k: 'kicker', label: 'السطر الصغير فوق', type: 'text' },
    { k: 'title', label: 'العنوان', type: 'text', req: 1 },
    { k: 'description', label: 'الوصف', type: 'textarea', rows: 3 },
    { k: 'btn1_text', label: 'الزرار الأول — النص', type: 'text' },
    { k: 'btn1_link', label: 'الزرار الأول — اللينك', type: 'text' },
    { k: 'btn2_text', label: 'الزرار التاني — النص', type: 'text' },
    { k: 'btn2_link', label: 'الزرار التاني — اللينك', type: 'text' },
    { k: 'sort_order', label: 'الترتيب', type: 'num' },
    { k: 'hidden', label: 'مخفي', type: 'check' }
  ];
  function formSlide(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', image_url: '', kicker: '', title: '', description: '', btn1_text: '', btn1_link: '', btn2_text: '', btn2_link: '', sort_order: 100, hidden: false };
    tmp.imgs = row && row.image_url ? [row.image_url] : [];
    openSheet(row ? 'تعديل شريحة' : 'شريحة جديدة', SLIDE_FIELDS, tmp.row, async function () {
      var o = readForm(SLIDE_FIELDS, tmp.row);
      if (!o.title) { toast('اكتب العنوان'); return false; }
      var body = {
        image_url: tmp.imgs[0] || '', kicker: o.kicker || '', title: o.title, description: o.description || '',
        btn1_text: o.btn1_text || '', btn1_link: o.btn1_link || '', btn2_text: o.btn2_text || '', btn2_link: o.btn2_link || '',
        sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden
      };
      if (tmp.row.id) await api('slides?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('slides', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('slides'); viewSlides(); toast('اتحفظ');
      return true;
    });
  }

  function viewAnnounce() {
    var on = sget('announce.on') !== '0';
    var lines = String(sget('announce.text') || '').split('|').filter(Boolean);
    $('#view').innerHTML = '<div class="card"><label class="switch"><input id="anOn" type="checkbox" ' + (on ? 'checked' : '') + '> الشريط ظاهر في الموقع</label>' +
      '<label for="anTxt">نصوص الشريط (كل سطر يظهر لوحده)</label>' +
      '<textarea id="anTxt" rows="5">' + esc(lines.join('\n')) + '</textarea>' +
      '<button class="btn btn--block" id="anSave" type="button" style="margin-top:14px">حفظ</button>' +
      '<div class="note">الشريط ده اللي بيلف فوق كل صفحة.</div></div>';
    $('#anSave').onclick = async function () {
      var txt = $('#anTxt').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).join('|');
      try { await saveSettings([{ key: 'announce.on', value: $('#anOn').checked ? '1' : '0' }, { key: 'announce.text', value: txt }]); toast('اتحفظ'); }
      catch (e) { toast(e.message); }
    };
  }

  function targets() {
    var out = [['', '— كل المنتجات —']];
    DB.categories.forEach(function (c) { out.push([c.id, 'قسم: ' + c.name]); });
    DB.products.forEach(function (p) { out.push([p.id, 'منتج: ' + p.name]); });
    return out;
  }
  function viewOffers() {
    var html = '<div class="bar-row"><button class="btn" id="addO" type="button">+ عرض جديد</button></div>';
    html += DB.offers.map(function (o) {
      var label = o.type === 'product' ? 'خصم منتج' : o.type === 'category' ? 'خصم قسم' : 'اشتري ٢ والتالت هدية';
      var t = o.type === 'b2g1' ? (o.target_id ? catName(o.target_id) : 'كل المنتجات') : (o.type === 'product' ? (DB.products.filter(function (p) { return p.id === o.target_id; })[0] || {}).name : catName(o.target_id));
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><b>' + label + '</b>' +
        '<span class="pill ' + (o.active ? 'pill--deal' : 'pill--off') + '">' + (o.active ? 'شغال' : 'مقفول') + '</span></div>' +
        '<div class="pmeta" style="margin-top:8px"><span class="pill">' + esc(t || '—') + '</span>' + (o.type !== 'b2g1' ? '<span class="pill">' + o.value + '%</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + o.id + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + o.id + '" type="button">مسح</button></div></div>';
    }).join('');
    if (!DB.offers.length) html += '<div class="empty"><b>مفيش عروض</b>ضيف عرض خصم أو هدية.</div>';
    $('#view').innerHTML = html;
    $('#addO').onclick = function () { formOffer(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formOffer(DB.offers.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح العرض ده؟')) return;
        try { await api('offers?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('offers'); viewOffers(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var OFFER_FIELDS = [
    { k: 'type', label: 'نوع العرض', type: 'select', opts: function () { return [['product', 'خصم على منتج'], ['category', 'خصم على قسم'], ['b2g1', 'اشتري ٢ والتالت هدية']]; } },
    { k: 'target_id', label: 'على إيه', type: 'select', opts: targets },
    { k: 'value', label: 'نسبة الخصم % (مش مهمة في عرض الهدية)', type: 'num' },
    { k: 'active', label: 'شغال', type: 'check' },
    { k: 'sort_order', label: 'الترتيب', type: 'num' }
  ];
  function formOffer(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', type: 'product', target_id: '', value: 10, active: true, sort_order: 100 };
    openSheet(row ? 'تعديل عرض' : 'عرض جديد', OFFER_FIELDS, tmp.row, async function () {
      var o = readForm(OFFER_FIELDS, tmp.row);
      var body = { type: o.type, target_id: o.target_id || '', value: Number(o.value) || 0, active: !!o.active, sort_order: Number(o.sort_order) || 100 };
      if (tmp.row.id) await api('offers?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('offers', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('offers'); viewOffers(); toast('اتحفظ');
      return true;
    });
  }

  function viewShip() {
    var html = '<div class="card"><div class="two"><div><label for="sf">الشحن المجاني فوق (ج.م)</label><input id="sf" type="number" min="0" step="1" value="' + esc(sget('ship.free') || 1500) + '"></div>' +
      '<div><label for="sd">سعر الشحن الافتراضي</label><input id="sd" type="number" min="0" step="1" value="' + esc(sget('ship.def') || 60) + '"></div></div>' +
      '<button class="btn btn--block" id="saveShipTop" type="button" style="margin-top:12px">حفظ</button></div>' +
      '<div class="bar-row"><button class="btn" id="addZ" type="button">+ محافظة</button></div>';
    html += DB.shipping.map(function (z) {
      return '<div class="ccard"><div class="ccard-top"><b style="flex:1 1 auto">' + esc(z.governorate) + '</b><span class="pill">' + money(z.price) + ' ج.م</span><span class="pill">' + esc(z.days || '') + '</span></div>' +
        '<div class="ccard-acts"><button class="btn btn--sm" data-edit="' + z.id + '" type="button">تعديل</button><button class="btn btn--sm btn--danger" data-del="' + z.id + '" type="button">مسح</button></div></div>';
    }).join('');
    $('#view').innerHTML = html;
    $('#saveShipTop').onclick = async function () {
      try { await saveSettings([{ key: 'ship.free', value: String(Number($('#sf').value) || 0) }, { key: 'ship.def', value: String(Number($('#sd').value) || 0) }]); toast('اتحفظ'); }
      catch (e) { toast(e.message); }
    };
    $('#addZ').onclick = function () { formZone(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formZone(DB.shipping.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح المحافظة دي؟')) return;
        try { await api('shipping?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('shipping'); viewShip(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var ZONE_FIELDS = [
    { k: 'governorate', label: 'المحافظة', type: 'text', req: 1 },
    { k: 'price', label: 'سعر الشحن', type: 'num' },
    { k: 'days', label: 'المدة (مثال: 2-3 أيام)', type: 'text' },
    { k: 'sort_order', label: 'الترتيب', type: 'num' }
  ];
  function formZone(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', governorate: '', price: 60, days: '2-3 أيام', sort_order: 100 };
    openSheet(row ? 'تعديل محافظة' : 'محافظة جديدة', ZONE_FIELDS, tmp.row, async function () {
      var o = readForm(ZONE_FIELDS, tmp.row);
      if (!o.governorate) { toast('اكتب اسم المحافظة'); return false; }
      var body = { governorate: o.governorate, price: Number(o.price) || 0, days: o.days || '', sort_order: Number(o.sort_order) || 100 };
      if (tmp.row.id) await api('shipping?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('shipping', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('shipping'); viewShip(); toast('اتحفظ');
      return true;
    });
  }

  var SHOP_FIELDS = [
    { k: 'brand.name', label: 'اسم المحل', type: 'text' },
    { k: 'brand.tag', label: 'السطر تحت الاسم', type: 'text' },
    { k: 'brand.logo', label: 'اللوجو (اختياري)', type: 'images' },
    { k: 'brand.whatsapp', label: 'رقم الواتساب (بكود الدولة)', type: 'text' },
    { k: 'brand.phone', label: 'التليفون', type: 'text' },
    { k: 'brand.email', label: 'الإيميل', type: 'text' },
    { k: 'brand.address', label: 'العنوان', type: 'textarea', rows: 2 },
    { k: 'brand.hours', label: 'المواعيد', type: 'text' },
    { k: 'brand.facebook', label: 'لينك فيسبوك', type: 'text' },
    { k: 'brand.instagram', label: 'لينك انستجرام', type: 'text' },
    { k: 'brand.tiktok', label: 'لينك تيك توك', type: 'text' }
  ];
  function viewShop() {
    tmp.imgs = sget('brand.logo') ? [sget('brand.logo')] : [];
    var html = '<div class="card">' + SHOP_FIELDS.map(function (f) {
      var v = sget(f.k);
      if (f.type === 'images') return imgBlockHTML('logo');
      if (f.type === 'textarea') return '<label for="s_' + f.k + '">' + f.label + '</label><textarea id="s_' + f.k + '" rows="' + (f.rows || 2) + '">' + esc(v) + '</textarea>';
      return '<label for="s_' + f.k + '">' + f.label + '</label><input id="s_' + f.k + '" type="text" value="' + esc(v) + '">';
    }).join('') + '<button class="btn btn--block" id="saveShop" type="button" style="margin-top:16px">حفظ بيانات المحل</button></div>';
    $('#view').innerHTML = html;
    bindImgBlock('logo');
    $('#saveShop').onclick = async function () {
      var pairs = SHOP_FIELDS.filter(function (f) { return f.type !== 'images'; }).map(function (f) { return { key: f.k, value: ($('#s_' + f.k) || {}).value || '' }; });
      pairs.push({ key: 'brand.logo', value: tmp.imgs[0] || '' });
      try { await saveSettings(pairs); toast('اتحفظ'); } catch (e) { toast(e.message); }
    };
  }

  function viewTexts() {
    var keys = Object.keys(DB.settings).filter(function (k) { return k.indexOf('t.') === 0; }).sort();
    var groups = {};
    keys.forEach(function (k) {
      var p = k.split('.')[1] || 'عام';
      (groups[p] = groups[p] || []).push(k);
    });
    var names = { home: 'الرئيسية', shop: 'المتجر', product: 'صفحة المنتج', cart: 'السلة', checkout: 'إتمام الطلب', about: 'عننا', contact: 'تواصل معنا', footer: 'الفوتر' };
    var html = '<div class="note">دي النصوص الثابتة في الصفحات. لو مسحت النص بيرجع للأصلي بعد ما تحفظ صفحة الموقع من جديد.</div>';
    Object.keys(groups).forEach(function (p) {
      html += '<h3 style="margin:18px 0 8px;font-size:16px">' + esc(names[p] || p) + '</h3>';
      groups[p].forEach(function (k) {
        html += '<label for="t_' + k + '">' + esc(k) + '</label><textarea id="t_' + k + '" rows="3">' + esc(DB.settings[k]) + '</textarea>';
      });
    });
    html += '<button class="btn btn--block" id="saveTexts" type="button" style="margin-top:16px">حفظ النصوص</button>';
    $('#view').innerHTML = html;
    $('#saveTexts').onclick = async function () {
      var pairs = keys.map(function (k) { return { key: k, value: $('#t_' + k).value }; });
      try { await saveSettings(pairs); toast('اتحفظ'); } catch (e) { toast(e.message); }
    };
  }

  async function viewOrders() {
    $('#view').innerHTML = '<div class="empty"><b>بنحمّل الطلبات…</b></div>';
    try { DB.orders = await api('orders?select=*&order=created_at.desc&limit=100') || []; }
    catch (e) { $('#view').innerHTML = '<div class="empty"><b>مش قادر أجيب الطلبات</b>' + esc(e.message) + '</div>'; return; }
    if (!DB.orders.length) { $('#view').innerHTML = '<div class="empty"><b>مفيش طلبات لسه</b>أول ما حد يطلب من الموقع هيظهر هنا.</div>'; return; }
    $('#view').innerHTML = DB.orders.map(function (o) {
      var items = Array.isArray(o.items) ? o.items.map(function (i) {
        var pr = DB.products.filter(function (x) { return x.id === i.pid; })[0];
        return (pr ? pr.name : (i.name || i.pid || '')) + ' ×' + (i.qty || 1);
      }).join(' · ') : '';
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(o.id) + '</b><span class="pill">' + esc(new Date(o.created_at).toLocaleString('en-GB')) + '</span></div>' +
        '<div class="oitems">' + esc(o.sender) + ' → ' + esc(o.recipient) + ' · ' + esc(o.governorate) + ' · ' + esc(o.phone) + '</div>' +
        '<div class="oitems">' + esc(items) + '</div>' +
        '<div class="orow"><span>الإجمالي</span><b>' + money(o.total) + ' ج.م</b></div>' +
        '<div class="orow"><span>الدفع</span><span>' + esc(o.pay) + '</span></div>' +
        (o.note ? '<div class="oitems">ملاحظات: ' + esc(o.note) + '</div>' : '') +
        '<div class="ccard-acts"><a class="btn btn--sm btn--ghost" href="https://wa.me/' + String(o.phone || '').replace(/\D/g, '') + '" target="_blank" rel="noopener">واتساب العميل</a>' +
        '<button class="btn btn--sm" data-st="' + esc(o.id) + '" type="button">تم التنفيذ</button></div></div>';
    }).join('');
    $$('[data-st]').forEach(function (b) {
      b.onclick = async function () {
        try { await api('orders?id=eq.' + encodeURIComponent(b.getAttribute('data-st')), { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ status: 'done' }) }); toast('اتعلم كمنفذ'); viewOrders(); }
        catch (e) { toast(e.message); }
      };
    });
  }

  /* ---------------- sheet form engine ---------------- */
  function imgBlockHTML(id) {
    return '<label>الصور</label><div class="imgrow" id="ib_' + id + '"></div>' +
      '<label class="filebtn" for="fi_' + id + '" style="margin-top:8px">📷 اختار صورة من الموبايل<input id="fi_' + id + '" type="file" accept="image/*" multiple></label>' +
      '<p class="muted" style="margin-top:6px">بتتصغّر لوحدها قبل الرفع. أول صورة هي الصورة الأساسية.</p>';
  }
  function paintImgs(id) {
    var box = $('#ib_' + id); if (!box) return;
    box.innerHTML = tmp.imgs.map(function (u, i) {
      return '<div style="position:relative"><img src="' + esc(u) + '" style="width:84px;height:104px;object-fit:cover;border-radius:12px;border:1px solid #EADFD2">' +
        '<button type="button" data-rm="' + i + '" style="position:absolute;top:-6px;left:-6px;width:28px;height:28px;border-radius:50%;border:0;background:#B23A2E;color:#fff;font-weight:700">✕</button></div>';
    }).join('') || '<span class="muted">مفيش صور لسه</span>';
    $$('[data-rm]', box).forEach(function (b) {
      b.onclick = function () { tmp.imgs.splice(Number(b.getAttribute('data-rm')), 1); paintImgs(id); };
    });
  }
  function bindImgBlock(id) {
    paintImgs(id);
    var input = $('#fi_' + id); if (!input) return;
    input.onchange = async function () {
      var files = Array.prototype.slice.call(input.files || []);
      if (!files.length) return;
      toast('بنرفع الصور…');
      try {
        for (var i = 0; i < files.length; i++) tmp.imgs.push(await upload(files[i]));
        paintImgs(id); toast('الصور اترفعت');
      } catch (e) { toast(e.message); }
      input.value = '';
    };
  }

  function fieldHTML(f, v) {
    if (f.type === 'images') return imgBlockHTML('f');
    if (f.type === 'check') return '<label class="switch"><input id="f_' + f.k + '" type="checkbox" ' + (v ? 'checked' : '') + '> ' + f.label + '</label>';
    if (f.type === 'textarea') return '<label for="f_' + f.k + '">' + f.label + '</label><textarea id="f_' + f.k + '" rows="' + (f.rows || 3) + '">' + esc(v) + '</textarea>';
    if (f.type === 'select') {
      var opts = typeof f.opts === 'function' ? f.opts() : f.opts;
      return '<label for="f_' + f.k + '">' + f.label + '</label><select id="f_' + f.k + '">' + opts.map(function (o) {
        return '<option value="' + esc(o[0]) + '"' + (String(v) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select>';
    }
    if (f.type === 'num') return '<label for="f_' + f.k + '">' + f.label + '</label><input id="f_' + f.k + '" type="number" inputmode="decimal" step="1" min="0" value="' + esc(v == null ? '' : v) + '">';
    return '<label for="f_' + f.k + '">' + f.label + '</label><input id="f_' + f.k + '" type="text" value="' + esc(v == null ? '' : v) + '">';
  }
  function readForm(fields, row) {
    var o = {};
    fields.forEach(function (f) {
      if (f.type === 'images') return;
      var el = $('#f_' + f.k); if (!el) return;
      o[f.k] = f.type === 'check' ? el.checked : el.value;
    });
    return o;
  }
  var sheetSave = null;
  function openSheet(title, fields, row, onSave) {
    $('#fTitle').textContent = title;
    var vals = Object.assign({}, row);
    if (fields.some(function (f) { return f.type === 'images'; })) { /* images come from tmp.imgs */ }
    $('#fBody').innerHTML = fields.map(function (f) {
      var v = f.type === 'images' ? '' : vals[f.k];
      if (f.k === 'tags' && Array.isArray(v)) v = v.join('، ');
      return fieldHTML(f, v);
    }).join('');
    if (fields.some(function (f) { return f.type === 'images'; })) bindImgBlock('f');
    sheetSave = onSave;
    $('#sheet').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; sheetSave = null; }
  $('#fCancel').onclick = closeSheet;
  $('#fSave').onclick = async function () {
    if (!sheetSave) return;
    var btn = $('#fSave'); btn.disabled = true;
    try { var ok = await sheetSave(); if (ok !== false) closeSheet(); }
    catch (e) { toast(e.message); }
    finally { btn.disabled = false; }
  };

  /* ---------------- router ---------------- */
  var VIEWS = { products: viewProducts, cats: viewCats, slides: viewSlides, announce: viewAnnounce, offers: viewOffers, ship: viewShip, shop: viewShop, texts: viewTexts, orders: viewOrders };
  function go(tab) {
    TAB = tab;
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab); });
    window.scrollTo(0, 0);
    VIEWS[tab]();
  }

  /* ---------------- boot ---------------- */
  async function enter() {
    $('#gate').hidden = true; $('#app').hidden = false;
    try { await loadAll(); go(TAB); }
    catch (e) { toast(e.message); if (/تدخل/.test(e.message)) { clearSess(); $('#gate').hidden = false; $('#app').hidden = true; } }
  }
  $('#gateForm').onsubmit = async function (e) {
    e.preventDefault();
    var em = $('#em').value.trim(), pw = $('#pw').value;
    if (!em || !pw) { $('#gateErr').textContent = 'اكتب الإيميل وكلمة السر'; return; }
    $('#gateBtn').disabled = true; $('#gateErr').textContent = '';
    try { await signIn(em, pw); await enter(); }
    catch (err) { $('#gateErr').textContent = /Invalid|invalid|credentials/i.test(err.message) ? 'الإيميل أو كلمة السر غلط' : err.message; }
    finally { $('#gateBtn').disabled = false; }
  };
  $('#logout').onclick = function () { clearSess(); location.reload(); };
  $$('#tabs button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-tab')); }; });

  if (sess() && sess().access_token) enter();
  else { $('#gate').hidden = false; }
})();
