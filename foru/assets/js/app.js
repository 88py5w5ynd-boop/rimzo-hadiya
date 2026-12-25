/* FOR U — الواجهة */
const IC = {
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2.5 3h2.2l2.3 11.2h11.6l2-8.2H6"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h11"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.3L2 22l4.98-1.63a9.8 9.8 0 0 0 5.06 1.4c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2zm5.7 13.9c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.1.08-1.78-.11-.4-.12-.92-.3-1.58-.58-2.78-1.2-4.6-4-4.74-4.19-.14-.19-1.13-1.5-1.13-2.86s.72-2.03.97-2.31c.25-.28.55-.35.73-.35l.52.01c.17 0 .4-.06.62.48l.85 2.06c.07.14.12.31.02.5l-.37.56c-.12.14-.25.3-.36.4-.12.12-.25.25-.11.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.18 1.26z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
  fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg>',
  tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3h-3v11.2a2.3 2.3 0 1 1-2.3-2.3c.2 0 .4 0 .6.1V9a5.3 5.3 0 1 0 4.7 5.3V8.6a6 6 0 0 0 3.5 1.1V6.8A3.8 3.8 0 0 1 16.5 3z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  cash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 7h11v9h-11zM13.5 10.5h4l3 3V16h-7"/><circle cx="6.5" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3.5 8.5h17V12h-17zM5 12v8.5h14V12M12 8.5v12"/><path d="M12 8.5C9.5 8.5 7 7 7 5.2 7 3.9 8 3 9.2 3 10.9 3 12 5.6 12 8.5zM12 8.5c2.5 0 5-1.5 5-3.3C17 3.9 16 3 14.8 3 13.1 3 12 5.6 12 8.5z"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H8l-4.5 2 1.2-4.4A8 8 0 0 1 13 4a8 8 0 0 1 8 8z"/><path d="M9 11h8M9 14.5h5" stroke-linecap="round"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'
};

const NAV = [
  { href:'index.html',    label:'الرئيسية' },
  { href:'shop.html',     label:'المنتجات' },
  { href:'shop.html#cats',label:'الأقسام' },
  { href:'about.html',    label:'عن المتجر' },
  { href:'contact.html',  label:'تواصل معنا' }
];

