#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""دفعة تانية: ميو + SH + فابريكا + ديور بابا المجال — كل واحد بهوية مختلفة."""
import os, sys
sys.path.insert(0, '/workspace/rimzo')
import gen

BASE = '/workspace/rimzo'
APP = open(f'{BASE}/roz2/app.js', encoding='utf-8').read()
CSSBASE = open(f'{BASE}/roz2/style.css', encoding='utf-8').read()

def svg(bg, inner, vb=240):
    return (f'<svg class="p-art" viewBox="0 0 {vb} {vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
            f'<rect width="{vb}" height="{vb}" fill="{bg}"/>{inner}</svg>')

# ---------- ميو: هدايا مخصّصة (ألبومات، دعوات، ميداليات) ----------
M_ALBUM = svg('#F3ECFA', '<rect x="54" y="64" width="132" height="112" rx="14" fill="#fff" stroke="#3A2B4D" stroke-width="4"/>'
                        '<path d="M54 100h132" stroke="#E4D6F5" stroke-width="6"/>'
                        '<circle cx="86" cy="82" r="9" fill="#C9A7E8"/><circle cx="112" cy="82" r="9" fill="#F0B8CE"/>'
                        '<rect x="74" y="118" width="92" height="10" rx="5" fill="#E4D6F5"/>'
                        '<rect x="74" y="138" width="64" height="10" rx="5" fill="#F3ECFA"/>')
M_INVITE = svg('#FFF3F7', '<rect x="60" y="70" width="120" height="100" rx="8" fill="#fff" stroke="#3A2B4D" stroke-width="4"/>'
                         '<path d="M60 70l60 48 60-48" fill="none" stroke="#3A2B4D" stroke-width="4"/>'
                         '<circle cx="120" cy="140" r="12" fill="#F0B8CE"/>')
M_KEY = svg('#F3ECFA', '<circle cx="98" cy="98" r="26" fill="none" stroke="#3A2B4D" stroke-width="9"/>'
                      '<path d="M118 118l40 40M144 144l14-14M130 130l12-12" stroke="#3A2B4D" stroke-width="9" stroke-linecap="round"/>'
                      '<circle cx="150" cy="80" r="12" fill="#C9A7E8"/>')
M_BABY = svg('#FFF3F7', '<rect x="62" y="66" width="116" height="112" rx="12" fill="#fff" stroke="#3A2B4D" stroke-width="4"/>'
                        '<circle cx="98" cy="104" r="14" fill="#C9A7E8"/><circle cx="142" cy="104" r="14" fill="#C9A7E8"/>'
                        '<path d="M104 134q16 14 32 0" stroke="#3A2B4D" stroke-width="4" fill="none" stroke-linecap="round"/>')
M_FILM = svg('#F3ECFA', '<rect x="66" y="86" width="108" height="68" rx="10" fill="#fff" stroke="#3A2B4D" stroke-width="4"/>'
                        '<circle cx="94" cy="120" r="14" fill="#F0B8CE"/><circle cx="146" cy="120" r="14" fill="#F0B8CE"/>'
                        '<rect x="104" y="70" width="32" height="16" rx="4" fill="#C9A7E8"/>')
M_WRAP = svg('#FFF3F7', '<rect x="64" y="98" width="112" height="72" rx="10" fill="#fff" stroke="#3A2B4D" stroke-width="4"/>'
                        '<rect x="56" y="82" width="128" height="20" rx="6" fill="#F0B8CE"/>'
                        '<path d="M120 82v88" stroke="#C9A7E8" stroke-width="8"/>'
                        '<path d="M120 82c-14-20-34-14-34-2s22 12 34 2z" fill="#C9A7E8"/>'
                        '<path d="M120 82c14-20 34-14 34-2s-22 12-34 2z" fill="#C9A7E8"/>')

