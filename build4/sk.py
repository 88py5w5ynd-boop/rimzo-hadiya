# -*- coding: utf-8 -*-
"""إس إتش — ستايل فخم minimal: مساحات بيضا كبيرة، خطوط رفيعة، صور كبيرة، سايدبار تنقل، صفحة منتج بعمود واحد"""
import os
from common import (head, scripts, crumb, product_card, faq_block, words, mq, assets,
                    price_label, channel, cta_link, LINKS, V, by_id)

FONTS = 'Reem+Kufi:wght@400;500;600;700&family=Almarai:wght@300;400;700;800'
ACCENT = '#A8894F'

CSS = r"""
:root{--bg:#FFFFFF;--soft:#F7F5F0;--ink:#14140F;--muted:#8A867C;--gold:#A8894F;--line:#E8E4DC;--sb:250px}
body{--cardbg:#fff;--soft2:var(--soft);--fd:'Reem Kufi';--acc:var(--ink);--accon:#fff;--accink:var(--gold);--cr:0px;--pill:0px;
  background:var(--bg);color:var(--ink);font-family:'Almarai',system-ui,sans-serif;font-weight:300;font-size:15px;line-height:1.9}
h1,h2,h3,h4{font-family:'Reem Kufi',system-ui,sans-serif;font-weight:500;line-height:1.45;letter-spacing:.2px}
.wrap{width:min(1080px,100% - 44px);margin-inline:auto}
.small{font-size:12px;color:var(--muted);letter-spacing:.3px}
.kick{font-size:10.5px;letter-spacing:3.4px;text-transform:uppercase;color:var(--gold)}
/* sidebar nav */
.side{position:fixed;inset-block:0;inset-inline-start:0;width:var(--sb);border-inline-end:1px solid var(--line);background:#fff;z-index:130;display:flex;flex-direction:column;padding:28px 26px;transition:transform .5s cubic-bezier(.22,.61,.36,1)}
.side .brand{display:grid;gap:6px;margin-bottom:36px}
.side .brand b{font-family:'Reem Kufi';font-size:19px;font-weight:600;letter-spacing:.5px}
.side .brand small{font-size:10px;letter-spacing:2.6px;color:var(--muted);text-transform:uppercase}
.side .brand .dot{width:26px;height:1px;background:var(--gold);margin-bottom:10px}
.side nav{display:grid;gap:2px}
.side nav a{font-size:13px;padding:9px 0;color:var(--muted);border-bottom:1px solid transparent;transition:.3s;position:relative}
.side nav a:hover,.side nav a.on{color:var(--ink)}
.side nav a.on::before{content:"";position:absolute;inset-inline-end:-26px;top:50%;width:14px;height:1px;background:var(--gold)}
.side .side-cats{margin-top:26px;display:grid;gap:6px}
.side .side-cats span{font-size:10px;letter-spacing:2px;color:var(--muted)}
.side .side-cats a{font-size:12.5px;color:var(--ink)}
.side .side-foot{margin-top:auto;display:grid;gap:8px}
.side .side-foot a{font-size:12px;border-bottom:1px solid var(--line);padding-bottom:2px;justify-self:start}
.main{margin-inline-start:var(--sb)}
.mobilebar{display:none}
/* drawer for mobile */
.scrim{position:fixed;inset:0;background:rgba(20,20,15,.4);opacity:0;visibility:hidden;transition:.3s;z-index:180}
.scrim.show{opacity:1;visibility:visible}
.drawer{position:fixed;top:0;inset-inline-end:0;height:100%;width:min(320px,84vw);background:#fff;z-index:190;padding:22px;display:flex;flex-direction:column;transform:translateX(-102%);transition:transform .5s cubic-bezier(.22,.61,.36,1);visibility:hidden}
.drawer.open{transform:none;visibility:visible}
.drawer a{display:block;padding:12px 0;border-bottom:1px solid var(--line);font-size:14px}
/* hero */
.hero{position:relative;height:clamp(480px,88vh,780px);overflow:hidden;background:#111}
.hero .hero-img{position:absolute;inset:0}
.hero::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(12,12,10,.55),rgba(12,12,10,.72))}
.hero .hero-img img{width:100%;height:100%;object-fit:cover;opacity:.62}
.hero-in{position:relative;z-index:2;height:100%;display:grid;place-content:center;text-align:center;padding:0 24px}
.hero h1{color:#fff;font-size:clamp(30px,5.6vw,60px);line-height:1.3;letter-spacing:1px;font-weight:400;max-width:22ch}
.hero h1 em{font-style:normal;color:#E4D2AE}
.hero .kick{color:#E4D2AE;display:block;margin-bottom:18px}
.hero p{color:rgba(255,255,255,.78);max-width:52ch;margin:18px auto 0;font-size:14px}
.hero-rule{width:1px;height:64px;background:rgba(255,255,255,.4);margin:26px auto 0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 26px;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;border:1px solid var(--ink);transition:.3s;font-family:'Almarai';font-weight:700}
.btn.dark{background:var(--ink);color:#fff}
.btn.dark:hover{background:var(--gold);border-color:var(--gold);color:#fff}
.btn.ghost{background:none;color:var(--ink)}
.btn.ghost:hover{background:var(--ink);color:#fff}
.btn.light{border-color:rgba(255,255,255,.6);color:#fff}
.btn.light:hover{background:#fff;color:var(--ink)}
.hero-cta{display:flex;gap:12px;justify-content:center;margin-top:28px;flex-wrap:wrap}
/* statement */
.statement{padding:clamp(50px,9vw,110px) 0;text-align:center}
.statement .rule{width:60px;height:1px;background:var(--gold);margin:0 auto 26px}
.statement p{font-family:'Reem Kufi';font-size:clamp(18px,2.8vw,30px);line-height:1.7;font-weight:400;max-width:30ch;margin-inline:auto}
/* section */
.sec{padding:clamp(40px,7vw,88px) 0}
.sec-head{display:flex;justify-content:space-between;align-items:baseline;gap:20px;margin-bottom:34px;border-bottom:1px solid var(--line);padding-bottom:16px}
.sec-head h2{font-size:clamp(18px,2.6vw,26px);font-weight:500;letter-spacing:.6px}
.sec-head a{font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted)}
.sec-head a:hover{color:var(--gold)}
/* product grid luxe */
.pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:clamp(20px,4vw,54px)}
.pcard{background:none;border:0;border-radius:0}
.pcard .pimg{aspect-ratio:4/5;background:var(--soft)}
.pcard .pimg img{width:100%;height:100%;object-fit:cover;transition:opacity .9s ease,transform 1.4s cubic-bezier(.22,.61,.36,1)}
.pcard:hover .pimg img{transform:scale(1.03)}
.pcard .pbody{padding:16px 0 0;display:grid;gap:3px;text-align:center}
.pcard .pcat{font-size:9.5px;letter-spacing:2.6px;text-transform:uppercase;color:var(--gold);justify-self:center}
.pcard h3{font-size:15px;font-weight:500;letter-spacing:.4px}
.pcard .pprice{font-size:11.5px;color:var(--muted)}
.pcard .quick{position:absolute;inset-inline:0;bottom:64px;margin-inline:auto;width:max-content;background:#fff;border:1px solid var(--ink);padding:10px 18px;font-size:10.5px;letter-spacing:1.6px;text-transform:uppercase}
/* banner */
.banner{position:relative;height:clamp(320px,54vh,520px);overflow:hidden;background:#111}
.banner img{width:100%;height:100%;object-fit:cover;opacity:.75}
.banner .cap{position:absolute;inset:0;display:grid;place-content:center;text-align:center;color:#fff;padding:20px}
.banner .cap p{font-family:'Reem Kufi';font-size:clamp(18px,3vw,30px);max-width:26ch;margin-inline:auto}
/* categories list */
.catlist{display:grid;gap:0;border-top:1px solid var(--line)}
.catrow{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:18px;padding:22px 0;border-bottom:1px solid var(--line);transition:.3s}
.catrow:hover{padding-inline-start:10px}
.catrow .n{font-size:11px;color:var(--gold);letter-spacing:1.6px}
.catrow b{font-family:'Reem Kufi';font-size:clamp(17px,2.4vw,22px);font-weight:500}
.catrow small{display:block;font-size:11.5px;color:var(--muted)}
.catrow .go{font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:var(--muted)}
/* counts */
.counts{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center;padding:clamp(30px,5vw,50px) 0;border-block:1px solid var(--line)}
.count b{display:block;font-family:'Reem Kufi';font-size:clamp(24px,3.4vw,38px);font-weight:400;color:var(--gold)}
.count span{font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:var(--muted)}
/* footer */
.foot{border-top:1px solid var(--line);padding:clamp(34px,5vw,60px) 0 24px;margin-top:20px}
.foot-in{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:28px}
.foot h4{font-size:10.5px;letter-spacing:2.6px;text-transform:uppercase;color:var(--muted);margin-bottom:12px}
.foot a{display:block;padding:5px 0;font-size:12.5px;color:var(--ink)}
.foot a:hover{color:var(--gold)}
.foot .big{font-family:'Reem Kufi';font-size:clamp(22px,3.4vw,34px);letter-spacing:2px}
.foot-bot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:28px;padding-top:14px;border-top:1px solid var(--line);font-size:10.5px;letter-spacing:1.4px;color:var(--muted);text-transform:uppercase}
/* pages */
.crumb{font-size:10.5px;letter-spacing:1.6px;text-transform:uppercase;color:var(--muted);padding:24px 0 0}
.crumb a{color:var(--ink)}
.crumb i{font-style:normal;margin:0 8px;opacity:.5}
.page-h{padding:20px 0 6px}
.page-h h1{font-size:clamp(24px,4vw,40px);font-weight:400;letter-spacing:1px}
.page-h p{color:var(--muted);margin-top:10px;max-width:56ch}
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4vw,50px)}
.prose p{color:var(--muted);margin-bottom:14px}
.prose h2{font-size:clamp(17px,2.2vw,22px);margin:24px 0 10px;font-weight:500}
.prose li{padding:10px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.filters{display:flex;gap:10px;flex-wrap:wrap;padding:12px 0 20px;border-bottom:1px solid var(--line)}
.filters button{padding:8px 0;margin-inline-end:18px;border:0;border-bottom:1px solid transparent;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted);transition:.25s}
.filters button.on,.filters button:hover{color:var(--ink);border-color:var(--gold)}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:clamp(20px,4vw,54px)}
/* pdp single column */
.pdp-single{padding-top:10px}
.pdp-single .main{border:0;background:var(--soft);aspect-ratio:4/4.4;overflow:hidden}
.pdp-single .main img{width:100%;height:100%;object-fit:cover}
.pdp-single .thumbs{display:flex;gap:10px;margin-top:10px}
.pdp-single .thumbs img{width:78px;height:78px;object-fit:cover;cursor:pointer;opacity:.5;border:1px solid transparent;transition:.3s}
.pdp-single .thumbs img.on,.pdp-single .thumbs img:hover{opacity:1;border-color:var(--gold)}
.pdp-body{max-width:620px;margin:clamp(26px,5vw,54px) auto 0;text-align:center}
.pdp-body h1{font-size:clamp(24px,3.6vw,36px);font-weight:400;letter-spacing:1px}
.pdp-body .blurb{color:var(--muted);margin-top:12px}
.pdp-price{font-family:'Reem Kufi';font-size:19px;color:var(--gold);margin:22px 0;padding-block:16px;border-block:1px solid var(--line)}
.pdp-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.contents{margin-top:30px;text-align:start}
.contents h2{font-size:10.5px;letter-spacing:2.4px;text-transform:uppercase;color:var(--muted);margin-bottom:10px}
.contents li{padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.panel{border:1px solid var(--line);padding:22px}
.panel h3{font-size:15px;margin-bottom:10px;font-weight:500}
.buybar{background:#fff;border-top:1px solid var(--line);padding:12px 0}
.buybar .wrap{display:flex;justify-content:space-between;align-items:center;gap:14px}
.buybar b{font-family:'Reem Kufi';font-size:13px;letter-spacing:.6px}
@media(max-width:1000px){
  .side{display:none}
  .main{margin-inline-start:0}
  .mobilebar{display:flex;position:sticky;top:0;z-index:140;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);align-items:center;justify-content:space-between;padding:14px 18px;transition:padding .3s}
  .mobilebar.is-shrunk{padding:8px 18px}
  .mobilebar .brand b{font-family:'Reem Kufi';font-size:16px;letter-spacing:1px}
  .mobilebar .brand small{display:block;font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase}
  .mobilebar .acts{display:flex;gap:10px;align-items:center}
  .mobilebar .acts a,.mobilebar .acts button{font-size:11px;letter-spacing:1.4px;text-transform:uppercase;border:1px solid var(--line);padding:8px 12px}
  .hero{height:78vh}
}
@media(max-width:620px){
  .wrap{width:calc(100% - 28px)}
  .pgrid,.grid{grid-template-columns:1fr;gap:34px}
  .counts{grid-template-columns:1fr 1fr;gap:26px}
  .two{grid-template-columns:1fr}
  .foot-in{grid-template-columns:1fr}
  .catrow{grid-template-columns:34px 1fr}
  .catrow .go{display:none}
}
"""


