#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد صفحات المتجر — نفس هيكل Blend، بهوية كل محل."""
import json, os, sys

V = '10'

def ar(n):
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))

def money(p):
    if p.get('priceLabel'):
        return p['priceLabel']
    if p.get('price') is None:
        return 'السعر على واتساب'
    return ar(f"{p['price']:,}".replace(',', '٬')) + ' ج.م'

def head(S, title, desc):
    parts = []
    for h, t in S['nav']:
        cls = ' class="on"' if h == S.get('active') else ''
        parts.append('<a href="' + h + '"' + cls + '>' + t + '</a>')
    nav = ''.join(parts)
    return f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="{S['theme']}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<link rel="icon" href="{S['fav']}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{S['fonts']}">
<link rel="stylesheet" href="style.css?v={V}">
</head>
<body class="{'home' if S.get('home') else ''}">

<header class="top">
  <div class="top-in">
    <a class="brand" href="index.html"><span class="mark">{S['mark']}</span><span>{S['name']}<small>{S['sub']}</small></span></a>
    <nav class="nav">{nav}</nav>
    <a class="cart" href="cart.html" aria-label="السلة">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
      <span data-cart-count></span>
    </a>
  </div>
</header>
"""

def foot(S):
    return f"""
<footer>
  <div class="wrap fgrid">
    <div>
      <h3>{S['name']}</h3>
      <p>{S['tagline']}</p>
      <p>الطلب على واتساب: <a href="https://wa.me/{S['wa']}" target="_blank" rel="noopener">{S['phone']}</a></p>
      <p><a href="{S['ig']}" target="_blank" rel="noopener">إنستجرام</a></p>
    </div>
    <div>
      <h3>الموقع</h3>
      <p>{S['city']}</p>
      <p>الشحن والاستلام بيتفق عليه على واتساب.</p>
    </div>
    <div>
      <h3>صفحات</h3>
      <p><a href="shop.html">المنتجات</a></p>
      <p><a href="offers.html">عروض ومناسبات</a></p>
      <p><a href="shipping.html">الشحن والدفع</a></p>
      <p><a href="faq.html">أسئلة شائعة</a></p>
      <p><a href="about.html">من نحن</a></p>
      <p><a href="contact.html">اتصل بنا</a></p>
    </div>
  </div>
  <div class="wrap fbot">الأسعار والمحتويات من صفحة المحل، وبتتأكد على واتساب قبل التجهيز.</div>
</footer>

<a class="fab" href="https://wa.me/{S['wa']}" target="_blank" rel="noopener" aria-label="اطلب على واتساب">
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20z"/></svg>
  اطلب على واتساب
</a>

<script src="data.js?v={V}"></script>
<script src="app.js?v={V}"></script>
</body>
</html>
"""

def page(S, fname, title, desc, body, active='', home=False):
    S['active'] = active
    S['home'] = home
    out = head(S, title, desc) + '\n<main class="wrap page">\n' + body + '\n</main>\n' + foot(S)
    open(fname, 'w', encoding='utf-8').write(out)

def card(p, i=0):
    d = f' style="--d:{i*60}ms"' if i else ''
    return (f'<a class="card reveal" href="product-{p["id"]}.html"{d}>'
            f'<div class="art">{p["art"]}<img class="real" src="img/{p["id"]}.jpg" alt="{p["name"]}" loading="lazy" decoding="async" hidden></div>'
            f'<div class="card-b"><span class="chip">{p["catLabel"]}</span><h3>{p["name"]}</h3>'
            f'<p class="blurb">{p["blurb"]}</p>'
            f'<div class="card-f"><span class="price">{money(p)}</span><span class="go">شوف التفاصيل ←</span></div></div></a>')

def build(S, folder):
    S.setdefault('fav', "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23222'/%3E%3C/svg%3E")
    S.setdefault('heroArt', S['products'][0]['art'])
    S.setdefault('mark', S['name'][:1])
    S.setdefault('sticker2', 'الأسعار على واتساب')
    S.setdefault('waText', 'عايز أستفسر عن')
    S.setdefault('sub', '')
    os.makedirs(folder, exist_ok=True)
    os.chdir(folder)
    P = S['products']
    bycat = {}
    for p in P:
        bycat.setdefault(p['cat'], []).append(p)

    # ---------- الرئيسية ----------
    feats = P[:4]
    hero = f"""