function chrome(){
  const st = S.settings();
  const page = document.body.dataset.page || '';
  const cur = { home:'index.html', shop:'shop.html', product:'shop.html', about:'about.html', contact:'contact.html', cart:'cart.html', checkout:'cart.html' }[page];

  const hdr = document.getElementById('site-header');
  if(hdr){
    hdr.innerHTML = `
    <div class="announce"><span>${st.announcement}</span></div>
    <header class="hdr"><div class="wrap hdr-in">
      <a class="logo" href="index.html"><img src="assets/img/logo-md.png" alt="FOR U — ${st.tagline}"></a>
      <nav class="nav">${NAV.map(n => `<a href="${n.href}" class="${n.href === cur ? 'on' : ''}">${n.label}</a>`).join('')}</nav>
      <div class="hdr-act">
        <a class="icon-btn" href="cart.html" aria-label="السلة">${IC.cart}<span class="cart-count" data-cart-count>0</span></a>
        <button class="icon-btn burger" id="burger" aria-label="القائمة">${IC.menu}</button>
      </div>
    </div></header>
    <div class="menu" id="menu">
      <div class="menu-top"><a href="index.html" aria-label="FOR U — الرئيسية"><img src="assets/img/logo-md.png" alt="FOR U"></a><button class="icon-btn" id="menu-x" aria-label="إغلاق">${IC.x}</button></div>
      ${NAV.map((n,i) => `<a class="m-link" href="${n.href}"><i>0${i+1}</i>${n.label}</a>`).join('')}
      <a class="m-link" href="cart.html"><i>06</i>السلة</a>
      <div class="menu-foot">
        <a href="${st.instagram}" target="_blank" rel="noopener">إنستجرام</a>
        <a href="${st.facebook}" target="_blank" rel="noopener">فيسبوك</a>
        <a href="${st.tiktok}" target="_blank" rel="noopener">تيك توك</a>
        <a href="https://wa.me/${st.whatsapp}" target="_blank" rel="noopener">واتساب</a>
      </div>
    </div>`;
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    if(burger) burger.onclick = () => menu.classList.add('open');
    if(document.getElementById('menu-x')) document.getElementById('menu-x').onclick = () => menu.classList.remove('open');
    const logo = hdr.querySelector('.logo');
    if(logo && page === 'home') logo.addEventListener('click', event => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const ftr = document.getElementById('site-footer');
  if(ftr){
    ftr.innerHTML = `
    <footer class="ftr"><div class="wrap">
      <div class="ftr-grid">
        <div>
          <a class="ftr-logo" href="index.html" aria-label="FOR U — الرئيسية"><img class="logo-f" src="assets/img/logo-md.png" alt="FOR U"></a>
          <p>هدايا واكسسوارات — بنجهز اللي يوصّل إحساسك. ${st.tagline}.</p>
          <div class="socials">
            <a href="${st.instagram}" target="_blank" rel="noopener">${IC.ig} إنستجرام</a>
            <a href="${st.facebook}" target="_blank" rel="noopener">${IC.fb} فيسبوك</a>
            <a href="${st.tiktok}" target="_blank" rel="noopener">${IC.tt} تيك توك</a>
          </div>
        </div>
        <div>
          <h4>المتجر</h4>
          ${NAV.slice(0,2).map(n => `<a class="f-link" href="${n.href}">${n.label}</a>`).join('')}
          <a class="f-link" href="cart.html">السلة</a>
          <a class="f-link" href="checkout.html">إتمام الطلب</a>
          <a class="f-link" href="admin.html">لوحة التحكم</a>
        </div>
        <div>
          <h4>المحل</h4>
          <a class="f-link" href="contact.html">${st.address}</a>
          <a class="f-link" href="contact.html">${st.hours}</a>
          <a class="f-link" href="https://wa.me/${st.whatsapp}" target="_blank" rel="noopener">واتساب</a>
          <p style="margin-top:10px">${st.paymentNote}</p>
        </div>
      </div>
      <div class="ftr-bot"><span>© ${new Date().getFullYear()} FOR U — كل الحقوق محفوظة.</span><span>تصميم وتنفيذ <a href="https://wa.me/${st.whatsapp}">FOR U</a></span></div>
    </div></footer>
    <div class="mbar" id="mbar"><div>إجمالي السلة<b data-bar-total>0 ج.م</b></div><a class="btn" href="cart.html">السلة ${IC.cart}</a></div>`;
  }
  S.syncBar();
}

/* ---------- cards ---------- */
function card(p){
  const st = S.settings();
  const out = !S.inStock(p);
  const price = p.price ? `<span class="price">${S.money(p.price)}${p.oldPrice ? `<s>${S.money(p.oldPrice)}</s>` : ''}</span>` : `<span class="price" style="font-size:14px;color:var(--txt-dim)">السعر على واتساب</span>`;
  return `<article class="pcard">
    <a class="pcard-media" href="product.html?id=${p.id}">
      <img src="${(p.images&&p.images[0])||'assets/img/ph-box-stitch.svg'}" alt="${p.name}" loading="lazy">
      ${p.badge && !out ? `<span class="pcard-badge">${p.badge}</span>` : ''}
      ${out ? `<span class="pcard-out">نفدت الكمية</span>` : ''}
    </a>
    <div class="pcard-body">
      <span class="pcard-cat">${S.catName(p.cat)}</span>
      <a class="pcard-name" href="product.html?id=${p.id}">${p.name}</a>
      <div class="pcard-foot">${price}
        <button class="add" data-add="${p.id}" ${out?'disabled':''} aria-label="أضف ${p.name} للسلة">${IC.plus}</button>
      </div>
    </div>
  </article>`;
}
function bindAdd(root){
  (root||document).querySelectorAll('[data-add]').forEach(b => {
    b.onclick = () => { S.addToCart(b.dataset.add, 1); S.toast('اتضاف للسلة ✓'); };
  });
}
function cardList(list){ return list.map(card).join(''); }

/* ---------- categories bento ---------- */
function renderCats(el){
  if(!el) return;
  const all = S.products();
  el.innerHTML = S.categories().map((c,i) => {
    const n = all.filter(p => p.cat === c.id).length;
    const soon = n === 0;
    return `<a class="cat ${soon?'soon':''}" href="${soon ? 'contact.html' : 'shop.html?cat=' + c.id}">
      <span class="n">0${i+1}</span>
      <div><b>${c.name}</b><br><small>${soon ? 'قريبًا — كلّمنا لو محتاجه' : n + ' منتج'}</small></div>
      <span class="arrow">${soon ? IC.wa : IC.arrow}</span>
    </a>`;
  }).join('');
}

/* ================= HOME ================= */
function initHome(){
  const st = S.settings(), all = S.products();
  const hero = document.getElementById('hero');
  if(hero){
    const f = all.find(p => p.featured) || all[0];
    hero.innerHTML = `<div class="wrap hero-grid">
      <div>
        <span class="eyebrow"><b></b>هدايا واكسسوارات — طنطا</span>
        <h1>هدية تقول <em>اللي جواك</em><br>من غير كلام كتير</h1>
        <p class="lead">بوكسات مجهّزة، برفيوم، وساعات — بنلفّها ونظبّطها لك، وتوصل لحد باب البيت.</p>
        <div class="hero-cta">
          <a class="btn" href="shop.html">اتفرج على المنتجات ${IC.arrow}</a>
          <a class="btn ghost" href="https://wa.me/${st.whatsapp}" target="_blank" rel="noopener">${IC.wa} كلّمنا واتساب</a>
        </div>
        <div class="hero-stats">
          <div><b>${all.length}</b><span>منتج متاح</span></div>
          <div><b>27</b><span>محافظة توصيل</span></div>
          <div><b>إنستاباي</b><span>أو فودافون كاش</span></div>
        </div>
      </div>
      <div class="hero-art">
        <span class="tape">${f.oldPrice ? 'خصم ' + S.money(f.oldPrice - f.price) : 'الأكثر طلبًا'}</span>
        <a class="poster" href="product.html?id=${f.id}">
          <img src="${f.images[0]}" alt="${f.name}">
          <div class="poster-info">
            <div><b>${f.name}</b><small>${S.catName(f.cat)}</small></div>
            <div class="poster-price"><b>${S.money(f.price)}</b>${f.oldPrice ? `<s>${S.money(f.oldPrice)}</s>` : ''}</div>
          </div>
        </a>
      </div>
    </div>`;
  }

  renderCats(document.getElementById('cats'));

  const feat = document.getElementById('rail');
  if(feat){
    const list = all.filter(p => p.featured).concat(all.filter(p => !p.featured)).slice(0,6);
    feat.innerHTML = cardList(list); bindAdd(feat);
  }
  const grid = document.getElementById('home-grid');
  if(grid){ grid.innerHTML = cardList(all.slice(0,8)); bindAdd(grid); }

  const feats = document.getElementById('feats');
  if(feats){
    feats.innerHTML = [
      [IC.gift,'بوكس مجهّز','بنلفّه ونظبّط التوزيعة قبل التسليم.'],
      [IC.truck,'توصيل ٢٧ محافظة','من طنطا لكل محافظات مصر — الشحن بيتحدد على المحافظة.'],
      [IC.cash,'دفع قبل الخروج','إنستاباي أو فودافون كاش.'],
      [IC.chat,'الطلب على واتساب','بتختار وتأكد معانا في نفس اللحظة.']
    ].map(([i,b,s]) => `<div class="feat"><i>${i}</i><b>${b}</b><span>${s}</span></div>`).join('');
  }
  const steps = document.getElementById('steps');
  if(steps){
    steps.innerHTML = [
      ['اختار الهدية','اتفرج على الأقسام وضيف اللي عجبك في السلة.'],
      ['ابعته على واتساب','املأ بياناتك، والطلب يوصلك كرسالة منسقة.'],
      ['أكد وادفع','نأكد الشحن والسعر، وتدفع إنستاباي أو فودافون كاش.']
    ].map(([b,s]) => `<div class="step"><b>${b}</b><span>${s}</span></div>`).join('');
  }
}

/* ================= SHOP ================= */
function initShop(){
  const all = S.products();
  const params = new URLSearchParams(location.search);
  let cat = params.get('cat') || 'all';
  const chips = document.getElementById('chips');
  const grid = document.getElementById('shop-grid');
  const title = document.getElementById('shop-title');
  const sub = document.getElementById('shop-sub');

  function draw(){
    const list = cat === 'all' ? all : all.filter(p => p.cat === cat);
    grid.innerHTML = list.length ? cardList(list) : `<div class="empty" style="grid-column:1/-1"><i>${IC.gift}</i><b>القسم ده لسه فاضي</b><p>بنضيف منتجاته قريبًا. لو محتاج حاجة منه دلوقتي كلّمنا على واتساب.</p><a class="btn" href="https://wa.me/${S.settings().whatsapp}" target="_blank" rel="noopener">كلّمنا واتساب</a></div>`;
    bindAdd(grid);
    if(title) title.textContent = cat === 'all' ? 'كل المنتجات' : S.catName(cat);
    if(sub) sub.textContent = list.length ? list.length + ' منتج' : 'قريبًا';
    chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.cat === cat));
  }
  const items = [{ id:'all', name:'كل حاجة' }].concat(S.categories());
  chips.innerHTML = items.map(c => {
    const n = c.id === 'all' ? all.length : all.filter(p => p.cat === c.id).length;
    return `<button class="chip" data-cat="${c.id}">${c.name}<b>${n}</b></button>`;
  }).join('');
  chips.querySelectorAll('.chip').forEach(c => c.onclick = () => { cat = c.dataset.cat; history.replaceState({}, '', cat === 'all' ? 'shop.html' : 'shop.html?cat=' + cat); draw(); });
  renderCats(document.getElementById('cats2'));
  draw();
}