def header(s, active):
    side_links = ''.join(f'<a class="{"on" if h == active else ""}" href="{h}">{l}</a>' for h, l in LINKS)
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    dr = ''.join(f'<a href="{h}">{l}</a>' for h, l in LINKS)
    return f'''<aside class="side">
  <a class="brand" href="index.html"><span class="dot"></span><b>{s['nameAr']}</b><small>{s['sub']}</small></a>
  <nav>{side_links}</nav>
  <div class="side-cats"><span>الأقسام</span>{cats}</div>
  <div class="side-foot"><a href="{cta_link(s)}" target="_blank" rel="noopener">{channel(s)}</a><span class="small">{s['city']}</span></div>
</aside>
<div class="mobilebar" id="hdr">
  <a class="brand" href="index.html"><b>{s['nameAr']}</b><small>{s['sub']}</small></a>
  <div class="acts"><a href="cart.html">السلة <b data-cart-count>0</b></a>
    <button id="menu-btn" aria-label="القائمة" aria-expanded="false">☰</button></div>
</div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true">
  <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line)">
    <span style="font-family:'Reem Kufi';letter-spacing:2px">{s['nameAr']}</span>
    <button id="dr-close" aria-label="إغلاق">✕</button></div>
  {dr}
  <a class="btn dark" style="margin-top:18px" href="{cta_link(s)}" target="_blank" rel="noopener">{'اطلب على ' + channel(s)}</a>
</aside>'''


