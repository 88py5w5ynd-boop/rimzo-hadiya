#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""فابريكا + ديور بابا المجال — هويتين مختلفتين."""
import os, sys
sys.path.insert(0, '/workspace/rimzo')
import gen
from stores.batch2 import make

# ---------- فابريكا ----------
def svg(bg, inner):
    return (f'<svg class="p-art" viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
            f'<rect width="240" height="240" fill="{bg}"/>{inner}</svg>')

F_WRAP = svg('#F3E6D8', '<rect x="62" y="96" width="116" height="78" rx="8" fill="#fff" stroke="#7A3B24" stroke-width="4"/>'
                       '<rect x="54" y="78" width="132" height="22" rx="6" fill="#C4703F"/>'
                       '<path d="M120 78v96" stroke="#7A3B24" stroke-width="8"/>'
                       '<path d="M120 78c-16-22-40-16-40-2s26 14 40 2z" fill="#7A3B24" opacity=".75"/>'
                       '<path d="M120 78c16-22 40-16 40-2s-26 14-40 2z" fill="#7A3B24" opacity=".75"/>')
F_BOUQUET = svg('#EFE3D2', '<path d="M96 132h48l-10 60h-28z" fill="#fff" stroke="#7A3B24" stroke-width="3"/>'
                          '<path d="M120 128v-40" stroke="#7F8F62" stroke-width="5"/>'
                          '<circle cx="120" cy="76" r="20" fill="#C4703F"/><circle cx="96" cy="94" r="14" fill="#A8552F"/>'
                          '<circle cx="146" cy="94" r="14" fill="#D98C5F"/><circle cx="120" cy="76" r="7" fill="#F3E6D8"/>')
F_GIFT = svg('#F3E6D8', '<circle cx="120" cy="86" r="30" fill="#A8552F" opacity=".18"/>'
                        '<rect x="70" y="112" width="100" height="62" rx="6" fill="#fff" stroke="#7A3B24" stroke-width="4"/>'
                        '<path d="M70 132h100" stroke="#C4703F" stroke-width="4"/>'
                        '<circle cx="120" cy="86" r="14" fill="#C4703F"/>')
F_GRAD = svg('#EFE3D2', '<path d="M120 62l52 22-52 22-52-22z" fill="#7A3B24"/>'
                        '<path d="M84 96v30c0 12 72 12 72 0V96" fill="none" stroke="#7A3B24" stroke-width="4"/>'
                        '<path d="M172 84v40" stroke="#C4703F" stroke-width="4" stroke-linecap="round"/>')
F_CARD = svg('#F3E6D8', '<rect x="66" y="80" width="108" height="80" rx="6" fill="#fff" stroke="#7A3B24" stroke-width="4"/>'
                        '<path d="M84 108h72M84 124h52" stroke="#C4703F" stroke-width="4" stroke-linecap="round"/>')