MEOW = {
    'name': 'Meow', 'nameAr': 'ميو', 'mark': '🐱', 'sub': 'هدايا مخصّصة',
    'tagline': 'هدايا مخصّصة — شحن لكل مصر',
    'phone': '', 'phoneLink': '', 'wa': '',
    'ig': 'https://www.instagram.com/meoowmm/',
    'city': 'شحن لكل مصر',
    'cartKey': 'meow_cart_v1', 'theme': '#3A2B4D',
    'fonts': 'https://fonts.googleapis.com/css2?family=Kufam:wght@600;700;800&family=Rubik:wght@400;500;700&display=swap',
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الهدايا'), ('offers.html', 'الأفكار'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'عن ميو'), ('contact.html', 'اطلب')],
    'kicker': 'هدايا بتتصنع مخصوص ليك',
    'h1': 'ذكرياتك <em>مغلّفة بحب</em>',
    'heroP': 'ألبومات صور ودعوات وميداليات وكتب بيبي، كل حاجة بتتصمم على حسب مناسبتك، والشحن لكل مصر.',
    'heroArt': M_ALBUM, 'heroBadge': 'شحن لكل مصر',
    'sticker2': 'تصميم مخصوص',
    'plural': 'الهدايا', 'pluralH1': 'هدايا ميو', 'one': 'هدية',
    'ticker': ['ألبوم صور', 'دعوات', 'ميدالية مفاتيح', 'كتاب بيبي'],
    'offersTitle': 'أفكار للمناسبات', 'offersSub': 'أفكار بتتظبط على حسب المناسبة، والسعر على إنستجرام.',
    'offersPageSub': 'أفكار هدايا للمناسبات: ألبومات ودعوات وميداليات. ابعتلنا المناسبة على إنستجرام وبنظبطها معاك.',
    'bestSub': 'أكتر الحاجات اللي بتتطلب.',
    'desc': 'ميو — هدايا مخصّصة: ألبومات صور ودعوات وميداليات وكتب بيبي، شحن لكل مصر.',
    'shopSub': 'كل هدايا ميو، وكل واحدة بصفحتها.',
    'aboutSub': 'ميو — هدايا مخصّصة بتتحفظ فيها الذكريات، وشحن لكل مصر.',
    'about1': 'بنعمل هدايا مخصّصة: ألبومات صور، دعوات، ميداليات مفاتيح، وكتب بيبي. كل حاجة بتتصمم على حسب المناسبة.',
    'about2': 'الطلب بيتم على إنستجرام: تبعتلنا الفكرة، وبنأكد معاك التفاصيل والسعر والشحن.',
    'shipSub': 'الشحن لكل مصر، والتفاصيل بتتأكد على إنستجرام.',
    'ship1': 'بنشحن لكل محافظات مصر، وسعر الشحن بيتحدد حسب المحافظة.',
    'orderNote': 'السعر بيتحدد حسب التصميم، فبنأكده معاك على إنستجرام قبل التنفيذ.',
    'faq': [
        ('بتشحنوا فين؟', 'بنشحن لكل محافظات مصر، وسعر الشحن بيتحدد حسب المحافظة.'),
        ('إزاي أطلب؟', 'اختار الهدية من الموقع، ضيفها للسلة، وابعتلنا الطلب على إنستجرام.'),
        ('السعر إزاي بيتحدد؟', 'حسب التصميم والكمية، وبنأكده معاك على إنستجرام قبل التنفيذ.'),
        ('بتعملوا حاجات مخصوصة؟', 'أيوه، ده أساس الشغل: ألبومات ودعوات وميداليات بتتصمم على حسب مناسبتك.'),
    ],
    'cats': [{'id': 'album', 'label': 'ألبومات'}, {'id': 'invite', 'label': 'دعوات'},
             {'id': 'key', 'label': 'ميداليات'}, {'id': 'baby', 'label': 'بيبي'}],
    'products': [
        {'id': 'photo-album', 'name': 'ألبوم صور', 'cat': 'album', 'catLabel': 'ألبومات',
         'blurb': 'ألبوم صور بيتطبع ويترتب على حسب الذكرى اللي عايز تحفظها.',
         'contents': ['طباعة الصور', 'ترتيب وتغليف', 'تصميم الغلاف'], 'price': None, 'art': M_ALBUM},
        {'id': 'invitations', 'name': 'دعوات مناسبات', 'cat': 'invite', 'catLabel': 'دعوات',
         'blurb': 'دعوات بتتصمم على شكل المناسبة، بالاسم والتفاصيل اللي تختارها.',
         'contents': ['تصميم الدعوة', 'طباعة', 'تسليم قبل المناسبة'], 'price': None, 'art': M_INVITE},
        {'id': 'album-keychain', 'name': 'ميدالية مفاتيح بألبوم', 'cat': 'key', 'catLabel': 'ميداليات',
         'blurb': 'ميدالية مفاتيح صغيرة فيها صور، هدية خفيفة بتفضل معاه.',
         'contents': ['ميدالية بصور', 'تصميم حسب الطلب', 'تغليف هدية'], 'price': None, 'art': M_KEY},
        {'id': 'baby-book', 'name': 'كتاب بيبي', 'cat': 'baby', 'catLabel': 'بيبي',
         'blurb': 'كتاب بيبي بيتكتب فيه الذكريات الأولى، وبيتقدم هدية للمولود.',
         'contents': ['تصميم الكتاب', 'طباعة', 'تغليف هدية'], 'price': None, 'art': M_BABY},
        {'id': 'film-memories', 'name': 'تغليف ذكريات', 'cat': 'album', 'catLabel': 'ألبومات',
         'blurb': 'تغليف للذكريات والصور بشكل هدية جاهزة تتقدم.',
         'contents': ['تغليف', 'تصميم', 'تنسيق'], 'price': None, 'art': M_FILM},
        {'id': 'gift-wrap', 'name': 'تغليف هدايا', 'cat': 'invite', 'catLabel': 'دعوات',
         'blurb': 'تغليف هدايا بتفاصيل بتختارها، عشان الهدية توصل جاهزة.',
         'contents': ['تغليف', 'بطاقة إهداء', 'تنسيق'], 'price': None, 'art': M_WRAP},
    ],
}
MEOW['featured'] = [MEOW['products'][0], MEOW['products'][2]]

