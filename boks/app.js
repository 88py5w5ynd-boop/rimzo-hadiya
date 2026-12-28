/* بوكس — منطق السلة والبحث والخيارات */
(function () {
  'use strict';

  var WA = '201285877968';
  var KEY = 'boks_cart_v1';
  var ORD = 'boks_orders_v1';

  var PRODUCTS = {
    mood:       { name: 'بوكس مزاج', price: 450, tint: '#FFF3D6', occ: 'عيد ميلاد' },
    engagement: { name: 'بوكس خطوبة', price: 950, tint: '#FFE7E2', occ: 'خطوبة وزفاف' },
    study:      { name: 'بوكس مذاكرة', price: 350, tint: '#E7EEFF', occ: 'تخرج' },
    birthday:   { name: 'بوكس عيد ميلاد', price: 550, tint: '#FFF0F4', occ: 'عيد ميلاد' },
    thanks:     { name: 'بوكس شكر', price: 300, tint: '#FFF7DC', occ: 'شكر وتقدير' },
    friends:    { name: 'بوكس صحاب', price: 520, tint: '#E7EEFF', occ: 'عيد ميلاد' },
    baby:       { name: 'بوكس مولود جديد', price: 700, tint: '#EDF4FF', occ: 'مولود جديد' },
    mama:       { name: 'بوكس مامتك', price: 480, tint: '#FFF0F4', occ: 'شكر وتقدير' },
    graduation: { name: 'بوكس تخرج', price: 600, tint: '#FFF7DC', occ: 'تخرج' },
    wedding:    { name: 'بوكس فرح', price: 1200, tint: '#FFE7E2', occ: 'خطوبة وزفاف' },
    eid:        { name: 'بوكس عيدية', price: 250, tint: '#FFF3D6', occ: 'عيد' },
    travel:     { name: 'بوكس سفر', price: 650, tint: '#EDF4FF', occ: 'شكر وتقدير' }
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

  function money(n) { return Number(n).toLocaleString('en-US') + ' ج.م'; }

  function read() {
    try {
      var a = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(a) ? a.filter(function (i) { return i && i.id && i.price >= 0; }) : [];
    } catch (e) { return []; }
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paintCount();
  }
  function count(items) { return (items || read()).reduce(function (s, i) { return s + (i.qty || 1); }, 0); }
  function total(items) { return (items || read()).reduce(function (s, i) { return s + i.price * (i.qty || 1); }, 0); }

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
    var t = el.querySelector('[data-toast-text]');
    if (t) t.textContent = msg || 'اتضاف للسلة';
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }

  function add(item) {
    var items = read();
    var f = items.filter(function (i) { return i.id === item.id; })[0];
    if (f) { f.qty = (f.qty || 1) + (item.qty || 1); }
    else {
      items.push({
        id: item.id, name: item.name, detail: item.detail || '', price: item.price,
        tint: item.tint || '#EAF1FF', qty: item.qty || 1,
        picks: item.picks || null, size: item.size || null
      });
    }
    write(items);
    toast(item.name + ' اتضاف للسلة');
  }

  /* ---------------- الأزرار السريعة في الكروت ---------------- */
  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var p = PRODUCTS[btn.getAttribute('data-add')];
      if (!p) return;
      add({ id: btn.getAttribute('data-add'), name: p.name, price: p.price, tint: p.tint, qty: 1 });
    });
  });

  /* ---------------- البحث ---------------- */
  var search = document.querySelector('[data-search]');
  if (search) {
    var q = search.querySelector('[data-q]');
    var box = search.querySelector('[data-results]');
    function hideRes() { if (box) { box.hidden = true; box.innerHTML = ''; } }
    function showRes(term) {
      var t = term.trim();
      if (t.length < 2) { hideRes(); return; }
      var hits = Object.keys(PRODUCTS).filter(function (k) {
        var p = PRODUCTS[k];
        return (p.name + ' ' + p.occ).indexOf(t) > -1;
      });
      var html = '';
      if (!hits.length) {
        html = '<div class="sr-none">مفيش بوكس بالاسم ده. جرّب «مذاكرة» أو «خطوبة».</div>';
      } else {
        hits.slice(0, 6).forEach(function (k) {
          html += '<a class="sr-item" href="box-' + k + '.html"><span>' + PRODUCTS[k].name + '</span><b>' + money(PRODUCTS[k].price) + '</b></a>';
        });
        html += '<a class="sr-all" href="occasions.html?q=' + encodeURIComponent(t) + '">شوف كل النتايج</a>';
      }
      box.innerHTML = html;
      box.hidden = false;
    }
    q.addEventListener('input', function () { showRes(q.value); });
    q.addEventListener('focus', function () { if (q.value.trim().length > 1) showRes(q.value); });
    search.addEventListener('submit', function (e) { e.preventDefault(); showRes(q.value); });
    document.addEventListener('click', function (e) { if (!search.contains(e.target)) hideRes(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideRes(); });
  }

  /* ---------------- فلتر المناسبات ---------------- */
  var occBar = document.querySelector('[data-occ-filter="all"]');
  if (occBar) {
    var grid = document.querySelector('[data-occ-grid]');
    var line = document.querySelector('[data-occ-line]');
    var empty = document.querySelector('[data-occ-empty]');
    var chips = document.querySelectorAll('[data-occ-filter]');
    function filterOcc(id, label) {
      var n = 0;
      grid.querySelectorAll('.card').forEach(function (c) {
        var on = id === 'all' || c.getAttribute('data-occ') === id;
        c.style.display = on ? '' : 'none';
        if (on) n++;
      });
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-occ-filter') === id ? 'true' : 'false'); });
      chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-occ-filter') === id); });
      if (line) line.textContent = label + ' · ' + n + (n === 1 ? ' بوكس' : ' بوكس');
      if (empty) empty.hidden = n !== 0;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var id = c.getAttribute('data-occ-filter');
        filterOcc(id, id === 'all' ? 'كل البوكسات' : c.textContent.trim());
      });
    });
    var qs = new URLSearchParams(location.search).get('q');
    if (qs) {
      var hits = 0;
      grid.querySelectorAll('.card').forEach(function (c) {
        var on = c.textContent.indexOf(qs) > -1;
        c.style.display = on ? '' : 'none';
        if (on) hits++;
      });
      if (line) line.textContent = 'نتايج «' + qs + '» · ' + hits;
      if (empty) empty.hidden = hits !== 0;
      chips.forEach(function (c) { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
    }
  }

  /* ---------------- صفحة المنتج ---------------- */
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

    var opts = pv.querySelector('[data-opts]');
    var base = opts ? parseInt(opts.getAttribute('data-base'), 10) : 0;
    var mult = 1, sizeName = 'وسط', extras = [];
    var totalEls = document.querySelectorAll('[data-total-price]');
    var stickyPrice = document.querySelector('[data-sticky-price]');

    function currentPrice() {
      var t = Math.round(base * mult / 10) * 10;
      extras.forEach(function (e) { t += e.price; });
      return t;
    }
    function currentDetail() {
      var parts = [sizeName].concat(extras.map(function (e) { return e.name; }));
      var d = pv.querySelector('[data-date]');
      if (d && d.value) {
        var bits = d.value.split('-');
        parts.push('تسليم ' + bits[2] + '/' + bits[1]);
      }
      return parts.join(' + ');
    }
    function paintOpts() {
      var t = currentPrice();
      totalEls.forEach(function (el) { el.textContent = money(t); });
      if (stickyPrice) stickyPrice.textContent = money(t);
    }
    if (opts) {
      opts.querySelectorAll('[data-size]').forEach(function (b) {
        b.addEventListener('click', function () {
          mult = parseFloat(b.getAttribute('data-mult'));
          sizeName = { small: 'صغير', medium: 'وسط', large: 'كبير' }[b.getAttribute('data-size')] || 'وسط';
          opts.querySelectorAll('[data-size]').forEach(function (x) {
            x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
          });
          paintOpts();
        });
      });
      opts.querySelectorAll('[data-extra]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          extras = [];
          opts.querySelectorAll('[data-extra]').forEach(function (x) {
            if (x.checked) extras.push({ name: x.getAttribute('data-name'), price: parseInt(x.getAttribute('data-price'), 10) });
          });
          paintOpts();
        });
      });
      var dateIn = opts.querySelector('[data-date]');
      if (dateIn) {
        var d = new Date(); d.setDate(d.getDate() + 1);
        var iso = d.toISOString().slice(0, 10);
        dateIn.min = iso;
        dateIn.value = iso;
      }
      paintOpts();
    }

    pv.querySelectorAll('[data-add-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = PRODUCTS[pid];
        if (!p) return;
        var id = pid + (opts ? '|' + sizeName + '|' + extras.map(function (e) { return e.name; }).join(',') + '|' + (pv.querySelector('[data-date]') ? pv.querySelector('[data-date]').value : '') : '');
        add({ id: id, name: p.name, detail: opts ? currentDetail() : '', price: opts ? currentPrice() : p.price, tint: p.tint, qty: qty });
        qty = 1;
        out.textContent = 1;
      });
    });

    var inlineBar = pv.querySelector('.buybar');
    var stickyBar = document.querySelector('[data-sticky-buy]');
    if (inlineBar && stickyBar) {
      var updSticky = function () {
        var r = inlineBar.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var scrolled = window.pageYOffset || document.documentElement.scrollTop || 0;
        stickyBar.classList.toggle('show', scrolled > 120 && (r.top < 60 || r.bottom > vh - 90));
      };
      window.addEventListener('scroll', updSticky, { passive: true });
      window.addEventListener('resize', updSticky);
      updSticky();
    }
  }

  /* ---------------- جمّع بوكسك ---------------- */
  var bd = document.querySelector('[data-build]');
  if (bd) {
    var size = null, picks = [], cap = 0;
    var totalEl = document.querySelector('[data-build-total]');
    var labelEl = document.querySelector('[data-build-label]');
    var addBuild = document.querySelector('[data-build-add]');
    var stage = document.querySelector('[data-bxstage]');
    var fillEl = document.querySelector('[data-bxfill]');
    var capEl = document.querySelector('[data-capnote]');
    var cardText = document.querySelector('[data-cardtext]');
    var cardInput = document.querySelector('[data-cardinput]');
    var shown = 0;
    var CAPS = { small: 3, medium: 5, large: 7 };

    function buildTotal() {
      return (size ? SIZES[size].price : 0) + picks.reduce(function (s, id) { return s + PICKS[id].price; }, 0);
    }
    function animTotal(to) {
      if (!window.requestAnimationFrame) { totalEl.textContent = money(to); shown = to; return; }
      var from = shown, t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min((ts - t0) / 320, 1);
        var v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        totalEl.textContent = money(v);
        if (k < 1) requestAnimationFrame(step); else shown = to;
      }
      requestAnimationFrame(step);
    }
    function paintFill() {
      if (!fillEl) return;
      fillEl.innerHTML = '';
      picks.forEach(function (id) {
        var src = bd.querySelector('[data-pick="' + id + '"] .pick-ico svg');
        var chip = document.createElement('span');
        chip.className = 'bx-chip';
        if (src) chip.appendChild(src.cloneNode(true));
        fillEl.appendChild(chip);
      });
      if (stage) {
        stage.setAttribute('data-size', size || 'none');
        stage.classList.toggle('is-empty', !picks.length);
      }
    }
    function sayCap() {
      if (!capEl) return;
      capEl.textContent = 'البوكس ده ياخد ' + cap + '، كبّر المقاس أو شيل حاجة';
      capEl.hidden = false;
      capEl.classList.remove('shake');
      void capEl.offsetWidth;
      capEl.classList.add('shake');
      clearTimeout(capEl._t);
      capEl._t = setTimeout(function () { capEl.hidden = true; }, 2600);
    }
    function paintBuild() {
      animTotal(buildTotal());
      if (!size) labelEl.textContent = 'اختار المقاس الأول';
      else if (!picks.length) labelEl.textContent = SIZES[size].name + ' — حط حاجة جواه';
      else labelEl.textContent = SIZES[size].name + ' + ' + picks.length + ' من ' + cap + ' حاجات';
      addBuild.disabled = !size || !picks.length;
      paintFill();
    }
    bd.querySelectorAll('[data-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        size = b.getAttribute('data-size');
        cap = CAPS[size] || 5;
        if (picks.length > cap) picks = picks.slice(0, cap);
        bd.querySelectorAll('[data-pick]').forEach(function (x) {
          x.setAttribute('aria-pressed', picks.indexOf(x.getAttribute('data-pick')) > -1 ? 'true' : 'false');
        });
        bd.querySelectorAll('[data-size]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        if (capEl) capEl.hidden = true;
        paintBuild();
      });
    });
    bd.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-pick');
        var i = picks.indexOf(id);
        if (i >= 0) picks.splice(i, 1);
        else {
          if (!size) {
            size = 'medium'; cap = CAPS.medium;
            bd.querySelectorAll('[data-size]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-size') === 'medium' ? 'true' : 'false'); });
          }
          if (picks.length >= cap) { sayCap(); return; }
          picks.push(id);
        }
        b.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true');
        paintBuild();
      });
    });
    if (cardInput) {
      cardInput.addEventListener('input', function () {
        var v = cardInput.value.trim();
        if (cardText) cardText.textContent = v || 'رسالتك هتظهر هنا';
        var cp = document.querySelector('[data-cardprev]');
        if (cp) cp.classList.toggle('has-text', !!v);
      });
    }
    addBuild.addEventListener('click', function () {
      if (!size || !picks.length) return;
      var names = picks.map(function (id) { return PICKS[id].name; });
      var price = buildTotal();
      var detail = SIZES[size].name + ' + ' + names.join(' + ');
      if (cardInput && cardInput.value.trim()) detail += ' · كارت: ' + cardInput.value.trim();
      if (stage) stage.classList.add('closing');
      var go = function () {
        add({ id: 'custom:' + size + ':' + picks.slice().sort().join(','), name: 'بوكس على مزاجك', detail: detail, price: price, tint: '#FFF3D6', qty: 1, picks: picks.slice(), size: size });
        size = null; picks = []; cap = 0;
        if (cardInput) cardInput.value = '';
        if (cardText) cardText.textContent = 'رسالتك هتظهر هنا';
        bd.querySelectorAll('[data-size],[data-pick]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        if (stage) stage.classList.remove('closing');
        paintBuild();
      };
      setTimeout(go, 620);
    });
    paintBuild();
  }

  /* ---------------- السلة والطلب ---------------- */
  function payLabel(p) {
    return p === 'instapay' ? 'إنستاباي' : p === 'vodafone' ? 'فودافون كاش' : 'كاش عند الاستلام';
  }

  function orderMessage(o) {
    var lines = ['أهلاً بوكس 👋', 'عايز أطلب:'];
    o.items.forEach(function (it) {
      lines.push('• ' + it.name + (it.detail ? ' (' + it.detail + ')' : '') + ' × ' + (it.qty || 1) + ' = ' + money(it.price * (it.qty || 1)));
    });
    lines.push('');
    lines.push('البوكسات: ' + money(o.subtotal != null ? o.subtotal : o.total));
    if (o.ship) lines.push('التوصيل: ' + money(o.ship));
    lines.push('الإجمالي: ' + money(o.total));
    lines.push('الدفع: ' + payLabel(o.pay));
    lines.push('الاسم: ' + o.name);
    lines.push('الموبايل: ' + o.phone);
    lines.push('المحافظة: ' + (o.gov || ''));
    if (o.area) lines.push('المنطقة: ' + o.area);
    lines.push('العنوان: ' + o.addr);
    if (o.note) lines.push('ملاحظات: ' + o.note);
    lines.push('رقم الطلب: ' + o.id);
    return lines.join('\n');
  }

  function readOrders() {
    try { var a = JSON.parse(localStorage.getItem(ORD) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }

  var listEl = document.querySelector('[data-cart-list]');
  if (listEl) {
    var MINI_COLORS = ['#FF6B57', '#FFC93C', '#1D2A57', '#EAF1FF', '#FFE7E2', '#FFF3D6', '#E7EEFF'];
  function miniBox(picks) {
    var dots = picks.slice(0, 7).map(function (id, i) {
      var x = 14 + (i % 4) * 9, y = 19 + Math.floor(i / 4) * 9;
      return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="' + MINI_COLORS[i % MINI_COLORS.length] + '" stroke="#1D2A57" stroke-width="1.5"/>';
    }).join('');
    return '<svg viewBox="0 0 48 40" aria-hidden="true">' +
      '<rect x="6" y="16" width="36" height="20" rx="4" fill="#FF6B57" stroke="#1D2A57" stroke-width="2.2"/>' +
      '<rect x="3" y="9" width="42" height="9" rx="3.5" fill="#FFC93C" stroke="#1D2A57" stroke-width="2.2"/>' +
      dots + '</svg>';
  }

  var emptyEl = document.querySelector('[data-cart-empty]');
    var fullEl = document.querySelector('[data-cart-full]');
    var totEl = document.querySelector('[data-total]');
    var shipEl = document.querySelector('[data-ship]');
    var govEl = document.querySelector('#f-gov');
    function shipFee() {
      if (!govEl || !govEl.value) return null;
      var op = govEl.options[govEl.selectedIndex];
      var f = parseInt(op.getAttribute('data-fee'), 10);
      return isNaN(f) ? null : f;
    }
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
          '<span class="c-thumb' + (it.picks && it.picks.length ? ' c-thumb-bx' : '') + '" style="background:' + (it.tint || '#EAF1FF') + '">' + (it.picks && it.picks.length ? miniBox(it.picks) : GIFT_SVG) + '</span>' +
          '<span class="c-main"><b></b><span>' + money(it.price * (it.qty || 1)) + ((it.qty || 1) > 1 ? ' <em style="font-style:normal;color:#5B6788;font-size:10px">(' + (it.qty || 1) + ' × ' + money(it.price) + ')</em>' : '') + '</span>' +
          (it.detail ? '<span class="c-det"></span>' : '') + '</span>' +
          '<span class="c-qty"><button type="button" data-dec="' + idx + '" aria-label="قلّل">−</button>' +
          '<output>' + (it.qty || 1) + '</output>' +
          '<button type="button" data-inc="' + idx + '" aria-label="زوّد">+</button></span>' +
          '<button class="c-del" type="button" data-del="' + idx + '" aria-label="امسح">' + TRASH_SVG + '</button>';
        li.querySelector('.c-main b').textContent = it.name;
        if (it.detail) li.querySelector('.c-det').textContent = it.detail;
        listEl.appendChild(li);
      });
      var fee = shipFee();
      if (shipEl) shipEl.textContent = fee === null ? 'اختار المحافظة' : money(fee);
      totEl.textContent = money(total(items) + (fee || 0));
      cntEl.textContent = count(items);
      paintCount();
    }

    if (govEl) govEl.addEventListener('change', paint);

    listEl.addEventListener('click', function (e) {
      var t = e.target.closest('[data-inc],[data-dec],[data-del]');
      if (!t) return;
      var items = read();
      var idx = parseInt(t.getAttribute('data-inc') || t.getAttribute('data-dec') || t.getAttribute('data-del'), 10);
      if (t.hasAttribute('data-inc')) items[idx].qty = Math.min(20, (items[idx].qty || 1) + 1);
      else if (t.hasAttribute('data-dec')) {
        items[idx].qty = (items[idx].qty || 1) - 1;
        if (items[idx].qty < 1) items.splice(idx, 1);
      } else items.splice(idx, 1);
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
      var gov = (form.gov.value || '').trim();
      var fee = shipFee();
      var addr = (form.addr.value || '').trim();
      var note = (form.note.value || '').trim();
      var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || 'instapay';

      errEl.classList.remove('show');
      if (name.length < 3) return showErr('اكتب اسمك بالكامل');
      if (!/^01[0125][0-9]{8}$/.test(phone)) return showErr('رقم الموبايل لازم يبدأ بـ 01 ويكون 11 رقم');
      if (!gov) return showErr('اختار المحافظة عشان نحسب التوصيل');
      if (addr.length < 8) return showErr('اكتب العنوان بالتفصيل (الشارع والعمارة)');

      var order = {
        id: 'BKS-' + (1000 + Math.floor(Math.random() * 9000)),
        at: Date.now(),
        items: items,
        total: total(items) + (fee || 0),
        ship: fee || 0,
        subtotal: total(items),
        pay: pay,
        name: name, phone: phone, gov: gov, area: area, addr: addr, note: note
      };
      var orders = readOrders();
      orders.unshift(order);
      try { localStorage.setItem(ORD, JSON.stringify(orders.slice(0, 30))); } catch (e) {}
      try { localStorage.removeItem(KEY); } catch (e) {}
      window.location.href = 'confirm.html?o=' + encodeURIComponent(order.id);
    });

    paint();
  }

  window.BOKS = { WA: WA, money: money, payLabel: payLabel, orderMessage: orderMessage, readOrders: readOrders, ORD: ORD };
  paintCount();
})();

