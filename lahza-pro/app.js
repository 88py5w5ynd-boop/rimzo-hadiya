/* لحظة — متجر الهدايا (معاينة تصميم من رمزو) */
(function () {
  var D = window.LZ || { products: [], sections: [], brands: [], govs: [] };
  var CART_KEY = 'lz_pro_cart_v1';
  var ORD_KEY = 'lz_pro_orders_v1';

  function money(n) {
    return Number(n).toLocaleString('en-US') + ' ج.م';
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { return D.products.filter(function (p) { return p.id === id; })[0]; }
  function secOf(id) { return D.sections.filter(function (s) { return s.id === id; })[0]; }
  function brandOf(id) { return D.brands.filter(function (b) { return b.id === id; })[0]; }
  function stars(r) { return '★ ' + Number(r).toFixed(1); }

  /* ---------- السلة ---------- */
  function cartRead() {
    try { var v = JSON.parse(localStorage.getItem(CART_KEY)); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function cartSave(v) { try { localStorage.setItem(CART_KEY, JSON.stringify(v)); } catch (e) {} }
  function cartCount() { return cartRead().reduce(function (s, x) { return s + x.q; }, 0); }
  function cartSub() {
    return cartRead().reduce(function (s, x) {
      var p = byId(x.id); return s + (p ? p.price * x.q : 0);
    }, 0);
  }
  function addToCart(id, q) {
    var p = byId(id); if (!p) return;
    q = q || 1;
    var c = cartRead(), row = c.filter(function (x) { return x.id === id; })[0];
    if (row) row.q += q; else c.push({ id: id, q: q });
    cartSave(c); paintBadges(); toast('اتضاف للسلة — ' + p.name);
  }
  function setQty(id, delta) {
    var c = cartRead(), row = c.filter(function (x) { return x.id === id; })[0];
    if (!row) return;
    row.q += delta;
    if (row.q <= 0) c = c.filter(function (x) { return x.id !== id; });
    cartSave(c); paintBadges(); renderCart();
  }
  function removeItem(id) {
    cartSave(cartRead().filter(function (x) { return x.id !== id; }));
    paintBadges(); renderCart();
  }
  function paintBadges() {
    var n = cartCount();
    $$('.js-count').forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
  }
  var tt;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- كارت المنتج ---------- */
  function cardHTML(p) {
    var b = brandOf(p.brand) || {};
    var badge = '';
    if (p.badge) {
      var cls = p.badgeType === 'hot' ? ' hot' : (p.badgeType === 'new' ? ' new' : '');
      badge = '<span class="p-badge' + cls + '">' + esc(p.badge) + '</span>';
    }
    return '<article class="p-card" data-rv>' +
      '<a class="p-img" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        '<img src="img/' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' + badge +
      '</a>' +
      '<div class="p-body">' +
        '<a class="p-brand" href="brand-' + esc(p.brand) + '.html">' + esc(b.name || '') + '</a>' +
        '<a class="p-name" href="product.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + '</a>' +
        '<span class="p-rate"><b>' + stars(p.rating) + '</b> · ' + p.reviews + ' تقييم</span>' +
        '<div class="p-foot">' +
          '<span class="p-price">' + money(p.price) + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</span>' +
          '<button class="add-btn" data-add="' + esc(p.id) + '" aria-label="ضيف للسلة">+</button>' +
        '</div>' +
      '</div></article>';
  }
  function paintGrid(el, list) {
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<div class="empty" style="grid-column:1/-1"><b>مفيش نتايج</b><p>جرّب كلمة تانية أو شيل الفلاتر.</p><a class="btn sm" href="shop.html">كل المنتجات</a></div>';
      return;
    }
    el.innerHTML = list.map(cardHTML).join('');
    reveal();
  }

  /* ---------- ظهور تدريجي ---------- */
  var io = null;
  function reveal() {
    var els = $$('[data-rv]:not(.in)');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (e) { e.classList.add('in'); }); return;
    }
    if (!io) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    }
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- شبكات مبنية على data-scope ---------- */
  function scopeList(scope) {
    if (!scope || scope === 'all') return D.products.slice();
    var parts = scope.split(':');
    if (parts[0] === 'section') return D.products.filter(function (p) { return p.section === parts[1]; });
    if (parts[0] === 'brand') return D.products.filter(function (p) { return p.brand === parts[1]; });
    if (parts[0] === 'featured') {
      return D.products.filter(function (p) { return p.featured; });
    }
    if (parts[0] === 'related') {
      var base = byId(parts[1]) || {};
      return D.products.filter(function (p) { return p.section === base.section && p.id !== base.id; }).slice(0, 6);
    }
    if (parts[0] === 'new') return D.products.filter(function (p) { return p.badgeType === 'new'; }).slice(0, 8);
    return D.products.slice();
  }
  function paintScoped() {
    $$('[data-grid]').forEach(function (el) {
      paintGrid(el, scopeList(el.getAttribute('data-scope')));
    });
  }

  /* ---------- المتجر: بحث + فلتر + ترتيب ---------- */
  function initShop() {
    var grid = $('#grid'); if (!grid) return;
    var params = new URLSearchParams(location.search);
    var state = {
      q: params.get('q') || '',
      section: params.get('section') || 'all',
      brand: params.get('brand') || 'all',
      max: parseInt(params.get('max') || '4000', 10),
      sort: params.get('sort') || 'pop'
    };
    var qInput = $('#q'), maxInput = $('#maxPrice'), maxVal = $('#maxVal');
    if (qInput) qInput.value = state.q;
    if (maxInput) { maxInput.value = state.max; }
    if (maxVal) maxVal.textContent = money(state.max);

    function chipsPaint() {
      $$('[data-chip]').forEach(function (c) {
        var kind = c.getAttribute('data-kind'), val = c.getAttribute('data-chip');
        c.classList.toggle('on', state[kind] === val);
      });
    }
    function run() {
      var q = state.q.trim().toLowerCase();
      var list = D.products.filter(function (p) {
        if (state.section !== 'all' && p.section !== state.section) return false;
        if (state.brand !== 'all' && p.brand !== state.brand) return false;
        if (p.price > state.max) return false;
        if (q) {
          var b = brandOf(p.brand) || {};
          var hay = (p.name + ' ' + (b.name || '') + ' ' + p.desc + ' ' + (p.tags || []).join(' ') + ' ' + (secOf(p.section) || {}).name).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
      if (state.sort === 'cheap') list.sort(function (a, b) { return a.price - b.price; });
      else if (state.sort === 'rich') list.sort(function (a, b) { return b.price - a.price; });
      else if (state.sort === 'rate') list.sort(function (a, b) { return b.rating - a.rating; });
      else list.sort(function (a, b) { return (b.reviews * b.rating) - (a.reviews * a.rating); });
      var cnt = $('#count');
      if (cnt) cnt.textContent = list.length ? (list.length + ' منتج') : 'مفيش نتايج';
      paintGrid(grid, list);
      chipsPaint();
    }
    $$('[data-chip]').forEach(function (c) {
      c.addEventListener('click', function () {
        var kind = c.getAttribute('data-kind');
        var val = c.getAttribute('data-chip');
        state[kind] = (kind === 'section' || kind === 'brand') ? val : val;
        if (kind === 'sort') state.sort = val;
        run();
      });
    });
    if (qInput) qInput.addEventListener('input', function () { state.q = qInput.value; run(); });
    if (maxInput) maxInput.addEventListener('input', function () {
      state.max = parseInt(maxInput.value, 10);
      if (maxVal) maxVal.textContent = money(state.max);
      run();
    });
    var clear = $('#clearFilters');
    if (clear) clear.addEventListener('click', function () {
      state = { q: '', section: 'all', brand: 'all', max: 4000, sort: 'pop' };
      if (qInput) qInput.value = '';
      if (maxInput) maxInput.value = 4000;
      if (maxVal) maxVal.textContent = money(4000);
      run();
    });
    run();
  }

  /* ---------- صفحة البحث ---------- */
  function initSearch() {
    var grid = $('#sgrid'); if (!grid) return;
    var input = $('#sq');
    var params = new URLSearchParams(location.search);
    var initial = params.get('q') || '';
    if (input) input.value = initial;
    function run() {
      var q = (input.value || '').trim().toLowerCase();
      var head = $('#shead');
      if (!q) {
        if (head) head.textContent = 'اكتب اسم حاجة أو براند — أو دوس على كلمة من اللي تحت';
        paintGrid(grid, D.products.filter(function (p) { return p.featured; }).slice(0, 8));
        return;
      }
      var list = D.products.filter(function (p) {
        var b = brandOf(p.brand) || {};
        var hay = (p.name + ' ' + (b.name || '') + ' ' + p.desc + ' ' + (p.tags || []).join(' ') + ' ' + (secOf(p.section) || {}).name).toLowerCase();
        return hay.indexOf(q) > -1;
      });
      if (head) head.textContent = list.length ? (list.length + ' نتيجة لـ «' + q + '»') : 'مفيش حاجة اسمها «' + q + '» — جرّب كلمة تانية';
      paintGrid(grid, list);
    }
    if (input) {
      input.addEventListener('input', run);
      var f = $('#searchForm');
      if (f) f.addEventListener('submit', function (e) { e.preventDefault(); run(); input.blur(); });
    }
    $$('[data-sugg]').forEach(function (b) {
      b.addEventListener('click', function () { if (input) { input.value = b.getAttribute('data-sugg'); run(); } });
    });
    run();
  }

  /* ---------- صفحة المنتج ---------- */
  function initProduct() {
    var root = $('#pdp'); if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = byId(id);
    if (!p) {
      root.innerHTML = '<div class="empty"><b>المنتج مش موجود</b><p>يمكن اللينك قديم أو المنتج اتشال من المعاينة.</p><a class="btn sm" href="shop.html">شوف المتجر</a></div>';
      return;
    }
    var b = brandOf(p.brand) || {}, s = secOf(p.section) || {};
    document.title = p.name + ' — لحظة';
    var imgs = (p.imgs && p.imgs.length ? p.imgs : [p.img]);
    var off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    var html = '' +
      '<nav class="crumbs"><a href="index.html">الرئيسية</a> › <a href="cat-' + esc(p.section) + '.html">' + esc(s.name) + '</a> › <span>' + esc(p.name) + '</span></nav>' +
      '<div class="pd-2col">' +
        '<div class="gal">' +
          '<div class="main"><img id="galMain" src="img/' + esc(imgs[0]) + '" alt="' + esc(p.name) + '"></div>' +
          (imgs.length > 1 ? '<div class="thumbs">' + imgs.map(function (im, i) {
            return '<button class="' + (i === 0 ? 'on' : '') + '" data-thumb="img/' + esc(im) + '"><img src="img/' + esc(im) + '" alt=""></button>';
          }).join('') + '</div>' : '') +
        '</div>' +
        '<div>' +
          '<div class="pd-top"><a class="p-brand" href="brand-' + esc(p.brand) + '.html">' + esc(b.name) + '</a>' +
            '<span class="rate-pill">' + stars(p.rating) + ' (' + p.reviews + ')</span></div>' +
          '<h1 class="pd-h1">' + esc(p.name) + '</h1>' +
          '<div class="pd-price"><b>' + money(p.price) + '</b>' +
            (p.old ? '<s>' + money(p.old) + '</s><em>وفّر ' + off + '%</em>' : '') + '</div>' +
          '<p class="pd-desc">' + esc(p.desc) + '</p>' +
          '<div class="qty-row">' +
            '<div class="stepper"><button data-pq="-1" aria-label="أنقص">−</button><b id="pq">1</b><button data-pq="1" aria-label="زود">+</button></div>' +
            '<span style="font-size:12px;font-weight:700;color:var(--muted)">' + (p.stock > 5 ? 'متوفر في المخزن' : 'آخر ' + p.stock + ' قطع') + '</span>' +
          '</div>' +
          '<button class="btn wide" id="addBtn">ضيف للسلة</button>' +
          '<div style="display:flex;gap:9px;margin-top:9px">' +
            '<button class="btn alt wide sm" id="buyBtn">اطلب على طول</button>' +
          '</div>' +
          '<div class="info-box"><b>توصيل لكل الـ٢٧ محافظة</b><p>القاهرة والجيزة توصيل نفس اليوم لو الطلب قبل ٤ العصر. الشيبينج بيتحدد حسب المحافظة في صفحة الطلب — ومجاني فوق ' + money(D.freeShip) + '.</p></div>' +
          '<div class="acc open"><button type="button">المواصفات <span>+</span></button><div class="acc-body">' +
            (p.specs || []).map(function (sp) { return '<div class="spec"><span>' + esc(sp[0]) + '</span><b>' + esc(sp[1]) + '</b></div>'; }).join('') +
          '</div></div>' +
          '<div class="acc"><button type="button">التغليف والدفع <span>+</span></button><div class="acc-body">التغليف هاند ميد مع كارت بخط اليد ومكتوب عليه اللي تحبه. الدفع عند الاستلام، أو تحويل إنستاباي قبل الشحن (في المعاينة دي مفيش دفع حقيقي).</div></div>' +
          '<div class="acc"><button type="button">الاستبدال <span>+</span></button><div class="acc-body">الورد بيتجهز يوم الشحن، فمش بيتقبل استرجاع بعد الاستلام. باقي المنتجات ليها استبدال ٣ أيام لو التغليف مغلق.</div></div>' +
        '</div>' +
      '</div>' +
      '<section class="section"><div class="sec-head"><h2 class="display">حاجات شبهها</h2><a class="more" href="cat-' + esc(p.section) + '.html">كل ' + esc(s.name) + '</a></div>' +
        '<div class="p-grid" id="rel"></div></section>';
    root.innerHTML = html;
    paintGrid($('#rel'), scopeList('related:' + p.id));

    var qty = 1, qEl = $('#pq');
    $$('[data-pq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        qty = Math.max(1, Math.min(20, qty + parseInt(btn.getAttribute('data-pq'), 10)));
        qEl.textContent = qty;
      });
    });
    $$('[data-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        $('#galMain').src = btn.getAttribute('data-thumb');
        $$('[data-thumb]').forEach(function (x) { x.classList.remove('on'); });
        btn.classList.add('on');
      });
    });
    $('#addBtn').addEventListener('click', function () { addToCart(p.id, qty); });
    $('#buyBtn').addEventListener('click', function () { addToCart(p.id, qty); setTimeout(function () { location.href = 'checkout.html'; }, 350); });
    $$('.acc > button').forEach(function (btn) {
      btn.addEventListener('click', function () { btn.parentNode.classList.toggle('open'); });
    });
    reveal();
  }

  /* ---------- السلة ---------- */
  function renderCart() {
    var list = $('#cartList'); if (!list) return;
    var c = cartRead();
    var empty = $('#cartEmpty'), act = $('#cartAct');
    if (!c.length) {
      list.innerHTML = '';
      if (empty) empty.hidden = false;
      if (act) act.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    if (act) act.hidden = false;
    list.innerHTML = c.map(function (x) {
      var p = byId(x.id); if (!p) return '';
      return '<div class="crow">' +
        '<img src="img/' + esc(p.img) + '" alt="' + esc(p.name) + '">' +
        '<div class="cinfo"><b>' + esc(p.name) + '</b><small>' + esc((brandOf(p.brand) || {}).name || '') + '</small>' +
        '<span class="cp">' + money(p.price * x.q) + '</span></div>' +
        '<div class="cqty"><button data-q="-1" data-id="' + esc(p.id) + '" aria-label="أنقص">−</button><b>' + x.q + '</b><button data-q="1" data-id="' + esc(p.id) + '" aria-label="زود">+</button></div>' +
        '<button class="cdel" data-del="' + esc(p.id) + '" aria-label="احذف">×</button></div>';
    }).join('');
    var sub = cartSub();
    var t = $('#cartSub'); if (t) t.textContent = money(sub);
    var t2 = $('#cartSub2'); if (t2) t2.textContent = money(sub);
    var n = $('#cartCount'); if (n) n.textContent = cartCount();
    var bar = $('#fsBar'), msg = $('#fsMsg');
    if (bar) bar.style.width = Math.min(100, Math.round(sub / D.freeShip * 100)) + '%';
    if (msg) msg.textContent = sub >= D.freeShip
      ? 'مبروك — الشيبينج عليك مجاني'
      : 'باقي ' + money(D.freeShip - sub) + ' وتوصيلك يبقى مجاني';
    paintBadges();
  }

  /* ---------- الطلب ---------- */
  function initCheckout() {
    var form = $('#coForm'); if (!form) return;
    var c = cartRead();
    if (!c.length) {
      $('#coEmpty').hidden = false;
      form.hidden = true;
      return;
    }
    $('#coItems').innerHTML = c.map(function (x) {
      var p = byId(x.id); if (!p) return '';
      return '<div class="mini-row"><img src="img/' + esc(p.img) + '" alt=""><div class="mr"><b>' + esc(p.name) + '</b><small class="muted">' + x.q + ' × ' + money(p.price) + '</small></div><b>' + money(p.price * x.q) + '</b></div>';
    }).join('');
    var sub = cartSub();
    $('#coSub').textContent = money(sub);

    var sel = $('#gov');
    D.govs.forEach(function (g) {
      var o = document.createElement('option');
      o.value = g.id; o.textContent = g.name + ' — ' + money(g.fee) + ' (' + g.days + ')';
      sel.appendChild(o);
    });

    function shipFee() {
      var g = D.govs.filter(function (x) { return x.id === sel.value; })[0];
      if (!g) return 0;
      return sub >= D.freeShip ? 0 : g.fee;
    }
    function paint() {
      var g = D.govs.filter(function (x) { return x.id === sel.value; })[0];
      var fee = shipFee();
      $('#coShip').textContent = sel.value ? (fee === 0 ? 'مجاني' : money(fee)) : 'اختار المحافظة';
      $('#coTotal').textContent = money(sub + fee);
      var eta = $('#coEta');
      if (eta) {
        if (!g) { eta.textContent = 'الشيبينج بيتحسب حسب المحافظة'; }
        else {
          var d = new Date(); d.setDate(d.getDate() + g.daysN);
          eta.textContent = 'يوصل تقريبًا ' + d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
        }
      }
    }
    sel.addEventListener('change', paint);
    paint();

    $$('.pay-opt').forEach(function (o) {
      o.addEventListener('click', function () {
        $$('.pay-opt').forEach(function (x) { x.classList.remove('on'); });
        o.classList.add('on');
        o.querySelector('input').checked = true;
      });
    });

    function bad(field, on) {
      var f = field.closest('.field');
      if (f) f.classList.toggle('bad', on);
      return !on;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#cName'), phone = $('#cPhone'), addr = $('#cAddr');
      var ok = true;
      ok = bad(name, name.value.trim().length < 3) && ok;
      ok = bad(phone, !/^01[0125][0-9]{8}$/.test(phone.value.replace(/\s|-/g, ''))) && ok;
      ok = bad(sel, !sel.value) && ok;
      ok = bad(addr, addr.value.trim().length < 10) && ok;
      if (!ok) {
        var firstBad = $('.field.bad');
        if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        toast('راجع البيانات اللي بالأحمر');
        return;
      }
      var g = D.govs.filter(function (x) { return x.id === sel.value; })[0];
      var fee = shipFee();
      var now = new Date();
      var no = 'LZ-' + String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(Math.floor(1000 + Math.random() * 9000));
      var order = {
        no: no, at: now.toISOString(),
        items: c.map(function (x) { var p = byId(x.id); return { id: x.id, name: p ? p.name : x.id, price: p ? p.price : 0, q: x.q, img: p ? p.img : '' }; }),
        sub: sub, ship: fee, total: sub + fee,
        name: name.value.trim(), phone: phone.value.replace(/\s|-/g, ''),
        gov: g.id, govName: g.name, days: g.daysN,
        addr: addr.value.trim(), notes: ($('#cNotes') || {}).value || '',
        pay: ($$('.pay-opt input:checked')[0] || {}).value || 'cod'
      };
      var orders = readOrders(); orders.unshift(order);
      try { localStorage.setItem(ORD_KEY, JSON.stringify(orders)); } catch (e) {}
      cartSave([]);
      location.href = 'order.html?no=' + encodeURIComponent(no);
    });
  }

  function readOrders() {
    try { var v = JSON.parse(localStorage.getItem(ORD_KEY)); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }

  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }) + ' — ' +
      d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  }

  function initOrder() {
    var root = $('#orderBox'); if (!root) return;
    var no = new URLSearchParams(location.search).get('no');
    var orders = readOrders();
    var o = orders.filter(function (x) { return x.no === no; })[0] || orders[0];
    if (!o) {
      root.innerHTML = '<div class="empty"><b>مفيش طلب بالرقم ده على الجهاز</b><p>الطلبات بتتحفظ على المتصفح اللي عملت منه الطلب.</p><a class="btn sm" href="shop.html">شوف المتجر</a></div>';
      return;
    }
    var eta = new Date(); eta.setDate(eta.getDate() + (o.days || 2));
    var payTxt = o.pay === 'instapay' ? 'تحويل إنستاباي' : 'الدفع عند الاستلام';
    root.innerHTML =
      '<div class="ok-card">' +
        '<div class="ok-ic">✓</div>' +
        '<h1>طلبك وصلنا</h1>' +
        '<p>هنكلمك على ' + esc(o.phone) + ' لتأكيد الطلب قبل التجهيز.</p>' +
        '<div class="order-no">' + esc(o.no) + '</div>' +
        '<p style="font-size:11.5px">' + fmtDate(o.at) + '</p>' +
      '</div>' +
      '<div class="card-blk"><h3><span>١</span> التوصيل</h3>' +
        '<div class="sum-row"><span>المحافظة</span><b>' + esc(o.govName) + '</b></div>' +
        '<div class="sum-row"><span>يوصل تقريبًا</span><b>' + eta.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }) + '</b></div>' +
        '<div class="sum-row"><span>العنوان</span><b style="max-width:62%;text-align:left">' + esc(o.addr) + '</b></div>' +
        (o.notes ? '<div class="sum-row"><span>ملاحظات</span><b style="max-width:62%;text-align:left">' + esc(o.notes) + '</b></div>' : '') +
        '<div class="sum-row"><span>الدفع</span><b>' + payTxt + '</b></div>' +
      '</div>' +
      '<div class="card-blk"><h3><span>٢</span> الطلب</h3>' +
        o.items.map(function (it) {
          return '<div class="mini-row"><img src="img/' + esc(it.img) + '" alt=""><div class="mr"><b>' + esc(it.name) + '</b><small class="muted">' + it.q + ' × ' + money(it.price) + '</small></div><b>' + money(it.price * it.q) + '</b></div>';
        }).join('') +
        '<div class="sum-row" style="margin-top:8px"><span>المنتجات</span><b>' + money(o.sub) + '</b></div>' +
        '<div class="sum-row"><span>الشيبينج</span><b>' + (o.ship ? money(o.ship) : 'مجاني') + '</b></div>' +
        '<div class="sum-row total"><span>الإجمالي</span><b>' + money(o.total) + '</b></div>' +
      '</div>' +
      '<div class="card-blk"><h3><span>٣</span> حالة الطلب</h3><div class="tl">' +
        '<div class="tl-row done"><div class="tl-dot">✓</div><div class="tl-txt"><b>اتسجل الطلب</b><small>' + fmtDate(o.at) + '</small></div></div>' +
        '<div class="tl-row now"><div class="tl-dot">•</div><div class="tl-txt"><b>قيد التأكيد والتجهيز</b><small>هنتصل بيك لتأكيد العنوان</small></div></div>' +
        '<div class="tl-row"><div class="tl-dot">3</div><div class="tl-txt"><b>خرج مع المندوب</b><small>هيوصلك رسالة برقم المندوب</small></div></div>' +
        '<div class="tl-row"><div class="tl-dot">4</div><div class="tl-txt"><b>اتسلّم</b><small>استلمت الطلب</small></div></div>' +
      '</div></div>' +
      '<div style="display:flex;gap:9px;margin-top:14px"><a class="btn wide sm" href="shop.html">كمّل تسوق</a><a class="btn alt wide sm" href="orders.html">كل طلباتي</a></div>' +
      '<p style="font-size:11.5px;color:var(--muted);margin-top:12px;text-align:center">ده طلب تجريبي في معاينة تصميم — مفيش دفع ولا شحن حقيقي.</p>';
    reveal();
  }

  function initOrders() {
    var root = $('#ordersList'); if (!root) return;
    var orders = readOrders();
    if (!orders.length) {
      root.innerHTML = '<div class="empty"><b>مفيش طلبات لسه</b><p>أول ما تعمل طلب هيظهر هنا برقمه.</p><a class="btn sm" href="shop.html">ابدأ التسوق</a></div>';
      return;
    }
    root.innerHTML = orders.map(function (o) {
      return '<a class="crow" href="order.html?no=' + encodeURIComponent(o.no) + '" style="display:flex">' +
        '<div class="cinfo"><b>' + esc(o.no) + '</b><small>' + fmtDate(o.at) + ' · ' + esc(o.govName) + '</small>' +
        '<span class="cp">' + o.items.length + ' منتج — ' + money(o.total) + '</span></div>' +
        '<span style="font-size:18px">›</span></a>';
    }).join('');
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addToCart(a.getAttribute('data-add'), 1); return; }
    var q = e.target.closest('[data-q]');
    if (q) { e.preventDefault(); setQty(q.getAttribute('data-id'), parseInt(q.getAttribute('data-q'), 10)); return; }
    var d = e.target.closest('[data-del]');
    if (d) { e.preventDefault(); removeItem(d.getAttribute('data-del')); return; }
  });

  paintBadges();
  paintScoped();
  initShop();
  initSearch();
  initProduct();
  renderCart();
  initCheckout();
  initOrder();
  initOrders();
  reveal();
})();
