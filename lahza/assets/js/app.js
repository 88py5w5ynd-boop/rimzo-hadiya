/* لحظة — محرك الموقع */

(function () {
  'use strict';

  var CART_KEY = 'lahza_cart_v1';
  var ORD_KEY = 'lahza_orders_v1';

  /* ---------- أدوات ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function money(n) { return Math.round(n).toLocaleString('en-US') + ' جنيه'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function read(key, fb) { try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fb : v; } catch (e) { return fb; } }
  function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

  var toastEl = null, toastT = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  /* ---------- السلة ---------- */
  function cart() { return read(CART_KEY, []); }
  function saveCart(c) { write(CART_KEY, c); paintBadge(true); }
  function count() { return cart().reduce(function (n, i) { return n + (i.qty || 1); }, 0); }
  function unitPrice(it) {
    var p = productById(it.id);
    if (!p) return 0;
    var d = (p.sizes[it.size] || p.sizes[0] || { delta: 0 }).delta;
    return p.price + d + (it.wrap ? WRAP_PRICE : 0) + (it.card ? CARD_PRICE : 0);
  }
  function subtotal() { return cart().reduce(function (s, i) { return s + unitPrice(i) * (i.qty || 1); }, 0); }

  var lastCount = null;
  function paintBadge(animate) {
    var b = $('.badge');
    if (!b) return;
    var n = count();
    if (!n) { b.classList.remove('on'); b.textContent = ''; }
    else {
      b.classList.add('on');
      b.textContent = toAr(n);
      if (animate && lastCount !== null && n > lastCount) {
        b.classList.remove('pop');
        void b.offsetWidth;
        b.classList.add('pop');
      }
    }
    lastCount = n;
  }

  function addToCart(it) {
    var c = cart();
    var found = null;
    for (var i = 0; i < c.length; i++) {
      if (c[i].id === it.id && c[i].size === it.size && !!c[i].wrap === !!it.wrap && !!c[i].card === !!it.card && (c[i].msg || '') === (it.msg || '')) found = c[i];
    }
    if (found) found.qty = (found.qty || 1) + (it.qty || 1);
    else c.push(it);
    saveCart(c);
  }

  /* ---------- المنيو ---------- */
  function initMenu() {
    var btn = $('.menu-btn'), menu = $('.menu');
    if (!btn || !menu) return;
    function open() { menu.classList.add('on'); btn.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden'; }
    function shut() { menu.classList.remove('on'); btn.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; }
    btn.addEventListener('click', function () { menu.classList.contains('on') ? shut() : open(); });
    $$('.menu a, .menu .js-close', menu).forEach(function (a) { a.addEventListener('click', shut); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  }

  /* ---------- الظهور عند السكرول ---------- */
  function initReveal() {
    var els = $$('.rv');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    els.forEach(function (el, i) {
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
      io.observe(el);
    });
    var tick = false;
    function sweep() {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        tick = false;
        var rest = $$('.rv:not(.in)');
        if (!rest.length) return;
        var atEnd = (window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 6);
        rest.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (atEnd || r.top < window.innerHeight || r.bottom <= 0) el.classList.add('in');
        });
      });
    }
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('resize', sweep);
    setTimeout(sweep, 120);
  }

  /* ---------- كارت المنتج ---------- */
  function cardHTML(p) {
    return '<a class="card rv" href="product.html?id=' + p.id + '">' +
      '<div class="card-media"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
      '<span class="card-occ">' + (OCCASIONS[p.occ[0]] || '') + '</span></div>' +
      '<div class="card-body"><h3>' + esc(p.name) + '</h3><p>' + esc(p.tagline) + '</p>' +
      '<div class="card-foot"><div class="price">' + money(p.price) + '</div>' +
      '<span class="btn sm">اعرف أكتر</span></div></div></a>';
  }

  /* ---------- الرئيسية ---------- */
  function initHome() {
    var grid = $('#homeGrid');
    if (grid) grid.innerHTML = PRODUCTS.slice(0, 6).map(cardHTML).join('');
  }

  /* ---------- البوكسات ---------- */
  function initBoxes() {
    var grid = $('#boxesGrid');
    if (!grid) return;
    var params = new URLSearchParams(location.search);
    var current = params.get('occ') || 'all';

    function render() {
      var list = PRODUCTS.filter(function (p) { return current === 'all' || p.occ.indexOf(current) > -1; });
      grid.innerHTML = list.length ? list.map(cardHTML).join('') :
        '<p class="empty">مفيش بوكس في المناسبة دي دلوقتي. كلّمنا على واتساب وإحنا نجهزهولك.</p>';
      var c = $('#boxesCount');
      if (c) c.textContent = toAr(list.length) + ' بوكس';
      $$('.filters button').forEach(function (b) { b.classList.toggle('on', b.dataset.occ === current); });
      $$('.rv', grid).forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i, 5) * 55 + 'ms';
        requestAnimationFrame(function () { el.classList.add('in'); });
      });
    }
    $$('.filters button').forEach(function (b) {
      b.addEventListener('click', function () {
        current = b.dataset.occ;
        var url = current === 'all' ? 'boxes.html' : 'boxes.html?occ=' + current;
        history.replaceState(null, '', url);
        render();
      });
    });
    render();
  }

  /* ---------- صفحة المنتج ---------- */
  function initProduct() {
    var root = $('#productRoot');
    if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = productById(id) || PRODUCTS[0];
    var state = { size: Math.min(1, p.sizes.length - 1), wrap: false, card: false, qty: 1, img: 0 };

    function price() { return p.price + (p.sizes[state.size] || { delta: 0 }).delta + (state.wrap ? WRAP_PRICE : 0) + (state.card ? CARD_PRICE : 0); }

    root.innerHTML =
      '<div class="gallery rv">' +
        '<div class="main"><img id="pMain" src="' + p.gallery[0] + '" alt="' + esc(p.name) + '"></div>' +
        '<div class="thumbs">' + p.gallery.map(function (g, i) {
          return '<button data-i="' + i + '" class="' + (i === 0 ? 'on' : '') + '"><img src="' + g + '" alt=""></button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="p-info rv" data-delay="60">' +
        '<h1 class="display">' + esc(p.name) + '</h1>' +
        '<p class="p-tag">' + esc(p.tagline) + '</p>' +
        '<div class="p-price"><b id="pPrice">' + Math.round(price()).toLocaleString('en-US') + '</b><span class="cur">جنيه</span></div>' +
        '<p class="p-note">السعر بيتغير حسب المقاس والتغليف والكارت.</p>' +
        '<div class="opt"><div class="opt-label"><span>المقاس</span><em>السعر بيتحسب معاه</em></div>' +
          '<div class="pills" id="pSizes">' + p.sizes.map(function (s, i) {
            return '<label class="pill"><input type="radio" name="size" value="' + i + '"' + (i === state.size ? ' checked' : '') + '><span>' + s.label + '</span></label>';
          }).join('') + '</div></div>' +
        '<div class="switch"><div class="sw-t">تغليف هاند ميد<small>بيزيد ' + money(WRAP_PRICE) + '</small></div>' +
          '<button class="toggle" id="pWrap" aria-pressed="false"></button></div>' +
        '<div class="switch"><div class="sw-t">كارت بخط اليد<small>بيزيد ' + money(CARD_PRICE) + '</small></div>' +
          '<button class="toggle" id="pCard" aria-pressed="false"></button></div>' +
        '<div class="field" id="pMsgWrap" style="display:none;margin-top:10px">' +
          '<label for="pMsg">تكتب إيه على الكارت؟</label>' +
          '<textarea id="pMsg" maxlength="180" placeholder="اكتب رسالتك هنا"></textarea></div>' +
        '<div class="opt"><div class="opt-label"><span>الكمية</span></div>' +
          '<div class="qty"><button id="qMinus" aria-label="أقل">−</button><span id="qNum">١</span><button id="qPlus" aria-label="أكتر">+</button></div></div>' +
        '<div class="p-buy"><button class="btn" id="pAdd">ضيف للسلة</button>' +
          '<a class="btn ghost" href="boxes.html">شوف بوكسات تانية</a></div>' +
        '<div class="p-meta"><div><b>التوصيل:</b> لكل محافظات مصر، بيتحسب في السلة</div>' +
          '<div><b>الدفع:</b> إنستاباي، فودافون كاش، أو عند الاستلام</div>' +
          '<div><b>التجهيز:</b> من ٢٤ لـ ٤٨ ساعة</div></div>' +
        '<div class="inside"><h3>اللي جوه البوكس</h3><ul>' + p.inside.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '</div>';

    var rel = $('#relatedGrid');
    if (rel) {
      rel.innerHTML = PRODUCTS.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(cardHTML).join('');
      $$('.rv', rel).forEach(function (el, i) { el.style.transitionDelay = i * 55 + 'ms'; });
    }

    function paint() {
      var v = Math.round(price()).toLocaleString('en-US');
      $('#pPrice').textContent = v;
      var bb = $('#bbPrice');
      if (bb) bb.textContent = v + ' جنيه';
    }

    $$('#pSizes input').forEach(function (inp) {
      inp.addEventListener('change', function () { state.size = +inp.value; paint(); });
    });
    var tWrap = $('#pWrap'), tCard = $('#pCard');
    tWrap.addEventListener('click', function () {
      state.wrap = !state.wrap; tWrap.classList.toggle('on', state.wrap); tWrap.setAttribute('aria-pressed', state.wrap); paint();
    });
    tCard.addEventListener('click', function () {
      state.card = !state.card; tCard.classList.toggle('on', state.card); tCard.setAttribute('aria-pressed', state.card);
      $('#pMsgWrap').style.display = state.card ? 'block' : 'none'; paint();
    });
    $('#qMinus').addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); $('#qNum').textContent = toAr(state.qty); });
    $('#qPlus').addEventListener('click', function () { state.qty = Math.min(20, state.qty + 1); $('#qNum').textContent = toAr(state.qty); });
    $$('.thumbs button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.img = +b.dataset.i;
        $('#pMain').src = p.gallery[state.img];
        $$('.thumbs button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });

    function item() {
      return {
        id: p.id, size: state.size, wrap: state.wrap, card: state.card, qty: state.qty,
        msg: state.card ? ($('#pMsg').value || '').trim() : ''
      };
    }
    function add(goCart) {
      addToCart(item());
      toast('اتضاف للسلة');
      if (goCart) setTimeout(function () { location.href = 'cart.html'; }, 500);
    }
    $('#pAdd').addEventListener('click', function () { add(false); });

    var bar = $('#buybar');
    if (bar) {
      var bb = $('#bbPrice');
      if (bb) bb.textContent = Math.round(price()).toLocaleString('en-US') + ' جنيه';
      $('#bbAdd').addEventListener('click', function () { add(true); });
      var btn = $('#pAdd');
      var tick2 = false;
      function syncBar() {
        if (tick2) return;
        tick2 = true;
        requestAnimationFrame(function () {
          tick2 = false;
          var show = btn.getBoundingClientRect().bottom < 0;
          bar.classList.toggle('on', show);
          document.body.classList.toggle('has-bar', show);
        });
      }
      window.addEventListener('scroll', syncBar, { passive: true });
      window.addEventListener('resize', syncBar);
      syncBar();
    }
    document.title = p.name + ' — لحظة';
  }

  /* ---------- السلة ---------- */
  function initCart() {
    var list = $('#cartList');
    if (!list) return;
    var form = $('#orderForm');
    var govSel = $('#fGov');
    var payWrap = $('#payWrap');

    if (govSel) {
      govSel.innerHTML = '<option value="">اختار المحافظة</option>' + GOVS.map(function (g) {
        return '<option value="' + esc(g.name) + '">' + esc(g.name) + ' — ' + g.fee + ' جنيه</option>';
      }).join('');
    }
    if (payWrap) {
      payWrap.innerHTML = PAYMENTS.map(function (p, i) {
        return '<label><input type="radio" name="pay" value="' + p.id + '"' + (i === 2 ? ' checked' : '') + '>' +
          '<span>' + esc(p.name) + '<small>' + esc(p.note) + '</small></span></label>';
      }).join('');
    }

    function fee() { return govSel && govSel.value ? govFee(govSel.value) : 0; }

    function render() {
      var c = cart();
      if (!c.length) {
        list.innerHTML = '<div class="empty"><b>السلة فاضية.</b><br>اختار بوكس ونضيفه هنا.</div>' +
          '<a class="btn block" href="boxes.html" style="margin-top:12px">شوف البوكسات</a>';
        $('#cartFormWrap').style.display = 'none';
      } else {
        list.innerHTML = c.map(function (it, i) {
          var p = productById(it.id);
          if (!p) return '';
          var opts = [(p.sizes[it.size] || {}).label, it.wrap ? 'تغليف هاند ميد' : '', it.card ? 'كارت بخط اليد' : '']
            .filter(Boolean).join(' · ');
          return '<div class="c-item"><img src="' + p.img + '" alt="">' +
            '<div class="ci-main"><h3>' + esc(p.name) + '</h3>' +
            '<div class="ci-opts">' + esc(opts) + (it.msg ? ' · «' + esc(it.msg) + '»' : '') + '</div>' +
            '<div class="ci-row"><div class="qty sm"><button data-act="minus" data-i="' + i + '">−</button>' +
            '<span>' + toAr(it.qty || 1) + '</span><button data-act="plus" data-i="' + i + '">+</button></div>' +
            '<div class="ci-price">' + money(unitPrice(it) * (it.qty || 1)) + '</div></div>' +
            '<div style="margin-top:6px"><button class="rm" data-act="rm" data-i="' + i + '">شيل من السلة</button></div>' +
            '</div></div>';
        }).join('');
        $('#cartFormWrap').style.display = '';
      }
      paintSummary();
      paintBadge(false);
    }

    function paintSummary() {
      var sub = subtotal();
      var f = fee();
      var total = sub + f;
      var s1 = $('#sumSub'), s2 = $('#sumFee'), s3 = $('#sumTotal'), s4 = $('#sumItems');
      if (s1) s1.textContent = money(sub);
      if (s2) s2.textContent = govSel && govSel.value ? money(f) : 'بيتحسب بالمحافظة';
      if (s3) s3.textContent = money(total);
      if (s4) s4.textContent = toAr(count()) + ' قطعة';
    }

    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var i = +b.dataset.i, c = cart();
      if (b.dataset.act === 'plus') c[i].qty = Math.min(20, (c[i].qty || 1) + 1);
      if (b.dataset.act === 'minus') c[i].qty = Math.max(1, (c[i].qty || 1) - 1);
      if (b.dataset.act === 'rm') c.splice(i, 1);
      saveCart(c);
      render();
    });

    if (govSel) govSel.addEventListener('change', paintSummary);

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = $('#formErr');
        var name = ($('#fName').value || '').trim();
        var phone = ($('#fPhone').value || '').replace(/\s|-/g, '');
        var gov = govSel.value;
        var addr = ($('#fAddr').value || '').trim();
        var notes = ($('#fNotes').value || '').trim();
        var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || 'cod';
        var problems = [];
        if (!cart().length) problems.push('السلة فاضية.');
        if (name.length < 3) problems.push('اكتب اسمك.');
        if (!/^01[0-9]{9}$/.test(phone)) problems.push('رقم الموبايل لازم يكون ١١ رقم ويبدأ بـ 01.');
        if (!gov) problems.push('اختار المحافظة.');
        if (addr.length < 10) problems.push('اكتب العنوان بالتفصيل (شارع ورقم عمارة).');
        if (problems.length) {
          err.textContent = problems.join(' ');
          err.classList.add('on');
          err.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        err.classList.remove('on');

        var c = cart();
        var items = c.map(function (it) {
          var p = productById(it.id);
          var sizeLabel = (p.sizes[it.size] || {}).label || '';
          return {
            name: p.name, size: sizeLabel, wrap: !!it.wrap, card: !!it.card, msg: it.msg || '',
            qty: it.qty || 1, unit: unitPrice(it), total: unitPrice(it) * (it.qty || 1)
          };
        });
        var sub = subtotal(), f = govFee(gov);
        var order = {
          no: 'LHZ-' + Math.floor(1000 + Math.random() * 9000),
          at: new Date().toISOString(),
          items: items, subtotal: sub, fee: f, total: sub + f,
          name: name, phone: phone, gov: gov, address: addr, notes: notes, pay: pay
        };
        var orders = read(ORD_KEY, []);
        orders.unshift(order);
        write(ORD_KEY, orders.slice(0, 30));
        saveCart([]);
        showDone(order);
      });
    }

    function waText(o) {
      var L = [];
      L.push('طلب جديد من لحظة — رقم ' + o.no);
      L.push('');
      o.items.forEach(function (it, i) {
        var opts = [it.size, it.wrap ? 'تغليف هاند ميد' : '', it.card ? 'كارت بخط اليد' : ''].filter(Boolean).join(' + ');
        L.push((i + 1) + ') ' + it.name + ' — ' + opts);
        if (it.msg) L.push('   رسالة الكارت: ' + it.msg);
        L.push('   ' + it.qty + ' × ' + money(it.unit) + ' = ' + money(it.total));
      });
      L.push('');
      L.push('المجموع: ' + money(o.subtotal));
      L.push('التوصيل (' + o.gov + '): ' + money(o.fee));
      L.push('الإجمالي: ' + money(o.total));
      L.push('');
      L.push('الاسم: ' + o.name);
      L.push('الموبايل: ' + o.phone);
      L.push('المحافظة: ' + o.gov);
      L.push('العنوان: ' + o.address);
      if (o.notes) L.push('ملاحظات: ' + o.notes);
      var payName = (PAYMENTS.filter(function (p) { return p.id === o.pay; })[0] || {}).name || '';
      L.push('الدفع: ' + payName);
      return L.join('\n');
    }

    function showDone(o) {
      var wrap = $('#doneWrap');
      var body = $('#cartBody');
      if (body) body.style.display = 'none';
      var payName = (PAYMENTS.filter(function (p) { return p.id === o.pay; })[0] || {}).name || '';
      wrap.innerHTML = '<div class="done">' +
        '<div class="ok">✓</div>' +
        '<h2 class="display">وصلنا طلبك</h2>' +
        '<div class="num">' + o.no + '</div>' +
        '<p>هنكلّمك على <span dir="ltr" style="display:inline-block">' + esc(o.phone) + '</span> نأكد الطلب. لو حابب تبعتلنا التفاصيل على واتساب اضغط الزرار اللي تحت.</p>' +
        '<a class="btn" id="waBtn" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waText(o)) + '" target="_blank" rel="noopener">ابعت الطلب على واتساب</a>' +
        '<div class="done-lines">' +
          '<div class="sum-row"><span>المجموع</span><b>' + money(o.subtotal) + '</b></div>' +
          '<div class="sum-row"><span>التوصيل (' + esc(o.gov) + ')</span><b>' + money(o.fee) + '</b></div>' +
          '<div class="sum-row total"><span>الإجمالي</span><b>' + money(o.total) + '</b></div>' +
          '<div class="sum-row"><span>الدفع</span><b>' + esc(payName) + '</b></div>' +
          '<div class="sum-row"><span>العنوان</span><b style="font-family:Cairo,sans-serif;font-size:12.5px;text-align:left">' + esc(o.address) + '</b></div>' +
        '</div>' +
        '<p style="margin-top:14px">تقدر تتابع طلبك من صفحة <a href="track.html?no=' + o.no + '" style="color:#6B2BFF;font-weight:700;border-bottom:2px solid #FFD166">تتبع الطلب</a>.</p>' +
        '</div>';
      wrap.style.display = 'block';
      wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      paintBadge(false);
    }

    render();
  }

  /* ---------- تتبع الطلب ---------- */
  function initTrack() {
    var form = $('#trackForm');
    if (!form) return;
    var out = $('#trackOut');
    var params = new URLSearchParams(location.search);
    if (params.get('no')) $('#tNo').value = params.get('no');

    function show() {
      var q = ($('#tNo').value || '').trim().toUpperCase();
      var orders = read(ORD_KEY, []);
      var o = null;
      for (var i = 0; i < orders.length; i++) if (orders[i].no.toUpperCase() === q) o = orders[i];
      if (!o) {
        out.innerHTML = '<div class="empty" style="margin-top:14px">مفيش طلب بالرقم ده على الجهاز ده. لو الطلب اتعمل من موبايل تاني، كلّمنا على واتساب وإحنا نشوفه.</div>';
        return;
      }
      var when = new Date(o.at);
      var d = when.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
      out.innerHTML = '<div class="track-box">' +
        '<h3 class="display" style="font-size:20px">طلب ' + o.no + '</h3>' +
        '<p class="muted" style="font-size:12.5px">اتعمل يوم ' + d + '</p>' +
        '<div class="tl">' +
          '<div class="tl-item on"><div class="tl-dot">١</div><div><b>وصلنا طلبك</b><span>سجلناه وهنكلّمك نأكده</span></div></div>' +
          '<div class="tl-item"><div class="tl-dot">٢</div><div><b>بنجهزه</b><span>بعد التأكيد على واتساب</span></div></div>' +
          '<div class="tl-item"><div class="tl-dot">٣</div><div><b>في الطريق</b><span>بنبعتلك رقم المندوب</span></div></div>' +
          '<div class="tl-item"><div class="tl-dot">٤</div><div><b>تم التسليم</b><span>نتمنى تعجب اللي بيستلمها</span></div></div>' +
        '</div>' +
        '<div class="done-lines">' +
          o.items.map(function (it) { return '<div class="sum-row"><span>' + esc(it.name) + ' × ' + it.qty + '</span><b>' + money(it.total) + '</b></div>'; }).join('') +
          '<div class="sum-row"><span>التوصيل (' + esc(o.gov) + ')</span><b>' + money(o.fee) + '</b></div>' +
          '<div class="sum-row total"><span>الإجمالي</span><b>' + money(o.total) + '</b></div>' +
        '</div>' +
        '<a class="btn block" style="margin-top:14px" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('استفسار عن طلب ' + o.no) + '" target="_blank" rel="noopener">كلّمنا على واتساب</a>' +
      '</div>';
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); show(); });
    if (params.get('no')) show();
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    var page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'boxes') initBoxes();
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'track') initTrack();
    paintBadge(false);
    initReveal();
  });
})();