MEOW_CSS = """
/* ===== ميو: باستيل بنفسجي، دايري، خط Kufam ===== */
:root{--cocoa:#3A2B4D;--cream:#FBF6FF;--milk:#FFFFFF;--pink:#F0B8CE;--lime:#C9A7E8;--choco:#6B4E8A;}
body{background:var(--cream);font-family:'Rubik',system-ui,sans-serif}
h1,h2,h3,.brand span:last-child,.price{font-family:'Kufam',sans-serif}
.top{background:#FBF6FF;border-bottom:2px dashed #E4D6F5}
.brand .mark{background:#F0B8CE;color:#3A2B4D;border:0;border-radius:50%}
.nav a{border-radius:999px;font-weight:600}
.nav a.on{background:#C9A7E8;color:#3A2B4D}
.cart{border:2px solid #E4D6F5;border-radius:50%;background:#fff}
.cart span[data-cart-count]{background:#C9A7E8;color:#3A2B4D}
.ticker{background:#C9A7E8;color:#3A2B4D;border:0}
.hero{background:linear-gradient(160deg,#F3ECFA,#FFF3F7);padding:30px 0 26px}
.hero{color:var(--cocoa)}
.hero h1{color:var(--cocoa)}
.hero-txt p{color:#5C4230}
.hero h1 em{color:#8A5FB0}
.hero-shot{border:0;border-radius:50% 50% 26px 26px;box-shadow:0 18px 40px rgba(58,43,77,.12);background:#fff;padding:10px}
.hero-shot .boxart{border-radius:50% 50% 20px 20px}
.kicker{background:#fff;border:2px dashed #E4D6F5;color:#6B4E8A;border-radius:999px}
.sticker{background:#fff;border:2px dashed #E4D6F5;border-radius:999px;color:#6B4E8A}
.btn{border:0;border-radius:999px;font-family:'Rubik';font-weight:700}
.btn.primary{background:#8A5FB0;color:#fff}
.btn.lime{background:#C9A7E8;color:#3A2B4D}
.btn.ghost{background:#fff;color:#3A2B4D;box-shadow:0 0 0 2px #E4D6F5 inset}
.card{border:0;border-radius:24px;box-shadow:0 8px 24px rgba(58,43,77,.08)}
.card .art{aspect-ratio:1/1;background:#F3ECFA}
.chip{background:#F3ECFA;border:0;border-radius:999px;color:#6B4E8A}
.offer{border:0;border-radius:24px;box-shadow:0 8px 24px rgba(58,43,77,.08)}
.offer .art{aspect-ratio:16/9;background:#F3ECFA}
.tag{background:#C9A7E8;color:#3A2B4D;border:0}
.step{background:#fff;border:0;border-radius:20px;box-shadow:0 6px 18px rgba(58,43,77,.07)}
.step b{background:#F0B8CE;color:#3A2B4D;border:0}
.panel,details{background:#fff;border:0;border-radius:20px;box-shadow:0 6px 18px rgba(58,43,77,.07)}
.fchips .fchip{border:2px solid #E4D6F5;background:#fff;border-radius:999px}
.fchips .fchip.on{background:#8A5FB0;color:#fff;border-color:#8A5FB0}
footer{background:#3A2B4D;color:#F3ECFA}
footer a{color:#F0B8CE}
.fab{background:#8A5FB0;color:#fff;border:0}
.citem{background:#fff;border:0;border-radius:18px;box-shadow:0 6px 18px rgba(58,43,77,.07)}
.tot{background:#3A2B4D;border-radius:20px}
"""