FAP = {
    'name': 'Fapreca', 'nameAr': 'فابريكا', 'mark': 'F', 'sub': 'هدايا وتغليف',
    'tagline': 'هدايا وتغليف — مصر',
    'phone': '', 'phoneLink': '', 'wa': '',
    'ig': 'https://www.instagram.com/fapreca_gallery/',
    'city': 'مصر — التوصيل بيتفق على إنستجرام',
    'cartKey': 'fapreca_cart_v1', 'theme': '#7A3B24',
    'fonts': 'https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&family=Cairo:wght@400;600;700&display=swap',
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الهدايا'), ('offers.html', 'مناسبات'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'عن فابريكا'), ('contact.html', 'اطلب')],
    'kicker': 'Gift wrapping · Gifts',
    'h1': 'ابعت <em>إحساسك</em> لحد بتحبه',
    'heroP': 'هدايا وتغليف بيتظبط على حسب المناسبة، بتفاصيل بسيطة بتخلي الهدية تفرق.',
    'heroArt': F_WRAP, 'heroBadge': 'تغليف هدايا',
    'sticker2': 'السعر على إنستجرام',
    'plural': 'الهدايا', 'pluralH1': 'هدايا فابريكا', 'one': 'هدية',
    'ticker': ['تغليف هدايا', 'هدايا مناسبات', 'تخرج', 'تفاصيل مخصوصة'],
    'offersTitle': 'مناسبات', 'offersSub': 'هدايا وتغليف للمناسبات، والتفاصيل على إنستجرام.',
    'offersPageSub': 'هدايا مناسبات وتغليف. ابعتلنا المناسبة على إنستجرام وبنظبط التفاصيل والسعر.',
    'bestSub': 'أكتر اللي بيتطلب.',
    'desc': 'فابريكا — هدايا وتغليف هدايا للمناسبات، بتفاصيل بتختارها.',
    'shopSub': 'كل الهدايا والتغليف، وكل واحد بصفحته.',
    'aboutSub': 'فابريكا — هدايا وتغليف هدايا بتفاصيل بتفرق.',
    'about1': 'بنجهّز هدايا وتغليف هدايا للمناسبات، وكل حاجة بتتظبط على حسب اللي بتحبه.',
    'about2': 'اختار من الموقع، وابعتلنا الطلب على إنستجرام، وبنأكد معاك التفاصيل والسعر.',
    'shipSub': 'التوصيل بيتفق عليه على إنستجرام.',
    'ship1': 'بنوصّل داخل مصر، وسعر التوصيل بيتأكد معاك على إنستجرام حسب المكان.',
    'orderNote': 'السعر بيتحدد حسب الهدية والتغليف، فبنأكده معاك على إنستجرام قبل التجهيز.',
    'faq': [
        ('بتعملوا تغليف بس؟', 'بنعمل تغليف هدايا، وبنجهّز هدايا مناسبات كاملة.'),
        ('التوصيل إزاي؟', 'التوصيل بيتفق عليه على إنستجرام حسب المكان.'),
        ('السعر إزاي بيتحدد؟', 'حسب الهدية والتغليف، وبنأكده معاك على إنستجرام.'),
        ('أقدر أطلب لمناسبة معينة؟', 'أيوه، ابعتلنا المناسبة والتفاصيل وبنظبطها معاك.'),
    ],
    'cats': [{'id': 'wrap', 'label': 'تغليف'}, {'id': 'gift', 'label': 'هدايا'},
             {'id': 'occasion', 'label': 'مناسبات'}, {'id': 'grad', 'label': 'تخرج'}],
    'products': [
        {'id': 'gift-wrap', 'name': 'تغليف هدايا', 'cat': 'wrap', 'catLabel': 'تغليف',
         'blurb': 'تغليف هدية بتفاصيل بتختارها، عشان الهدية توصل جاهزة.',
         'contents': ['تغليف', 'بطاقة إهداء', 'تنسيق'], 'price': None, 'art': F_WRAP},
        {'id': 'bouquet', 'name': 'بوكيه هدية', 'cat': 'gift', 'catLabel': 'هدايا',
         'blurb': 'بوكيه بيتظبط كهدية، بيتنسّق على حسب المناسبة.',
         'contents': ['تنسيق', 'تغليف', 'بطاقة'], 'price': None, 'art': F_BOUQUET},
        {'id': 'gift-box', 'name': 'بوكس هدية', 'cat': 'gift', 'catLabel': 'هدايا',
         'blurb': 'بوكس هدية بيتجهّز بتفاصيل بسيطة وبيتقدم جاهز.',
         'contents': ['بوكس', 'تنسيق', 'تغليف'], 'price': None, 'art': F_GIFT},
        {'id': 'grad-gift', 'name': 'هدية تخرج', 'cat': 'grad', 'catLabel': 'تخرج',
         'blurb': 'هدية تخرج بتتظبط بالاسم والتصميم اللي تختاره.',
         'contents': ['تصميم', 'تغليف', 'تسليم قبل المناسبة'], 'price': None, 'art': F_GRAD},
        {'id': 'occasion-set', 'name': 'توزيعة مناسبة', 'cat': 'occasion', 'catLabel': 'مناسبات',
         'blurb': 'توزيعة صغيرة للمناسبات، بتتنسّق على حسب الطلب.',
         'contents': ['تنسيق', 'تغليف', 'تفاصيل حسب المناسبة'], 'price': None, 'art': F_CARD},
        {'id': 'card-gift', 'name': 'هدية ببطاقة', 'cat': 'gift', 'catLabel': 'هدايا',
         'blurb': 'هدية صغيرة مع بطاقة مكتوبة باللي تحبه.',
         'contents': ['هدية', 'بطاقة', 'تغليف'], 'price': None, 'art': F_CARD},
    ],
}
FAP['featured'] = [FAP['products'][0], FAP['products'][3]]