/* ================= PRODUCT ================= */
function initProduct(){
  const id = new URLSearchParams(location.search).get('id');
  const p = S.product(id);
  const root = document.getElementById('pdp');
  if(!p){ root.innerHTML = `<div class="empty" style="grid-column:1/-1"><i>${IC.search}</i><b>المنتج مش موجود</b><p>يمكن اتحرك من المتجر.</p><a class="btn" href="shop.html">رجوع للمنتجات</a></div>`; return; }
  const st = S.settings(), out = !S.inStock(p);
  const off = p.oldPrice && p.price ? Math.round((1 - p.price/p.oldPrice) * 100) : 0;
  document.title = p.name + ' | FOR U';
  const crumb = document.getElementById('crumb-name'); if(crumb) crumb.textContent = p.name;
  const og = document.querySelector('meta[name=description]'); if(og) og.content = p.desc;
  root.innerHTML = `
    <div>
      <div class="gal-main"><img id="gal-img" src="${p.images[0]}" alt="${p.name}"></div>
      ${p.images.length > 1 ? `<div class="gal-thumbs">${p.images.map((src,i) => `<button data-src="${src}" class="${i===0?'on':''}"><img src="${src}" alt=""></button>`).join('')}</div>` : ''}
    </div>
    <div>
      <span class="pdp-cat">${S.catName(p.cat)}</span>
      <h1>${p.name}</h1>
      <div class="pdp-price">
        ${p.price ? `<span class="now">${S.money(p.price)}</span>${p.oldPrice ? `<span class="was">${S.money(p.oldPrice)}</span><span class="off">وفّر ${off}%</span>` : ''}` : `<span class="now" style="font-size:22px">السعر على واتساب</span>`}
      </div>
      <span class="stock-note ${out?'out':''}">${out ? '● نفدت الكمية' : '● متاح للتوصيل'}</span>
      <p class="pdp-desc" style="margin-top:12px">${p.desc}</p>
      ${p.components && p.components.length ? `<div class="comp"><b>اللي جواه</b><ul>${p.components.map(c => `<li>${c}</li>`).join('')}</ul></div>` : ''}
      <div class="buy">
        <div class="qty"><button data-q="-1">−</button><input id="qty" value="1" inputmode="numeric"><button data-q="1">+</button></div>
        <button class="btn" id="add-btn" ${out?'disabled':''}>${IC.cart} ${out ? 'نفدت الكمية' : 'أضف للسلة'}</button>
        <a class="btn ghost" href="${S.waProduct(p)}" target="_blank" rel="noopener">${IC.wa} اسأل عنه</a>
      </div>
      <div class="meta">
        <div>${IC.truck}<span>توصيل لكل محافظات مصر — ${st.shippingNote}</span></div>
        <div>${IC.cash}<span>${st.paymentNote}</span></div>
        <div>${IC.clock}<span>${st.hours}</span></div>
        <div>${IC.pin}<span>${st.address}</span></div>
      </div>
    </div>`;
  root.querySelectorAll('.gal-thumbs button').forEach(b => b.onclick = () => {
    document.getElementById('gal-img').src = b.dataset.src;
    root.querySelectorAll('.gal-thumbs button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
  });
  const q = document.getElementById('qty');
  root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    q.value = Math.max(1, Math.min(99, (parseInt(q.value||'1',10) + parseInt(b.dataset.q,10))));
  });
  document.getElementById('add-btn').onclick = () => {
    S.addToCart(p.id, Math.max(1, parseInt(q.value||'1',10))); S.toast('اتضاف للسلة ✓');
  };
  const rel = document.getElementById('related');
  if(rel){
    const list = S.products().filter(x => x.id !== p.id && x.cat === p.cat).slice(0,4);
    const other = S.products().filter(x => x.id !== p.id && x.cat !== p.cat).slice(0,4 - list.length);
    rel.innerHTML = cardList(list.concat(other).slice(0,4)); bindAdd(rel);
  }
}