# ---------- SH Accessories ----------
S_RING = svg('#121212', '<circle cx="120" cy="112" r="34" fill="none" stroke="#C8A96A" stroke-width="8"/>'
                        '<path d="M120 78l12 16h-24z" fill="#E8E2D2"/>'
                        '<circle cx="120" cy="112" r="10" fill="#C8A96A" opacity=".35"/>')
S_WATCH = svg('#171717', '<circle cx="120" cy="120" r="42" fill="none" stroke="#C8A96A" stroke-width="7"/>'
                         '<path d="M120 120V98M120 120l16 10" stroke="#E8E2D2" stroke-width="4" stroke-linecap="round"/>'
                         '<rect x="106" y="60" width="28" height="18" rx="4" fill="#C8A96A"/>'
                         '<rect x="106" y="162" width="28" height="18" rx="4" fill="#C8A96A"/>')
S_NECK = svg('#121212', '<path d="M78 70c0 46 14 74 42 92 28-18 42-46 42-92" fill="none" stroke="#C8A96A" stroke-width="5"/>'
                        '<circle cx="120" cy="166" r="10" fill="#E8E2D2"/>')
S_GIFT = svg('#171717', '<rect x="66" y="104" width="108" height="66" rx="6" fill="none" stroke="#C8A96A" stroke-width="5"/>'
                        '<path d="M120 104v66M66 128h108" stroke="#C8A96A" stroke-width="5"/>'
                        '<path d="M120 104c-16-22-38-14-38 0s26 12 38 0z" fill="#E8E2D2" opacity=".8"/>'
                        '<path d="M120 104c16-22 38-14 38 0s-26 12-38 0z" fill="#E8E2D2" opacity=".8"/>')
S_ENGRAVE = svg('#121212', '<rect x="70" y="88" width="100" height="66" rx="8" fill="none" stroke="#C8A96A" stroke-width="5"/>'
                          '<path d="M88 122h64M88 136h40" stroke="#E8E2D2" stroke-width="4" stroke-linecap="round"/>'
                          '<path d="M150 74l14 14-40 40-18 4 4-18z" fill="#C8A96A" opacity=".7"/>')