FAP_CSS = """
/* ===== فابريكا: طيني دافي، تحريري، Alexandria ===== */
:root{--cocoa:#3B2317;--cream:#FAF3EA;--milk:#FFFFFF;--pink:#C4703F;--lime:#7F8F62;--choco:#7A3B24;}
body{background:var(--cream);font-family:'Cairo',system-ui,sans-serif}
h1,h2,h3,.brand span:last-child,.price{font-family:'Alexandria',sans-serif;letter-spacing:-.3px}
.top{background:#FAF3EA;border-bottom:1px solid #E7D7C4}
.brand .mark{background:#7A3B24;color:#FAF3EA;border:0;border-radius:4px 14px 4px 14px}
.nav a{border-radius:6px;font-weight:600}
.nav a.on{background:#7A3B24;color:#FAF3EA}
.cart{border:1px solid #E0CDB7;background:#fff}
.cart span[data-cart-count]{background:#C4703F}
.ticker{background:#7A3B24;color:#FAF3EA;border:0}
.hero{background:#F1E3D2;padding:36px 0 32px}
.hero{color:var(--cocoa)}
.hero h1{color:var(--cocoa)}
.hero-txt p{color:#5C4230}
.hero h1{font-weight:600}
.hero h1 em{font-style:normal;color:#7A3B24;background:linear-gradient(transparent 62%,#E3C9A6 62%)}
.hero-shot{border:0;border-radius:8px;box-shadow:12px 12px 0 #E3C9A6;background:#fff;padding:8px}
.hero-shot .boxart{border-radius:4px}
.kicker{background:#fff;border:1px solid #E0CDB7;border-radius:4px;color:#7A3B24;letter-spacing:1px}
.hero-badge{background:#7A3B24;color:#FAF3EA;border:0;border-radius:4px}
.sticker{background:#fff;border:1px solid #E0CDB7;border-radius:4px;color:#5C4230}
.btn{border-radius:6px;box-shadow:none;font-family:'Cairo';font-weight:700}
.btn.primary{background:#7A3B24;color:#FAF3EA}
.btn.lime{background:#7F8F62;color:#fff}
.btn.ghost{background:transparent;border:2px solid #7A3B24;color:#7A3B24}
section{padding:32px 0}
.shead h2:before{content:"—";color:#C4703F;margin-inline-end:8px}
.shead a{color:#7A3B24;border-bottom:2px solid #C4703F}
.card{border:0;border-radius:8px;box-shadow:0 2px 0 #E3D2BE;background:#fff}
.card .art{aspect-ratio:4/3;background:#F1E3D2}
.chip{background:#F1E3D2;border:0;border-radius:4px;color:#7A3B24}
.offer{border:0;border-radius:8px;box-shadow:0 2px 0 #E3D2BE}
.offer .art{aspect-ratio:16/9;background:#F1E3D2}
.tag{background:#7F8F62;color:#fff;border:0;border-radius:4px}
.step{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #E3D2BE}
.step b{background:#C4703F;color:#fff;border:0;border-radius:4px}
.panel,details{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #E3D2BE}
.fchips .fchip{border:1px solid #E0CDB7;background:#fff;border-radius:6px}
.fchips .fchip.on{background:#7A3B24;color:#FAF3EA;border-color:#7A3B24}
footer{background:#3B2317;color:#F1E3D2}
footer a{color:#E3C9A6}
.fab{background:#C4703F;color:#fff;border:0;border-radius:8px}
.citem{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #E3D2BE}
.tot{background:#3B2317;border-radius:8px}
"""

# ---------- ديور بابا المجال ----------
D_CASH = svg('#F6E9E0', '<path d="M120 132h52l-10 58h-32z" fill="#fff" stroke="#4A0F1E" stroke-width="3"/>'
                        '<circle cx="118" cy="80" r="16" fill="#8C1B34"/><circle cx="94" cy="98" r="12" fill="#4A0F1E"/>'
                        '<circle cx="142" cy="98" r="12" fill="#8C1B34"/>'
                        '<rect x="106" y="120" width="28" height="14" rx="3" fill="#C8A24A"/>')