/* ================= CART ================= */
function initCart(){
  const root = document.getElementById('cart-lines');
  const panel = document.getElementById('cart-panel');
  const lines = S.cartLines();
  if(!lines.length){
    root.innerHTML = `<div class="empty"><i>${IC.cart}</i><b>السلة فاضية</b><p>لسه ماختارتش حاجة. ابدأ من الأقسام.</p><a class="btn" href="shop.html">اتفرج على المنتجات</a></div>`;
    if(panel) panel.style.display = 'none';
    return;
  }
  root.innerHTML = lines.map(l => `<div class="line">
    <img src="${(l.p.images&&l.p.images[0])||''}" alt="${l.p.name}">
    <div class="line-main">
      <b>${l.p.name}</b>
      <small>${S.catName(l.p.cat)}</small>
      <div class="line-acts">
        <div class="qty sm"><button data-dec="${l.p.id}">−</button><input value="${l.qty}" readonly><button data-inc="${l.p.id}">+</button></div>
        <button class="rm" data-rm="${l.p.id}">امسح</button>
      </div>
    </div>
    <span class="line-price">${S.money(l.total)}</span>
  </div>`).join('');
  root.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => { S.setQty(b.dataset.inc, S.cart().find(l=>l.id===b.dataset.inc).qty + 1); initCart(); });
  root.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => { S.setQty(b.dataset.dec, S.cart().find(l=>l.id===b.dataset.dec).qty - 1); initCart(); });
  root.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { S.removeFromCart(b.dataset.rm); initCart(); });
  if(panel){
    const sub = S.subtotal(), zones = S.settings().shippingZones || [];
    const minFee = Math.min.apply(null, zones.map(z => z.fee));
    panel.innerHTML = `<h3>ملخص الطلب</h3>
      <div class="row"><span>المنتجات (${S.cartCount()})</span><b>${S.money(sub)}</b></div>
      <div class="row"><span>الشحن</span><b>من ${S.money(minFee)}</b></div>
      <div class="row total"><span>الإجمالي قبل الشحن</span><b>${S.money(sub)}</b></div>
      <a class="btn wide mt" href="checkout.html">كمّل الطلب ${IC.arrow}</a>
      <p class="note">${S.settings().shippingNote}</p>`;
  }
  S.syncBar();
}