<div class="hero">
  <div class="wrap hero-in">
    <div class="hero-txt">
      <span class="kicker">{S['kicker']}</span>
      <h1>{S['h1']}</h1>
      <p>{S['heroP']}</p>
      <div class="cta">
        <a class="btn primary" href="shop.html">شوف {S['plural']}</a>
        <a class="btn ghost" href="https://wa.me/{S['wa']}" target="_blank" rel="noopener">اطلب على واتساب</a>
      </div>
      <div class="stickers">
        <span class="sticker">{S['city']}</span>
        <span class="sticker">{S['sticker2']}</span>
      </div>
    </div>
    <div class="hero-shot">
      <div class="boxart g-hero hero-art">{S['heroArt']}</div>
      <span class="hero-badge">{S['heroBadge']}</span>
    </div>
  </div>
</div>
"""
    def offer_card(p, i=0):
        d = ' style="--d:120ms"' if i else ''
        return ('<a class="offer reveal" href="product-' + p["id"] + '.html"' + d + '>'
                '<div class="art">' + p["art"] + '</div>'
                '<div class="offer-b"><span class="tag">' + p["catLabel"] + '</span>'
                '<h3>' + p["name"] + '</h3><p>' + p["blurb"] + '</p>'
                '<div class="row"><span class="price">' + money(p) + '</span>'
                '<span class="go">شوف التفاصيل ←</span></div></div></a>')

    offers_html = ''.join(offer_card(p, i) for i, p in enumerate(S['featured']))

    home_body = hero + f"""
<div class="ticker" aria-hidden="true"><div>{''.join(f'<span>{t}</span>' for t in S['ticker']*2)}</div></div>

<section id="offers">
  <div class="wrap">
    <div class="shead reveal"><div><h2>{S['offersTitle']}</h2><p class="sub">{S['offersSub']}</p></div><a href="offers.html">كل العروض</a></div>
    <div class="offer-grid">{offers_html}</div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="shead reveal"><div><h2>الأكثر طلبًا</h2><p class="sub">{S['bestSub']}</p></div><a href="shop.html">كل {S['plural']}</a></div>
    <div class="grid">{''.join(card(p, i) for i, p in enumerate(feats))}</div>
  </div>
</section>

<section class="tight">
  <div class="wrap">
    <div class="shead reveal"><div><h2>إزاي تطلب</h2></div></div>
    <div class="steps">
      <div class="step reveal"><b>١</b><p>اختار {S['one']} من صفحة {S['plural']}، وشوف التفاصيل.</p></div>
      <div class="step reveal" style="--d:80ms"><b>٢</b><p>ضيفه للسلة، واكتب اسمك ورقمك والمحافظة والعنوان.</p></div>
      <div class="step reveal" style="--d:160ms"><b>٣</b><p>ابعت الطلب على واتساب، وبنأكد معاك السعر والتوصيل.</p></div>
    </div>
  </div>
</section>

<p class="home-faq-link reveal" style="text-align:center;margin:0 0 6px">عندك سؤال تاني؟ <a href="faq.html" style="font-weight:800;color:var(--pink);text-decoration:none;border-bottom:3px solid var(--pink)">الأسئلة الشائعة</a></p>
"""
    page(S, 'index.html', f"{S['name']} — {S['tagline']}", S['desc'], home_body, home=True)

    # ---------- المنتجات ----------
    cats = [('all', 'الكل')] + [(c['id'], c['label']) for c in S['cats']]
    chips = ''.join(f'<button class="fchip{" on" if c == "all" else ""}" data-cat="{c}">{t}</button>' for c, t in cats)
    shop_body = f"""
<h1 class="reveal">{[S['pluralH1']][0]}</h1>
<p class="sub reveal" style="margin-bottom:14px">{S['shopSub']}</p>
<div class="fchips reveal">{chips}</div>
<p class="fcount reveal" id="fcount">{ar(len(P))} منتج</p>
<div class="grid">{''.join(card(p, i) for i, p in enumerate(P))}</div>
"""
    page(S, 'shop.html', f"{S['pluralH1']} — {S['name']}", S['shopSub'], shop_body, active='shop.html')

    # ---------- العروض ----------
    of = S['featured']
    offers_body = f"""
