# -*- coding: utf-8 -*-
"""يبني صفحات المتجر الثابتة من /tmp/products.json"""
import json, html, io, os

P = json.load(open('/tmp/products.json', encoding='utf-8'))
WA = '201044344059'
V = '19'
FAV = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232A140E'/%3E%3Crect x='14' y='30' width='36' height='22' rx='5' fill='%236B3A22'/%3E%3Crect x='11' y='22' width='42' height='10' rx='4' fill='%238A4E2E'/%3E%3Crect x='29' y='22' width='6' height='30' fill='%23FF3E7F'/%3E%3C/svg%3E"

NAV = [('index.html', 'الرئيسية'), ('shop.html', 'البوكسات'), ('offers.html', 'العروض'),
       ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'من نحن'), ('contact.html', 'اتصل بنا')]

CART_SVG = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" '
            'stroke-linejoin="round"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7z"/>'
            '<path d="M9 7a3 3 0 0 1 6 0"/></svg>')


def nav_html():
    out = ''
    for h, t in NAV:
        on = ' class="on"' if h == globals().get('active') else ''
        out += f'      <a href="{h}"{on}>{t}</a>\n'
    return out


def head(title, desc):
    return f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#2A140E">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="img/hero.jpg">
<link rel="icon" href="{FAV}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&family=Cairo:wght@400;600;700;800&display=swap">
<link rel="stylesheet" href="style.css?v={V}">
</head>
<body>

<header class="top">
  <div class="top-in">
    <a class="brand" href="index.html"><span class="mark">B</span><span>Blend chocolate<small>بوكسات هدايا</small></span></a>
    <nav class="nav">
{nav_html()}    </nav>
    <a class="cart" href="cart.html" aria-label="السلة">
      {CART_SVG}
      <span data-cart-count></span>
    </a>
  </div>
</header>
"""


FOOT = f"""
<footer>
  <div class="wrap fgrid">
    <div>
      <h3>Blend chocolate</h3>
      <p>بوكسات هدايا فيها عطر واكسسوار وساعة وميك أب، ومع كل بوكس مدالية هدية.</p>
      <p>الطلب على واتساب: <a href="https://wa.me/{WA}" target="_blank" rel="noopener">01044344059</a></p>
      <p><a href="https://www.facebook.com/people/Blend-chocolate/61573329838320/" target="_blank" rel="noopener">صفحة فيسبوك</a> · <a href="https://www.tiktok.com/@blend.chocolate3" target="_blank" rel="noopener">تيك توك</a></p>
    </div>
    <div>
      <h3>الموقع</h3>
      <p>الاستلام من الفرع: حي الجامعة — أمام القرية الأولمبية نصاية — محل هديتي ستور.</p>
      <p>فرع تاني: شارع الترعة — بجوار الوكالة — محل بصمة هدية.</p>
      <p>الشحن لكل محافظات مصر.</p>
    </div>
    <div>
      <h3>روابط سريعة</h3>
      <p><a href="shop.html">كل البوكسات</a></p>
      <p><a href="shop.html?cat=offer">العروض</a></p>
      <p><a href="cart.html">السلة</a></p>
      <p><a href="checkout.html">إتمام الطلب</a></p>
    </div>
    <div>
      <h3>صفحات</h3>
      <p><a href="about.html">من نحن</a></p>
      <p><a href="shipping.html">الشحن والدفع</a></p>
      <p><a href="faq.html">أسئلة شائعة</a></p>
      <p><a href="contact.html">اتصل بنا</a></p>
    </div>
  </div>
  <div class="wrap fbot">الأسعار والمحتويات من صفحة المحل، وبتتأكد على واتساب قبل الشحن.</div>
</footer>