D_PERF = svg('#F3E7DA', '<rect x="98" y="86" width="44" height="86" rx="10" fill="#fff" stroke="#4A0F1E" stroke-width="4"/>'
                        '<rect x="110" y="66" width="20" height="22" rx="4" fill="#C8A24A"/>'
                        '<rect x="104" y="118" width="32" height="30" rx="3" fill="#F3E7DA"/>')
D_MAKE = svg('#F6E9E0', '<rect x="84" y="96" width="26" height="66" rx="6" fill="#8C1B34"/>'
                        '<rect x="118" y="80" width="22" height="82" rx="6" fill="#4A0F1E"/>'
                        '<rect x="148" y="104" width="20" height="58" rx="6" fill="#C8A24A"/>')
D_ACC = svg('#F3E7DA', '<circle cx="112" cy="112" r="26" fill="none" stroke="#C8A24A" stroke-width="8"/>'
                       '<circle cx="150" cy="140" r="18" fill="none" stroke="#4A0F1E" stroke-width="6"/>')
D_ROSE = svg('#F6E9E0', '<path d="M120 130v46" stroke="#6E7F4E" stroke-width="5"/>'
                        '<circle cx="120" cy="104" r="26" fill="#8C1B34"/>'
                        '<circle cx="120" cy="104" r="14" fill="#C8A24A" opacity=".55"/>'
                        '<path d="M120 130l-22 16M120 130l22 16" stroke="#6E7F4E" stroke-width="5" stroke-linecap="round"/>')
D_PRINT = svg('#F3E7DA', '<rect x="70" y="94" width="100" height="70" rx="8" fill="#fff" stroke="#4A0F1E" stroke-width="4"/>'
                         '<path d="M88 120h64M88 136h44" stroke="#C8A24A" stroke-width="4" stroke-linecap="round"/>'
                         '<rect x="100" y="72" width="40" height="22" rx="4" fill="#8C1B34"/>')

