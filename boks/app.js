/* بوكس — منطق السلة والطلب */
(function () {
  'use strict';

  var WA = '201285877968';
  var KEY = 'boks_cart_v1';

  var PRODUCTS = {
    mood:       { name: 'بوكس مزاج', price: 450, tint: '#FFF3D6' },
    engagement: { name: 'بوكس خطوبة', price: 950, tint: '#FFE7E2' },
    study:      { name: 'بوكس مذاكرة', price: 350, tint: '#E7EEFF' },
    birthday:   { name: 'بوكس عيد ميلاد', price: 550, tint: '#FFF0F4' },
    thanks:     { name: 'بوكس شكر', price: 300, tint: '#FFF7DC' },
    friends:    { name: 'بوكس صحاب', price: 520, tint: '#E7EEFF' },
    baby:       { name: 'بوكس مولود جديد', price: 700, tint: '#EDF4FF' },
    mama:       { name: 'بوكس مامتك', price: 480, tint: '#FFF0F4' },
    graduation: { name: 'بوكس تخرج', price: 600, tint: '#FFF7DC' },
    wedding:    { name: 'بوكس فرح', price: 1200, tint: '#FFE7E2' },
    eid:        { name: 'بوكس عيدية', price: 250, tint: '#FFF3D6' },
    travel:     { name: 'بوكس سفر', price: 650, tint: '#EDF4FF' }
  };

  var SIZES = {
    small:  { name: 'بوكس صغير', price: 120 },
    medium: { name: 'بوكس وسط', price: 180 },
    large:  { name: 'بوكس كبير', price: 240 }
  };

  var PICKS = {
    choc:    { name: 'شوكولاتة', price: 60 },
    candle:  { name: 'شمعة', price: 45 },
    cup:     { name: 'كوب', price: 90 },
    rose:    { name: 'ورد صناعي', price: 120 },
    card:    { name: 'كارت مكتوب', price: 20 },
    balloon: { name: 'بالونات', price: 35 },
    coffee:  { name: 'قهوة تركي', price: 75 },
    note:    { name: 'نوت بوك', price: 55 },
    stick:   { name: 'استيكرات', price: 25 },
    toy:     { name: 'لعبة صغيرة', price: 65 }
  };

  var GIFT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2.5"/><path d="M3 12.5h18M12 8v13"/><path d="M8.6 8c0-2.2 1.6-3.2 3.4-.6 1.8-2.6 3.4-1.6 3.4.6"/></svg>';
  var TRASH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.5 7V4.8h5V7M6.5 7l1 13h9l1-13"/></svg>';

  function money(n) {
    return Number(n).toLocaleString('en-US') + ' ج.م';
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (i) { return i && i.id && i.price >= 0; }) : [];
    } catch (e) { return []; }
  }

  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paintCount();
  }

  function count(items) {
    return (items || read()).reduce(function (s, i) { return s + (i.qty || 1); }, 0);
  }

  function total(items) {
    return (items || read()).reduce(function (s, i) { return s + i.price * (i.qty || 1); }, 0);
  }

  function paintCount() {
    var n = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      if (n > 0) { el.removeAttribute('hidden'); } else { el.setAttribute('hidden', ''); }
    });
  }

  function toast(msg) {
    var el = document.querySelector('[data-toast]');
    if (!el) return;
    var txt = el.querySelector('[data-toast-text]');
    if (txt) txt.textContent = msg || 'اتضاف للسلة';
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }

  function add(item) {
    var items = read();
    var found = items.filter(function (i) { return i.id === item.id; })[0];
    if (found) {
      found.qty = (found.qty || 1) + (item.qty || 1);
    } else {
      items.push({
        id: item.id,
        name: item.name,
        detail: item.detail || '',
        price: item.price,
        tint: item.tint || '#EAF1FF',
        qty: item.qty || 1
      });
    }
    write(items);
    toast(item.name + ' اتضاف للسلة');
  }

  /* ---------------- product cards (home + product page) ---------------- */
  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var p = PRODUCTS[btn.getAttribute('data-add')];
      if (!p) return;
      add({ id: btn.getAttribute('data-add'), name: p.name, price: p.price, tint: p.tint, qty: 1 });
    });
  });

  /* ---------------- product page ---------------- */
  var pv = document.querySelector('[data-product]');
  if (pv) {
    var pid = pv.getAttribute('data-product');
    var out = pv.querySelector('[data-qty-val]');
    var qty = 1;
    pv.querySelectorAll('[data-qty]').forEach(function (b) {
      b.addEventListener('click', function () {
        qty = Math.min(20, Math.max(1, qty + parseInt(b.getAttribute('data-qty'), 10)));
        out.textContent = qty;
      });
    });
    pv.querySelectorAll('[data-add-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = PRODUCTS[pid];
        if (!p) return;
        add({ id: pid, name: p.name, price: p.price, tint: p.tint, qty: qty });
        qty = 1;
        out.textContent = 1;
      });
    });

    /* الشريط السفلي بيظهر بس لما زرار الشراء الأصلي يطلع بره الشاشة */
    var inlineBar = pv.querySelector('.buybar');
    var stickyBar = document.querySelector('[data-sticky-buy]');
    if (inlineBar && stickyBar) {
      var updSticky = function () {
        var r = inlineBar.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var scrolled = window.pageYOffset || document.documentElement.scrollTop || 0;
        var notInView = r.top < 60 || r.bottom > vh - 90;
        stickyBar.classList.toggle('show', scrolled > 120 && notInView);
      };
      window.addEventListener('scroll', updSticky, { passive: true });
      window.addEventListener('resize', updSticky);
      updSticky();
    }
  }

  /* ---------------- build page ---------------- */
  var bd = document.querySelector('[data-build]');
  if (bd) {
    var size = null;
    var picks = [];
    var totalEl = document.querySelector('[data-build-total]');
    var labelEl = document.querySelector('[data-build-label]');
    var addBuild = document.querySelector('[data-build-add]');

    function paintBuild() {
      var t = (size ? SIZES[size].price : 0) + picks.reduce(function (s, id) { return s + PICKS[id].price; }, 0);
      totalEl.textContent = money(t);
      if (!size) {
        labelEl.textContent = 'اختار المقاس الأول';
      } else if (!picks.length) {
        labelEl.textContent = SIZES[size].name + ' — حط حاجة جواه';
      } else {
        labelEl.textContent = SIZES[size].name + ' + ' + picks.length + (picks.length === 1 ? ' حاجة' : ' حاجات');
      }
      addBuild.disabled = !size;
    }

    bd.querySelectorAll('[data-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        size = b.getAttribute('data-size');
        bd.querySelectorAll('[data-size]').forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        paintBuild();
      });
    });

    bd.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-pick');
        var i = picks.indexOf(id);
        if (i >= 0) { picks.splice(i, 1); } else { picks.push(id); }
        b.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
        paintBuild();
      });
    });

    addBuild.addEventListener('click', function () {
      if (!size) return;
      var names = picks.map(function (id) { return PICKS[id].name; });
      var price = SIZES[size].price + picks.reduce(function (s, id) { return s + PICKS[id].price; }, 0);
      var detail = SIZES[size].name + (names.length ? ' + ' + names.join(' + ') : '');
      var id = 'custom:' + size + ':' + picks.slice().sort().join(',');
      add({ id: id, name: 'بوكس على مزاجك', detail: detail, price: price, tint: '#FFF3D6', qty: 1 });
      /* reset */
      size = null;
      picks = [];
      bd.querySelectorAll('[data-size],[data-pick]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      paintBuild();
    });

    paintBuild();
  }

  /* ---------------- cart page ---------------- */
  var listEl = document.querySelector('[data-cart-list]');
  if (listEl) {
    var emptyEl = document.querySelector('[data-cart-empty]');
    var fullEl = document.querySelector('[data-cart-full]');
    var totEl = document.querySelector('[data-total]');
    var cntEl = document.querySelector('[data-count]');
    var form = document.querySelector('[data-order]');
    var errEl = document.querySelector('[data-err]');

    function paint() {
      var items = read();
      listEl.innerHTML = '';
      if (!items.length) {
        emptyEl.removeAttribute('hidden');
        fullEl.setAttribute('hidden', '');
        paintCount();
        return;
      }
      emptyEl.setAttribute('hidden', '');
      fullEl.removeAttribute('hidden');

      items.forEach(function (it, idx) {
        var li = document.createElement('li');
        li.className = 'c-item';
        li.innerHTML =
          '<span class="c-thumb" style="background:' + (it.tint || '#EAF1FF') + '">' + GIFT_SVG + '</span>' +
          '<span class="c-main"><b></b><span>' + money(it.price * (it.qty || 1)) + ((it.qty || 1) > 1 ? ' <em style="font-style:normal;color:#5B6788;font-size:10px">(' + (it.qty || 1) + ' × ' + money(it.price) + ')</em>' : '') + '</span>' +
          (it.detail ? '<span class="c-det"></span>' : '') + '</span>' +
          '<span class="c-qty"><button type="button" data-dec="' + idx + '" aria-label="قلّل">−</button>' +
          '<output>' + (it.qty || 1) + '</output>' +
          '<button type="button" data-inc="' + idx + '" aria-label="زوّد">+</button></span>' +
          '<button class="c-del" type="button" data-del="' + idx + '" aria-label="امسح">' + TRASH_SVG + '</button>';
        li.querySelector('.c-main b').textContent = it.name;
        if (it.detail) {
          var d = li.querySelector('.c-det');
          d.textContent = it.detail;
          d.style.color = '#5B6788';
          d.style.fontWeight = '600';
          d.style.fontSize = '10.5px';
        }
        listEl.appendChild(li);
      });

      totEl.textContent = money(total(items));
      cntEl.textContent = count(items);
      paintCount();
    }

    listEl.addEventListener('click', function (e) {
      var t = e.target.closest('[data-inc],[data-dec],[data-del]');
      if (!t) return;
      var items = read();
      var idx = parseInt(t.getAttribute('data-inc') || t.getAttribute('data-dec') || t.getAttribute('data-del'), 10);
      if (t.hasAttribute('data-inc')) {
        items[idx].qty = Math.min(20, (items[idx].qty || 1) + 1);
      } else if (t.hasAttribute('data-dec')) {
        items[idx].qty = (items[idx].qty || 1) - 1;
        if (items[idx].qty < 1) items.splice(idx, 1);
      } else {
        items.splice(idx, 1);
      }
      write(items);
      paint();
    });

    function showErr(msg) {
      errEl.textContent = msg;
      errEl.classList.add('show');
      errEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var items = read();
      if (!items.length) return;
      var name = (form.name.value || '').trim();
      var phone = (form.phone.value || '').replace(/[\s\-()]/g, '');
      var area = (form.area.value || '').trim();
      var addr = (form.addr.value || '').trim();
      var note = (form.note.value || '').trim();
      var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || 'instapay';
      var payLabel = pay === 'instapay' ? 'إنستاباي' : pay === 'vodafone' ? 'فودافون كاش' : 'كاش عند الاستلام';

      errEl.classList.remove('show');
      if (name.length < 3) return showErr('اكتب اسمك بالكامل');
      if (!/^01[0125][0-9]{8}$/.test(phone)) return showErr('رقم الموبايل لازم يبدأ بـ 01 ويكون 11 رقم');
      if (area.length < 2) return showErr('اكتب المنطقة');
      if (addr.length < 8) return showErr('اكتب العنوان بالتفصيل (الشارع والعمارة)');

      var lines = ['أهلاً بوكس 👋', 'عايز أطلب:'];
      items.forEach(function (it) {
        lines.push('• ' + it.name + (it.detail ? ' (' + it.detail + ')' : '') + ' × ' + (it.qty || 1) + ' = ' + money(it.price * (it.qty || 1)));
      });
      lines.push('');
      lines.push('الإجمالي: ' + money(total(items)));
      lines.push('الدفع: ' + payLabel);
      lines.push('الاسم: ' + name);
      lines.push('الموبايل: ' + phone);
      lines.push('المنطقة: ' + area);
      lines.push('العنوان: ' + addr);
      if (note) lines.push('ملاحظات: ' + note);

      window.location.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
    });

    paint();
  }

  paintCount();
})();
