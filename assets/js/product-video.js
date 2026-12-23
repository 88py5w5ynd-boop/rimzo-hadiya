/* =========================================================
   رمزو هدايا — فيديو المنتج (إضافة مستقلة)
   بيضيف زر تشغيل على صورة المنتج وبيشغل الفيديو مكانها.
   مابيلمسش كود المعرض الأصلي.
   ========================================================= */
(function () {
  'use strict';

  var CSS = ''
    + '.pv-btn{position:absolute;bottom:12px;inset-inline-start:12px;z-index:9;display:inline-flex;align-items:center;gap:7px;'
    + 'background:rgba(23,19,15,.82);color:#fff;border:0;border-radius:999px;padding:9px 16px;font:inherit;font-weight:700;'
    + 'font-size:14px;cursor:pointer;backdrop-filter:blur(6px)}'
    + '.pv-btn span{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#fff;color:#17130f;font-size:11px}'
    + '.pv-wrap{position:absolute;inset:0;z-index:5;background:#000;display:grid;place-items:center}'
    + '.pv-wrap video,.pv-wrap iframe{width:100%;height:100%;border:0;display:block;background:#000;object-fit:contain}'
    + '.gal-main:has(.pv-wrap) .pv-btn{display:none !important}'
    + '.pv-x{position:absolute;top:10px;inset-inline-end:10px;z-index:6;width:38px;height:38px;border-radius:50%;border:0;'
    + 'background:rgba(255,255,255,.9);color:#17130f;font-size:18px;cursor:pointer;line-height:1}';

  function injectCSS() {
    if (document.getElementById('pvStyle')) return;
    var s = document.createElement('style');
    s.id = 'pvStyle';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ytId(url) {
    var m = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
  }

  function productFromPage() {
    var id = new URLSearchParams(location.search).get('id');
    if (!id) return null;
    var list = (window.RIMZO && window.RIMZO.products) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function build(p, main) {
    var v = String(p.video || '').trim();
    if (!v) return;
    main.style.position = main.style.position || 'relative';
    if (getComputedStyle(main).position === 'static') main.style.position = 'relative';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pv-btn';
    btn.innerHTML = '<span>▶</span> فيديو المنتج';
    main.appendChild(btn);

    var wrap = null;
    btn.addEventListener('click', function () {
      if (wrap) return;
      wrap = document.createElement('div');
      wrap.className = 'pv-wrap';

      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'pv-x';
      close.setAttribute('aria-label', 'قفل الفيديو');
      close.textContent = '✕';
      wrap.appendChild(close);

      var yt = ytId(v);
      if (yt) {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + yt + '?rel=0';
        f.setAttribute('allow', 'accelerometer; encrypted-media; gyroscope; picture-in-picture');
        f.setAttribute('allowfullscreen', '');
        f.title = p.name || 'فيديو المنتج';
        wrap.appendChild(f);
      } else {
        var el = document.createElement('video');
        el.src = v;
        el.controls = true;
        el.playsInline = true;
        el.setAttribute('playsinline', '');
        el.preload = 'metadata';
        var img = main.querySelector('img');
        if (img) el.poster = img.currentSrc || img.src;
        wrap.appendChild(el);
      }

      main.appendChild(wrap);
      btn.style.display = 'none';

      close.addEventListener('click', function () {
        var vid = wrap.querySelector('video');
        if (vid) { try { vid.pause(); } catch (e) {} }
        wrap.remove();
        wrap = null;
        btn.style.display = '';
      });
    });
  }

  function boot() {
    var p = productFromPage();
    if (!p || !p.video) return;
    var main = document.querySelector('#pdp .gal-main') || document.querySelector('.gal-main');
    if (!main) return;
    injectCSS();
    build(p, main);
  }

  /* لو الصفحة أعادت رسم المنتج، نرجّع الزر تاني */
  function ensure() {
    if (!productFromPage()) return;
    if (document.querySelector('.pv-btn') || document.querySelector('.pv-wrap')) return;
    boot();
  }

  var pending = null;
  function watch() {
    if (!window.MutationObserver) return;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = setTimeout(function () { pending = null; ensure(); }, 200);
    });
    var target = document.getElementById('pdp') || document.body;
    obs.observe(target, { childList: true, subtree: true });
  }

  /* نستنى لحد ما الصفحة ترسم المنتج والبيانات توصل */
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    var ready = document.querySelector('#pdp .gal-main') && productFromPage();
    if (ready || tries > 60) {
      clearInterval(timer);
      if (ready) setTimeout(function () { boot(); watch(); }, 120);
    }
  }, 150);

  if (window.RIMZO_DB_READY && window.RIMZO_DB_READY.then) {
    window.RIMZO_DB_READY.then(function () { setTimeout(function () { boot(); watch(); }, 250); }).catch(function () {});
  }
})();
