/* لحظة — تشغيل الموقع */

var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
var WA_NUMBER = '201285877968';
var CART_KEY = 'lahza_cart_v1';

function toAr(value) {
  return String(value).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
}
function money(n) {
  return Math.round(n).toLocaleString('en-US') + ' جنيه';
}
function moneyHTML(n) {
  return '<span class="amt">' + Math.round(n).toLocaleString('en-US') + '</span><span class="cur">جنيه</span>';
}
function getProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === id) return PRODUCTS[i];
  }
  return null;
}

/* ---------- السلة ---------- */
function readCart() {
  try {
    var raw = localStorage.getItem(CART_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function writeCart(items) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
  paintCount();
}
function cartCount(items) {
  items = items || readCart();
  var n = 0;
  for (var i = 0; i < items.length; i++) n += items[i].qty;
  return n;
}
function paintCount() {
  var nodes = document.querySelectorAll('[data-cart-count]');
  var n = cartCount();
  var grew = n > (paintCount._last || 0);
  paintCount._last = n;
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    el.textContent = toAr(n);
    el.style.display = n > 0 ? 'inline-flex' : 'none';
    if (grew && n > 0) {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }
  }
}
function itemPrice(it) {
  var p = getProduct(it.id);
  if (!p) return 0;
  var sizes = p.sizes || SIZES_DEFAULT;
  var size = sizes[it.size] || sizes[0] || { delta: 0 };
  return p.price + (size.delta || 0) + (it.wrap ? WRAP_PRICE : 0) + (it.card ? CARD_PRICE : 0);
}
function itemLabel(it) {
  var p = getProduct(it.id);
  if (!p) return '';
  var sizes = p.sizes || SIZES_DEFAULT;
  var size = sizes[it.size] || sizes[0] || { label: 'وسط' };
  var parts = [size.label];
  if (it.wrap) parts.push('تغليف هاند ميد');
  if (it.card) parts.push('كارت بخط اليد');
  return parts.join(' · ');
}
function addToCart(it) {
  var items = readCart();
  var found = null;
  for (var i = 0; i < items.length; i++) {
    var x = items[i];
    if (x.id === it.id && x.size === it.size && !!x.wrap === !!it.wrap && !!x.card === !!it.card) { found = x; break; }
  }
  if (found) found.qty += it.qty; else items.push(it);
  writeCart(items);
}

/* ---------- المنيو ---------- */
function initMenu() {
  var btn = document.getElementById('menuBtn');
  var panel = document.getElementById('mmenu');
  var close = document.getElementById('menuClose');
  if (!btn || !panel) return;
  function open() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('lock');
  }
  function shut() {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('lock');
  }
  btn.addEventListener('click', function () {
    if (panel.hidden) open(); else shut();
  });
  if (close) close.addEventListener('click', shut);
  var links = panel.querySelectorAll('a');
  for (var i = 0; i < links.length; i++) links[i].addEventListener('click', shut);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
}

/* ---------- كارت المنتج ---------- */
function cardHTML(p) {
  var occName = OCCASIONS[p.occ[0]] || '';
  return '' +
    '<a class="card" href="product.html?id=' + p.id + '">' +
      '<div class="card-media"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></div>' +
      '<div class="card-body">' +
        '<h3 class="card-title">' + p.name + '</h3>' +
        '<div class="card-meta">' +
          '<span class="card-price">' + money(p.price) + '</span>' +
          '<span class="card-occ">' + occName + '</span>' +
        '</div>' +
      '</div>' +
    '</a>';
}

/* ---------- الرئيسية ---------- */
function renderHome() {
  var grid = document.getElementById('homeGrid');
  if (!grid) return;
  var html = '';
  for (var i = 0; i < 6 && i < PRODUCTS.length; i++) html += cardHTML(PRODUCTS[i]);
  grid.innerHTML = html;
}