/* ---------------- v3: حركة بالسكرول، أرقام، نبض السلة ---------------- */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* دخول ناعم للأقسام والكروت */
  try {
    if ('IntersectionObserver' in window && !reduce) {
      var els = [].slice.call(document.querySelectorAll('.card, .review, .info, .promo, .big-cta, .about, .stats, .contents, .opts, .track-card, .confirm-card'));
      els.forEach(function (el) {
        el.classList.add('rv');
        var host = el.parentElement;
        var sibs = host ? [].slice.call(host.children).filter(function (c) { return c.classList && c.classList.contains('rv'); }) : [];
        var i = sibs.indexOf(el);
        el.style.setProperty('--d', Math.min(i > -1 ? i : 0, 5));
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      els.forEach(function (el) { io.observe(el); });
      setTimeout(function () {
        els.forEach(function (el) { el.classList.add('in'); });
      }, 2600);
    }
  } catch (e) {}

  /* أرقام بتعد لحد رقمها */
  try {
    var nums = [].slice.call(document.querySelectorAll('[data-count-to]'));
    function run(el) {
      var to = parseInt(el.getAttribute('data-count-to'), 10) || 0;
      if (reduce || !window.requestAnimationFrame) { el.textContent = to; return; }
      var t0 = null, dur = 850;
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min((ts - t0) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io2.unobserve(e.target); } });
      }, { threshold: 0.5 });
      nums.forEach(function (n) { io2.observe(n); });
    }
  } catch (e) {}

  /* نبضة الكارت وعداد السلة */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest('[data-add],[data-add-qty]');
    if (!btn) return;
    var card = btn.closest('.card');
    if (card && !reduce) {
      card.classList.remove('bump');
      void card.offsetWidth;
      card.classList.add('bump');
    }
    document.querySelectorAll('[data-cart-count]').forEach(function (b) {
      if (reduce) return;
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    });
  }, true);

  /* نقط معرض صور المنتج */
  var gal = document.querySelector('[data-gal]');
  if (gal) {
    var dots = [].slice.call(document.querySelectorAll('[data-gal-dots] i'));
    var updDots = function () {
      var box = gal.getBoundingClientRect();
      var mid = box.left + box.width / 2, best = 0, bd = 1e9;
      [].slice.call(gal.children).forEach(function (s, i) {
        var b = s.getBoundingClientRect();
        var d = Math.abs((b.left + b.width / 2) - mid);
        if (d < bd) { bd = d; best = i; }
      });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === best); });
    };
    updDots();
    setTimeout(updDots, 60);
    gal.addEventListener('scroll', updDots, { passive: true });
    window.addEventListener('resize', updDots);
  }
})();
