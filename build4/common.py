# -*- coding: utf-8 -*-
"""أدوات مشتركة لبناء المتاجر الخمسة (نسخة ٢)"""
import os, json, shutil, sys
sys.path.insert(0, '/workspace/rimzo/build3')
from stores import STORES  # noqa

OUT = '/workspace/rimzo'
V = '5'

LINKS = [('index.html', 'الرئيسية'), ('shop.html', 'المنتجات'), ('offers.html', 'عروض ومناسبات'),
         ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة شائعة'), ('about.html', 'مين إحنا'),
         ('contact.html', 'اتصل بنا')]


def by_id(sid):
    for s in STORES:
        if s['id'] == sid:
            return s
    raise KeyError(sid)


def channel(s):
    return 'واتساب' if s['wa'] else 'إنستجرام'


def price_label(s):
    return 'السعر على واتساب' if s['wa'] else 'السعر على إنستجرام'


def cta_link(s, text=None):
    if s['wa']:
        return 'https://wa.me/' + s['wa'] + (('?text=' + text) if text else '')
    return s['ig']


def wa_or_ig(s):
    return 'اطلب على ' + channel(s)


def words(text, start=120, step=90):
    """كلمات الهيرو تطلع واحدة ورا التانية"""
    out = []
    d = start
    for w in text.split():
        out.append(f'<span class="w"><i style="--d:{d}ms">{w}</i></span>')
        d += step
    return ' '.join(out)


def mq(items):
    inner = ''.join(f'<span>{i}</span>' for i in items)
    return f'<div class="mq-track">{inner}</div>'


def assets(s, css_files):
    """ينسخ الصور والملفات المشتركة للمتجر ويرجّع المسار"""
    s.setdefault('catimgs', [f'c{i+1}.jpg' for i in range(4)])
    s.setdefault('alts', [f'alt{i+1}.jpg' for i in range(4)])
    d = os.path.join(OUT, s['dir'])
    if os.path.isdir(d):
        shutil.rmtree(d)
    os.makedirs(os.path.join(d, 'img'), exist_ok=True)

    def cp(src, dst):
        shutil.copyfile(src, os.path.join(d, 'img', dst))

    cat, pid = s['imgs']['hero']
    cp(f"{OUT}/pool/{cat}/{pid}.jpg", 'hero.jpg')
    cat, pid = s['imgs']['banner']
    cp(f"{OUT}/pool/{cat}/{pid}.jpg", 'banner.jpg')
    for i, (c, p) in enumerate(s['imgs']['cats']):
        cp(f"{OUT}/pool/{c}/{p}.jpg", f'c{i+1}.jpg')
    for i, (c, p) in enumerate(s['imgs']['p']):
        cp(f"{OUT}/pool/{c}/{p}.jpg", f'p{i+1}.jpg')
    for i, (c, p) in enumerate(s['imgs']['alt']):
        cp(f"{OUT}/pool/{c}/{p}.jpg", f'alt{i+1}.jpg')
    shutil.copyfile('/workspace/rimzo/build3/app_tpl.js', os.path.join(d, 'app.js'))
    shutil.copyfile('/workspace/rimzo/build4/anim.js', os.path.join(d, 'anim.js'))
    shutil.copyfile('/workspace/rimzo/build4/base.css', os.path.join(d, 'base.css'))
    shutil.copyfile('/workspace/rimzo/build4/parts.css', os.path.join(d, 'parts.css'))
    for name, css in css_files.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(css)
    open(os.path.join(d, 'data.js'), 'w', encoding='utf-8').write(data_js(s))
    return d


def data_js(s):
    prods = [{'id': p['id'], 'name': p['name'], 'cat': p['cat'], 'catLabel': p['catLabel'], 'blurb': p['blurb'],
              'contents': p['contents'], 'img': f"img/{p['img']}.jpg", 'price': None, 'priceLabel': price_label(s)}
             for p in s['products']]
    store = {'name': s['name'], 'nameAr': s['nameAr'], 'phone': s['phone'], 'wa': s['wa'], 'ig': s['ig'],
             'city': s['city'], 'cartKey': s['id'] + '_cart_v2', 'orderNote': s['orderNote'],
             'cats': [{'id': c['id'], 'label': c['label']} for c in s['cats']], 'cta': 'التفاصيل'}
    return 'window.STORE = ' + json.dumps(store, ensure_ascii=False) + ';\nwindow.PRODUCTS = ' + json.dumps(prods, ensure_ascii=False) + ';\n'


def head(s, title, desc, fonts, accent='#111111', body_class='', extra_head=''):
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="{accent}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family={fonts}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="base.css?v={V}">
<link rel="stylesheet" href="parts.css?v={V}">
<link rel="stylesheet" href="style.css?v={V}">
{extra_head}
</head>
<body class="{body_class}">'''


def scripts(extra=''):
    return f'''<script src="data.js?v={V}"></script>
<script src="app.js?v={V}"></script>
<script src="anim.js?v={V}"></script>
{extra}
</body></html>'''


def crumb(parts, sep='—'):
    bits = []
    for i, (href, label) in enumerate(parts):
        if href:
            bits.append(f'<a href="{href}">{label}</a>')
        else:
            bits.append(f'<span>{label}</span>')
    return f'<nav class="crumb">' + f' <i>{sep}</i> '.join(bits) + '</nav>'


def product_card(s, p, i=0, cls=''):
    """كارت منتج: صورتين (تبديل عند الهوفر) + زرار سريع"""
    return f'''<a class="pcard {cls}" href="product-{p['id']}.html" data-anim="up">
  <div class="pimg"><img src="img/{p['img']}.jpg" alt="{p['name']}" loading="lazy">
    <img class="alt" src="img/{s['alts'][i % 4]}" alt="" loading="lazy"></div>
  <div class="pbody"><span class="pcat">{p['catLabel']}</span><h3>{p['name']}</h3>
    <span class="pprice">{price_label(s)}</span></div>
  <button class="quick" type="button" data-add="{p['id']}">ضيفه للسلة +</button>
</a>'''


def faq_block(s, items):
    return ''.join(f'<details class="faq"><summary><span>{q}</span><span class="pm">+</span></summary>'
                   f'<div class="ans"><p>{a}</p></div></details>' for q, a in items)