/* ================= CHECKOUT ================= */
function initCheckout(){
  const lines = S.cartLines();
  if(!lines.length){ location.replace('cart.html'); return; }
  const st = S.settings();
  const zoneSel = document.getElementById('zone');
  const GROUPS = [['t1','الغربية'],['t2','الدلتا'],['t3','القاهرة والإسكندرية والقناة'],['t4','الصعيد'],['t5','المحافظات الحدودية']];
  zoneSel.innerHTML = `<option value="">اختار المحافظة</option>` + GROUPS.map(([g,label]) => {
    const zs = st.shippingZones.filter(z => (z.tier||'t1') === g);
    return zs.length ? `<optgroup label="${label}">` + zs.map(z => `<option value="${z.id}">${z.name} — ${S.money(z.fee)} (${z.eta})</option>`).join('') + `</optgroup>` : '';
  }).join('');
  const summary = document.getElementById('co-summary');
  function paint(){
    const sub = S.subtotal();
    const zid = zoneSel.value;
    const fee = zid ? S.shippingFor(zid) : null;
    const total = sub + (fee || 0);
    summary.innerHTML = `<h3>ملخص الطلب</h3>
      ${lines.map(l => `<div class="row"><span>${l.p.name} × ${l.qty}</span><b>${S.money(l.total)}</b></div>`).join('')}
      <div class="row"><span>الشحن</span><b>${fee === null ? 'اختار المحافظة' : (fee ? S.money(fee) : 'مجاني')}</b></div>
      <div class="row total"><span>الإجمالي</span><b>${S.money(total)}</b></div>
      <div class="paybox"><b>${IC.cash} طريقة الدفع</b><p>${st.paymentNote}<br>مفيش دفع أونلاين على الموقع — بنأكد الأوردر على واتساب الأول.</p></div>
      <button class="btn wide" id="send">${IC.wa} ابعت الطلب على واتساب</button>
      <p class="note">هيتفتح واتساب برسالة فيها كل تفاصيل الطلب — ابعت الرسالة عشان نبدأ التجهيز.</p>`;
    document.getElementById('send').onclick = send;
  }
  function val(id){ return (document.getElementById(id).value || '').trim(); }
  function bad(id, on){ document.getElementById(id).closest('.field').classList.toggle('err', on); }
  function send(){
    const name = val('name'), phone = val('phone'), address = val('address'), zid = zoneSel.value, notes = val('notes');
    let ok = true;
    bad('name', !name || name.length < 3); if(!name || name.length < 3) ok = false;
    const ph = phone.replace(/\s|-/g,'');
    bad('phone', !/^01[0-9]{9}$/.test(ph)); if(!/^01[0-9]{9}$/.test(ph)) ok = false;
    bad('address', address.length < 8); if(address.length < 8) ok = false;
    bad('zone', !zid); if(!zid) ok = false;
    if(!ok){ document.querySelector('.field.err input, .field.err select')?.focus(); return; }
    const zone = st.shippingZones.find(z => z.id === zid);
    const sub = S.subtotal(), fee = S.shippingFor(zid);
    const order = {
      code: 'FU-' + String(Date.now()).slice(-6),
      ts: new Date().toISOString(),
      name, phone: ph, zone: zid, zoneName: zone.name, address, notes,
      items: lines.map(l => ({ id: l.p.id, name: l.p.name, qty: l.qty, price: l.p.price, total: l.total })),
      subtotal: sub, shipping: fee, total: sub + fee,
      status: 'جديد'
    };
    S.addOrder(order);
    S.clearCart();
    window.open(S.waLink(S.orderText(order)), '_blank');
    document.getElementById('co-form').innerHTML = `<div class="empty"><i>${IC.check}</i><b>طلبك اتسجل — كود ${order.code}</b><p>لو واتساب مفتحش، اضغط الزرار تحت وهتفتح الرسالة جاهزة.</p><a class="btn" href="${S.waLink(S.orderText(order))}" target="_blank" rel="noopener">افتح واتساب</a><p class="note" style="margin-top:14px">الإجمالي ${S.money(order.total)} — ${st.paymentNote}</p></div>`;
    summary.innerHTML = '';
  }
  document.getElementById('co-form').addEventListener('input', e => { if(e.target.closest('.field')) e.target.closest('.field').classList.remove('err'); });
  zoneSel.onchange = paint;
  paint();
}