/* ---------- صفحة البوكسات ---------- */
function renderBoxes() {
  var grid = document.getElementById('boxesGrid');
  if (!grid) return;
  var params = new URLSearchParams(location.search);
  var current = params.get('occ') || 'all';
  var buttons = document.querySelectorAll('[data-occ]');

  function paint(occ) {
    var html = '';
    var shown = 0;
    for (var i = 0; i < PRODUCTS.length; i++) {
      var p = PRODUCTS[i];
      if (occ !== 'all' && p.occ.indexOf(occ) === -1) continue;
      html += cardHTML(p);
      shown++;
    }
    grid.innerHTML = html || '<p class="empty">مفيش بوكس في المناسبة دي دلوقتي. ابعتلنا على واتساب وإحنا نجهزهولك.</p>';
    var count = document.getElementById('boxesCount');
    if (count) count.textContent = shown ? toAr(shown) + ' بوكس' : 'مفيش نتايج';
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute('aria-pressed', String(buttons[b].getAttribute('data-occ') === occ));
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      var occ = this.getAttribute('data-occ');
      paint(occ);
      var url = occ === 'all' ? 'boxes.html' : 'boxes.html?occ=' + occ;
      history.replaceState(null, '', url);
    });
  }
  paint(current);
}

/* ---------- صفحة المنتج ---------- */
function renderProduct() {
  var root = document.getElementById('productRoot');
  if (!root) return;
  var params = new URLSearchParams(location.search);
  var p = getProduct(params.get('id')) || PRODUCTS[0];
  document.title = p.name + ' | لحظة';

  var sizes = p.sizes || SIZES_DEFAULT;
  var crumb = document.getElementById('crumbName');
  if (crumb) crumb.textContent = p.name;

  var gallery = p.gallery || [p.img];
  var thumbs = '';
  for (var g = 0; g < gallery.length; g++) {
    thumbs += '<button type="button" data-shot="' + gallery[g] + '" aria-pressed="' + (g === 0) + '">' +
      '<img src="' + gallery[g] + '" alt="' + p.name + ' — صورة ' + toAr(g + 1) + '"></button>';
  }
  var sizePills = '';
  for (var s = 0; s < sizes.length; s++) {
    sizePills += '<label class="pill"><input type="radio" name="size" value="' + s + '"' + (s === 0 ? ' checked' : '') + '>' +
      '<span>' + sizes[s].label + '</span></label>';
  }
  var inside = '';
  for (var n = 0; n < p.inside.length; n++) inside += '<li>' + p.inside[n] + '</li>';

  root.innerHTML = '' +
    '<div class="product-layout">' +
      '<div class="p-gallery">' +
        '<div class="p-main"><img id="pMain" src="' + gallery[0] + '" alt="' + p.name + '"></div>' +
        '<div class="p-thumbs">' + thumbs + '</div>' +
      '</div>' +
      '<div class="p-info">' +
        '<span class="eyebrow">' + (OCCASIONS[p.occ[0]] || 'هدية') + '</span>' +
        '<h1 class="p-title">' + p.name + '</h1>' +
        '<div class="p-price"><b id="pPrice">' + moneyHTML(p.price + (sizes[0].delta || 0)) + '</b><small>السعر بيتغير حسب اختياراتك</small></div>' +
        '<p class="p-desc">' + p.desc + '</p>' +
        '<hr class="p-rule">' +
        '<div class="opt">' +
          '<div class="opt-label"><span>المقاس</span><em>' + sizes[0].label + ' في الأول</em></div>' +
          '<div class="pills" id="sizePills">' + sizePills + '</div>' +
        '</div>' +
        '<div class="opt">' +
          '<div class="opt-label"><span>التغليف</span><em>بيزيد ' + money(WRAP_PRICE) + '</em></div>' +
          '<div class="pills">' +
            '<label class="pill"><input type="radio" name="wrap" value="0" checked><span>تغليف عادي</span></label>' +
            '<label class="pill"><input type="radio" name="wrap" value="1"><span>تغليف هاند ميد</span></label>' +
          '</div>' +
        '</div>' +
        '<div class="opt">' +
          '<div class="opt-label"><span>الكارت</span><em>بيزيد ' + money(CARD_PRICE) + '</em></div>' +
          '<div class="pills">' +
            '<label class="pill"><input type="radio" name="card" value="0" checked><span>من غير كارت</span></label>' +
            '<label class="pill"><input type="radio" name="card" value="1"><span>كارت مكتوب بخط اليد</span></label>' +
          '</div>' +
        '</div>' +
        '<div class="opt">' +
          '<div class="opt-label"><span>الكمية</span></div>' +
          '<div class="qty"><button type="button" id="qMinus" aria-label="قلل الكمية">−</button><output id="qVal">١</output><button type="button" id="qPlus" aria-label="زود الكمية">+</button></div>' +
        '</div>' +
        '<div class="add-row"><button class="btn block" id="addBtn" type="button">ضيف للسلة</button></div>' +
        '<div class="p-notes">' +
          '<span><b>التوصيل:</b> الإسكندرية والقاهرة والجيزة، وباقي المحافظات بالتوصيل.</span>' +
          '<span><b>الدفع:</b> إنستاباي أو فودافون كاش أو كاش عند الاستلام.</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<section class="section tight">' +
      '<div class="faq" style="margin-top:0">' +
        '<details open><summary>ايه اللي جوه البوكس</summary><div class="faq-a"><ul>' + inside + '</ul></div></details>' +
        '<details><summary>التغليف والكارت</summary><div class="faq-a">كل البوكسات بتتغلف بورق كريمي وشريطة. التغليف الهاند ميد بيزيد ' + money(WRAP_PRICE) + ' وبيتعمل بشمع وقفل. الكارت بيتكتب بخط اليد بزيادة ' + money(CARD_PRICE) + '، وبتقولنا تكتب ايه وقت الطلب.</div></details>' +
        '<details><summary>التوصيل بياخد قد ايه</summary><div class="faq-a">يوم ليومين جوه الإسكندرية، ويومين لثلاثة للقاهرة وباقي المحافظات. الطلب المستعجل بنكلمك على واتساب نأكد ميعاده.</div></details>' +
        '<details><summary>لو عايز أغيره أو أرجعه</summary><div class="faq-a">الورد والشوكولاتة مينفعش ترجعهم بعد التسليم، لكن لو حاجة وصلت مش زي اللي طلبته، كلمنا في نفس اليوم وإحنا نصلحها.</div></details>' +
      '</div>' +
    '</section>' +
    '<section class="section tight section-line">' +
      '<span class="eyebrow">ممكن يعجبك كمان</span>' +
      '<h2 class="h-2">بوكسات تانية</h2>' +
      '<div class="grid" id="relatedGrid"></div>' +
    '</section>' +
    '<div class="buybar" id="buybar" aria-hidden="true">' +
      '<div class="buybar-info"><div class="buybar-name">' + p.name + '</div><div class="buybar-price" id="barPrice">' + money(p.price + (sizes[0].delta || 0)) + '</div></div>' +
      '<button class="btn" id="barAdd" type="button">ضيف للسلة</button>' +
    '</div>' +
    '<div class="toast" id="toast" role="status" aria-live="polite">اتضاف للسلة</div>';

  /* المعرض */
  var main = document.getElementById('pMain');
  var shots = root.querySelectorAll('[data-shot]');
  for (var t = 0; t < shots.length; t++) {
    shots[t].addEventListener('click', function () {
      main.src = this.getAttribute('data-shot');
      for (var k = 0; k < shots.length; k++) shots[k].setAttribute('aria-pressed', String(shots[k] === this));
    });
  }

  /* الاختيارات والسعر */
  var qty = 1;
  var qVal = document.getElementById('qVal');
  var priceOut = document.getElementById('pPrice');
  var barPrice = document.getElementById('barPrice');

  function current() {
    var size = root.querySelector('input[name="size"]:checked');
    var wrap = root.querySelector('input[name="wrap"]:checked');
    var card = root.querySelector('input[name="card"]:checked');
    var sizeIndex = size ? parseInt(size.value, 10) : 0;
    var it = {
      id: p.id,
      size: sizeIndex,
      wrap: wrap ? wrap.value === '1' : false,
      card: card ? card.value === '1' : false,
      qty: qty
    };
    return { it: it, unit: itemPrice(it) };
  }
  function paintPrice() {
    var c = current();
    priceOut.innerHTML = moneyHTML(c.unit);
    barPrice.textContent = money(c.unit);
  }
  root.addEventListener('change', paintPrice);
  document.getElementById('qMinus').addEventListener('click', function () {
    if (qty > 1) qty--;
    qVal.textContent = toAr(qty);
  });
  document.getElementById('qPlus').addEventListener('click', function () {
    if (qty < 20) qty++;
    qVal.textContent = toAr(qty);
  });

  /* ضيف للسلة */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function fire() {
    var c = current();
    addToCart(c.it);
    toast.textContent = 'اتضاف للسلة — ' + money(c.unit * c.it.qty);
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 2200);
  }
  document.getElementById('addBtn').addEventListener('click', fire);
  document.getElementById('barAdd').addEventListener('click', fire);

  /* شريط الشراء: يظهر بس لما الزرار الأصلي يخرج من الشاشة */
  var addBtn = document.getElementById('addBtn');
  var bar = document.getElementById('buybar');
  document.body.classList.add('has-buybar');
  function setBar(show) {
    bar.classList.toggle('on', show);
    bar.setAttribute('aria-hidden', String(!show));
    /* المساحة تحت الفوتر محجوزة دايمًا (has-buybar) عشان الشريط ما يغطيش كلام */
  }
  var ticking = false;
  function checkBar() {
    setBar(addBtn.getBoundingClientRect().bottom < 0);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(checkBar); }
  }, { passive: true });
  window.addEventListener('resize', checkBar);
  checkBar();

  /* منتجات قريبة */
  var rel = document.getElementById('relatedGrid');
  var html = '';
  var picked = 0;
  for (var r = 0; r < PRODUCTS.length && picked < 3; r++) {
    if (PRODUCTS[r].id === p.id) continue;
    html += cardHTML(PRODUCTS[r]);
    picked++;
  }
  rel.innerHTML = html;
}