<script src="data.js?v={V}"></script>
<script src="app.js?v={V}"></script>
</body>
</html>
"""


def page(fname, title, desc, body, active=''):
    globals()['active'] = active
    out = head(title, desc) + '\n<main class="wrap page">\n' + body + '\n</main>\n' + FOOT
    open(fname, 'w', encoding='utf-8').write(out)


def card(p, delay=0):
    label = p.get('priceLabel') or (f"{p['price']:,}".translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')) + ' ج.م' if p.get('price') else 'السعر على الطلب')
    d = f' style="--d:{delay}ms"' if delay else ''
    return (f'<a class="card reveal" href="product-{p["id"]}.html"{d}>'
            f'<div class="art">{p["art"]}</div>'
            f'<div class="card-b"><span class="chip">{p["catLabel"]}</span>'
            f'<h3>{p["name"]}</h3><p class="blurb">{p["blurb"]}</p>'
            f'<div class="card-f"><span class="price">{label}</span><span class="go">شوف البوكس ←</span></div>'
            f'</div></a>')


STEPS = """
<section class="sec">
  <div class="shead reveal"><div><h2>إزاي تطلب</h2><p class="sub">تلات خطوات وبس.</p></div></div>
  <div class="steps">
    <div class="step reveal"><b>١</b><p>اختار البوكس، وشوف اللي جواه والسعر.</p></div>
    <div class="step reveal" style="--d:80ms"><b>٢</b><p>ضيفه للسلة، وكمّل بياناتك في صفحة إتمام الطلب.</p></div>
    <div class="step reveal" style="--d:160ms"><b>٣</b><p>الطلب بيوصلك على واتساب، وبتتفق مع حد من الفريق على التوصيل.</p></div>
  </div>
</section>
"""

# ---------- صفحات المنتجات ----------
for i, p in enumerate(P):
    label = p.get('priceLabel') or (f"{p['price']:,}".translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')) + ' ج.م' if p.get('price') else 'السعر على الطلب')
    contents = ''.join(f'<li>{c}</li>' for c in p.get('contents', []))
    rel = [q for q in P if q['id'] != p['id']][:3]
    rel_html = ''.join(card(q, k * 70) for k, q in enumerate(rel))
    body = f"""
<div class="pdp">
  <div class="pdp-art reveal">{p['art']}</div>
  <div class="pdp-info reveal" style="--d:90ms">
    <span class="chip">{p['catLabel']}</span>
    <h1>{p['name']}</h1>
    <p class="pdp-blurb">{p['blurb']}</p>
    <div class="pdp-price">{label}</div>
    <div class="pdp-actions">
      <button class="btn primary" data-add="{p['id']}">ضيفه للسلة</button>
      <a class="btn lime" href="https://wa.me/{WA}?text={html.escape('عايز أطلب ' + p['name'], quote=True)}" target="_blank" rel="noopener">اطلبه على واتساب</a>
      <a class="btn" href="cart.html">السلة</a>
    </div>
    <p class="note">الشحن لكل المحافظات، والتوصيل بيتأكد على واتساب حسب المحافظة.</p>
    {'<div class="contents"><h2>إيه اللي جوه البوكس</h2><ul>' + contents + '</ul></div>' if contents else ''}
  </div>
</div>
{STEPS}
<section class="sec">
  <div class="shead reveal"><div><h2>بوكسات تانية</h2><p class="sub">لو البوكس ده مش اللي في دماغك.</p></div></div>
  <div class="grid">{rel_html}</div>
</section>
"""
    page(f'product-{p["id"]}.html', f'{p["name"]} — Blend chocolate',
         p['blurb'][:150], body, active='shop.html')

# ---------- صفحة البوكسات ----------
cats = [('all', 'الكل')] + [(c, l) for c, l in
                            [('newyear', 'راس السنة'), ('santa', 'بابا نويل'), ('girls', 'بناتي'), ('offer', 'عروض')]]
chips = ''.join(f'<a class="fchip" href="shop.html?cat={c}">{l}</a>' for c, l in cats)
cards = ''.join(card(p, k * 60) for k, p in enumerate(P))
shop_body = f"""
<h1 class="reveal" style="font-size:clamp(30px,6vw,46px);margin:0 0 6px">البوكسات</h1>
<p class="sub reveal" style="margin-bottom:22px;font-size:16px">كل بوكس بصفحته، بتشوف صورته والسعر وكل اللي جواه قبل ما تطلب.</p>
<div class="filters reveal" id="filters">{chips}</div>
<p class="fcount reveal" id="fcount"></p>
<div class="grid" id="shop-grid">{cards}</div>
<section class="sec">
  <div class="shead reveal"><div><h2>مش لاقي اللي بتدوّر عليه؟</h2><p class="sub">ابعتلنا على واتساب وقولنا المناسبة والميزانية، ونساعدك تختار.</p></div></div>
  <div class="pdp-actions reveal"><a class="btn primary" href="https://wa.me/{WA}" target="_blank" rel="noopener">كلّمنا على واتساب</a><a class="btn" href="shipping.html">الشحن والدفع</a></div>
