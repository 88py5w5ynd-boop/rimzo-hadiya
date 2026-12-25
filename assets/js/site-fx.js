/* رمزو — حركة وحيوية: reveal عند السكرول، هيدر بيصغر، بارالاكس خفيف، عدّاد عرض */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) scroll reveal ---------- */
  var SEL = '.sec-head,.card,.cat,.rev,.step,.gift-feat,.promo,.info-card,.trust>div,.gift-band,.page-hd,.panel';
  var io = null;
  if ('IntersectionObserver' in window && !reduced) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  function scan() {
    if (!io) return;
    var els = document.querySelectorAll(SEL);
    var vh = window.innerHeight || 800;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.classList.contains('reveal') || el.classList.contains('in')) continue;
      /* العناصر اللي فوق الشاشة أو ظاهرة دلوقتي ماتتخفيش أبدًا */
      if (el.getBoundingClientRect().top < vh * 0.92) continue;
      el.classList.add('reveal');
      var sibs = el.parentNode ? el.parentNode.children : null;
      var idx = sibs ? Array.prototype.indexOf.call(sibs, el) : 0;
      el.style.setProperty('--d', Math.min(idx, 6) * 60 + 'ms');
      io.observe(el);
    }
  }
  scan();
  setTimeout(scan, 400); setTimeout(scan, 1200); setTimeout(scan, 2500);
  /* شبكة أمان: أي حاجة لسه مخفية تظهر بعد 3 ثواني */
  setTimeout(function () {
    var hid = document.querySelectorAll('.reveal:not(.in)');
    for (var i = 0; i < hid.length; i++) hid[i].classList.add('in');
  }, 3000);
  document.addEventListener('click', function () { setTimeout(scan, 150); }, true);

  /* ---------- 2) هيدر بيصغر ---------- */
  var hdr = document.querySelector('.hdr');
  var lastY = 0, ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (hdr) hdr.classList.toggle('is-small', y > 70);
    /* بارالاكس خفيف على السلايد الظاهر */
    if (!reduced) {
      var hero = document.querySelector('.hero-card');
      if (hero) {
        var r = hero.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          var slides = hero.querySelectorAll('.h-slide img');
          var shift = Math.max(-26, Math.min(26, (r.top) * 0.06));
          for (var i = 0; i < slides.length; i++) {
            slides[i].style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.06)';
          }
        }
      }
    }
    fxFloat();
    lastY = y; ticking = false;
  }

  /* ---------- 4) العناصر العايمة تظهر بعد ما الهيرو يخرج من الشاشة ---------- */
  var heroCard = document.querySelector('.hero-card');
  function fxFloat() {
    var y = window.scrollY || window.pageYOffset || 0;
    var pill = document.querySelector('.wa-float');
    var buyBar = document.querySelector('.sticky-buy');
    if (pill) {
      var showPill = heroCard ? (heroCard.getBoundingClientRect().bottom < 8) : (y > 260);
      pill.classList.toggle('is-on', showPill);
    }
    if (buyBar) {
      var add = document.getElementById('addBtn');
      var showBar = add ? (add.getBoundingClientRect().bottom < 48) : (y > 320);
      buyBar.classList.toggle('is-on', showBar);
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  [300,900,1800,3000].forEach(function (t) { setTimeout(fxFloat, t); });

  /* ---------- 3) عدّاد عرض محدود ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function countdown() {
    var host = document.querySelector('.trust');
    if (!host || document.getElementById('fxOffer')) return;
    var bar = document.createElement('div');
    bar.id = 'fxOffer';
    bar.className = 'fx-offer';
    bar.innerHTML = '<span class="fx-offer-t">✦ عرض اليوم — خصم على البوكسات المختارة</span>' +
      '<span class="fx-offer-c"><b id="fxH">00</b>:<b id="fxM">00</b>:<b id="fxS">00</b></span>' +
      '<a class="fx-offer-b" href="shop.html?sort=best">شوف العرض</a>';
    host.parentNode.insertBefore(bar, host.nextSibling);
    function tick() {
      var now = new Date();
      var end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
      var d = Math.max(0, Math.floor((end - now) / 1000)); if (d > 86399) d = d % 86400;
      var h = document.getElementById('fxH'), m = document.getElementById('fxM'), s = document.getElementById('fxS');
      if (!h) return;
      h.textContent = pad(Math.floor(d / 3600));
      m.textContent = pad(Math.floor(d % 3600 / 60));
      s.textContent = pad(d % 60);
    }
    tick(); setInterval(tick, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', countdown);
  else countdown();
})();