DEOR = {
    'name': 'ديور بابا المجال', 'nameAr': 'ديور بابا المجال', 'mark': 'د', 'sub': 'هدايا واكسسوار',
    'tagline': 'هدايا واكسسوار وميك اب وورد',
    'phone': '01080811076', 'phoneLink': '+201080811076', 'wa': '201080811076',
    'ig': 'https://www.facebook.com/share/1FegQfbH45/',
    'city': 'هدايا واكسسوار — مصر',
    'cartKey': 'deor_cart_v1', 'theme': '#4A0F1E',
    'fonts': 'https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;500;700;800&display=swap',
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الهدايا'), ('offers.html', 'بوكيهات'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'عننا'), ('contact.html', 'اتصل بنا')],
    'kicker': 'هدايا · اكسسوار · ميك اب · ورد',
    'h1': 'هدية <em>تليق بالمناسبة</em>',
    'heroP': 'بوكيهات وهدايا واكسسوار حريمي ورجالي وميك اب وبرفانات، وطباعة على الهدايا.',
    'heroArt': D_CASH, 'heroBadge': 'بوكيهات وهدايا',
    'sticker2': 'السعر على واتساب',
    'plural': 'الهدايا', 'pluralH1': 'هدايا ديور', 'one': 'هدية',
    'ticker': ['بوكيهات', 'اكسسوار', 'ميك اب وبرفان', 'طباعة على الهدايا'],
    'offersTitle': 'بوكيهات وهدايا', 'offersSub': 'بوكيهات وهدايا جاهزة، والسعر بيتأكد على واتساب.',
    'offersPageSub': 'بوكيهات وهدايا للمناسبات. السعر بيتحدد حسب الهدية، وبنأكده معاك على واتساب.',
    'bestSub': 'أكتر اللي بيتطلب.',
    'desc': 'ديور بابا المجال — هدايا واكسسوار حريمي ورجالي وميك اب وبرفانات وورد وطباعة.',
    'shopSub': 'كل الهدايا والاكسسوار، وكل واحد بصفحته.',
    'aboutSub': 'ديور بابا المجال — هدايا واكسسوار حريمي ورجالي وميك اب وبرفانات وورد وطباعة.',
    'about1': 'بنقدّم هدايا واكسسوار حريمي ورجالي، ميك اب وبرفانات، ورد، وطباعة على الهدايا.',
    'about2': 'اختار من الموقع، وابعت الطلب على واتساب، وبنأكد معاك السعر والتوصيل.',
    'shipSub': 'التوصيل بيتفق عليه على واتساب.',
    'ship1': 'بنوصّل داخل مصر، وسعر التوصيل بيتأكد معاك على واتساب.',
    'orderNote': 'السعر بيتحدد حسب الهدية، وبنأكده معاك على واتساب قبل التجهيز.',
    'faq': [
        ('عندكم إيه؟', 'هدايا، اكسسوار حريمي ورجالي، ميك اب وبرفانات، ورد، وطباعة على الهدايا.'),
        ('التوصيل إزاي؟', 'بنوصّل داخل مصر، وسعر التوصيل بيتأكد على واتساب.'),
        ('السعر إزاي بيتحدد؟', 'حسب الهدية، وبنأكده معاك على واتساب.'),
        ('بتعملوا طباعة على الهدية؟', 'أيوه، بنطبع على الهدايا حسب الطلب.'),
    ],
    'cats': [{'id': 'bouquet', 'label': 'بوكيهات'}, {'id': 'acc', 'label': 'اكسسوار'},
             {'id': 'beauty', 'label': 'ميك اب وبرفان'}, {'id': 'print', 'label': 'طباعة'}],
    'products': [
        {'id': 'cash-bouquet', 'name': 'بوكيه فلوس', 'cat': 'bouquet', 'catLabel': 'بوكيهات',
         'blurb': 'بوكيه فلوس بيتجهّز كهدية، وبيتنسّق على حسب المناسبة.',
         'contents': ['تنسيق بوكيه', 'تغليف هدية', 'تفاصيل حسب الطلب'], 'price': None, 'art': D_CASH},
        {'id': 'perfume', 'name': 'برفان هدية', 'cat': 'beauty', 'catLabel': 'ميك اب وبرفان',
         'blurb': 'برفان بيتقدم هدية، وممكن يتغلف مع هدية تانية.',
         'contents': ['برفان', 'تغليف هدية'], 'price': None, 'art': D_PERF},
        {'id': 'makeup-set', 'name': 'ميك اب هدية', 'cat': 'beauty', 'catLabel': 'ميك اب وبرفان',
         'blurb': 'مجموعة ميك اب بتتظبط كهدية على حسب اللي بتحبه.',
         'contents': ['مجموعة ميك اب', 'تنسيق', 'تغليف'], 'price': None, 'art': D_MAKE},
        {'id': 'accessories', 'name': 'اكسسوار حريمي ورجالي', 'cat': 'acc', 'catLabel': 'اكسسوار',
         'blurb': 'اكسسوار حريمي ورجالي، بيتختار منه اللي يناسب الهدية.',
         'contents': ['اكسسوار', 'تغليف هدية'], 'price': None, 'art': D_ACC},
        {'id': 'rose-bouquet', 'name': 'بوكيه ورد', 'cat': 'bouquet', 'catLabel': 'بوكيهات',
         'blurb': 'بوكيه ورد بيتنسّق كهدية للمناسبة.',
         'contents': ['ورد', 'تنسيق', 'تغليف'], 'price': None, 'art': D_ROSE},
        {'id': 'printed-gift', 'name': 'هدية بطباعة', 'cat': 'print', 'catLabel': 'طباعة',
         'blurb': 'هدية بيتطبع عليها الاسم أو التصميم اللي تختاره.',
         'contents': ['طباعة بالاسم', 'تغليف هدية'], 'price': None, 'art': D_PRINT},
    ],
}
DEOR['featured'] = [DEOR['products'][0], DEOR['products'][1]]