NAVJS = """
(function(){
  var d=document.getElementById('drawer'),s=document.getElementById('scrim'),b=document.getElementById('menu-btn'),x=document.getElementById('dr-close');
  function op(){d.classList.add('open');s.classList.add('show');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function cl(){d.classList.remove('open');s.classList.remove('show');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  if(b){b.addEventListener('click',op);x.addEventListener('click',cl);s.addEventListener('click',cl);document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});}
  var th=document.querySelectorAll('.pdp-single .thumbs img, .gallery .thumbs img');
  th.forEach(function(im){im.addEventListener('click',function(){
    var mm=document.querySelector('.pdp-single .main img, .gallery .main img');
    if(mm){mm.style.opacity=0;setTimeout(function(){mm.src=im.getAttribute('data-src')||im.src;mm.style.opacity=1;},200);}
    th.forEach(function(o){o.classList.remove('on');});im.classList.add('on');});});
})();
"""


def foot(s):
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    contact = (f'<a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">واتساب {s["phone"]}</a><a href="tel:{s["phone"]}">اتصال</a>'
               if s['wa'] else f'<a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام</a>')
    return f'''<footer class="foot"><div class="wrap foot-in">
  <div><div class="big">{s['nameAr']}</div><p class="small" style="margin-top:12px;max-width:34ch">{s['tagline']} — بنجهّز الطلبات وبنأكد السعر على {channel(s)}.</p></div>
  <div><h4>الأقسام</h4>{cats}</div>
  <div><h4>تواصل</h4>{contact}<a href="about.html">مين إحنا</a><a href="contact.html">اتصل بنا</a></div>
</div><div class="wrap foot-bot"><span>© {s['nameAr']}</span><span>الأسعار والتوصيل بيتأكدوا على {channel(s)}</span></div></footer>'''