</section>
"""
page('shop.html', 'البوكسات — Blend chocolate',
     'كل بوكسات بلاند شوكلت بأسعارها ومحتوياتها. الشحن لكل المحافظات والطلب على واتساب.', shop_body, active='shop.html')


# ---------- صفحة العروض ----------
OFFERS = [p for p in P if p['cat'] == 'offer']
off_cards = ''.join(card(p, k * 70) for k, p in enumerate(OFFERS))
offers_body = f"""
<h1 class="reveal">العروض</h1>
<p class="lead reveal">البوكسات اللي عليها عرض دلوقتي. السعر والمحتويات زي ما هي مكتوبة، والعرض بيتأكد معاك على واتساب قبل الشحن.</p>
<div class="grid" style="margin-top:24px">{off_cards}</div>
<section class="sec">
  <div class="shead reveal"><div><h2>ليه العروض دي</h2><p class="sub">بوكسات فيها قطع أكتر بنفس فكرة البوكس العادي.</p></div></div>
  <div class="why">
    <div class="wcard reveal"><div class="ico">🏷️</div><h3>قطع أكتر</h3><p>عرض ١٤ قطعة فيه قطع زيادة عن بوكس ١٠ قطع.</p></div>
    <div class="wcard reveal" style="--d:80ms"><div class="ico">🎁</div><h3>مدالية هدية</h3><p>ومع كل بوكس مدالية بابا نويل أو ستيتش هدية.</p></div>
    <div class="wcard reveal" style="--d:160ms"><div class="ico">🚚</div><h3>شحن لكل المحافظات</h3><p>وسعر التوصيل بيتحدد حسب المحافظة على واتساب.</p></div>
  </div>
  <div class="pdp-actions reveal" style="margin-top:18px"><a class="btn primary" href="shop.html">شوف كل البوكسات</a><a class="btn" href="https://wa.me/{WA}" target="_blank" rel="noopener">اسأل على واتساب</a></div>
</section>
{STEPS}
"""
page('offers.html', 'العروض — Blend chocolate',
     'عروض بلاند شوكلت: بوكسات أقل من ١٠٠٠ ج.م فيها قطع أكتر، والشحن لكل المحافظات.', offers_body, active='offers.html')

# ---------- من نحن ----------
about_body = f"""
<h1 class="reveal">من نحن</h1>
<p class="lead reveal">Blend chocolate بيجهّز بوكسات هدايا جاهزة فيها عطر واكسسوار وساعة وميك أب. الفكرة بسيطة: تختار البوكس، وانت عارف كل قطعة جواه وسعرها، وتوصلك الهدية متجهزة.</p>
<section class="sec">
  <div class="shead reveal"><div><h2>بنشتغل إزاي</h2></div></div>
  <div class="why">
    <div class="wcard reveal"><div class="ico">🎁</div><h3>بوكس جاهز</h3><p>البوكس بيوصلك متجهّز، مش محتاج تجمّع حاجة حاجة.</p></div>
    <div class="wcard reveal" style="--d:80ms"><div class="ico">🏅</div><h3>مدالية هدية</h3><p>مع كل بوكس مدالية بابا نويل أو ستيتش، بتبقى هدية زيادة.</p></div>
    <div class="wcard reveal" style="--d:160ms"><div class="ico">📋</div><h3>المحتويات مكتوبة</h3><p>كل قطعة جوه البوكس مكتوبة بالتفصيل في صفحته.</p></div>
    <div class="wcard reveal" style="--d:240ms"><div class="ico">💬</div><h3>بتتكلم مع حد من المحل</h3><p>كل الطلبات بتمشي على واتساب، بتسأل وتتفق على التوصيل مع حد من الفريق.</p></div>
  </div>
