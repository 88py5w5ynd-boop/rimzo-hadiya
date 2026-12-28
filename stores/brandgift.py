#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""براند جيفت — هوية «استوديو» داكنة: أسود بنفسجي + لايم، خط Reem Kufi."""
import json, os, sys
sys.path.insert(0, '/workspace/rimzo')
import gen

d = json.load(open('/tmp/bg.json'))
P = []
for p in d['P']:
    p = dict(p)
    p['art'] = p['art'].replace('<svg ', '<svg class="p-art" ', 1)
    p.setdefault('priceLabel', None)
    P.append(p)

S = {
    'name': 'Brand_Gift', 'nameAr': 'براند جيفت', 'mark': 'B',
    'sub': 'هدايا مخصّصة',
    'tagline': 'هدايا مخصّصة — مدينة السادات',
    'phone': '01550403796', 'phoneLink': '+201550403796', 'wa': '201550403796',
    'ig': 'https://www.instagram.com/brandgift2025/',
    'city': 'مدينة السادات — المنوفية',
    'cartKey': 'brandgift_cart_v2',
    'theme': '#14101C',
    'fonts': 'https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;600;700&family=Almarai:wght@400;700;800&display=swap',
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الهدايا'), ('offers.html', 'الباكدجات'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'الاستوديو'), ('contact.html', 'اتصل بنا')],
    'kicker': 'تخصيص بالاسم — تصميم وطباعة',
    'h1': 'هدية معمولة <em>على مقاسك</em>',
    'heroP': 'استيك تخرج وتيشيرتات وهدايا عرايس وبراندنج، كل حاجة بتتصمم بالاسم والتفاصيل اللي تختارها، والسعر بيتحدد على واتساب.',
    'heroArt': P[0]['art'],
    'heroBadge': 'تصميم + طباعة',
    'sticker2': 'السعر على واتساب',
    'plural': 'الهدايا', 'pluralH1': 'الهدايا المخصّصة', 'one': 'هدية',
    'ticker': ['تخرج', 'عرايس', 'براندنج', 'تخصيص بالاسم'],
    'offersTitle': 'باكدجات ومناسبات', 'offersSub': 'باكدجات التخرج والعرايس، والسعر بيتحدد حسب التصميم والكمية.',
    'offersPageSub': 'الباكدجات والهدايا المخصّصة للمناسبات. السعر بيتحدد حسب التصميم والكمية، وبنبعتلك عرض السعر على واتساب.',
    'bestSub': 'أكتر اللي بيتطلب من الاستوديو.',
    'desc': 'براند جيفت — هدايا مخصّصة وتخرج وعرايس وبراندنج في مدينة السادات.',
    'shopSub': 'كل الهدايا المخصّصة، وكل واحدة بصفحتها وتفاصيلها.',
    'aboutSub': 'براند جيفت — استوديو هدايا مخصّصة في مدينة السادات، المنوفية.',
    'about1': 'بنصمم ونطبع هدايا مخصّصة: استيك تخرج، تيشيرتات، هدايا عرايس، وبراندنج للمشاريع.',
    'about2': 'كل شغل بيتظبط على الطلب: تبعتلنا الفكرة والاسم، وبنبعتلك التصميم وعرض السعر على واتساب قبل التنفيذ.',
    'shipSub': 'التسليم والتوصيل بيتفق عليه على واتساب.',
    'ship1': 'بنظبط التسليم في مدينة السادات، وأي مكان تاني بنتفق عليه على واتساب.',
    'orderNote': 'السعر بيتحدد حسب التصميم والكمية، فبنبعتلك عرض السعر على واتساب قبل التنفيذ.',
    'waText': 'عايز أستفسر عن',
    'faq': [
        ('بتعملوا إيه بالظبط؟', 'هدايا مخصّصة: استيك تخرج، تيشيرتات، باكدجات تخرج، هدايا عرايس، وبراندنج وتغليف.'),
        ('السعر إزاي بيتحدد؟', 'حسب التصميم والكمية ونوع الطباعة، فبنبعتلك عرض سعر على واتساب قبل التنفيذ.'),
        ('بتسلموا فين؟', 'التسليم في مدينة السادات، وأي مكان تاني بنتفق عليه على واتساب.'),
        ('ممكن أعمل تصميم مخصوص؟', 'أيوه، ده أساس الشغل. ابعتلنا الفكرة والاسم على واتساب.'),
    ],
    'cats': d['S']['cats'],
    'products': P,
}
S['featured'] = [P[2], P[3]]

