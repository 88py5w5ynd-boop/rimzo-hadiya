/* زر واتساب في صفحة المنتج: بيتبني من بيانات المنتج نفسها */
(function () {
  'use strict';
  function waNum() {
    var R = window.RIMZO || {};
    return String((R.brand && R.brand.whatsapp) || '').replace(/\D/g, '');
  }
  function product() {
    var id = new URLSearchParams(location.search).get('id');
    var R = window.RIMZO || {};
    if (!id || !R.products) return null;
    for (var i = 0; i < R.products.length; i++) if (R.products[i].id === id) return R.products[i];
    return null;
  }
  function money(n) { return Number(n || 0).toLocaleString('en-US') + ' ج.م'; }
  function link(p) {
    var txt = 'أهلاً رمزو 👋\nعايز أستفسر عن: ' + p.name + ' (' + (p.size || '') + ')\nالسعر: ' + money(p.price) + '\n' + location.href;
    return 'https://wa.me/' + waNum() + '?text=' + encodeURIComponent(txt);
  }
  var SVG = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.3-5-4.5-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6-.3.3c-.1.1-.3.3-.1.6.1.3.6 1 1.3 1.7.9.8 1.6 1.1 1.9 1.2.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.6-.1 1.2z"/></svg>';
  function run() {
    var p = product();
    if (!p) return;
    var url = link(p);
    document.querySelectorAll('.wa-float').forEach(function (a) { a.href = url; });
    var bar = document.querySelector('.sticky-buy');
    if (bar && !bar.querySelector('.wa-buy')) {
      var b = document.createElement('a');
      b.className = 'btn wa-buy';
      b.href = url;
      b.target = '_blank';
      b.rel = 'noopener';
      b.setAttribute('aria-label', 'اسأل عن المنتج على واتساب');
      b.innerHTML = SVG;
      bar.appendChild(b);
    }
  }
  function boot() {
    if (window.RIMZO_DB_READY && window.RIMZO_DB_READY.then) window.RIMZO_DB_READY.then(function(){ setTimeout(run, 60); });
    else setTimeout(run, 300);
    var pdp = document.getElementById('pdp');
    if (pdp && window.MutationObserver) new MutationObserver(function () { run(); }).observe(pdp, { childList: true, subtree: false });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