/* ---------- السلة وإتمام الطلب ---------- */
var GOVS = [
  ['الإسكندرية', 50],
  ['القاهرة', 70],
  ['الجيزة', 70],
  ['القليوبية', 90],
  ['الدقهلية', 90],
  ['الشرقية', 90],
  ['الغربية', 90],
  ['المنوفية', 90],
  ['البحيرة', 90],
  ['كفر الشيخ', 90],
  ['دمياط', 90],
  ['بورسعيد', 90],
  ['الإسماعيلية', 90],
  ['السويس', 90],
  ['الفيوم', 100],
  ['بني سويف', 100],
  ['المنيا', 100],
  ['أسيوط', 100],
  ['سوهاج', 100],
  ['قنا', 110],
  ['الأقصر', 110],
  ['أسوان', 110],
  ['البحر الأحمر', 110],
  ['مطروح', 110],
  ['شمال سيناء', 110],
  ['جنوب سيناء', 110],
  ['الوادي الجديد', 110]
];

function renderCart() {
  var list = document.getElementById('cartList');
  if (!list) return;
  var items = readCart();
  var emptyBox = document.getElementById('cartEmpty');
  var filled = document.getElementById('cartFilled');

  if (!items.length) {
    if (emptyBox) emptyBox.hidden = false;
    if (filled) filled.hidden = true;
    return;
  }
  if (emptyBox) emptyBox.hidden = true;
  if (filled) filled.hidden = false;

  var html = '';
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    var p = getProduct(it.id);
    if (!p) continue;
    html += '' +
      '<div class="cart-item" data-i="' + i + '">' +
        '<img src="' + p.img + '" alt="' + p.name + '">' +
        '<div>' +
          '<div class="ci-title">' + p.name + '</div>' +
          '<div class="ci-opts">' + itemLabel(it) + '</div>' +
          '<div class="ci-foot">' +
            '<div class="qty sm">' +
              '<button type="button" data-act="minus" aria-label="قلل">−</button>' +
              '<output>' + toAr(it.qty) + '</output>' +
              '<button type="button" data-act="plus" aria-label="زود">+</button>' +
            '</div>' +
            '<span class="ci-price">' + money(itemPrice(it) * it.qty) + '</span>' +
          '</div>' +
          '<button type="button" class="ci-remove" data-act="remove">شيل من السلة</button>' +
        '</div>' +
      '</div>';
  }
  list.innerHTML = html;

  list.onclick = function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var row = e.target.closest('.cart-item');
    var idx = parseInt(row.getAttribute('data-i'), 10);
    var arr = readCart();
    var act = btn.getAttribute('data-act');
    if (act === 'plus') arr[idx].qty = Math.min(20, arr[idx].qty + 1);
    if (act === 'minus') arr[idx].qty = Math.max(1, arr[idx].qty - 1);
    if (act === 'remove') arr.splice(idx, 1);
    writeCart(arr);
    renderCart();
    paintTotals();
  };

  paintTotals();
}