def shell(s, title, desc, active, body, extra=''):
    return (head(s, title, desc, FONTS, ACCENT, f'page-{active.replace(".html","")}')
            + header(s, active) + '<div class="main"><main>' + body + '</main>' + foot(s) + '</div>'
            + scripts(f'<script>{NAVJS}</script>{extra}'))


def sec_hero(s):
    return f'''<section class="hero">
  <div class="hero-img" data-parallax="0.05"><img src="img/hero.jpg" alt="{s['nameAr']}"></div>
  <div class="hero-in">
    <span class="kick" data-anim="fade">أكسسوارز وساعات — {s['place']}</span>
    <h1 class="words">{words(s['heroLine1'], 140, 100)} <em>{words(s['heroLine2'], 400, 100)}</em></h1>
    <p data-anim="up" style="--d:220ms">{s['heroP']}</p>
    <div class="hero-cta" data-anim="up" style="--d:320ms">
      <a class="btn light" href="shop.html">المنتجات</a>
      <a class="btn dark" href="{cta_link(s)}" target="_blank" rel="noopener">اطلب على {channel(s)}</a>
    </div>
    <div class="hero-rule" data-anim="fade" style="--d:460ms"></div>
  </div>
</section>'''


def sec_statement(s):
    return f'''<section class="statement"><div class="wrap">
  <div class="rule" data-anim="fade"></div>
  <p data-anim="up">{s['heroP']}</p>
  <div class="small" style="margin-top:18px;letter-spacing:2px" data-anim="fade">{s['nameAr']} — {s['place']}</div>
</div></section>'''


