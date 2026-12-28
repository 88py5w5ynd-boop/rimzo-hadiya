window.STORE = {"cartKey": "blend2_cart_v1", "wa_name": "بلاند شوكلت", "products": [{"id": "box-ny12", "name": "بوكس راس السنة — ١٢ قطعة", "price": 950, "img": "img/p1.jpg"}, {"id": "box-ny14", "name": "عرض راس السنة — ١٤ قطعة", "price": 1200, "img": "img/p2.jpg"}, {"id": "box-santa", "name": "بوكس بابا نويل — وسط", "price": 780, "img": "img/p3.jpg"}, {"id": "box-love", "name": "بوكس يستاهل حبيبتك", "price": 650, "img": "img/p4.jpg"}, {"id": "box-girls", "name": "بوكس بناتي", "price": 720, "img": "img/p5.jpg"}, {"id": "box-choco", "name": "بوكس شوكولاتة مشكّل", "price": 480, "img": "img/p6.jpg"}]};

(function(){
  var S = window.STORE, KEY = S.cartKey;
  function read(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ return []; } }
  function save(v){ localStorage.setItem(KEY, JSON.stringify(v)); }
  function money(n){ return n.toLocaleString('en-US').replace(/,/g,'،') + ' ج.م'; }
  function find(id){ return S.products.filter(function(p){ return p.id === id; })[0]; }
  function count(){ return read().reduce(function(s,x){ return s + x.q; }, 0); }
  function total(){ return read().reduce(function(s,x){ return s + x.p * x.q; }, 0); }

  function badge(){
    var els = document.querySelectorAll('.js-count');
    var n = count();
    els.forEach(function(el){ el.textContent = n; el.hidden = n === 0; });
  }

  function add(id, q){
    var p = find(id); if (!p) return;
    var c = read(), row = c.filter(function(x){ return x.id === id; })[0];
    if (row) row.q += (q || 1); else c.push({id: id, q: q || 1, p: p.price, n: p.name, img: p.img});
    save(c); badge(); toast('اتضاف للسلة — ' + p.name);
  }
  function setQ(id, d){
    var c = read(), row = c.filter(function(x){ return x.id === id; })[0];
    if (!row) return;
    row.q += d;
    if (row.q <= 0) c = c.filter(function(x){ return x.id !== id; });
    save(c); badge(); renderCart();
  }
  function del(id){
    save(read().filter(function(x){ return x.id !== id; }));
    badge(); renderCart();
  }

  function toast(msg){
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(window.__tt);
    window.__tt = setTimeout(function(){ t.classList.remove('on'); }, 2200);
  }

  function renderCart(){
    var list = document.getElementById('cartList');
    var empty = document.getElementById('cartEmpty');
    var act = document.getElementById('cartAct');
    if (!list) return;
    var c = read();
    if (!c.length){
      list.innerHTML = '';
      if (empty) empty.hidden = false;
      if (act) act.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    if (act) act.hidden = false;
    list.innerHTML = c.map(function(x){
      return '<div class="crow" data-row="' + x.id + '">' +
        '<img src="' + x.img + '" alt="' + x.n + '" loading="lazy">' +
        '<div class="cinfo"><b>' + x.n + '</b><span>' + money(x.p) + ' × ' + x.q + ' = <strong>' + money(x.p * x.q) + '</strong></span></div>' +
        '<div class="cqty"><button data-q="-1" data-id="' + x.id + '" aria-label="أنقص">−</button><b>' + x.q + '</b><button data-q="1" data-id="' + x.id + '" aria-label="زود">+</button></div>' +
        '<button class="cdel" data-del="' + x.id + '" aria-label="احذف">×</button></div>';
    }).join('');
    var t = document.getElementById('cartTotal');
    if (t) t.textContent = money(total());
    var n = document.getElementById('cartCount');
    if (n) n.textContent = count();
    var wa = document.getElementById('waBtn');
    if (wa){
      var lines = ['استفسار عن معاينة موقع لمتجر ' + S.wa_name, '', 'الطلب:'];
      c.forEach(function(x){ lines.push('• ' + x.n + ' × ' + x.q + ' = ' + money(x.p * x.q)); });
      lines.push('', 'الإجمالي: ' + money(total()));
      wa.href = 'https://wa.me/201285877968?text=' + encodeURIComponent(lines.join('\n'));
    }
  }

  document.addEventListener('click', function(e){
    var a = e.target.closest('[data-add]');
    if (a){ e.preventDefault(); add(a.getAttribute('data-add'), parseInt(a.getAttribute('data-qty') || '1', 10)); return; }
    var q = e.target.closest('[data-q]');
    if (q){ e.preventDefault(); setQ(q.getAttribute('data-id'), parseInt(q.getAttribute('data-q'), 10)); return; }
    var d = e.target.closest('[data-del]');
    if (d){ e.preventDefault(); del(d.getAttribute('data-del')); return; }
  });

  /* بحث المتجر */
  var q = document.getElementById('q');
  if (q){
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-card]'));
    var none = document.getElementById('noRes');
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
    var cur = 'all';
    function filt(){
      var v = q.value.trim();
      var shown = 0;
      cards.forEach(function(c){
        var okQ = !v || (c.getAttribute('data-name') || '').indexOf(v) > -1;
        var okC = cur === 'all' || c.getAttribute('data-cat') === cur;
        var on = okQ && okC;
        c.hidden = !on;
        if (on) shown++;
      });
      if (none) none.hidden = shown > 0;
    }
    q.addEventListener('input', filt);
    chips.forEach(function(ch){
      ch.addEventListener('click', function(){
        chips.forEach(function(x){ x.classList.remove('on'); });
        ch.classList.add('on');
        cur = ch.getAttribute('data-cat');
        filt();
      });
    });
    var cat = new URLSearchParams(location.search).get('cat');
    if (cat){
      var hit = chips.filter(function(c){ return c.getAttribute('data-cat') === cat; })[0];
      if (hit) hit.click();
    }
  }

  /* أنميشن ظهور */
  var rv = document.querySelectorAll('[data-rv]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});
    rv.forEach(function(el){ io.observe(el); });
  } else {
    rv.forEach(function(el){ el.classList.add('in'); });
  }

  /* أكورديون */
  document.querySelectorAll('[data-acc]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var p = btn.parentNode;
      p.classList.toggle('open');
      btn.setAttribute('aria-expanded', p.classList.contains('open') ? 'true' : 'false');
    });
  });

  /* منيو */
  var mb = document.getElementById('menuBtn'), mv = document.getElementById('menuView');
  if (mb && mv){
    mb.addEventListener('click', function(){
      var on = mv.classList.toggle('open');
      mb.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.body.style.overflow = on ? 'hidden' : '';
    });
    mv.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ mv.classList.remove('open'); document.body.style.overflow = ''; });
    });
  }

  badge(); renderCart();
})();
