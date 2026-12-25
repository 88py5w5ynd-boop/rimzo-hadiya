/* FOR U — الحالة والتخزين (سلة، منتجات، أوردرات، إعدادات) */
const LS = { prod:'foru_products_v1', cart:'foru_cart_v1', ord:'foru_orders_v1', set:'foru_settings_v1', cats:'foru_cats_v1', auth:'foru_admin' };

const S = {
  /* ---------- helpers ---------- */
  money(n){ return Number(n).toLocaleString('en-US') + ' ج.م'; },
  uid(p){ return (p||'') + Math.random().toString(36).slice(2,7) + Date.now().toString(36).slice(-3); },
  read(k, fb){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }catch(e){ return fb; } },
  write(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ console.warn('storage', e); } },

  /* ---------- settings (config + overrides) ---------- */
  settings(){
    const o = S.read(LS.set, {}) || {};
    /* الإعدادات اللي على السيرفر بتحكم الأول، واللي في المتصفح بديل لو الاتصال وقع */
    return Object.assign({}, STORE_CONFIG, o, SB.data.settings || {});
  },
  saveSettings(patch){
    const o = S.read(LS.set, {}) || {};
    S.write(LS.set, Object.assign(o, patch));
    if(SB.online){
      SB.data.settings = Object.assign({}, SB.data.settings || {}, patch);
      return SB.saveSettingsObj(SB.data.settings);
    }
    return Promise.resolve();
  },

  /* ---------- products ---------- */
  products(){
    if(SB.data.products) return SB.data.products;
    const saved = S.read(LS.prod, null);
    const base = (saved && Array.isArray(saved) && saved.length) ? saved : JSON.parse(JSON.stringify(FORU_PRODUCTS));
    return base;
  },
  saveProducts(list){
    SB.data.products = list;
    S.write(LS.prod, list);
    return SB.online ? SB.syncProducts(list) : Promise.resolve();
  },
  resetProducts(){
    localStorage.removeItem(LS.prod);
    SB.data.products = JSON.parse(JSON.stringify(FORU_PRODUCTS));
    return SB.online ? SB.syncProducts(SB.data.products) : Promise.resolve();
  },
  product(id){ return S.products().find(p => p.id === id) || null; },
  categories(){
    if(SB.data.categories) return SB.data.categories;
    const c = S.read(LS.cats, null); return (c && Array.isArray(c) && c.length) ? c : FORU_CATEGORIES.slice();
  },
  saveCategories(list){
    SB.data.categories = list;
    S.write(LS.cats, list);
    return SB.online ? SB.syncCategories(list) : Promise.resolve();
  },
  catName(id){ const c = S.categories().find(x => x.id === id); return c ? c.name : ''; },
  inStock(p){ return !(p.stock !== null && p.stock !== undefined && Number(p.stock) <= 0); },

  /* ---------- cart ---------- */
  cart(){ return S.read(LS.cart, []) || []; },
  saveCart(c){ S.write(LS.cart, c); S.syncBar(); },
  addToCart(id, qty){
    const p = S.product(id); if(!p) return;
    const c = S.cart(); const line = c.find(l => l.id === id);
    const max = (p.stock !== null && p.stock !== undefined) ? Number(p.stock) : 999;
    const want = (line ? line.qty : 0) + (qty || 1);
    const q = Math.min(want, max);
    if (line) line.qty = q; else c.push({ id, qty: q });
    S.saveCart(c);
  },
  setQty(id, qty){
    const p = S.product(id); const c = S.cart(); const line = c.find(l => l.id === id);
    if(!line) return;
    const max = (p && p.stock !== null && p.stock !== undefined) ? Number(p.stock) : 999;
    line.qty = Math.max(1, Math.min(qty, max));
    S.saveCart(c);
  },
  removeFromCart(id){ S.saveCart(S.cart().filter(l => l.id !== id)); },
  clearCart(){ S.saveCart([]); },
  cartCount(){ return S.cart().reduce((n,l) => n + l.qty, 0); },
  cartLines(){
    return S.cart().map(l => { const p = S.product(l.id); return p ? { p, qty: l.qty, total: (p.price||0) * l.qty } : null; }).filter(Boolean);
  },
  subtotal(){ return S.cartLines().reduce((n,l) => n + l.total, 0); },
  shippingFor(zoneId){
    const st = S.settings();
    const z = (st.shippingZones||[]).find(z => z.id === zoneId);
    if(!z) return null;
    if(st.freeShippingOver > 0 && S.subtotal() >= st.freeShippingOver) return 0;
    return Number(z.fee) || 0;
  },

  /* ---------- orders ---------- */
  orders(){ return SB.data.orders || S.read(LS.ord, []) || []; },
  addOrder(o){
    const l = S.orders(); l.unshift(o);
    if(SB.data.orders) SB.data.orders = l;
    S.write(LS.ord, l);
    if(SB.online) SB.createOrder(o).catch(e => console.warn('الأوردر اتحفظ محليًا بس', e));
  },
  saveOrders(l){ S.write(LS.ord, l); if(SB.data.orders) SB.data.orders = l; },

  /* ---------- WhatsApp ---------- */
  orderText(o){
    const st = S.settings();
    const L = [];
    L.push('طلب جديد من موقع ' + st.storeName);
    L.push('');
    L.push('كود الطلب: ' + o.code);
    L.push('الاسم: ' + o.name);
    L.push('الموبايل: ' + o.phone);
    L.push('المحافظة: ' + o.zoneName);
    L.push('العنوان: ' + o.address);
    if(o.notes) L.push('ملاحظات: ' + o.notes);
    L.push('');
    L.push('المنتجات:');
    o.items.forEach(it => L.push('• ' + it.name + ' × ' + it.qty + ' — ' + S.money(it.total)));
    L.push('');
    L.push('إجمالي المنتجات: ' + S.money(o.subtotal));
    L.push('الشحن: ' + (o.shipping ? S.money(o.shipping) : 'بيتحدد على واتساب'));
    L.push('الإجمالي: ' + S.money(o.total));
    L.push('');
    L.push('الدفع: ' + st.paymentNote);
    return L.join('\n');
  },
  waLink(text){ const st = S.settings(); return 'https://wa.me/' + st.whatsapp + '?text=' + encodeURIComponent(text); },
  waProduct(p){
    const st = S.settings();
    const t = 'أهلاً ' + st.storeName + ' 👋\nعايز أستفسر عن: ' + p.name + (p.price ? ' (' + S.money(p.price) + ')' : '') + '\n' + location.origin + location.pathname.replace(/[^/]*$/,'') + 'product.html?id=' + p.id;
    return 'https://wa.me/' + st.whatsapp + '?text=' + encodeURIComponent(t);
  },

  /* ---------- mobile bar ---------- */
  syncBar(){
    const n = S.cartCount();
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = n; el.style.display = n ? '' : 'none'; });
    const bar = document.getElementById('mbar');
    if(bar){
      const page = document.body.dataset.page || '';
      const eligible = n > 0 && !document.body.classList.contains('adm') && !['admin', 'cart', 'checkout'].includes(page);
      document.body.classList.toggle('mbar-ready', eligible);
      bar.classList.toggle('show', eligible && window.scrollY > 400);
      const t = bar.querySelector('[data-bar-total]');
      if(t) t.textContent = S.money(S.subtotal());
    }
  },
  toast(msg){
    let t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(S._tt); S._tt = setTimeout(() => t.classList.remove('show'), 2200);
  }
};

window.addEventListener('scroll', () => S.syncBar(), { passive:true });