def sec_best(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products'][:4]))
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><h2>مختارات</h2><a href="shop.html">كل المنتجات</a></div>
  <div class="pgrid" data-stagger="up" data-step="90">{cards}</div></div></section>'''


def sec_banner(s):
    return f'''<section class="banner"><img src="img/banner.jpg" alt="" data-parallax="0.04">
  <div class="cap"><p data-anim="up">كل قطعة بتتحفر بالاسم — عشان تفضل فاكرها</p></div></section>'''


def sec_cats(s):
    rows = ''.join(f'''<a class="catrow" href="shop.html?cat={c['id']}" data-anim="up" style="--d:{i*70}ms">
      <span class="n">0{i+1}</span><span><b>{c['label']}</b><small>{c['sub']}</small></span><span class="go">شوف →</span></a>'''
      for i, c in enumerate(s['cats']))
    return f'''<section class="sec"><div class="wrap">
  <div class="sec-head" data-anim="up"><h2>الأقسام</h2><a href="shop.html">الكل</a></div>
  <div class="catlist">{rows}</div></div></section>'''


def sec_counts(s):
    data = [('6', 'منتجات'), ('4', 'أقسام'), ('48', 'ساعة تنفيذ'), ('100', 'حفر بالاسم')]
    cells = ''.join(f'<div class="count" data-anim="fade" style="--d:{i*90}ms"><b data-count="{n}">0</b><span>{l}</span></div>'
                    for i, (n, l) in enumerate(data))
    return f'<section class="sec" style="padding-top:0"><div class="wrap counts">{cells}</div></section>'


def sec_faq(s):
    items = [('الحفر بياخد وقت؟', 'التنفيذ بياخد من يومين لأربع أيام حسب القطعة.'),
             ('بتوصلوا لكل مصر؟', f'أيوه، والتوصيل بيتفق عليه على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب القطعة والحفر، وبيتأكد قبل التنفيذ.')]
    return f'''<section class="sec" style="padding-top:0"><div class="wrap two">
  <div data-anim="up"><h2 style="font-size:clamp(18px,2.6vw,26px);font-weight:500">أسئلة</h2>
    <p class="small" style="margin-top:10px">كلّمنا على {channel(s)} لأي سؤال.</p></div>
  <div data-anim="fade">{faq_block(s, items)}</div></div></section>'''


def page_index(s):
    body = sec_hero(s) + sec_statement(s) + sec_best(s) + sec_banner(s) + sec_cats(s) + sec_counts(s) + sec_faq(s)
    return shell(s, f"{s['nameAr']} — {s['tagline']}", s['heroP'], 'index.html', body)


def page_shop(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'المنتجات')])}
  <div class="page-h" data-anim="up"><h1>المنتجات</h1><p>قطع محدودة، بحفر الاسم عند الطلب.</p></div>
  <div id="filters" class="filters"></div><p id="fcount" class="small" style="padding:12px 0"></p>
  <div class="grid" id="shop-grid"></div></div></section>'''
    return shell(s, f"المنتجات — {s['nameAr']}", 'منتجات إس إتش', 'shop.html', body)


def page_product(s, p):
    gal = [f"{p['img']}.jpg"] + s['alts'][:3]
    thumbs = ''.join(f'<img class="{"on" if i == 0 else ""}" src="img/{g}" data-src="img/{g}" alt="{p["name"]}" loading="lazy">' for i, g in enumerate(gal))
    rel = [x for x in s['products'] if x['id'] != p['id']][:2]
    cards = ''.join(product_card(s, x, i) for i, x in enumerate(rel))
    contents = ''.join(f'<li>{c}</li>' for c in p['contents'])
    body = f'''<section class="sec pdp-single" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('shop.html', 'المنتجات'), (None, p['name'])])}
  <div class="main" data-anim="fade"><img src="img/{gal[0]}" alt="{p['name']}"></div>
  <div class="thumbs">{thumbs}</div>
  <div class="pdp-body" data-stagger="up" data-buy-anchor>
    <span class="kick">{p['catLabel']}</span>
    <h1 style="margin-top:12px">{p['name']}</h1>
    <p class="blurb">{p['blurb']}</p>
    <div class="pdp-price">{price_label(s)}</div>
    <div class="pdp-acts"><button class="btn dark" data-add="{p['id']}">ضيفه للسلة</button>
      <a class="btn ghost" href="{cta_link(s, 'عايز أطلب ' + p['name'])}" target="_blank" rel="noopener">اطلبه على {channel(s)}</a></div>
    <p class="small" style="margin-top:16px">{s['orderNote']}</p>
    <div class="contents"><h2>التفاصيل</h2><ul>{contents}</ul></div>
  </div></div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head" data-anim="up"><h2>مختارات تانية</h2><a href="shop.html">كل المنتجات</a></div>
  <div class="pgrid" data-stagger="up">{cards}</div></div></section>
<div class="buybar" data-buybar><div class="wrap"><b>{p['name']}</b><button class="btn dark" data-add="{p['id']}">ضيفه للسلة</button></div></div>'''
    return shell(s, f"{p['name']} — {s['nameAr']}", p['blurb'], 'shop.html', body)


def page_cart(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'السلة')])}
  <div class="page-h" data-anim="up"><h1>السلة</h1><p>راجع القطع، وبعدها كمّل بيانات الطلب.</p></div>
  <div class="two"><div id="cart-page"></div>
    <div class="panel"><h3>ملاحظات</h3><p class="small">السعر بيتحدد حسب القطعة والحفر، وبيتأكد على {channel(s)}.</p>
      <div style="margin-top:14px"><a class="btn dark" href="checkout.html" style="width:100%">كمّل الطلب</a></div></div></div>