<h1 class="reveal">عروض ومناسبات</h1>
<p class="sub reveal" style="margin-bottom:16px">{S['offersPageSub']}</p>
<div class="offer-grid">{''.join(
        f'<a class="offer reveal" href="product-{p["id"]}.html"><div class="art">{p["art"]}</div>'
        f'<div class="offer-b"><span class="tag">{p["catLabel"]}</span><h3>{p["name"]}</h3><p>{p["blurb"]}</p>'
        f'<div class="row"><span class="price">{money(p)}</span><span class="go">شوف التفاصيل ←</span></div></div></a>'
        for p in of)}</div>
<div class="pdp-actions" style="margin-top:18px"><a class="btn primary" href="shop.html">شوف كل {S['plural']}</a><a class="btn" href="https://wa.me/{S['wa']}" target="_blank" rel="noopener">اسأل على واتساب</a></div>
"""
    page(S, 'offers.html', f"عروض ومناسبات — {S['name']}", S['offersPageSub'], offers_body, active='offers.html')

    # ---------- صفحة كل منتج ----------
    for i, p in enumerate(P):
        rel = [x for x in P if x['id'] != p['id']][:3]
        body = f"""
<div class="pdp">
  <div class="pdp-art reveal"><div class="boxart">{p['art']}<img class="real" src="img/{p['id']}.jpg" alt="{p['name']}" hidden></div></div>
  <div class="pdp-info reveal">
    <span class="chip">{p['catLabel']}</span>
    <h1>{p['name']}</h1>
    <p class="price" style="font-size:26px">{money(p)}</p>
    <p class="sub">{p['blurb']}</p>
    <div class="contents"><h2>التفاصيل</h2><ul>{''.join(f'<li>{c}</li>' for c in p['contents'])}</ul></div>
    <div class="pdp-actions">
      <button class="btn primary" data-add="{p['id']}">ضيفه للسلة</button>
      <a class="btn lime" href="https://wa.me/{S['wa']}?text={S['waText'].replace(' ', '%20')}" target="_blank" rel="noopener">اطلبه على واتساب</a>
    </div>
    <p class="note">{S['orderNote']}</p>
  </div>
</div>
<h2 style="margin:26px 0 14px">شوف كمان</h2>
<div class="grid">{''.join(card(x, j) for j, x in enumerate(rel))}</div>
"""
        page(S, f'product-{p["id"]}.html', f"{p['name']} — {S['name']}", p['blurb'], body, active='shop.html')

    # ---------- السلة والدفع ----------
    page(S, 'cart.html', f"السلة — {S['name']}", 'اللي اخترته في السلة.', """
<h1 class="reveal" style="font-size:clamp(26px,5vw,36px);margin:0 0 16px">السلة</h1>
<div id="cart-page" class="reveal"></div>
""")
    page(S, 'checkout.html', f"إتمام الطلب — {S['name']}", 'كمّل بياناتك وابعت طلبك على واتساب.', """
<h1 class="reveal" style="font-size:clamp(26px,5vw,36px);margin:0 0 6px">إتمام الطلب</h1>
<p class="sub reveal" style="margin-bottom:18px">اكتب بياناتك، وهنفتحلك واتساب برسالة فيها الطلب والإجمالي.</p>
<div id="checkout-page" class="reveal"></div>
""")

    # ---------- من نحن ----------
    page(S, 'about.html', f"من نحن — {S['name']}", S['aboutSub'], f"""
<h1 class="reveal">من نحن</h1>
<p class="sub reveal">{S['aboutSub']}</p>
<div class="duo" style="margin-top:16px">
  <div class="panel reveal"><h3>إحنا مين</h3><p>{S['about1']}</p></div>
  <div class="panel reveal" style="--d:80ms"><h3>بنشتغل إزاي</h3><p>{S['about2']}</p></div>
  <div class="panel reveal" style="--d:160ms"><h3>فين</h3><p>{S['city']}</p><p>الشحن والاستلام بيتفق عليه على واتساب.</p></div>
  <div class="panel reveal" style="--d:240ms"><h3>إزاي تطلب</h3><p>اختار {S['one']}، ضيفه للسلة، وابعت الطلب على واتساب، وبنأكد معاك التفاصيل.</p></div>
