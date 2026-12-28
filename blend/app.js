/* محرك المتجر — مشترك بين المتاجر التلاتة */
(function () {
  'use strict';
  var S = window.STORE || {}, PRODUCTS = window.PRODUCTS || [];
  var GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'كفر الشيخ', 'الغربية', 'المنوفية', 'البحيرة', 'الإسماعيلية', 'بورسعيد', 'السويس', 'دمياط', 'شمال سيناء', 'جنوب سيناء', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح'];

  function AR(n) { return Number(n || 0).toLocaleString('ar-EG'); }
  function money(p) { return p == null ? 'السعر على الطلب' : AR(p) + ' ج.م'; }
  function plabel(pr) { return (pr && pr.priceLabel) ? pr.priceLabel : money(pr ? pr.price : null); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }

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
    return '<a class="card" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="art">' + (p.art || '') + '</div>' +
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
    function draw(cat) {
      var list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === cat; });
      grid.innerHTML = list.map(cardHTML).join('') || '<p class="sub">مفيش حاجة في القسم ده دلوقتي.</p>';
    }
    if (chips) {
      chips.innerHTML = cats.map(function (c, i) { return '<button class="fchip' + (i === 0 ? ' on' : '') + '" data-cat="' + c.id + '">' + esc(c.label) + '</button>'; }).join('');
      chips.addEventListener('click', function (e) {
        var b = e.target.closest('.fchip'); if (!b) return;
        $$('.fchip', chips).forEach(function (x) { x.classList.toggle('on', x === b); });
        draw(b.getAttribute('data-cat'));
      });
    }
    draw('all');
  }

  /* ---------- صفحة المنتج ---------- */
  function renderProduct() {
    var root = $('#pdp'); if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = byId(id) || PRODUCTS[0]; if (!p) return;
    document.title = p.name + ' — ' + (S.nameAr || '');
    var list = (p.contents || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    root.innerHTML =
      '<div class="pdp-art">' + (p.art || '') + '</div>' +
      '<div class="pdp-info">' +
        '<span class="chip">' + esc(p.catLabel) + '</span>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="pdp-blurb">' + esc(p.blurb) + '</p>' +
        '<div class="pdp-price">' + plabel(p) + '</div>' +
        (list ? '<div class="contents"><h2>إيه اللي جوه</h2><ul>' + list + '</ul></div>' : '') +
        '<div class="pdp-actions"><button class="btn primary" id="add">ضيفه للسلة</button><a class="btn ghost" style="background:var(--milk);border-color:var(--cocoa);color:var(--cocoa)" href="cart.html">السلة</a></div>' +
        '<p class="note">' + esc(S.orderNote || '') + '</p>' +
      '</div>';
    $('#add').addEventListener('click', function () { add(p.id, 1); });
  }

  /* ---------- السلة ---------- */
  function renderCart() {
    var root = $('#cart-page'); if (!root) return;
    var items = read().map(function (i) { return { p: byId(i.id), qty: i.qty }; }).filter(function (x) { return x.p; });
    if (!items.length) {
      root.innerHTML = '<div class="empty"><h2>السلة فاضية</h2><p>اختار اللي عاجبك وارجع هنا تكمّل الطلب.</p><p><a class="btn lime" href="shop.html">شوف المنتجات</a></p></div>';
      return;
    }
    var priced = items.every(function (x) { return x.p.price != null; });
    var total = items.reduce(function (s, x) { return s + (x.p.price || 0) * x.qty; }, 0);

    var rows = items.map(function (x) {
      return '<div class="citem">' +
        '<div class="thumb">' + (x.p.art || '') + '</div>' +
        '<div><h3>' + esc(x.p.name) + '</h3><div class="cprice">' + plabel(x.p) + '</div>' +
          '<div class="qty"><button data-act="dec" data-id="' + x.p.id + '" aria-label="أقل">−</button><span>' + AR(x.qty) + '</span><button data-act="inc" data-id="' + x.p.id + '" aria-label="أكتر">+</button></div></div>' +
        '<button class="del" data-act="del" data-id="' + x.p.id + '">شيل</button>' +
      '</div>';
    }).join('');

    var opts = '<option value="">اختار المحافظة</option>' + GOVS.map(function (g) { return '<option>' + g + '</option>'; }).join('');

    root.innerHTML = '<h1 style="font-size:24px;margin:0 0 12px">السلة</h1>' + rows +
      '<div class="panel" style="margin-top:6px"><h3>بيانات الطلب</h3><div class="form">' +
        '<div><label for="f-name">الاسم</label><input id="f-name" autocomplete="name"></div>' +
        '<div><label for="f-phone">الموبايل</label><input id="f-phone" inputmode="tel" autocomplete="tel"></div>' +
        '<div><label for="f-gov">المحافظة</label><select id="f-gov">' + opts + '</select></div>' +
        '<div><label for="f-addr">العنوان بالتفصيل</label><textarea id="f-addr"></textarea></div>' +
        '<div><label for="f-note">ملاحظة (اختياري)</label><input id="f-note"></div>' +
      '</div></div>' +
      '<div class="tot">' +
        '<div class="row"><span>عدد القطع</span><b>' + AR(count()) + '</b></div>' +
        (priced ? '<div class="row"><span>إجمالي المنتجات</span><b>' + AR(total) + ' ج.م</b></div>' : '') +
        '<div class="row"><span>التوصيل</span><b>بيتأكد على واتساب حسب المحافظة</b></div>' +
        (priced ? '<div class="row big"><span>الإجمالي</span><span>' + AR(total) + ' ج.م</span></div>' : '') +
      '</div>' +
      '<div style="display:flex;gap:9px;margin-top:12px;flex-wrap:wrap">' +
        '<button class="btn primary" id="send">كمّل الطلب على واتساب</button>' +
        '<button class="btn" id="clear" style="background:transparent">فضّي السلة</button>' +
      '</div>' +
      '<p class="note">الطلب بيتأكد على واتساب قبل الشحن. الدفع عند الاستلام أو تحويل، حسب اللي يتفق عليه.</p>';

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var id = b.getAttribute('data-id'), act = b.getAttribute('data-act');
      var cur = null;
      read().forEach(function (i) { if (i.id === id) cur = i.qty; });
      if (act === 'inc') setQty(id, cur + 1);
      if (act === 'dec') setQty(id, cur - 1);
      if (act === 'del') drop(id);
    });

    $('#clear').addEventListener('click', function () { write([]); renderCart(); toast('السلة اتفضّت'); });

    $('#send').addEventListener('click', function () {
      var name = $('#f-name').value.trim(), phone = $('#f-phone').value.trim(),
          gov = $('#f-gov').value, addr = $('#f-addr').value.trim(), note = $('#f-note').value.trim();
      if (!name || !phone || !gov || !addr) { toast('كمّل الاسم والموبايل والمحافظة والعنوان'); return; }
      var lines = ['طلب جديد من موقع ' + (S.nameAr || S.name), ''];
      items.forEach(function (x) {
        lines.push('• ' + x.p.name + ' × ' + x.qty + (x.p.price != null ? ' — ' + AR(x.p.price * x.qty) + ' ج.م' : ''));
      });
      lines.push('');
      if (priced) lines.push('إجمالي المنتجات: ' + AR(total) + ' ج.م');
      lines.push('المحافظة: ' + gov, 'الاسم: ' + name, 'الموبايل: ' + phone, 'العنوان: ' + addr);
      if (note) lines.push('ملاحظة: ' + note);
      var url = 'https://wa.me/' + S.wa + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank');
      toast('الطلب جاهز — كمّله على واتساب');
    });
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    syncBadges();
    var path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav a').forEach(function (a) {
      if (a.getAttribute('href') === path) a.classList.add('on');
    });
    renderShop();
    renderProduct();
    renderCart();
  });
})();