CSS = """

/* ===== براند جيفت: هوية استوديو داكنة ===== */
:root{--cocoa:#14101C;--cream:#F3F1EC;--milk:#FFFFFF;--pink:#6C4CF1;--lime:#C6F24E;--choco:#4B3E7A;}
body{background:var(--cream);font-family:'Almarai',system-ui,sans-serif}
h1,h2,h3,.brand span:last-child,.price{font-family:'Reem Kufi',sans-serif}
.top{background:#14101C;border-bottom:0}
.brand span:last-child,.brand small{color:#fff}
.brand small{color:#C6F24E;opacity:1}
.brand .mark{background:#C6F24E;color:#14101C;border-radius:6px;font-family:'Reem Kufi'}
.nav a{color:#EDEAF6;border-radius:6px;font-weight:700}
.nav a.on{background:#6C4CF1;color:#fff}
.cart{background:transparent;border:2px solid #3A3350;color:#fff}
.cart span[data-cart-count]{background:#C6F24E;color:#14101C}
.ticker{background:#C6F24E;color:#14101C;border:0}
.hero{background:#14101C;color:#fff;padding:40px 0 44px}
.hero h1{color:#fff}
.hero h1 em{font-style:normal;color:#C6F24E}
.hero-txt p{color:#CFC8E2}
.kicker{background:transparent;border:1px solid #4A4166;color:#C6F24E;border-radius:6px;letter-spacing:.5px}
.hero-shot{border:0;border-radius:10px;box-shadow:none;background:#1E1830;padding:0;overflow:hidden}
.hero-shot .boxart{border-radius:10px}
.hero-badge{background:#C6F24E;color:#14101C;border:0;border-radius:6px;font-family:'Reem Kufi'}
.sticker{background:#1E1830;border:1px solid #3A3350;color:#EDEAF6;border-radius:6px}
.btn{border-radius:6px;box-shadow:none;font-family:'Almarai';font-weight:800;border:0}
.btn.primary{background:#6C4CF1;color:#fff}
.btn.lime{background:#C6F24E;color:#14101C}
.btn.ghost{background:transparent;border:1px solid #4A4166;color:#fff}
.btn:hover{transform:translateY(-2px);box-shadow:none;filter:brightness(1.06)}
section{padding:34px 0}
.shead h2{font-size:clamp(22px,4.6vw,32px)}
.shead h2:before{content:"";display:inline-block;width:10px;height:10px;background:#6C4CF1;margin-inline-end:10px;vertical-align:middle}
.shead a{color:#6C4CF1;border-bottom:0}
.card{border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB;background:#fff}
.card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(20,16,28,.12)}
.card .art{aspect-ratio:3/2;border-bottom:0;background:#EDEAF6}
.chip{background:#14101C;color:#C6F24E;border:0;border-radius:4px;font-size:11px}
.card h3{font-size:17px}
.blurb{color:#5B5470;opacity:1}
.price{color:#14101C}
.go{color:#6C4CF1}
.offer{border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB}
.offer .art{aspect-ratio:16/9;background:#EDEAF6}
.tag{background:#6C4CF1;color:#fff;border:0;border-radius:4px}
.step{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB}
.step b{background:#14101C;color:#C6F24E;border:0;border-radius:6px}
.panel{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB}
details{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB}
.fchips .fchip{border:1px solid #D8D2C6;background:#fff;border-radius:6px;font-weight:700}
.fchips .fchip.on{background:#14101C;color:#C6F24E;border-color:#14101C}
footer{background:#14101C;color:#EDEAF6}
footer a{color:#C6F24E}
.fab{background:#6C4CF1;color:#fff;border:0;border-radius:8px}
.pdp-art .boxart{border-radius:10px;overflow:hidden;background:#EDEAF6}
.citem{background:#fff;border:0;border-radius:8px;box-shadow:0 2px 0 #DCD7CB}
.tot{background:#14101C;border-radius:10px}
.tot .row.big{color:#C6F24E}
@media(max-width:760px){.nav{background:#14101C;border:1px solid #3A3350;border-radius:8px}.nav a{color:#EDEAF6}.burger{background:#1E1830;border:1px solid #3A3350}.burger span{background:#fff}}
"""
gen.build(S, '/workspace/rimzo/bg-site')
open('/workspace/rimzo/bg-site/style.css', 'w', encoding='utf-8').write(open('/workspace/rimzo/roz2/style.css', encoding='utf-8').read() + CSS)