</section>
<section class="sec">
  <div class="shead reveal"><div><h2>فروعنا</h2><p class="sub">لو حابب تستلم بنفسك.</p></div></div>
  <div class="duo">
    <div class="panel reveal"><h3>حي الجامعة</h3><ul><li>أمام القرية الأولمبية نصاية</li><li>محل هديتي ستور</li></ul></div>
    <div class="panel reveal" style="--d:90ms"><h3>شارع الترعة</h3><ul><li>بجوار الوكالة</li><li>محل بصمة هدية</li></ul></div>
  </div>
  <p class="note">والشحن متاح لكل محافظات مصر لو مش قريب.</p>
</section>
{STEPS}
"""
page('about.html', 'من نحن — Blend chocolate',
     'Blend chocolate — بوكسات هدايا جاهزة فيها عطر واكسسوار وساعة وميك أب، والشحن لكل محافظات مصر.', about_body, active='about.html')

# ---------- اتصل بنا ----------
contact_body = f"""
<h1 class="reveal">اتصل بنا</h1>
<p class="lead reveal">أسرع طريقة للتواصل هي واتساب. ابعتلنا البوكس اللي عاجبك أو المناسبة اللي بتجهزلها، وبنرد عليك ونظبط الطلب.</p>
<div class="pdp-actions reveal" style="margin:22px 0 8px">
  <a class="btn primary" href="https://wa.me/{WA}" target="_blank" rel="noopener">كلّمنا على واتساب</a>
  <a class="btn" href="tel:01044344059">اتصل: 01044344059</a>
</div>
<section class="sec">
  <div class="shead reveal"><div><h2>الحسابات والفروع</h2></div></div>
  <div class="duo">
    <div class="panel reveal"><h3>على السوشيال</h3><ul>
      <li><a href="https://www.facebook.com/people/Blend-chocolate/61573329838320/" target="_blank" rel="noopener">صفحة فيسبوك</a></li>
      <li><a href="https://www.tiktok.com/@blend.chocolate3" target="_blank" rel="noopener">تيك توك</a></li>
    </ul></div>
    <div class="panel reveal" style="--d:90ms"><h3>الفروع للاستلام</h3><ul>
      <li>حي الجامعة — أمام القرية الأولمبية نصاية — محل هديتي ستور</li>
      <li>شارع الترعة — بجوار الوكالة — محل بصمة هدية</li>
    </ul></div>
  </div>
</section>
<section class="sec">
  <div class="shead reveal"><div><h2>أسئلة سريعة</h2><p class="sub">لو محتاج تعرف حاجة قبل ما تكلمنا.</p></div></div>
  <div class="pdp-actions reveal"><a class="btn" href="faq.html">أسئلة شائعة</a><a class="btn" href="shipping.html">الشحن والدفع</a><a class="btn" href="shop.html">كل البوكسات</a></div>
</section>
"""
page('contact.html', 'اتصل بنا — Blend chocolate',
     'كلّم بلاند شوكلت على واتساب 01044344059 أو من صفحات السوشيال، والاستلام من فرعي حي الجامعة وشارع الترعة.', contact_body, active='contact.html')

# ---------- الشحن والدفع ----------
ship_body = f"""
<h1 class="reveal">الشحن والدفع</h1>
<p class="lead reveal">بنشحن لكل محافظات مصر. سعر التوصيل بيتحدد حسب المحافظة، وبيتأكد معاك على واتساب قبل ما نجهّز الطلب.</p>
<section class="sec">
  <div class="shead reveal"><div><h2>التوصيل</h2></div></div>
  <div class="why">
    <div class="wcard reveal"><div class="ico">📍</div><h3>لكل المحافظات</h3><p>الشحن متاح لكل محافظات مصر، من القاهرة لحد أسوان.</p></div>
    <div class="wcard reveal" style="--d:80ms"><div class="ico">💬</div><h3>السعر على واتساب</h3><p>بتقولنا المحافظة والعنوان، وبنقولك سعر التوصيل قبل الشحن.</p></div>
    <div class="wcard reveal" style="--d:160ms"><div class="ico">🏬</div><h3>أو استلم بنفسك</h3><p>تقدر تستلم من فرع حي الجامعة أو فرع شارع الترعة.</p></div>
    <div class="wcard reveal" style="--d:240ms"><div class="ico">✅</div><h3>بنأكد قبل الشحن</h3><p>مفيش طلب بيتشحن قبل ما يتأكد معاك بالتفصيل.</p></div>
  </div>
