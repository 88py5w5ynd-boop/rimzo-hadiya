/* ==========================================================
   FOR U — طبقة البيانات (Supabase)
   بتتكلم مع Supabase REST مباشرة من غير أي مكتبة خارجية.
   لو الاتصال وقع، الموقع بيكمل بالبيانات المحلية (localStorage / data.js).
   ========================================================== */

const SB = {
  cfg: (typeof STORE_CONFIG !== 'undefined' && STORE_CONFIG.supabase) ? STORE_CONFIG.supabase : { url: '', anonKey: '' },
  url: '',
  key: '',
  online: false,
  data: { products: null, categories: null, settings: null, orders: null },
  session: null,
  _ids: { products: [], categories: [] },

  init() {
    this.url = String(this.cfg.url || '').replace(/\/+$/, '');
    this.key = this.cfg.anonKey || '';
    try { this.session = JSON.parse(localStorage.getItem('foru_session') || 'null'); } catch (e) { this.session = null; }
    return this;
  },

  enabled() { return !!(this.url && this.key); },

  headers(extra) {
    const h = { apikey: this.key, 'Content-Type': 'application/json' };
    const t = this.session && this.session.access_token;
    h.Authorization = 'Bearer ' + (t || this.key);
    return Object.assign(h, extra || {});
  },

  async req(path, opts) {
    opts = opts || {};
    const r = await fetch(this.url + '/rest/v1/' + path, {
      method: opts.method || 'GET',
      headers: this.headers(opts.headers),
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    });
    if (r.status === 401 && this.session && this.session.refresh_token && !opts._retry) {
      if (await this.refresh()) return this.req(path, Object.assign({}, opts, { _retry: true }));
    }
    if (!r.ok) {
      const t = await r.text();
      throw new Error('supabase ' + r.status + ' ' + t.slice(0, 200));
    }
    const txt = await r.text();
    return txt ? JSON.parse(txt) : null;
  },

  /* ---------- تحويل الشكل بين الموقع وقاعدة البيانات ---------- */
  pFrom(r) {
    return {
      id: r.id, name: r.name, cat: r.cat, price: r.price, oldPrice: r.old_price,
      images: Array.isArray(r.images) ? r.images : [], desc: r.desc_text || '',
      components: Array.isArray(r.components) ? r.components : [],
      badge: r.badge || '', stock: r.stock, featured: !!r.featured, video: r.video || ''
    };
  },
  pTo(p, order) {
    return {
      id: p.id, name: p.name, cat: p.cat || null,
      price: (p.price === undefined || p.price === '') ? null : Number(p.price),
      old_price: (p.oldPrice === undefined || p.oldPrice === '') ? null : Number(p.oldPrice),
      images: p.images || [], desc_text: p.desc || '', components: p.components || [],
      badge: p.badge || '', stock: (p.stock === undefined || p.stock === '' || p.stock === null) ? null : Number(p.stock),
      featured: !!p.featured, video: p.video || '',
      sort_order: order === undefined ? 0 : order
    };
  },
  oFrom(r) {
    return {
      code: r.code, ts: r.created_at, name: r.customer_name, phone: r.phone,
      zone: r.zone_id, zoneName: r.zone_name, address: r.address, notes: r.notes || '',
      items: r.items || [], subtotal: Number(r.subtotal || 0), shipping: Number(r.shipping || 0),
      total: Number(r.total || 0), status: r.status
    };
  },
  oTo(o) {
    return {
      code: o.code, customer_name: o.name, phone: o.phone, zone_id: o.zone || null,
      zone_name: o.zoneName || '', address: o.address || '', notes: o.notes || '',
      items: o.items || [], subtotal: Number(o.subtotal || 0), shipping: Number(o.shipping || 0),
      total: Number(o.total || 0), status: o.status || 'جديد'
    };
  },

  /* ---------- تحميل البيانات العامة ---------- */
  async load() {
    if (!this.enabled()) return false;
    for (let attempt = 0; attempt < 2; attempt++) {
      try { return await this._loadOnce(); }
      catch (e) {
        console.warn('Supabase مش متاح (محاولة ' + (attempt + 1) + ')', e);
        if (attempt === 0) await new Promise(r => setTimeout(r, 900));
      }
    }
    this.online = false;
    return false;
  },

  async _loadOnce() {
    {
      const res = await Promise.all([
        this.req('products?select=*&order=sort_order.asc,created_at.asc'),
        this.req('categories?select=*&order=sort_order.asc'),
        this.req('settings?select=key,value&key=eq.store')
      ]);
      this.data.products = (res[0] || []).map(r => this.pFrom(r));
      this._ids.products = this.data.products.map(p => p.id);
      this.data.categories = (res[1] || []).map(c => ({ id: c.id, name: c.name, icon: c.icon || '', note: c.note || '' }));
      this._ids.categories = this.data.categories.map(c => c.id);
      this.data.settings = (res[2] && res[2][0] && res[2][0].value) || null;
      this.online = true;
      return true;
    }
  },

  /* ---------- كتابة المنتجات والأقسام والإعدادات (أدمن) ---------- */
  async syncProducts(list) {
    if (!this.online) throw new Error('offline');
    const rows = list.map((p, i) => this.pTo(p, i));
    if (rows.length) {
      await this.req('products?on_conflict=id', {
        method: 'POST', body: rows,
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }
      });
    }
    const keep = list.map(p => p.id);
    const gone = this._ids.products.filter(id => keep.indexOf(id) === -1);
    if (gone.length) {
      await this.req('products?id=in.(' + gone.map(encodeURIComponent).join(',') + ')', { method: 'DELETE' });
    }
    this._ids.products = keep;
  },

  async syncCategories(list) {
    if (!this.online) throw new Error('offline');
    const rows = list.map((c, i) => ({ id: c.id, name: c.name, icon: c.icon || '', note: c.note || '', sort_order: i }));
    if (rows.length) {
      await this.req('categories?on_conflict=id', {
        method: 'POST', body: rows,
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }
      });
    }
    const keep = list.map(c => c.id);
    const gone = this._ids.categories.filter(id => keep.indexOf(id) === -1);
    if (gone.length) {
      await this.req('categories?id=in.(' + gone.map(encodeURIComponent).join(',') + ')', { method: 'DELETE' });
    }
    this._ids.categories = keep;
  },

  async saveSettingsObj(obj) {
    if (!this.online) throw new Error('offline');
    await this.req('settings?on_conflict=key', {
      method: 'POST', body: [{ key: 'store', value: obj }],
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }
    });
  },

  /* ---------- الأوردرات ---------- */
  async createOrder(o) {
    if (!this.online) throw new Error('offline');
    await this.req('orders', {
      method: 'POST', body: this.oTo(o), headers: { Prefer: 'return=minimal' }
    });
  },
  async fetchOrders() {
    const rows = await this.req('orders?select=*&order=created_at.desc');
    this.data.orders = (rows || []).map(r => this.oFrom(r));
    return this.data.orders;
  },
  async updateOrder(code, patch) {
    const body = {};
    if (patch.status !== undefined) body.status = patch.status;
    await this.req('orders?code=eq.' + encodeURIComponent(code), {
      method: 'PATCH', body: body, headers: { Prefer: 'return=minimal' }
    });
  },
  async deleteOrder(code) {
    await this.req('orders?code=eq.' + encodeURIComponent(code), { method: 'DELETE' });
  },

  /* ---------- الدخول (Supabase Auth) ---------- */
  setSession(d) {
    this.session = {
      access_token: d.access_token,
      refresh_token: d.refresh_token,
      expires_at: Date.now() + (Number(d.expires_in) || 3600) * 1000,
      user: d.user ? { id: d.user.id, email: d.user.email } : null
    };
    try { localStorage.setItem('foru_session', JSON.stringify(this.session)); } catch (e) {}
  },
  clearSession() {
    this.session = null;
    try { localStorage.removeItem('foru_session'); } catch (e) {}
  },
  async signIn(email, password) {
    const r = await fetch(this.url + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: this.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error_description || d.msg || d.error || 'الإيميل أو الباسورد غلط');
    this.setSession(d);
    return d;
  },
  async refresh() {
    if (!this.session || !this.session.refresh_token) return false;
    try {
      const r = await fetch(this.url + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: { apikey: this.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: this.session.refresh_token })
      });
      if (!r.ok) { this.clearSession(); return false; }
      this.setSession(await r.json());
      return true;
    } catch (e) { return false; }
  },
  async ensureSession() {
    if (!this.session || !this.session.access_token) return false;
    if (this.session.expires_at && this.session.expires_at - Date.now() < 60000) {
      if (!(await this.refresh())) return false;
    }
    return true;
  },
  async isAdmin() {
    try {
      const rows = await this.req('admin_users?select=user_id&limit=1');
      return !!(rows && rows.length);
    } catch (e) { return false; }
  },
  async signOut() {
    try {
      await fetch(this.url + '/auth/v1/logout', {
        method: 'POST', headers: { apikey: this.key, Authorization: 'Bearer ' + this.session.access_token }
      });
    } catch (e) {}
    this.clearSession();
  },
  async changePassword(pw) {
    const r = await fetch(this.url + '/auth/v1/user', {
      method: 'PUT',
      headers: { apikey: this.key, Authorization: 'Bearer ' + this.session.access_token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw })
    });
    if (!r.ok) {
      const d = await r.json().catch(() => ({}));
      throw new Error(d.msg || d.error_description || 'مقدرناش نغيّر الباسورد');
    }
    return true;
  }
};

SB.init();
