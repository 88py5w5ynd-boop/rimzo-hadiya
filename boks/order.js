/* بوكس — تأكيد الطلب وتتبعه */
(function () {
  'use strict';
  var B = window.BOKS;
  if (!B) return;

  function orders() { return B.readOrders(); }
  function find(id) {
    var key = String(id || '').trim().toUpperCase().replace(/\s/g, '');
    if (!key) return null;
    if (/^\d{3,5}$/.test(key)) key = 'BKS-' + key;
    return orders().filter(function (o) { return String(o.id).toUpperCase() === key; })[0] || null;
  }

  /* ---------- صفحة التأكيد ---------- */
  var idEl = document.querySelector('[data-confirm-id]');
  if (idEl) {
    var qs = new URLSearchParams(location.search).get('o');
    var o = find(qs) || orders()[0] || null;
    var sum = document.querySelector('[data-confirm-sum]');
    var wa = document.querySelector('[data-confirm-wa]');
    if (!o) {
      idEl.textContent = '—';
      sum.innerHTML = '<div class="csum-row"><span>مفيش طلب محفوظ على المتصفح ده. ابدأ من السلة.</span></div>';
    } else {
      idEl.textContent = o.id;
      var rows = '';
      o.items.forEach(function (it) {
        rows += '<div class="csum-row"><span>' + it.name + (it.detail ? ' <em style="font-style:normal;color:#5B6788;font-size:11px">(' + it.detail + ')</em>' : '') + ' × ' + (it.qty || 1) + '</span><b>' + B.money(it.price * (it.qty || 1)) + '</b></div>';
      });
      rows += '<div class="csum-row"><span>الدفع</span><b>' + B.payLabel(o.pay) + '</b></div>';
      rows += '<div class="csum-row"><span>الاسم</span><b>' + o.name + '</b></div>';
      rows += '<div class="csum-row"><span>الموبايل</span><b>' + o.phone + '</b></div>';
      rows += '<div class="csum-row"><span>المحافظة</span><b>' + (o.gov || '') + (o.area ? ' — ' + o.area : '') + '</b></div>';
      rows += '<div class="csum-row"><span>العنوان</span><b>' + o.addr + '</b></div>';
      if (o.ship) rows += '<div class="csum-row"><span>التوصيل</span><b>' + B.money(o.ship) + '</b></div>';
      if (o.note) rows += '<div class="csum-row"><span>ملاحظات</span><b>' + o.note + '</b></div>';
      rows += '<div class="csum-row total"><span>الإجمالي</span><b>' + B.money(o.total) + '</b></div>';
      sum.innerHTML = rows;
      if (wa) wa.href = 'https://wa.me/' + B.WA + '?text=' + encodeURIComponent(B.orderMessage(o));
    }
  }

  /* ---------- صفحة التتبع ---------- */
  var trackForm = document.querySelector('[data-track]');
  if (trackForm) {
    var out = document.querySelector('[data-track-out]');
    var input = document.querySelector('[data-order-input]');
    var STEPS = [
      { t: 'استلمنا طلبك', d: 'وصلنا الطلب وبنأكده معاك على واتساب.', at: 0 },
      { t: 'بنجهّز البوكس', d: 'بنجهز المحتويات والتغليف.', at: 2 * 3600 * 1000 },
      { t: 'خرج للتوصيل', d: 'البوكس مع المندوب في الطريق ليك.', at: 24 * 3600 * 1000 },
      { t: 'اتسلم', d: 'البوكس وصل. لو فيه أي حاجة كلّمنا.', at: 48 * 3600 * 1000 }
    ];
    var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l4.6 4.5L19.5 6.5"/></svg>';

    function render(o) {
      if (!o) {
        out.hidden = false;
        out.innerHTML = '<div class="track-none"><b>مفيش طلب بالرقم ده</b>الرقم بيتكتب زي ما ظهرلك بعد الطلب، مثلاً BKS-1042. ولو الطلب اتعمل على موبايل تاني، كلّمنا على واتساب.</div>';
        return;
      }
      var age = Date.now() - (o.at || Date.now());
      var done = 1;
      STEPS.forEach(function (s, i) { if (age >= s.at) done = i + 1; });
      var steps = '';
      STEPS.forEach(function (s, i) {
        steps += '<div class="tstep' + (i < done ? ' done' : '') + '"><span class="tdot">' + CHECK + '</span><div><b>' + s.t + '</b><span>' + s.d + '</span></div></div>';
      });
      var items = o.items.map(function (it) { return it.name + ' × ' + (it.qty || 1); }).join('، ');
      out.hidden = false;
      out.innerHTML =
        '<div class="track-card">' +
        '<div class="track-head"><b>' + o.id + '</b><span>' + STEPS[done - 1].t + '</span></div>' +
        '<div class="steps-v">' + steps + '</div>' +
        '<div class="track-sum">' + items + '<br>الإجمالي: <b>' + B.money(o.total) + '</b> · الدفع: ' + B.payLabel(o.pay) + '</div>' +
        '</div>';
    }

    trackForm.addEventListener('submit', function (e) {
      e.preventDefault();
      render(find(input.value));
    });
    var pre = new URLSearchParams(location.search).get('o');
    if (pre) { input.value = pre; render(find(pre)); }
  }
})();