/* ================= ABOUT / CONTACT ================= */
function initInfo(){
  const st = S.settings();
  document.querySelectorAll('[data-st]').forEach(el => {
    const k = el.dataset.st;
    el.textContent = st[k] || '';
  });
  document.querySelectorAll('[data-href]').forEach(el => { el.href = st[el.dataset.href] || '#'; });
  document.querySelectorAll('[data-wa]').forEach(el => { el.href = 'https://wa.me/' + st.whatsapp; });
  document.querySelectorAll('[data-icon]').forEach(el => { if(IC[el.dataset.icon]) el.innerHTML = IC[el.dataset.icon]; });
}

/* ================= BOOT ================= */
document.addEventListener('DOMContentLoaded', () => {
  function boot(){
    chrome();
    initInfo();
    const page = document.body.dataset.page;
    if(page === 'home') initHome();
    if(page === 'shop') initShop();
    if(page === 'product') initProduct();
    if(page === 'cart') initCart();
    if(page === 'checkout') initCheckout();
    if(page === 'about' || page === 'contact') initInfo();
    if(page === 'cart' || page === 'checkout') S.syncBar();
  }
  /* Render the shared shell immediately. The data request can take several seconds,
     but it must not leave the header empty while the first screen is painted. */
  chrome();
  /* بنجيب البيانات من السيرفر الأول (٦ ثواني حد أقصى)، ولو فشل بنكمل بالبيانات المحلية */
  const ready = SB.enabled() ? SB.load() : Promise.resolve(false);
  Promise.race([ready, new Promise(r => setTimeout(r, 6000))]).then(boot).catch(boot);
});