</div></section>'''
    return shell(s, f"السلة — {s['nameAr']}", 'السلة', 'cart.html', body)


def page_checkout(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('cart.html', 'السلة'), (None, 'إتمام الطلب')])}
  <div class="page-h" data-anim="up"><h1>إتمام الطلب</h1><p>بياناتك بتتبعت مع الطلب على {channel(s)}.</p></div>
  <div id="checkout-page"></div></div></section>'''
    return shell(s, f"إتمام الطلب — {s['nameAr']}", 'إتمام الطلب', 'checkout.html', body)


def page_about(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'مين إحنا')])}
  <div class="page-h" data-anim="up"><h1>{s['nameAr']}</h1><p>{s['tagline']}</p></div>
  <div class="two" style="margin-top:20px"><div class="prose" data-anim="up"><p>{s['heroP']}</p></div>
    <div class="prose" data-anim="up" style="--d:80ms"><h2>الأقسام</h2><ul>{''.join(f'<li>{c["label"]} — {c["sub"]}</li>' for c in s['cats'])}</ul></div></div>
</div></section>'''
    return shell(s, f"مين إحنا — {s['nameAr']}", s['tagline'], 'about.html', body)


def page_contact(s):
    rows = []
    if s['wa']:
        rows.append(f'<li><b>واتساب</b> <a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">{s["phone"]}</a></li>')
        rows.append(f'<li><b>اتصال</b> <a href="tel:{s["phone"]}">{s["phone"]}</a></li>')
    else:
        rows.append(f'<li><b>إنستجرام</b> <a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام</a></li>')
    rows.append(f'<li><b>المكان</b> {s["city"]}</li>')
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'اتصل بنا')])}
  <div class="page-h" data-anim="up"><h1>اتصل بنا</h1><p>أسرع طريقة للطلب على {channel(s)}.</p></div>
  <div class="two" style="margin-top:16px"><div class="prose" data-anim="up"><ul>{''.join(rows)}</ul></div>
    <div class="panel" data-anim="up" style="--d:80ms"><h3>ابعت الطلب</h3><p class="small">اكتب القطعة والاسم المطلوب حفره.</p>
      <div style="margin-top:14px"><a class="btn dark" style="width:100%" href="{cta_link(s)}" target="_blank" rel="noopener">افتح {channel(s)}</a></div></div></div>
</div></section>'''
    return shell(s, f"اتصل بنا — {s['nameAr']}", 'تواصل', 'contact.html', body)