</div>
""", active='about.html')

    # ---------- اتصل بنا ----------
    page(S, 'contact.html', f"اتصل بنا — {S['name']}", 'طرق التواصل مع المحل.', f"""
<h1 class="reveal">اتصل بنا</h1>
<p class="sub reveal" style="margin-bottom:16px">أسرع طريقة للتواصل هي واتساب.</p>
<div class="duo">
  <div class="panel reveal"><h3>واتساب</h3><p>ابعتلنا اللي عاجبك أو المناسبة اللي بتجهزلها، وبنرد عليك.</p>
    <p><a class="btn primary" href="https://wa.me/{S['wa']}" target="_blank" rel="noopener">افتح واتساب</a></p></div>
  <div class="panel reveal" style="--d:80ms"><h3>تليفون</h3><p><a href="tel:{S['phoneLink']}" style="font-weight:800;color:var(--pink)">{S['phone']}</a></p>
    <p><a href="{S['ig']}" target="_blank" rel="noopener">صفحة إنستجرام</a></p></div>
  <div class="panel reveal" style="--d:160ms"><h3>المكان</h3><p>{S['city']}</p></div>
  <div class="panel reveal" style="--d:240ms"><h3>مواعيد</h3><p>الطلبات بتتظبط على واتساب، فابعتلنا وقت ما تحب وبنرد عليك.</p></div>
</div>
""", active='contact.html')

    # ---------- الشحن ----------
    page(S, 'shipping.html', f"الشحن والدفع — {S['name']}", 'الشحن والاستلام والدفع.', f"""
<h1 class="reveal">الشحن والدفع</h1>
<p class="sub reveal" style="margin-bottom:16px">{S['shipSub']}</p>
<div class="duo">
  <div class="panel reveal"><h3>التوصيل</h3><p>{S['ship1']}</p><p>سعر التوصيل بيتحدد حسب المكان، وبيتأكد معاك على واتساب قبل التجهيز.</p></div>
  <div class="panel reveal" style="--d:80ms"><h3>الاستلام</h3><p>{S['city']}</p><p>لو حابب تستلم بنفسك، كلّمنا على واتساب وبنظبط معاك.</p></div>
  <div class="panel reveal" style="--d:160ms"><h3>الدفع</h3><p>طريقة الدفع بتتفق عليها مع الفريق على واتساب.</p><p>السعر المكتوب على كل منتج هو سعره، وأي إضافات بتتأكد قبل التجهيز.</p></div>
  <div class="panel reveal" style="--d:240ms"><h3>التأكيد</h3><p>مفيش طلب بيتجهز قبل ما يتأكد معاك بالتفصيل على واتساب.</p></div>
</div>
""", active='shipping.html')

    # ---------- الأسئلة ----------
    page(S, 'faq.html', f"أسئلة شائعة — {S['name']}", 'أسئلة عن الطلب والتوصيل.', f"""
<h1 class="reveal">أسئلة شائعة</h1>
<p class="sub reveal" style="margin-bottom:16px">لو سؤالك مش هنا، ابعتلنا على واتساب.</p>
{''.join(f'<details class="reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in S['faq'])}
""", active='faq.html')

    # ---------- تحويل ----------
    open('product.html', 'w', encoding='utf-8').write(
        '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
        '<meta http-equiv="refresh" content="0;url=shop.html"><title>المنتجات</title></head>'
        '<body><p><a href="shop.html">المنتجات</a></p></body></html>')

    # ---------- data.js ----------
    data = f"""window.STORE = {json.dumps({k: S[k] for k in ('name','nameAr','tagline','phone','phoneLink','wa','ig','city','cartKey','orderNote')}, ensure_ascii=False)};
window.PRODUCTS = {json.dumps([{k: p[k] for k in ('id','name','cat','catLabel','blurb','contents','price','priceLabel','art') if k in p} for p in P], ensure_ascii=False)};
"""
    open('data.js', 'w', encoding='utf-8').write(data)
    print(folder, 'pages:', len([f for f in os.listdir('.') if f.endswith('.html')]))
