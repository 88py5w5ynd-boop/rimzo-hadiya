/* محرك المتجر — بلاند شوكلت */
(function () {
  'use strict';
  var S = window.STORE || {}, PRODUCTS = window.PRODUCTS || [];
  var CH = S.wa ? 'واتساب' : 'إنستجرام';
  var GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'كفر الشيخ', 'الغربية', 'المنوفية', 'البحيرة', 'الإسماعيلية', 'بورسعيد', 'السويس', 'دمياط', 'شمال سيناء', 'جنوب سيناء', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح'];

  function AR(n) { return Number(n || 0).toLocaleString('ar-EG'); }
  function money(p) { return p == null ? 'السعر على الطلب' : AR(p) + ' ج.م'; }
  function plabel(pr) { return (pr && pr.priceLabel) ? pr.priceLabel : money(pr ? pr.price : null); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }

  /* ---------- ظهور مع السكرول ---------- */
  document.documentElement.classList.add('js');
  var io = null;
  function observe(el) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px 120px 0px', threshold: 0 });
    }
    io.observe(el);
  }
  /* شبكة أمان: أي عنصر دخل الشاشة بيظهر مهما حصل، من غير ما نعتمد على المراقب */
  function sweep() {
    var vh = window.innerHeight || 800;
    $$('.reveal:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh - 30 && r.bottom > -200) el.classList.add('in');
    });
  }
  function revealAll(root) {
    $$('.reveal:not(.in)', root || document).forEach(observe);
    sweep();
  }
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('resize', sweep);
  window.addEventListener('load', function () { sweep(); setTimeout(sweep, 400); });
  setTimeout(function () { sweep(); }, 700);
  function watchNew() {
    if (!('MutationObserver' in window)) return;
    new MutationObserver(function () { revealAll(document); })
      .observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- زرار واتساب ثابت ---------- */
  function fab() {
    if ($('.fab')) return;
    var a = document.createElement('a');
    a.className = 'fab';
    a.href = S.wa ? ('https://wa.me/' + S.wa) : (S.ig || '#');
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'اطلب على ' + CH);
    if (!S.wa) {
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="4"/><circle cx="12" cy="12" r="3.4"/><circle cx="17.5" cy="8.5" r="1" fill="currentColor" stroke="none"/></svg><span>اطلب على إنستجرام</span>';
      document.body.appendChild(a);
      return;
    }
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.5.05-.97.23-3.3-.7-2.8-1.1-4.56-3.98-4.7-4.17-.14-.19-1.12-1.5-1.12-2.85 0-1.36.71-2.03.96-2.31.25-.28.55-.35.73-.35.18 0 .37 0 .53.01.17.01.4-.06.62.48.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.19-.14.3-.28.47-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.95 1.24 2.23 1.38.28.14.44.12.6-.07.16-.19.69-.8.87-1.08.19-.28.37-.23.62-.14.25.09 1.6.75 1.87.89.28.14.46.21.53.33.07.12.07.68-.17 1.36z"/></svg><span>اطلب على ' + CH + '</span>';
    document.body.appendChild(a);
  }

  /* ---------- السلة ---------- */
  function read() { try { return JSON.parse(localStorage.getItem(S.cartKey) || '[]'); } catch (e) { return []; } }
  function write(c) { try { localStorage.setItem(S.cartKey, JSON.stringify(c)); } catch (e) {} syncBadges(); }
  function count() { return read().reduce(function (a, i) { return a + i.qty; }, 0); }

  function add(id, qty) {
    qty = qty || 1;
    var c = read(), hit = null;
    c.forEach(function (i) { if (i.id === id) hit = i; });
    if (hit) hit.qty += qty; else c.push({ id: id, qty: qty });
    write(c);
    toast('اتضاف للسلة');
  }
  function setQty(id, q) {
    var c = read();
    c.forEach(function (i) { if (i.id === id) i.qty = q; });
    write(c.filter(function (i) { return i.qty > 0; }));
    renderCart();
  }
  function drop(id) {
    write(read().filter(function (i) { return i.id !== id; }));
    renderCart();
  }

  function syncBadges() {
    var n = count();
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = n ? AR(n) : '';
      if (n) el.classList.add('has'); else el.classList.remove('has');
    });
  }

  var tEl;
  function toast(msg) {
    if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; document.body.appendChild(tEl); }
    tEl.textContent = msg;
    tEl.classList.add('on');
    clearTimeout(tEl._t);
    tEl._t = setTimeout(function () { tEl.classList.remove('on'); }, 1800);
  }

  /* ---------- الكروت ---------- */
  function cardHTML(p) {
    return '<a class="card reveal" href="product-' + encodeURIComponent(p.id) + '.html">' +
      '<div class="art">' + (p.img ? ('<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">') : (p.art || '')) + '</div>' +
      '<div class="card-b">' +
        '<span class="chip">' + esc(p.catLabel) + '</span>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p class="blurb">' + esc(p.blurb) + '</p>' +
        '<div class="card-f"><span class="price">' + plabel(p) + '</span><span class="go">' + esc(S.cta || 'شوف') + ' ←</span></div>' +
      '</div></a>';
  }

  /* ---------- صفحة المنتجات ---------- */
  function renderShop() {
    var grid = $('#shop-grid'); if (!grid) return;
    var chips = $('#filters');
    var cats = [{ id: 'all', label: 'الكل' }].concat(S.cats || []);
    var start = (new URLSearchParams(location.search).get('cat') || 'all');
    function draw(cat) {
      var list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === cat; });
      grid.innerHTML = list.map(cardHTML).join('') || '<p class="sub">مفيش حاجة في القسم ده دلوقتي.</p>';
      var cnt = $('#fcount');
      if (cnt) cnt.textContent = (list.length ? AR(list.length) + ' منتج' : 'مفيش منتج في القسم ده');
      $$('.card', grid).forEach(function (el, i) { el.style.setProperty('--d', (i * 60) + 'ms'); el.classList.add('pop-in'); });
      revealAll(grid);
    }
    if (chips) {
      chips.innerHTML = cats.map(function (c) {
        return '<button class="fchip' + (c.id === start ? ' on' : '') + '" data-cat="' + c.id + '">' + esc(c.label) + '</button>';
      }).join('');
      chips.addEventListener('click', function (e) {
        var b = e.target.closest('.fchip'); if (!b) return;
        $$('.fchip', chips).forEach(function (x) { x.classList.toggle('on', x === b); });
        draw(b.getAttribute('data-cat'));
      });
    }
    draw(cats.some(function (c) { return c.id === start; }) ? start : 'all');
  }

  /* ---------- صفحة المنتج ---------- */
  function renderProduct() {
    var root = $('#pdp'); if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = byId(id) || PRODUCTS[0]; if (!p) return;
    document.title = p.name + ' — ' + (S.nameAr || '');
    var list = (p.contents || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    root.innerHTML =
      '<div class="pdp-art reveal">' + (p.art || '') + '</div>' +
      '<div class="pdp-info reveal" style="--d:90ms">' +
        '<span class="chip">' + esc(p.catLabel) + '</span>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="pdp-blurb">' + esc(p.blurb) + '</p>' +
        '<div class="pdp-price">' + plabel(p) + '</div>' +
        (list ? '<div class="contents"><h2>إيه اللي جوه</h2><ul>' + list + '</ul></div>' : '') +
        '<div class="pdp-actions"><button class="btn primary" id="add">ضيفه للسلة</button><a class="btn" style="background:var(--lime);box-shadow:var(--sh)" href="' + (S.wa ? ('https://wa.me/' + S.wa + '?text=' + encodeURIComponent('استفسار عن معاينة موقع لمتجر ديور بابا المجال — ' + p.name)) : (S.ig || '#')) + '" target="_blank" rel="noopener">' + (S.wa ? 'اطلبه على ' + CH : 'اطلبه على إنستجرام') + '</a><a class="btn" href="cart.html">السلة</a></div>' +
        '<p class="note">' + esc(S.orderNote || '') + '</p>' +
      '</div>';

    var rel = $('#related');
    if (rel) {
      var others = PRODUCTS.filter(function (x) { return x.id !== p.id; }).slice(0, 3);
      rel.innerHTML = others.map(cardHTML).join('');
      $$('.card', rel).forEach(function (el, i) { el.style.setProperty('--d', (i * 70) + 'ms'); });
      revealAll(rel);
    }
    $('#add').addEventListener('click', function () { add(p.id, 1); });
    revealAll(root);
  }

  /* ---------- السلة ---------- */
  function itemsNow() {
    return read().map(function (i) { return { p: byId(i.id), qty: i.qty }; }).filter(function (x) { return x.p; });
  }
  function totalOf(items) { return items.reduce(function (s, x) { return s + (x.p.price || 0) * x.qty; }, 0); }
  function allPriced(items) { return items.every(function (x) { return x.p.price != null; }); }

  function renderCart() {
    var root = $('#cart-page'); if (!root) return;
    var items = itemsNow();
    if (!items.length) {
      root.innerHTML = '<div class="empty"><h2>السلة فاضية</h2><p>اختار اللي عاجبك وارجع هنا تكمّل الطلب.</p><p><a class="btn lime" href="shop.html">شوف المنتجات</a></p></div>';
      return;
    }
    var priced = allPriced(items), total = totalOf(items);

    var rows = items.map(function (x) {
      return '<div class="citem">' +
        '<div class="thumb">' + (x.p.img ? ('<img src="' + x.p.img + '" alt="' + esc(x.p.name) + '">') : (x.p.art || '')) + '</div>' +
        '<div><h3>' + esc(x.p.name) + '</h3><div class="cprice">' + plabel(x.p) + '</div>' +
          '<div class="qty"><button data-act="dec" data-id="' + x.p.id + '" aria-label="أقل">−</button><span>' + AR(x.qty) + '</span><button data-act="inc" data-id="' + x.p.id + '" aria-label="أكتر">+</button></div></div>' +
        '<button class="del" data-act="del" data-id="' + x.p.id + '">شيل</button>' +
      '</div>';
    }).join('');

    root.innerHTML = rows +
      '<div class="tot">' +
        '<div class="row"><span>عدد القطع</span><b>' + AR(count()) + '</b></div>' +
        (priced ? '<div class="row"><span>إجمالي المنتجات</span><b>' + AR(total) + ' ج.م</b></div>' : '') +
        '<div class="row"><span>التوصيل</span><b>بيتأكد على ' + CH + ' حسب المحافظة</b></div>' +
        (priced ? '<div class="row big"><span>الإجمالي</span><span>' + AR(total) + ' ج.م</span></div>' : '') +
      '</div>' +
      '<div class="pdp-actions" style="margin-top:16px">' +
        '<a class="btn primary" href="checkout.html">كمّل الطلب</a>' +
        '<a class="btn" href="shop.html">زوّد حاجة تانية</a>' +
        '<button class="btn" id="clear" style="background:transparent">فضّي السلة</button>' +
      '</div>' +
      '<p class="note">بنأكد الطلب والتوصيل على ' + CH + ' قبل الشحن.</p>';

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var id = b.getAttribute('data-id'), act = b.getAttribute('data-act');
      var cur = null;
      read().forEach(function (i) { if (i.id === id) cur = i.qty; });
      if (act === 'inc') setQty(id, cur + 1);
      if (act === 'dec') setQty(id, cur - 1);
      if (act === 'del') { drop(id); renderCart(); }
    });
    var cl = $('#clear');
    if (cl) cl.addEventListener('click', function () { write([]); renderCart(); toast('السلة اتفضّت'); });
  }

  /* ---------- إتمام الطلب ---------- */
  function renderCheckout() {
    var root = $('#checkout-page'); if (!root) return;
    var items = itemsNow();
    if (!items.length) {
      root.innerHTML = '<div class="empty"><h2>السلة فاضية</h2><p>مفيش حاجة في السلة. اختار الأول وارجع هنا.</p><p><a class="btn lime" href="shop.html">شوف المنتجات</a></p></div>';
      return;
    }
    var priced = allPriced(items), total = totalOf(items);
    var opts = '<option value="">اختار المحافظة</option>' + GOVS.map(function (g) { return '<option>' + g + '</option>'; }).join('');
    var lines = items.map(function (x) {
      return '<div class="row"><span>' + esc(x.p.name) + ' × ' + AR(x.qty) + '</span><b>' + (x.p.price != null ? AR(x.p.price * x.qty) + ' ج.م' : 'على الطلب') + '</b></div>';
    }).join('');

    root.innerHTML = '<div class="duo" style="align-items:start">' +
      '<div class="panel"><h3>بيانات الطلب</h3><div class="form">' +
        '<div><label for="f-name">الاسم</label><input id="f-name" autocomplete="name"></div>' +
        '<div><label for="f-phone">الموبايل</label><input id="f-phone" inputmode="tel" autocomplete="tel"></div>' +
        '<div><label for="f-gov">المحافظة</label><select id="f-gov">' + opts + '</select></div>' +
        '<div><label for="f-addr">العنوان بالتفصيل</label><textarea id="f-addr"></textarea></div>' +
        '<div><label for="f-note">ملاحظة (اختياري)</label><input id="f-note"></div>' +
      '</div></div>' +
      '<div><div class="tot">' + lines +
        '<div class="row"><span>التوصيل</span><b>بيتأكد على ' + CH + ' حسب المحافظة</b></div>' +
        (priced ? '<div class="row big"><span>الإجمالي</span><span>' + AR(total) + ' ج.م</span></div>' : '') +
      '</div>' +
      '<div class="pdp-actions" style="margin-top:14px"><button class="btn primary" id="send">ابعت الطلب على ' + CH + '</button><a class="btn" href="cart.html">رجوع للسلة</a></div>' +
      '<pre id="order-text" hidden style="white-space:pre-wrap;background:#fff;border:1px solid #EADBD6;border-radius:12px;padding:12px;font-family:inherit;font-size:13px"></pre>' +
      '<p class="note">' + (S.wa ? 'هتفتحلك رسالة واتساب فيها الطلب والإجمالي وبياناتك، تبعتاها وبنرد عليك.' : 'هننسخلك الطلب، وتبعتهولنا في رسالة على إنستجرام.') + '</p></div>' +
    '</div>';

    $('#send').addEventListener('click', function () {
      var name = $('#f-name').value.trim(), phone = $('#f-phone').value.trim(),
          gov = $('#f-gov').value, addr = $('#f-addr').value.trim(), note = $('#f-note').value.trim();
      if (!name || !phone || !gov || !addr) { toast('كمّل الاسم والموبايل والمحافظة والعنوان'); return; }
      var out = ['استفسار عن معاينة موقع لمتجر ديور بابا المجال\n\nالطلب (معاينة):' + '', ''];
      items.forEach(function (x) {
        out.push('• ' + x.p.name + ' × ' + x.qty + (x.p.price != null ? ' — ' + AR(x.p.price * x.qty) + ' ج.م' : ''));
      });
      out.push('');
      if (priced) out.push('إجمالي المنتجات: ' + AR(total) + ' ج.م');
      out.push('المحافظة: ' + gov, 'الاسم: ' + name, 'الموبايل: ' + phone, 'العنوان: ' + addr);
      if (note) out.push('ملاحظة: ' + note);
      var txt = out.join('\n');
      if (S.wa) {
        window.open('https://wa.me/' + S.wa + '?text=' + encodeURIComponent(txt), '_blank');
      } else {
        try { navigator.clipboard.writeText(txt); } catch (e) {}
        var box = document.getElementById('order-text');
        if (box) { box.hidden = false; box.textContent = txt; }
        toast('الطلب اتنسخ — ابعتهولنا على إنستجرام');
        window.open(S.ig, '_blank');
      }
      toast('الطلب جاهز — كمّله على ' + CH);
    });
  }


  /* ---------- منيو الموبايل ---------- */
  function burger() {
    var top = $('.top'), nav = $('.nav');
    if (!top || !nav || $('.burger')) return;
    var b = document.createElement('button');
    b.className = 'burger'; b.type = 'button';
    b.setAttribute('aria-label', 'القائمة');
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span></span><span></span><span></span>';
    top.querySelector('.top-in').insertBefore(b, nav);
    function close() { nav.classList.remove('open'); b.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('open');
      b.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== b) close();
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 760) close(); });
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    syncBadges();
    fab();
    burger();
    var path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === path) a.classList.add('on');
    });
    renderShop();
    renderProduct();
    renderCart();
    renderCheckout();
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); add(b.getAttribute('data-add'), 1); });
    });
    revealAll(document);
    watchNew();
    document.addEventListener('store:rendered', function () { revealAll(document); });
  });
})();