SK = {
    'name': 'SH Accessories', 'nameAr': 'إس إتش أكسسوارز', 'mark': 'SH', 'sub': 'أكسسوارز وهدايا',
    'tagline': 'أكسسوارز وساعات وهدايا بحفر الاسم',
    'phone': '01112122388', 'phoneLink': '+201112122388', 'wa': '201112122388',
    'ig': 'https://www.instagram.com/sk_accessories_21/',
    'city': 'توصيل لباب البيت',
    'cartKey': 'sk_cart_v1', 'theme': '#121212',
    'fonts': 'https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;700&family=Cormorant+Garamond:wght@600;700&display=swap',
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الأكسسوارز'), ('offers.html', 'الباكدجات'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'عننا'), ('contact.html', 'اتصل بنا')],
    'kicker': 'Accessories · Watches · Gifts',
    'h1': 'أكسسوار <em>بحفر اسمك</em>',
    'heroP': 'أكسسوارز وساعات وهدايا، مع حفر الاسم على القطعة، وتوصيل سريع لباب البيت.',
    'heroArt': S_WATCH, 'heroBadge': 'حفر الاسم',
    'sticker2': 'توصيل سريع',
    'plural': 'الأكسسوارز', 'pluralH1': 'الأكسسوارز والهدايا', 'one': 'قطعة',
    'ticker': ['حفر الاسم', 'ساعات', 'أكسسوارز', 'توصيل سريع'],
    'offersTitle': 'باكدجات وهدايا', 'offersSub': 'باكدجات هدايا وأطقم، والسعر بيتأكد على واتساب.',
    'offersPageSub': 'باكدجات وأطقم هدايا جاهزة. السعر بيتحدد حسب القطعة والحفر، وبنأكده على واتساب.',
    'bestSub': 'أكتر القطع اللي بتتطلب.',
    'desc': 'إس إتش أكسسوارز — أكسسوارز وساعات وهدايا مع حفر الاسم وتوصيل لباب البيت.',
    'shopSub': 'كل القطع، وكل واحدة بصفحتها وتفاصيلها.',
    'aboutSub': 'إس إتش أكسسوارز — أكسسوارز وساعات وهدايا مع حفر الاسم.',
    'about1': 'بنقدّم أكسسوارز وساعات وهدايا، وبنحفر الاسم على القطعة حسب الطلب.',
    'about2': 'اختار القطعة، ابعت الطلب على واتساب، وبنأكد معاك الحفر والتوصيل.',
    'shipSub': 'توصيل سريع لباب البيت، والتفاصيل على واتساب.',
    'ship1': 'بنوصّل لباب البيت، وسعر التوصيل بيتأكد معاك على واتساب.',
    'orderNote': 'السعر بيتحدد حسب القطعة والحفر، وبنأكده على واتساب قبل التجهيز.',
    'faq': [
        ('بتعملوا حفر بالاسم؟', 'أيوه، بنحفر الاسم على القطعة حسب الطلب.'),
        ('التوصيل إزاي؟', 'توصيل سريع لباب البيت، والتفاصيل والسعر على واتساب.'),
        ('السعر إزاي بيتحدد؟', 'حسب القطعة والحفر، وبنأكده معاك على واتساب.'),
        ('أقدر أشوف القطعة قبل ما أطلب؟', 'ابعتلنا على واتساب وبنبعتلك صور وتفاصيل القطعة.'),
    ],
    'cats': [{'id': 'rings', 'label': 'خواتم'}, {'id': 'watches', 'label': 'ساعات'},
             {'id': 'neck', 'label': 'سلاسل'}, {'id': 'gift', 'label': 'هدايا'}],
    'products': [
        {'id': 'engraved-ring', 'name': 'خاتم بحفر الاسم', 'cat': 'rings', 'catLabel': 'خواتم',
         'blurb': 'خاتم ستانلس بيتحفر عليه الاسم أو الحرف اللي تختاره.',
         'contents': ['خاتم ستانلس', 'حفر الاسم', 'علبة هدية'], 'price': None, 'art': S_RING},
        {'id': 'watch', 'name': 'ساعة هدية', 'cat': 'watches', 'catLabel': 'ساعات',
         'blurb': 'ساعة بتتقدم هدية، وممكن تتحفر بالاسم.',
         'contents': ['ساعة', 'حفر الاسم اختياري', 'علبة هدية'], 'price': None, 'art': S_WATCH},
        {'id': 'necklace', 'name': 'سلسلة بحرف', 'cat': 'neck', 'catLabel': 'سلاسل',
         'blurb': 'سلسلة بحرف أو اسم، هدية بسيطة وبتفضل معاه.',
         'contents': ['سلسلة', 'حرف أو اسم', 'علبة هدية'], 'price': None, 'art': S_NECK},
        {'id': 'gift-set', 'name': 'باكدج هدية', 'cat': 'gift', 'catLabel': 'هدايا',
         'blurb': 'باكدج فيه أكسسوار وهدية صغيرة، جاهز يتقدم.',
         'contents': ['أكسسوار', 'علبة هدية', 'تنسيق'], 'price': None, 'art': S_GIFT},
        {'id': 'engraving', 'name': 'حفر على قطعتك', 'cat': 'gift', 'catLabel': 'هدايا',
         'blurb': 'لو عندك قطعة وعايز تحفر عليها اسم، بنعملها.',
         'contents': ['حفر بالاسم', 'تنفيذ سريع', 'تسليم'], 'price': None, 'art': S_ENGRAVE},
        {'id': 'couple-rings', 'name': 'طقم خواتم', 'cat': 'rings', 'catLabel': 'خواتم',
         'blurb': 'طقم خاتمين، بيتحفر عليهم الأسماء أو التاريخ.',
         'contents': ['خاتمين', 'حفر الأسماء', 'علبة هدية'], 'price': None, 'art': S_RING},
    ],
}
SK['featured'] = [SK['products'][1], SK['products'][3]]