def page_shipping(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'الشحن')])}
  <div class="page-h" data-anim="up"><h1>الشحن والتوصيل</h1><p>التكلفة حسب المكان والطلب، وبتتأكد قبل التنفيذ.</p></div>
  <div class="two" style="margin-top:16px"><div class="prose" data-anim="up"><h2>إزاي بيتم</h2><ul><li>بتأكد العنوان على {channel(s)}.</li><li>بنحدد ميعاد التسليم.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:80ms"><h2>ملاحظات</h2><ul><li>التوصيل خارج {s['place']} بيتفق عليه.</li><li>الحفر بالاسم بياخد وقت أطول.</li></ul></div></div>
</div></section>'''
    return shell(s, f"الشحن — {s['nameAr']}", 'الشحن', 'shipping.html', body)


def page_faq(s):
    items = [('الحفر بياخد وقت؟', 'من يومين لأربع أيام حسب القطعة.'),
             ('بتوصلوا لكل مصر؟', f'أيوه، على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب القطعة والحفر.'),
             ('ينفع استبدال؟', 'لو المقاس مش مناسب بنظبطه.'),
             ('في ضمان؟', 'على الساعات سنة ضد عيوب الصناعة.')]
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'أسئلة شائعة')])}
  <div class="page-h" data-anim="up"><h1>أسئلة شائعة</h1></div>
  <div style="max-width:760px" data-anim="fade">{faq_block(s, items)}</div></div></section>'''
    return shell(s, f"أسئلة شائعة — {s['nameAr']}", 'أسئلة', 'faq.html', body)


def page_offers(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'عروض ومناسبات')])}
  <div class="page-h" data-anim="up"><h1>عروض ومناسبات</h1><p>هدايا الأعراس والتخرج بحفر الاسم.</p></div>
  <div class="grid" style="margin-top:20px" data-stagger="up">{cards}</div></div></section>'''
    return shell(s, f"عروض ومناسبات — {s['nameAr']}", 'عروض', 'offers.html', body)


def build():
    s = by_id('sk')
    s['dir'] = 'sk-new'
    d = assets(s, {'style.css': CSS})
    pages = {'index.html': page_index(s), 'shop.html': page_shop(s), 'cart.html': page_cart(s),
             'checkout.html': page_checkout(s), 'about.html': page_about(s), 'contact.html': page_contact(s),
             'shipping.html': page_shipping(s), 'faq.html': page_faq(s), 'offers.html': page_offers(s)}
    for p in s['products']:
        pages[f"product-{p['id']}.html"] = page_product(s, p)
    for name, html in pages.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(html)
    print('sk', len(pages), 'pages ->', d)


if __name__ == '__main__':
    build()