DEOR_CSS = """
/* ===== ديور: نبيتي وذهبي، Aref Ruqaa ===== */
:root{--cocoa:#4A0F1E;--cream:#FBF4EC;--milk:#FFFFFF;--pink:#8C1B34;--lime:#C8A24A;--choco:#8C1B34;}
body{background:var(--cream);font-family:'Tajawal',system-ui,sans-serif}
h1,h2,h3,.brand span:last-child,.price{font-family:'Aref Ruqaa',serif;letter-spacing:0}
.top{background:#4A0F1E;border-bottom:3px double #C8A24A}
.brand span:last-child{color:#FBF4EC;font-size:18px}
.brand small{color:#C8A24A;opacity:1}
.brand .mark{background:#C8A24A;color:#4A0F1E;border:0;border-radius:50%;font-family:'Aref Ruqaa'}
.nav a{color:#F3E3D2;border-radius:4px;font-weight:600}
.nav a.on{background:#C8A24A;color:#4A0F1E}
.cart{background:transparent;border:2px solid #C8A24A;color:#FBF4EC;border-radius:50%}
.cart span[data-cart-count]{background:#C8A24A;color:#4A0F1E}
.ticker{background:#C8A24A;color:#4A0F1E;border:0}
.hero{background:radial-gradient(120% 120% at 80% 0%,#6B1730,#4A0F1E);color:#FBF4EC;padding:38px 0 40px}
.hero h1{color:#FBF4EC}
.hero h1 em{font-style:normal;color:#C8A24A}
.hero-txt p{color:#EFD9C6}
.kicker{background:transparent;border:1px solid #C8A24A;color:#C8A24A;border-radius:999px}
.hero-shot{border:3px double #C8A24A;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.28);background:#3A0B17;padding:6px}
.hero-shot .boxart{border-radius:10px}
.hero-badge{background:#C8A24A;color:#4A0F1E;border:0;border-radius:999px;font-family:'Tajawal';font-weight:800}
.sticker{background:transparent;border:1px solid #C8A24A;color:#EFD9C6;border-radius:999px}
.btn{border-radius:999px;font-family:'Tajawal';font-weight:800;box-shadow:none}
.btn.primary{background:#C8A24A;color:#4A0F1E}
.btn.lime{background:#FBF4EC;color:#4A0F1E}
.btn.ghost{background:transparent;border:1px solid #C8A24A;color:#FBF4EC}
.btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(74,15,30,.18)}
section{padding:32px 0}
.shead h2{color:#4A0F1E}
.shead h2:after{content:"";display:block;width:60px;height:2px;background:#C8A24A;margin-top:8px}
.shead a{color:#8C1B34;border-bottom:2px solid #C8A24A}
.card{border:1px solid #EBD8C2;border-radius:14px;box-shadow:0 6px 18px rgba(74,15,30,.07);background:#fff}
.card .art{aspect-ratio:1/1;background:#F3E7DA}
.chip{background:#FBF4EC;border:1px solid #EBD8C2;border-radius:999px;color:#8C1B34}
.offer{border:1px solid #EBD8C2;border-radius:14px;box-shadow:0 6px 18px rgba(74,15,30,.07)}
.offer .art{aspect-ratio:16/9;background:#F3E7DA}
.tag{background:#8C1B34;color:#FBF4EC;border:0;border-radius:999px}
.step{background:#fff;border:1px solid #EBD8C2;border-radius:14px;box-shadow:none}
.step b{background:#4A0F1E;color:#C8A24A;border:0;border-radius:50%}
.panel,details{background:#fff;border:1px solid #EBD8C2;border-radius:14px;box-shadow:none}
.fchips .fchip{border:1px solid #EBD8C2;background:#fff;border-radius:999px;font-weight:700}
.fchips .fchip.on{background:#4A0F1E;color:#C8A24A;border-color:#4A0F1E}
footer{background:#4A0F1E;color:#EFD9C6;border-top:3px double #C8A24A}
footer h3{color:#C8A24A}
footer a{color:#EFD9C6}
.fab{background:#C8A24A;color:#4A0F1E;border:0}
.citem{background:#fff;border:1px solid #EBD8C2;border-radius:14px;box-shadow:none}
.tot{background:#4A0F1E;border-radius:14px;border:2px solid #C8A24A}
.tot .row.big{color:#C8A24A}
@media(max-width:760px){.nav{background:#4A0F1E;border:1px solid #C8A24A}.nav a{color:#F3E3D2}.burger{background:#3A0B17;border:1px solid #C8A24A}.burger span{background:#C8A24A}}
"""

if __name__ == '__main__':
    make(FAP, FAP_CSS, '/workspace/rimzo/fapreca-site', 'fapreca.surge.sh')
    make(DEOR, DEOR_CSS, '/workspace/rimzo/deor-site', 'deor-gifts.surge.sh')