SK_CSS = """
/* ===== SH: أسود وذهبي، خط Noto Kufi، حواف حادة ===== */
:root{--cocoa:#121212;--cream:#F6F4EF;--milk:#FFFFFF;--pink:#C8A96A;--lime:#E8E2D2;--choco:#8A7444;}
body{background:var(--cream);font-family:'Noto Kufi Arabic',system-ui,sans-serif;line-height:1.8}
h1,h2,h3,.brand span:last-child,.price{font-family:'Noto Kufi Arabic',sans-serif;letter-spacing:-.2px}
.top{background:#121212;border-bottom:1px solid #2A2A2A}
.brand span:last-child{color:#F6F4EF;font-size:16px}
.brand small{color:#C8A96A;opacity:1;letter-spacing:1px;font-size:10px}
.brand .mark{background:transparent;color:#C8A96A;border:1px solid #C8A96A;border-radius:0;font-family:'Cormorant Garamond',serif;letter-spacing:1px}
.nav a{color:#E6E1D6;border-radius:0;font-size:14px;font-weight:600;letter-spacing:.2px}
.nav a.on{background:transparent;color:#C8A96A;border-bottom:1px solid #C8A96A}
.cart{background:transparent;border:1px solid #3A3A3A;border-radius:0;color:#F6F4EF}
.cart span[data-cart-count]{background:#C8A96A;color:#121212}
.ticker{background:#121212;color:#C8A96A;border-top:1px solid #2A2A2A;border-bottom:1px solid #2A2A2A;letter-spacing:1px;font-size:12px}
.hero{background:#121212;color:#F6F4EF;padding:44px 0 44px}
.hero h1{color:#F6F4EF;font-weight:600;letter-spacing:-.5px}
.hero h1 em{font-style:normal;color:#C8A96A}
.hero-txt p{color:#CFC9BD}
.kicker{background:transparent;border:1px solid #3A3A3A;color:#C8A96A;border-radius:0;letter-spacing:2px;font-size:11px}
.hero-shot{border:0;border-radius:0;box-shadow:none;background:#171717;padding:0}
.hero-shot .boxart{border-radius:0}
.hero-badge{background:#C8A96A;color:#121212;border:0;border-radius:0;letter-spacing:1px;font-size:11px}
.sticker{background:transparent;border:1px solid #3A3A3A;color:#E6E1D6;border-radius:0;font-size:12px;letter-spacing:1px}
.sticker:nth-child(2){background:#E8E2D2;color:#121212}
.sticker:nth-child(3){background:#C8A96A;color:#121212}
.btn{border-radius:0;font-family:'Noto Kufi Arabic';font-weight:700;letter-spacing:.5px;box-shadow:none}
.btn.primary{background:#C8A96A;color:#121212}
.btn.lime{background:#F6F4EF;color:#121212}
.btn.ghost{background:transparent;border:1px solid #C8A96A;color:#F6F4EF}
.btn:hover{transform:none;box-shadow:none;filter:brightness(.95)}
section{padding:36px 0}
.shead h2{font-size:clamp(21px,4.4vw,30px);font-weight:600}
.shead h2:after{content:"";display:block;width:32px;height:1px;background:#C8A96A;margin-top:10px}
.shead a{color:#121212;border-bottom:1px solid #C8A96A}
.card{border:1px solid #E3DED2;border-radius:0;box-shadow:none;background:#fff}
.card:hover{transform:none;box-shadow:0 16px 32px rgba(18,18,18,.10)}
.card .art{aspect-ratio:4/5;background:#171717}
.chip{background:transparent;border:1px solid #D9D3C6;border-radius:0;color:#6B6355;font-size:10.5px;letter-spacing:1px}
.card h3{font-size:16px;font-weight:600}
.blurb{color:#6B6355;opacity:1;font-size:13px}
.price{color:#121212}
.go{color:#8A7444}
.offer{border:1px solid #E3DED2;border-radius:0;box-shadow:none}
.offer .art{aspect-ratio:16/9;background:#171717}
.tag{background:#121212;color:#C8A96A;border:0;border-radius:0;letter-spacing:1px;font-size:10.5px}
.step{background:#fff;border:1px solid #E3DED2;border-radius:0;box-shadow:none}
.step b{background:#121212;color:#C8A96A;border:0;border-radius:0}
.panel,details{background:#fff;border:1px solid #E3DED2;border-radius:0;box-shadow:none}
.fchips .fchip{border:1px solid #D9D3C6;background:#fff;border-radius:0;letter-spacing:1px;font-size:12px}
.fchips .fchip.on{background:#121212;color:#C8A96A;border-color:#121212}
footer{background:#121212;color:#E6E1D6}
footer h3{color:#C8A96A;font-weight:600}
footer a{color:#E6E1D6}
.fbot{border-top:1px solid #2A2A2A;color:#A39C8E}
.fab{background:#C8A96A;color:#121212;border:0;border-radius:0;letter-spacing:.5px}
.citem{background:#fff;border:1px solid #E3DED2;border-radius:0;box-shadow:none}
.citem .thumb{border:0;border-radius:0;background:#171717}
.tot{background:#121212;border-radius:0;color:#F6F4EF}
.tot .row.big{color:#C8A96A}
.pdp-art .boxart{border-radius:0;background:#171717}
@media(max-width:760px){.nav{background:#121212;border:1px solid #2A2A2A;border-radius:0}.nav a{color:#E6E1D6}.burger{background:transparent;border:1px solid #3A3A3A;border-radius:0}.burger span{background:#C8A96A}}
"""

def make(S, css, folder, domain):
    gen.build(S, folder)
    open(f'{folder}/style.css', 'w', encoding='utf-8').write(CSSBASE + css)
    open(f'{folder}/app.js', 'w', encoding='utf-8').write(APP)
    os.makedirs(f'{folder}/img', exist_ok=True)
    print('built', folder, domain)

if __name__ == '__main__':
    which = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if which in ('all', 'meow'):
        make(MEOW, MEOW_CSS, f'{BASE}/meow-site', 'meoowmm.surge.sh')
    if which in ('all', 'sk'):
        make(SK, SK_CSS, f'{BASE}/sk-site', 'sh-accessories.surge.sh')