</section>
<section class="sec">
  <div class="shead reveal"><div><h2>الدفع</h2><p class="sub">طريقة الدفع بتتفق عليها مع الفريق على واتساب.</p></div></div>
  <div class="panel reveal"><ul>
    <li>السعر المكتوب على كل بوكس هو سعر البوكس نفسه.</li>
    <li>التوصيل بيتحدد حسب المحافظة، وبيتقالك قبل الشحن.</li>
    <li>الطلب والدفع بيتظبطوا مع حد من الفريق على واتساب.</li>
  </ul></div>
</section>
{STEPS}
"""
page('shipping.html', 'الشحن والدفع — Blend chocolate',
     'الشحن لكل محافظات مصر، سعر التوصيل بيتأكد على واتساب حسب المحافظة، والاستلام متاح من الفرعين.', ship_body, active='shipping.html')

# ---------- أسئلة شائعة ----------
faq = [
    ('بتشحنوا لكل المحافظات؟', 'أيوه، الشحن لكل محافظات مصر. بتقولنا المحافظة والعنوان على واتساب وبنقولك سعر التوصيل قبل الشحن.'),
    ('إيه اللي جوه البوكس؟', 'كل بوكس محتوياته مكتوبة بالتفصيل في صفحته: عطر، اكسسوار، ساعة، ميك أب على حسب البوكس. ومع كل بوكس مدالية هدية.'),
    ('الأسعار اللي على الموقع نهائية؟', 'السعر المكتوب هو سعر البوكس. التوصيل بيتحدد حسب المحافظة وبيتأكد معاك على واتساب قبل الشحن.'),
    ('أقدر أستلم بنفسي؟', 'أيوه، تقدر تستلم من فرع حي الجامعة — أمام القرية الأولمبية نصاية — محل هديتي ستور، أو من فرع شارع الترعة — بجوار الوكالة — محل بصمة هدية.'),
    ('إزاي أطلب؟', 'اختار البوكس، ضيفه للسلة، وكمّل اسمك ورقمك والمحافظة والعنوان. الطلب بيوصلك على واتساب وبتتفق على التوصيل مع الفريق.'),
    ('البوكس بيجي متغلف هدية؟', 'البوكس بيوصلك متجهّز زي ما هو في الصور. لو عايز تغليف أو ترتيب معيّن، قولنا على واتساب قبل ما نجهّز الطلب.'),
]
faq_html = ''.join(f'<details class="qa reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in faq)
faq_body = f"""
<h1 class="reveal">أسئلة شائعة</h1>
<p class="lead reveal">أكتر حاجات بتتسأل عن الشحن والطلب والمحتويات. لو سؤالك مش هنا، ابعتلنا على واتساب.</p>
<div class="faq-list">{faq_html}</div>
<section class="sec">
  <div class="shead reveal"><div><h2>لسه محتاج مساعدة؟</h2></div></div>
  <div class="pdp-actions reveal"><a class="btn primary" href="https://wa.me/{WA}" target="_blank" rel="noopener">كلّمنا على واتساب</a><a class="btn" href="contact.html">اتصل بنا</a></div>
</section>
"""
page('faq.html', 'أسئلة شائعة — Blend chocolate',
     'أسئلة عن الشحن لكل المحافظات، محتويات البوكس، الأسعار، والاستلام من الفرع.', faq_body, active='faq.html')

# ---------- السلة ----------
cart_body = """
<h1 class="reveal" style="font-size:clamp(26px,5vw,36px);margin:0 0 16px">السلة</h1>
<div id="cart-page" class="reveal"></div>
"""
page('cart.html', 'السلة — Blend chocolate', 'البوكسات اللي اخترتها في سلة بلاند شوكلت.', cart_body)

# ---------- إتمام الطلب ----------
checkout_body = """
<h1 class="reveal" style="font-size:clamp(26px,5vw,36px);margin:0 0 6px">إتمام الطلب</h1>
<p class="sub reveal" style="margin-bottom:18px">اكتب بياناتك، وهنفتحلك واتساب برسالة فيها البوكسات والإجمالي.</p>
<div id="checkout-page" class="reveal"></div>
"""
page('checkout.html', 'إتمام الطلب — Blend chocolate', 'كمّل بياناتك وابعت طلبك على واتساب.', checkout_body)

print('pages:', sorted(f for f in os.listdir('.') if f.endswith('.html')))