function paintTotals() {
  var items = readCart();
  var sub = 0;
  for (var i = 0; i < items.length; i++) sub += itemPrice(items[i]) * items[i].qty;
  var govSel = document.getElementById('fGov');
  var fee = 0;
  if (govSel && govSel.value) {
    for (var g = 0; g < GOVS.length; g++) if (GOVS[g][0] === govSel.value) fee = GOVS[g][1];
  }
  var subOut = document.getElementById('sumSub');
  var feeOut = document.getElementById('sumFee');
  var totOut = document.getElementById('sumTotal');
  if (subOut) subOut.textContent = money(sub);
  if (feeOut) feeOut.textContent = fee ? money(fee) : 'اختار المحافظة';
  if (totOut) totOut.textContent = money(sub + fee);
  return { sub: sub, fee: fee, total: sub + fee };
}

function initCheckout() {
  var form = document.getElementById('orderForm');
  if (!form) return;
  var govSel = document.getElementById('fGov');
  if (govSel) {
    var opts = '<option value="">اختار المحافظة</option>';
    for (var g = 0; g < GOVS.length; g++) opts += '<option value="' + GOVS[g][0] + '">' + GOVS[g][0] + '</option>';
    govSel.innerHTML = opts;
    govSel.addEventListener('change', paintTotals);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var items = readCart();
    if (!items.length) { location.href = 'boxes.html'; return; }

    var name = document.getElementById('fName');
    var phone = document.getElementById('fPhone');
    var addr = document.getElementById('fAddr');
    var notes = document.getElementById('fNotes');
    var pay = form.querySelector('input[name="pay"]:checked');
    var ok = true;

    function mark(el, good) {
      var field = el.closest('.field');
      if (field) field.classList.toggle('bad', !good);
      if (!good) ok = false;
    }
    mark(name, name.value.trim().length >= 2);
    mark(phone, /^01[0-9]{9}$/.test(phone.value.replace(/\s/g, '')));
    mark(govSel, !!govSel.value);
    mark(addr, addr.value.trim().length >= 8);
    if (!ok) {
      var firstBad = form.querySelector('.field.bad input, .field.bad select, .field.bad textarea');
      if (firstBad) firstBad.focus();
      return;
    }

    var totals = paintTotals();
    var lines = ['طلب جديد من موقع لحظة', ''];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var p = getProduct(it.id);
      if (!p) continue;
      lines.push(toAr(i + 1) + ') ' + p.name + ' — ' + itemLabel(it) + ' × ' + toAr(it.qty) + ' = ' + money(itemPrice(it) * it.qty));
    }
    lines.push('');
    lines.push('الإجمالي قبل التوصيل: ' + money(totals.sub));
    lines.push('التوصيل: ' + money(totals.fee));
    lines.push('الإجمالي: ' + money(totals.total));
    lines.push('');
    lines.push('الاسم: ' + name.value.trim());
    lines.push('الموبايل: ' + phone.value.trim());
    lines.push('المحافظة: ' + govSel.value);
    lines.push('العنوان: ' + addr.value.trim());
    if (notes.value.trim()) lines.push('ملاحظات: ' + notes.value.trim());
    lines.push('الدفع: ' + (pay ? pay.value : 'كاش عند الاستلام'));

    var orderNo = String(Math.floor(1000 + Math.random() * 9000));
    lines.splice(1, 0, 'رقم الطلب: ' + orderNo);

    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank');

    writeCart([]);
    var conf = document.getElementById('confirmBox');
    var wrap = document.getElementById('cartFilled');
    if (conf && wrap) {
      wrap.hidden = true;
      document.body.classList.add('is-confirm');
      document.getElementById('orderNo').textContent = orderNo;
      document.getElementById('waAgain').href = url;
      conf.classList.add('on');
      window.scrollTo(0, 0);
    }
  });
}

