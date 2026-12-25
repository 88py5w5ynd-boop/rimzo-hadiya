/* FOR U — لوحة التحكم */
const A = {
  tab: 'overview',
  TABS: [['overview','نظرة عامة'],['products','المنتجات'],['cats','الأقسام'],['orders','الأوردرات'],['ship','الشحن'],['settings','الإعدادات'],['backup','نسخة احتياطية']],

  pw(){ return S.settings().adminPassword || STORE_CONFIG.adminPassword; },
  toast(m){ let t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);} t.textContent=m; t.classList.add('show'); clearTimeout(A._t); A._t=setTimeout(()=>t.classList.remove('show'),2000); },
  esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  modal(html){ const m=document.getElementById('modal'); document.getElementById('modal-box').innerHTML=html; m.classList.add('open'); },
  close(){ document.getElementById('modal').classList.remove('open'); },

  boot(){
    const h = (location.hash || '').replace('#','');
    if(A.TABS.some(t => t[0] === h)) A.tab = h;
    if(sessionStorage.getItem(LS.auth) === '1') A.show();
    document.getElementById('pw-btn').onclick = () => {
      const v = document.getElementById('pw').value;
      if(v === A.pw()){ sessionStorage.setItem(LS.auth,'1'); A.show(); }
      else { document.getElementById('pw-err').classList.add('show'); }
    };
    document.getElementById('pw').addEventListener('keydown', e => { if(e.key === 'Enter') document.getElementById('pw-btn').click(); });
    document.getElementById('logout').onclick = () => { sessionStorage.removeItem(LS.auth); location.reload(); };
    document.getElementById('modal').addEventListener('click', e => { if(e.target.id === 'modal') A.close(); });
  },
  show(){
    document.getElementById('login').style.display = 'none';
    document.getElementById('app').style.display = '';
    A.paintTabs(); A.render();
  },
  paintTabs(){
    document.getElementById('tabs').innerHTML = A.TABS.map(([id,l]) => `<button class="adm-tab ${A.tab===id?'on':''}" data-tab="${id}">${l}</button>`).join('');
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { A.tab = b.dataset.tab; A.paintTabs(); A.render(); });
  },
  render(){
    const v = document.getElementById('view');
    const fn = { overview:A.overview, products:A.products, cats:A.cats, orders:A.orders, ship:A.ship, settings:A.settings, backup:A.backup }[A.tab];
    v.innerHTML = fn.call(A);
    A.bind();
  },

  /* ---------- overview ---------- */
  overview(){
    const p = S.products(), o = S.orders();
    const newO = o.filter(x => x.status === 'جديد').length;
    const done = o.filter(x => x.status === 'تم التسليم');
    const sales = done.reduce((n,x) => n + (x.total||0), 0);
    const out = p.filter(x => !S.inStock(x)).length;
    return `<div class="stats">
      <div class="stat"><b>${p.length}</b><span>منتج</span></div>
      <div class="stat"><b>${newO}</b><span>أوردر جديد</span></div>
      <div class="stat"><b>${S.money(sales)}</b><span>مبيعات متسلّمة</span></div>
      <div class="stat"><b>${out}</b><span>نفدت كميته</span></div>
    </div>
    <div class="card" style="margin-top:14px">
      <h2>آخر الأوردرات</h2>
      <p class="hint">الأوردر بيتسجل هنا أول ما العميل يدوس «ابعت الطلب على واتساب».</p>
      ${o.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>الكود</th><th>الاسم</th><th>المحافظة</th><th>الإجمالي</th><th>الحالة</th><th>التاريخ</th></tr>
      ${o.slice(0,6).map(x => `<tr><td>${A.esc(x.code)}</td><td>${A.esc(x.name)}</td><td>${A.esc(x.zoneName)}</td><td>${S.money(x.total)}</td><td>${A.pill(x.status)}</td><td>${new Date(x.ts).toLocaleDateString('ar-EG')}</td></tr>`).join('')}
      </table></div>` : `<p class="hint" style="margin:0">مفيش أوردرات لسه.</p>`}
    </div>
    <div class="card">
      <h2>ملاحظات مهمة</h2>
      <p class="hint" style="margin:0">التعديلات اللي بتعملها هنا بتتحفظ في <b>المتصفح ده</b> بس (الموقع ستاتيك من غير سيرفر). عشان التغيير يبان لكل الناس: عدّل <b>assets/js/data.js</b> أو استخدم «نسخة احتياطية» وارفع الملف. الأوردرات بتوصلك على واتساب كمان، فمش هتضيع.</p>
    </div>`;
  },
  pill(s){
    const m = { 'جديد':'mid', 'تم التأكيد':'mid', 'تم الشحن':'mid', 'تم التسليم':'ok', 'ملغي':'out' };
    return `<span class="pill ${m[s]||'mid'}">${A.esc(s)}</span>`;
  },

  /* ---------- products ---------- */
  products(){
    const list = S.products();
    return `<div class="card">
      <h2>المنتجات (${list.length})</h2>
      <p class="hint">السعر والصور والكمية — كلها قابلة للتعديل. الكمية الفاضية = مفتوح.</p>
      <button class="btn sm" data-new="1">+ منتج جديد</button>
      <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
        <tr><th>صورة</th><th>الاسم</th><th>القسم</th><th>السعر</th><th>قبل</th><th>الكمية</th><th>الحالة</th><th></th></tr>
        ${list.map(p => `<tr>
          <td><img src="${A.esc((p.images&&p.images[0])||'')}" alt=""></td>
          <td>${A.esc(p.name)}</td>
          <td>${A.esc(S.catName(p.cat))}</td>
          <td>${p.price ? S.money(p.price) : '—'}</td>
          <td>${p.oldPrice ? S.money(p.oldPrice) : '—'}</td>
          <td>${(p.stock===null||p.stock===undefined) ? 'مفتوح' : p.stock}</td>
          <td>${S.inStock(p) ? '<span class="pill ok">متاح</span>' : '<span class="pill out">نفدت</span>'}</td>
          <td><div class="row-acts"><button class="btn xs ghost" data-edit="${p.id}">تعديل</button><button class="btn xs ghost" data-del="${p.id}">حذف</button></div></td>
        </tr>`).join('')}
      </table></div>
    </div>`;
  },
  productForm(id){
    const p = id ? S.product(id) : { id:'', name:'', cat:(S.categories()[0]||{}).id, price:null, oldPrice:null, images:[], desc:'', components:[], badge:'', stock:null, featured:false, video:'' };
    const cats = S.categories().map(c => `<option value="${c.id}" ${c.id===p.cat?'selected':''}>${A.esc(c.name)}</option>`).join('');
    A.modal(`<h3>${id?'تعديل منتج':'منتج جديد'} <button class="btn xs ghost" onclick="A.close()">✕</button></h3>
      <div class="grid2">
        <div><label>اسم المنتج</label><input id="f-name" value="${A.esc(p.name)}"></div>
        <div><label>القسم</label><select id="f-cat">${cats}</select></div>
        <div><label>السعر (جنيه)</label><input id="f-price" inputmode="numeric" value="${p.price==null?'':p.price}"></div>
        <div><label>السعر قبل الخصم (اختياري)</label><input id="f-old" inputmode="numeric" value="${p.oldPrice==null?'':p.oldPrice}"></div>
        <div><label>الكمية المتاحة</label><input id="f-stock" inputmode="numeric" value="${(p.stock==null)?'':p.stock}" placeholder="فاضي = مفتوح"></div>
        <div><label>لافتة (اختياري)</label><input id="f-badge" value="${A.esc(p.badge)}" placeholder="خصم ١٥٠ ج.م"></div>
      </div>
      <div style="margin-top:10px"><label>الوصف</label><textarea id="f-desc" rows="3">${A.esc(p.desc)}</textarea></div>
      <div style="margin-top:10px"><label>اللي جواه (سطر لكل عنصر)</label><textarea id="f-comp" rows="3">${A.esc((p.components||[]).join('\n'))}</textarea></div>
      <div style="margin-top:10px"><label>الصور</label>
        <div class="img-list" id="f-imgs">${(p.images||[]).map((src,i) => `<div><img src="${A.esc(src)}"><button data-rmimg="${i}">×</button></div>`).join('')}</div>
        <div class="grid2" style="margin-top:8px">
          <input id="f-imgurl" placeholder="رابط صورة (https://...)">
          <input id="f-file" type="file" accept="image/*" multiple>
        </div>
      </div>
      <label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:13px"><input type="checkbox" id="f-feat" ${p.featured?'checked':''} style="width:auto"> يظهر في «الأكثر طلبًا»</label>
      <div class="modal-foot"><button class="btn ghost" onclick="A.close()">إلغاء</button><button class="btn" id="f-save">حفظ</button></div>`);
    A._imgs = (p.images||[]).slice();
    const paintImgs = () => {
      document.getElementById('f-imgs').innerHTML = A._imgs.map((src,i) => `<div><img src="${A.esc(src)}"><button data-rmimg="${i}">×</button></div>`).join('') || '<span class="mini">مفيش صور</span>';
      document.querySelectorAll('[data-rmimg]').forEach(b => b.onclick = () => { A._imgs.splice(+b.dataset.rmimg,1); paintImgs(); });
    };
    paintImgs();
    document.getElementById('f-imgurl').addEventListener('change', e => { const v=e.target.value.trim(); if(v){ A._imgs.push(v); e.target.value=''; paintImgs(); } });
    document.getElementById('f-file').addEventListener('change', e => {
      Array.from(e.target.files).forEach(f => {
        const r = new FileReader();
        r.onload = ev => {
          const im = new Image();
          im.onload = () => {
            const max = 1000, sc = Math.min(1, max/Math.max(im.width, im.height));
            const cv = document.createElement('canvas'); cv.width = im.width*sc; cv.height = im.height*sc;
            cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
            A._imgs.push(cv.toDataURL('image/jpeg', .82)); paintImgs();
          };
          im.src = ev.target.result;
        };
        r.readAsDataURL(f);
      });
    });
    document.getElementById('f-save').onclick = () => {
      const name = document.getElementById('f-name').value.trim();
      if(!name){ A.toast('اكتب اسم المنتج'); return; }
      const price = document.getElementById('f-price').value.trim();
      const old = document.getElementById('f-old').value.trim();
      const stock = document.getElementById('f-stock').value.trim();
      const obj = {
        id: id || ('p-' + S.uid('')),
        name,
        cat: document.getElementById('f-cat').value,
        price: price === '' ? null : Number(price),
        oldPrice: old === '' ? null : Number(old),
        stock: stock === '' ? null : Number(stock),
        badge: document.getElementById('f-badge').value.trim(),
        desc: document.getElementById('f-desc').value.trim(),
        components: document.getElementById('f-comp').value.split('\n').map(x=>x.trim()).filter(Boolean),
        images: A._imgs.slice(),
        featured: document.getElementById('f-feat').checked,
        video: (id ? S.product(id).video : '') || ''
      };
      const list = S.products();
      if(id){ const i = list.findIndex(x => x.id === id); list[i] = obj; } else list.unshift(obj);
      try{ S.saveProducts(list); }catch(e){ A.toast('الصور كبيرة أوي — قلل عددها'); return; }
      A.close(); A.render(); A.toast('اتحفظ ✓');
    };
  },

  /* ---------- categories ---------- */
  cats(){
    const list = S.categories(), prods = S.products();
    return `<div class="card">
      <h2>الأقسام (${list.length})</h2>
      <p class="hint">غيّر الاسم أو رتّب الأقسام. القسم اللي مفيش فيه منتجات بيظهر «قريبًا» في الموقع.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>#</th><th>الاسم</th><th>المعرّف</th><th>عدد المنتجات</th><th></th></tr>
        ${list.map((c,i) => `<tr><td>${i+1}</td>
          <td><input value="${A.esc(c.name)}" data-cname="${c.id}" style="min-width:150px"></td>
          <td><code style="font-size:11.5px;color:#9A8790">${A.esc(c.id)}</code></td>
          <td>${prods.filter(p=>p.cat===c.id).length}</td>
          <td><button class="btn xs ghost" data-cdel="${c.id}">حذف</button></td></tr>`).join('')}
      </table></div>
      <div class="grid2" style="margin-top:12px">
        <input id="c-new" placeholder="اسم قسم جديد">
        <button class="btn sm" id="c-add">+ ضيف قسم</button>
      </div>
      <p class="mini">لو حذفت قسم فيه منتجات، المنتجات دي هتختفي من الأقسام — انقلها الأول.</p>
    </div>`;
  },

  /* ---------- orders ---------- */
  orders(){
    const list = S.orders();
    const total = list.reduce((n,x) => n + (x.total||0), 0);
    return `<div class="card">
      <h2>الأوردرات (${list.length})</h2>
      <p class="hint">إجمالي قيمة الأوردرات: <b>${S.money(total)}</b>. غيّر الحالة عشان تعرف مين اتسلّم.</p>
      ${list.length ? `<div class="tbl-wrap"><table class="tbl">
        <tr><th>الكود</th><th>التاريخ</th><th>الاسم</th><th>الموبايل</th><th>المحافظة</th><th>المنتجات</th><th>الإجمالي</th><th>الحالة</th><th></th></tr>
        ${list.map(o => `<tr>
          <td>${A.esc(o.code)}</td>
          <td>${new Date(o.ts).toLocaleString('ar-EG',{dateStyle:'short',timeStyle:'short'})}</td>
          <td>${A.esc(o.name)}</td>
          <td><a href="https://wa.me/2${A.esc(o.phone)}" target="_blank" rel="noopener" style="color:var(--pink-2)">${A.esc(o.phone)}</a></td>
          <td>${A.esc(o.zoneName)}</td>
          <td style="max-width:220px">${o.items.map(i=>A.esc(i.name)+' × '+i.qty).join(' · ')}</td>
          <td>${S.money(o.total)}</td>
          <td><select data-ost="${o.code}" style="min-width:120px">${['جديد','تم التأكيد','تم الشحن','تم التسليم','ملغي'].map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></td>
          <td><div class="row-acts"><button class="btn xs ghost" data-odel="${o.code}">حذف</button></div></td>
        </tr>`).join('')}
      </table></div>` : `<p class="hint" style="margin:0">مفيش أوردرات لسه — أول أوردر هيظهر هنا.</p>`}
      ${list.length ? `<button class="btn sm ghost" id="o-csv" style="margin-top:12px">نزّل CSV</button>` : ''}
    </div>`;
  },

  /* ---------- shipping ---------- */
  ship(){
    const st = S.settings();
    return `<div class="card">
      <h2>الشحن</h2>
      <p class="hint">٢٧ محافظة — عدّل السعر أو التوقيت لأي واحدة. السعر اللي بيتحسب في صفحة الطلب هو اللي هنا.</p>
      <div class="grid2">
        <div><label>شحن مجاني فوق (جنيه — 0 = مقفول)</label><input id="s-free" inputmode="numeric" value="${st.freeShippingOver||0}"></div>
        <div><label>ملاحظة الشحن اللي تظهر للعميل</label><input id="s-note" value="${A.esc(st.shippingNote||'')}"></div>
      </div>
      <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
        <tr><th>المحافظة</th><th>المنطقة</th><th>السعر</th><th>المدة</th></tr>
        ${(st.shippingZones||[]).map(z => `<tr>
          <td>${A.esc(z.name)}</td>
          <td><code style="font-size:11px;color:#9A8790">${A.esc(z.tier||'')}</code></td>
          <td><input data-zfee="${z.id}" inputmode="numeric" value="${z.fee}" style="max-width:90px"></td>
          <td><input data-zeta="${z.id}" value="${A.esc(z.eta||'')}" style="max-width:130px"></td>
        </tr>`).join('')}
      </table></div>
      <button class="btn sm" id="s-save" style="margin-top:12px">حفظ الشحن</button>
    </div>`;
  },

  /* ---------- settings ---------- */
  settings(){
    const st = S.settings();
    return `<div class="card">
      <h2>إعدادات المتجر</h2>
      <p class="hint">دي البيانات اللي بتظهر في الموقع كله.</p>
      <div class="grid2">
        <div><label>رقم واتساب (دولي)</label><input id="t-wa" value="${A.esc(st.whatsapp)}" placeholder="2010..."></div>
        <div><label>اسم المتجر</label><input id="t-name" value="${A.esc(st.storeName)}"></div>
        <div><label>العنوان</label><input id="t-addr" value="${A.esc(st.address)}"></div>
        <div><label>المواعيد</label><input id="t-hours" value="${A.esc(st.hours)}"></div>
        <div><label>إنستجرام</label><input id="t-ig" value="${A.esc(st.instagram)}"></div>
        <div><label>فيسبوك</label><input id="t-fb" value="${A.esc(st.facebook)}"></div>
        <div><label>تيك توك</label><input id="t-tt" value="${A.esc(st.tiktok)}"></div>
        <div><label>باسورد اللوحة (جديد)</label><input id="t-pw" placeholder="سيبه فاضي = من غير تغيير"></div>
      </div>
      <div style="margin-top:10px"><label>طريقة الدفع (نص)</label><input id="t-pay" value="${A.esc(st.paymentNote)}"></div>
      <div style="margin-top:10px"><label>الشريط اللي فوق</label><input id="t-ann" value="${A.esc(st.announcement)}"></div>
      <button class="btn sm" id="t-save" style="margin-top:14px">حفظ الإعدادات</button>
      <p class="mini">باسورد اللوحة هنا للتحكم السريع — الموقع ستاتيك، فأي حد يقدر يقرا الكود. متحطش فيه حاجة حساسة.</p>
    </div>`;
  },

  /* ---------- backup ---------- */
  backup(){
    return `<div class="card">
      <h2>نسخة احتياطية</h2>
      <p class="hint">نزّل ملف فيه كل حاجة (منتجات، إعدادات، أوردرات) — تقدر ترجّعه على أي متصفح تاني.</p>
      <div class="row-acts">
        <button class="btn sm" id="b-export">نزّل نسخة</button>
        <button class="btn sm ghost" id="b-import-btn">استورد نسخة</button>
        <input id="b-import" type="file" accept="application/json" style="display:none">
      </div>
      <hr style="border:0;border-top:1px solid #1B171A;margin:18px 0">
      <h2 style="font-size:16px">إرجاع الافتراضي</h2>
      <p class="hint">بيرجّع المنتجات لأصلها اللي في <b>data.js</b> (بيسيب الأوردرات والإعدادات).</p>
      <button class="btn sm ghost" id="b-reset">إرجاع المنتجات</button>
    </div>`;
  },

  /* ---------- bind ---------- */
  bind(){
    const $ = s => document.querySelector(s);
    document.querySelectorAll('[data-new]').forEach(b => b.onclick = () => A.productForm(null));
    document.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => A.productForm(b.dataset.edit));
    document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const p = S.product(b.dataset.del);
      if(!confirm('تحذف «' + p.name + '»؟')) return;
      S.saveProducts(S.products().filter(x => x.id !== b.dataset.del)); A.render(); A.toast('اتحذف');
    });
    if($('#c-add')) $('#c-add').onclick = () => {
      const v = $('#c-new').value.trim(); if(!v) return;
      const l = S.categories(); l.push({ id:'c-' + S.uid(''), name:v, note:'' }); S.saveCategories(l); A.render(); A.toast('اتضاف');
    };
    document.querySelectorAll('[data-cname]').forEach(inp => inp.onchange = () => {
      const l = S.categories(); const c = l.find(x => x.id === inp.dataset.cname); if(c){ c.name = inp.value.trim(); S.saveCategories(l); A.toast('اتحفظ ✓'); }
    });
    document.querySelectorAll('[data-cdel]').forEach(b => b.onclick = () => {
      const l = S.categories().filter(x => x.id !== b.dataset.cdel);
      if(!l.length){ A.toast('لازم قسم واحد على الأقل'); return; }
      S.saveCategories(l); A.render(); A.toast('اتحذف');
    });
    document.querySelectorAll('[data-ost]').forEach(sel => sel.onchange = () => {
      const l = S.orders(); const o = l.find(x => x.code === sel.dataset.ost); if(o){ o.status = sel.value; S.saveOrders(l); A.toast('الحالة اتحدّثت'); }
    });
    document.querySelectorAll('[data-odel]').forEach(b => b.onclick = () => {
      if(!confirm('تحذف الأوردر ' + b.dataset.odel + '؟')) return;
      S.saveOrders(S.orders().filter(x => x.code !== b.dataset.odel)); A.render();
    });
    if($('#o-csv')) $('#o-csv').onclick = () => {
      const rows = [['code','date','name','phone','zone','items','subtotal','shipping','total','status']];
      S.orders().forEach(o => rows.push([o.code,o.ts,o.name,o.phone,o.zoneName,o.items.map(i=>i.name+' x'+i.qty).join(' | '),o.subtotal,o.shipping,o.total,o.status]));
      const csv = '\ufeff' + rows.map(r => r.map(c => '"' + String(c==null?'':c).replace(/"/g,'""') + '"').join(',')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download = 'foru-orders.csv'; a.click();
    };
    if($('#s-save')) $('#s-save').onclick = () => {
      const st = S.settings();
      st.freeShippingOver = Number($('#s-free').value || 0);
      st.shippingNote = $('#s-note').value.trim();
      document.querySelectorAll('[data-zfee]').forEach(i => { const z = st.shippingZones.find(x => x.id === i.dataset.zfee); if(z) z.fee = Number(i.value || 0); });
      document.querySelectorAll('[data-zeta]').forEach(i => { const z = st.shippingZones.find(x => x.id === i.dataset.zeta); if(z) z.eta = i.value.trim(); });
      S.saveSettings({ freeShippingOver: st.freeShippingOver, shippingNote: st.shippingNote, shippingZones: st.shippingZones });
      A.toast('اتحفظ ✓');
    };
    if($('#t-save')) $('#t-save').onclick = () => {
      const patch = {
        whatsapp: $('#t-wa').value.replace(/[^0-9]/g,''), storeName: $('#t-name').value.trim(),
        address: $('#t-addr').value.trim(), hours: $('#t-hours').value.trim(),
        instagram: $('#t-ig').value.trim(), facebook: $('#t-fb').value.trim(), tiktok: $('#t-tt').value.trim(),
        paymentNote: $('#t-pay').value.trim(), announcement: $('#t-ann').value.trim()
      };
      const np = $('#t-pw').value.trim(); if(np) patch.adminPassword = np;
      S.saveSettings(patch); A.toast('اتحفظ ✓');
    };
    if($('#b-export')) $('#b-export').onclick = () => {
      const data = { products:S.products(), settings:S.settings(), orders:S.orders(), categories:S.categories(), at:new Date().toISOString() };
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
      a.download = 'foru-backup-' + new Date().toISOString().slice(0,10) + '.json'; a.click();
    };
    if($('#b-import-btn')) $('#b-import-btn').onclick = () => $('#b-import').click();
    if($('#b-import')) $('#b-import').onchange = e => {
      const f = e.target.files[0]; if(!f) return;
      const r = new FileReader();
      r.onload = ev => {
        try{
          const d = JSON.parse(ev.target.result);
          if(d.products) S.saveProducts(d.products);
          if(d.categories) S.saveCategories(d.categories);
          if(d.orders) S.saveOrders(d.orders);
          if(d.settings){ const { shippingZones, ...rest } = d.settings; S.saveSettings(rest); if(shippingZones) S.saveSettings({shippingZones}); }
          A.render(); A.toast('اترجعت ✓');
        }catch(err){ A.toast('الملف مش صحيح'); }
      };
      r.readAsText(f);
    };
    if($('#b-reset')) $('#b-reset').onclick = () => {
      if(!confirm('ترجّع المنتجات لأصلها؟')) return;
      S.resetProducts(); A.render(); A.toast('رجعت لأصلها');
    };
  }
};

document.addEventListener('DOMContentLoaded', () => A.boot());