/* ---------- تشغيل ---------- */
document.addEventListener('DOMContentLoaded', function () {
  initMenu();
  paintCount();
  renderHome();
  renderBoxes();
  renderProduct();
  renderCart();
  initCheckout();
});

/* ================= حركة خفيفة: ظهور بتتابع + بارالاكس بسيط ================= */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var SEL = [
    '.hero-copy > *', '.strip', '.quick > div', '.hero-actions',
    '.section .eyebrow', '.section .h-2', '.section .lede',
    '.card', '.step', '.written-media', '.written-body', '.quote', '.faq details',
    '.about-media', '.value', '.p-info > *', '.p-gallery'
  ].join(',');

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('in');
        io.unobserve(entries[i].target);
      }
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }) : null;

  function tag() {
    var nodes = document.querySelectorAll(SEL);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains('reveal') || el.classList.contains('strip-inner')) continue;
      el.classList.add('reveal');
      var sibs = el.parentNode ? el.parentNode.children : [];
      var idx = 0;
      for (var j = 0; j < sibs.length && sibs[j] !== el; j++) {
        if (sibs[j].classList && sibs[j].classList.contains('reveal')) idx++;
      }
      el.style.transitionDelay = (Math.min(idx, 5) * 55) + 'ms';
    }
    bind();
  }

  function bind() {
    var els = document.querySelectorAll('.reveal:not(.in)');
    for (var i = 0; i < els.length; i++) {
      if (io) io.observe(els[i]); else els[i].classList.add('in');
    }
  }

  /* احتياطي: أي عنصر داخل الشاشة يظهر حتى لو الـ observer ما اشتغلش */
  var tick = false;
  function sweep() {
    if (tick) return;
    tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var els = document.querySelectorAll('.reveal:not(.in)');
      if (!els.length) return;
      var atEnd = (window.innerHeight + window.scrollY) >= (document.body.scrollHeight - 6);
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (atEnd || r.top < window.innerHeight || r.bottom <= 0) els[i].classList.add('in');
      }
    });
  }

  /* بارالاكس هادي جدًا على صور الأقسام الكبيرة */
  var pars = [];
  function collectPars() {
    pars = [].slice.call(document.querySelectorAll('.hero-media img, .written-media img, .about-media img'));
    for (var i = 0; i < pars.length; i++) pars[i].parentNode.classList.add('par');
  }

  function onScroll() {
    sweep();
    for (var i = 0; i < pars.length; i++) {
      var el = pars[i], r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > window.innerHeight + 120) continue;
      var mid = r.top + r.height / 2 - window.innerHeight / 2;
      var shift = Math.max(-16, Math.min(16, -mid * 0.045));
      el.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.045)';
    }
  }

  function start() {
    tag();
    collectPars();
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
  window.addEventListener('load', function () { tag(); collectPars(); onScroll(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { collectPars(); onScroll(); });
})();
