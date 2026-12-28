# -*- coding: utf-8 -*-
"""براند جيفت — ستايل تجاري غامق كثيف: هيرو غامق، جريد ٣ أعمدة، quick view، شريط شراء لازق، منيو ملء الشاشة"""
import os
from common import (head, scripts, crumb, product_card, faq_block, words, mq, assets,
                    price_label, channel, cta_link, LINKS, V, by_id)

FONTS = 'Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Rubik:wght@300;400;500;600;700'
ACCENT = '#C6F24E'

CSS = r"""
:root{--ink:#0E1630;--ink2:#151F3D;--paper:#FFFFFF;--soft:#F4F6FB;--muted:#66708C;--lime:#C6F24E;--line:#E3E8F2;--r:10px}
body{--cardbg:#fff;--soft:var(--soft);--line:var(--line);--fd:'Noto Kufi Arabic';--acc:var(--ink);--accon:#fff;--accink:#2F3E6B;--cr:12px;--pill:8px;background:var(--paper);color:var(--ink);font-family:'Rubik',system-ui,sans-serif;font-size:15px;line-height:1.8}
h1,h2,h3,h4{font-family:'Noto Kufi Arabic',system-ui,sans-serif;font-weight:700;line-height:1.4}
.wrap{width:min(1240px,100% - 34px);margin-inline:auto}
.small{font-size:12.5px;color:var(--muted)}
.kick{font-size:11.5px;font-weight:700;letter-spacing:1.6px;color:#3A4A78;text-transform:uppercase}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 22px;border-radius:8px;font-size:13.5px;font-weight:700;border:1px solid transparent;font-family:'Noto Kufi Arabic'}
.btn.lime{background:var(--lime);color:#0E1630}
.btn.lime:hover{background:#d6ff63}
.btn.dark{background:var(--ink);color:#fff}
.btn.line{border-color:rgba(255,255,255,.35);color:#fff}
.btn.line:hover{background:#fff;color:var(--ink)}
.btn.ghost{border-color:var(--line);color:var(--ink)}
.btn.ghost:hover{background:var(--ink);color:#fff}
/* header */
.hdr{position:sticky;top:0;z-index:120;background:var(--ink);color:#fff;border-bottom:1px solid rgba(255,255,255,.08)}
.hdr-in{display:flex;align-items:center;gap:14px;padding:14px 0;transition:padding .3s}
.hdr.is-shrunk .hdr-in{padding:8px 0}
.brand{display:flex;align-items:center;gap:9px;font-family:'Noto Kufi Arabic';font-weight:800;font-size:18px}
.brand .brand-mark{width:38px;height:38px;border-radius:8px;background:var(--lime);color:#0E1630;display:grid;place-items:center;font-size:15px}
.brand small{display:block;font-family:'Rubik';font-size:10px;color:rgba(255,255,255,.6);font-weight:400}
.nav{display:flex;gap:18px;flex:1;margin-inline-start:20px}
.nav a{font-size:13px;padding:6px 0;position:relative;color:rgba(255,255,255,.86)}
.nav a::after{content:"";position:absolute;inset-inline:0;bottom:0;height:2px;background:var(--lime);transform:scaleX(0);transition:transform .35s}
.nav a:hover::after,.nav a.on::after{transform:scaleX(1)}
.hacts{display:flex;align-items:center;gap:8px}
.pill{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.18);font-size:12.5px;font-weight:700;color:#fff;transition:.25s}
.pill:hover{background:var(--lime);color:#0E1630;border-color:var(--lime)}
.pill b{background:var(--lime);color:#0E1630;border-radius:6px;padding:0 6px;font-size:11px}
.burger{display:none;width:40px;height:40px;border-radius:8px;background:rgba(255,255,255,.1);color:#fff;place-items:center;font-size:16px}
/* fullscreen menu */
.fsmenu{position:fixed;inset:0;z-index:210;background:var(--ink);color:#fff;padding:24px;display:flex;flex-direction:column;clip-path:circle(0% at 100% 0);transition:clip-path .6s cubic-bezier(.7,0,.3,1)}
.fsmenu.open{clip-path:circle(150% at 100% 0)}
.fsmenu .top{display:flex;justify-content:space-between;align-items:center;font-family:'Noto Kufi Arabic';font-size:17px}
.fsmenu .top button{width:40px;height:40px;border-radius:8px;background:rgba(255,255,255,.12);color:#fff}
.fsmenu nav{display:grid;gap:2px;margin-top:26px}
.fsmenu nav a{font-family:'Noto Kufi Arabic';font-size:clamp(20px,5.6vw,30px);padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)}
.fsmenu .foot{margin-top:auto;display:grid;gap:10px}
/* hero */
.hero{background:var(--ink);color:#fff;position:relative;overflow:hidden}
.hero-in{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(20px,4vw,50px);align-items:center;padding:clamp(34px,6vw,74px) 0}
.hero h1{font-size:clamp(28px,5vw,52px);line-height:1.2;letter-spacing:-.5px}
.hero h1 em{font-style:normal;color:var(--lime)}
.hero p{color:rgba(255,255,255,.72);margin-top:14px;max-width:48ch;font-size:14.5px}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.hero-art{position:relative}
.hero-art .shot{border-radius:14px;overflow:hidden;aspect-ratio:4/3.4;border:1px solid rgba(255,255,255,.12)}
.hero-art .shot img{width:100%;height:100%;object-fit:cover}
.hero-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}
.hero-stats div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:12px}
.hero-stats b{display:block;font-family:'Noto Kufi Arabic';font-size:18px;color:var(--lime)}
.hero-stats span{font-size:11px;color:rgba(255,255,255,.6)}
.limebar{background:var(--lime);color:#0E1630;padding:10px 0;font-size:12.5px;font-weight:700}
.limebar .wrap{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
/* sections */
.sec{padding:clamp(34px,5vw,66px) 0}
.sec.soft{background:var(--soft)}
.sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px}
.sec-head h2{font-size:clamp(21px,3.2vw,32px)}
.sec-head p{color:var(--muted);font-size:12.5px;margin-top:4px}
.sec-head a.more{font-size:12.5px;font-weight:700;border-bottom:2px solid var(--lime);padding-bottom:2px}
/* category tiles */
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.tile{position:relative;border-radius:12px;overflow:hidden;aspect-ratio:1/1.12;background:var(--ink2)}
.tile img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.22,.61,.36,1)}
.tile:hover img{transform:scale(1.07)}
.tile .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,22,48,0) 35%,rgba(14,22,48,.9));display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:#fff}
.tile b{font-family:'Noto Kufi Arabic';font-size:14px}
.tile small{font-size:11px;color:rgba(255,255,255,.7)}
.tile .num{position:absolute;top:10px;inset-inline-start:10px;background:var(--lime);color:#0E1630;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:5px}
/* product grid dense */
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.pcard{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;padding:0}
.pcard .pimg{aspect-ratio:1/1;background:var(--soft)}
.pcard .pimg img{width:100%;height:100%;object-fit:cover}
.pcard .pbody{padding:12px;display:grid;gap:3px}
.pcard .pcat{font-size:10px;font-weight:800;color:#2F3E6B;background:var(--soft);border-radius:5px;padding:2px 8px;justify-self:start}
.pcard h3{font-size:14px;font-family:'Noto Kufi Arabic'}
.pcard .pprice{font-size:11.5px;color:var(--muted)}
.pcard .quick{position:absolute;inset-inline:10px;bottom:10px;background:var(--ink);color:#fff;border-radius:8px;padding:10px;font-size:12px;font-weight:700}
.pcard .quick:hover{background:var(--lime);color:#0E1630}
/* quick view modal */
.qv-card{background:#fff;border-radius:14px;display:grid;grid-template-columns:1fr 1fr;overflow:hidden}
.qv-card .qimg{background:var(--soft);aspect-ratio:1/1}
.qv-card .qimg img{width:100%;height:100%;object-fit:cover}
.qv-card .qbody{padding:24px;display:grid;gap:10px;align-content:start}
.qv-card h3{font-size:20px}
.qv-close{position:absolute;top:14px;inset-inline-end:14px;width:38px;height:38px;border-radius:8px;background:#fff;font-size:15px;z-index:2}
/* counters */
.counts{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.count{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px}
.count b{display:block;font-family:'Noto Kufi Arabic';font-size:26px}
.count span{font-size:11.5px;color:var(--muted)}
/* steps */
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.step{border:1px dashed #C9D2E6;border-radius:12px;padding:18px}
.step b{display:block;font-family:'Noto Kufi Arabic';font-size:14px;margin-bottom:6px}
.step p{font-size:12.5px;color:var(--muted)}
/* footer */
.foot{background:var(--ink);color:#fff;padding:clamp(34px,5vw,60px) 0 22px}
.foot-in{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.1fr;gap:24px}
.foot h4{font-family:'Noto Kufi Arabic';font-size:12px;color:var(--lime);margin-bottom:10px}
.foot a{display:block;padding:5px 0;font-size:12.5px;color:rgba(255,255,255,.75)}
.foot a:hover{color:#fff}
.foot-bot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:26px;padding-top:14px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;color:rgba(255,255,255,.5)}
/* pages */
.crumb{font-size:12px;color:var(--muted);padding:16px 0 0}
.crumb a{color:var(--ink);font-weight:700}
.crumb i{font-style:normal;margin:0 6px;opacity:.5}
.page-h{padding:16px 0 8px}
.page-h h1{font-size:clamp(24px,4.2vw,40px)}
.page-h p{color:var(--muted);margin-top:6px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,3vw,36px)}
.prose p{color:var(--muted);margin-bottom:12px}
.prose h2{font-size:clamp(18px,2.4vw,24px);margin:20px 0 8px}
.prose li{padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.filters{display:flex;gap:8px;flex-wrap:wrap;padding:8px 0 14px}
.filters button{padding:9px 14px;border:1px solid var(--line);border-radius:8px;font-size:12.5px;font-weight:700;transition:.25s}
.filters button.on,.filters button:hover{background:var(--ink);color:#fff;border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
/* pdp */
.pdp{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(18px,3.4vw,42px);align-items:start;padding-top:10px}
.gallery .main{border-radius:14px;overflow:hidden;background:var(--soft);aspect-ratio:1/1}
.gallery .main img{width:100%;height:100%;object-fit:cover;transition:opacity .3s,transform .8s}
.gallery .thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
.gallery .thumbs img{aspect-ratio:1/1;object-fit:cover;border-radius:8px;cursor:pointer;opacity:.55;border:2px solid transparent;transition:.25s}
.gallery .thumbs img.on,.gallery .thumbs img:hover{opacity:1;border-color:var(--lime)}
.pdp-info h1{font-size:clamp(22px,3.6vw,34px);margin:8px 0 8px}
.pdp-info .blurb{color:var(--muted);font-size:13.5px}
.pdp-price{background:var(--soft);border-radius:10px;padding:14px;font-family:'Noto Kufi Arabic';font-size:17px;margin:14px 0}
.pdp-acts{display:grid;gap:8px}
.contents{margin-top:16px}
.contents h2{font-size:12px;color:#3A4A78;margin-bottom:8px}
.contents li{padding:8px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.panel{background:var(--soft);border-radius:12px;padding:20px}
.panel h3{font-size:16px;margin-bottom:8px}
.buybar{background:var(--ink);color:#fff;padding:10px 0;border-top:1px solid rgba(255,255,255,.1)}
.buybar .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px}
.buybar b{font-family:'Noto Kufi Arabic';font-size:13px}
@media(max-width:1000px){
  .hero-in{grid-template-columns:1fr}
  .tiles{grid-template-columns:1fr 1fr}
  .grid3,.grid{grid-template-columns:1fr 1fr}
  .counts,.steps{grid-template-columns:1fr 1fr}
  .pdp{grid-template-columns:1fr}
  .foot-in{grid-template-columns:1fr 1fr}
  .two{grid-template-columns:1fr}
  .qv-card{grid-template-columns:1fr}
}
@media(max-width:900px){.nav{display:none}.burger{display:grid}}
@media(max-width:620px){
  .wrap{width:calc(100% - 24px)}
  .foot-in{grid-template-columns:1fr}
  .hero-stats{grid-template-columns:1fr 1fr}
}
"""


def header(s, active):
    nav = ''.join(f'<a class="{"on" if h == active else ""}" href="{h}">{l}</a>' for h, l in LINKS[:6])
    fs = ''.join(f'<a href="{h}">{l}</a>' for h, l in LINKS)
    return f'''<header class="hdr" id="hdr"><div class="wrap hdr-in">
  <a class="brand" href="index.html"><span class="brand-mark">{s['mark'][:2]}</span><span>{s['nameAr']}<small>{s['sub']}</small></span></a>
  <nav class="nav">{nav}</nav>
  <div class="hacts">
    <a class="pill" href="cart.html">السلة <b data-cart-count>0</b></a>
    <a class="pill" href="{cta_link(s)}" target="_blank" rel="noopener">{channel(s)}</a>
    <button class="burger" id="menu-btn" aria-label="القائمة" aria-expanded="false">☰</button>
  </div>
</div></header>
<div class="fsmenu" id="fsmenu" aria-hidden="true">
  <div class="top"><span>{s['nameAr']}</span><button id="fs-close" aria-label="إغلاق">✕</button></div>
  <nav>{fs}</nav>
  <div class="foot"><a class="btn lime" href="{cta_link(s)}" target="_blank" rel="noopener">{'اطلب على ' + channel(s)}</a>
    <span class="small" style="color:rgba(255,255,255,.6)">{s['city']}</span></div>
</div>
<div data-qv>
  <div class="qv-card" style="position:relative">
    <button class="qv-close" data-qv-close aria-label="إغلاق">✕</button>
    <div class="qimg"><img data-qv-img src="img/hero.jpg" alt=""></div>
    <div class="qbody">
      <span class="kick" data-qv-cat></span>
      <h3 data-qv-name></h3>
      <p class="small" data-qv-blurb></p>
      <div class="pdp-price" data-qv-price></div>
      <div style="display:grid;gap:8px"><button class="btn lime" data-qv-add>ضيفه للسلة</button>
        <a class="btn ghost" data-qv-link href="shop.html">صفحة المنتج</a></div>
    </div>
  </div>
</div>'''


NAVJS = """
(function(){
  var m=document.getElementById('fsmenu'),b=document.getElementById('menu-btn'),x=document.getElementById('fs-close');
  function op(){m.classList.add('open');m.setAttribute('aria-hidden','false');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function cl(){m.classList.remove('open');m.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  if(b){b.addEventListener('click',op);x.addEventListener('click',cl);document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});}
  var th=document.querySelectorAll('.gallery .thumbs img');
  th.forEach(function(im){im.addEventListener('click',function(){
    var mm=document.querySelector('.gallery .main img');if(mm){mm.style.opacity=0;setTimeout(function(){mm.src=im.getAttribute('data-src')||im.src;mm.style.opacity=1;},130);}
    th.forEach(function(o){o.classList.remove('on');});im.classList.add('on');});});
})();
"""


def foot(s):
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    contact = (f'<a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">واتساب {s["phone"]}</a><a href="tel:{s["phone"]}">اتصال</a>'
               if s['wa'] else f'<a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام</a>')
    return f'''<footer class="foot"><div class="wrap foot-in">
  <div><a class="brand" href="index.html" style="font-size:17px"><span class="brand-mark">{s['mark'][:2]}</span><span>{s['nameAr']}</span></a>
    <p class="small" style="color:rgba(255,255,255,.65);margin-top:12px;max-width:34ch">{s['tagline']} — بنجهّز الطلبات وبنأكد السعر على {channel(s)}.</p></div>
  <div><h4>الأقسام</h4>{cats}</div>
  <div><h4>المتجر</h4><a href="shop.html">كل المنتجات</a><a href="offers.html">عروض</a><a href="shipping.html">الشحن</a><a href="faq.html">أسئلة</a></div>
  <div><h4>تواصل</h4>{contact}<a href="about.html">مين إحنا</a><a href="contact.html">اتصل بنا</a></div>
</div><div class="wrap foot-bot"><span>© {s['nameAr']} — {s['place']}</span><span>الأسعار والتوصيل بيتأكدوا على {channel(s)}</span></div></footer>'''


def shell(s, title, desc, active, body, extra=''):
    return (head(s, title, desc, FONTS, ACCENT, f'page-{active.replace(".html","")}')
            + header(s, active) + '<main>' + body + '</main>' + foot(s)
            + scripts(f'<script>{NAVJS}</script>{extra}'))


def sec_hero(s):
    return f'''<section class="hero"><div class="wrap hero-in">
  <div data-stagger="up">
    <span class="kick" style="color:var(--lime)">هدايا مخصّصة — {s['place']}</span>
    <h1 style="margin-top:10px" class="words">{words(s['heroLine1'], 120, 85)} <em>{words(s['heroLine2'], 320, 85)}</em></h1>
    <p>{s['heroP']}</p>
    <div class="hero-cta"><a class="btn lime" href="shop.html">اتفرج على المنتجات</a>
      <a class="btn line" href="{cta_link(s)}" target="_blank" rel="noopener">اطلب على {channel(s)}</a></div>
  </div>
  <div class="hero-art" data-anim="scale">
    <div class="shot"><img src="img/hero.jpg" alt="{s['nameAr']}"></div>
    <div class="hero-stats">
      <div><b data-count="6" data-suffix="+">0</b><span>منتجات جاهزة</span></div>
      <div><b data-count="4">0</b><span>أقسام</span></div>
      <div><b data-count="48" data-suffix="س">0</b><span>ساعة تنفيذ</span></div>
    </div>
  </div>
</div></section>
<div class="limebar"><div class="wrap"><span>توزيعات وهدايا شركات</span><span>تصميم بالاسم</span><span>شحن لكل مصر</span></div></div>'''


def sec_tiles(s):
    tiles = ''.join(f'''<a class="tile" href="shop.html?cat={c['id']}" data-anim="up" style="--d:{i*70}ms">
      <img src="img/{s['catimgs'][i]}" alt="{c['label']}" loading="lazy"><span class="num">0{i+1}</span>
      <span class="ov"><b>{c['label']}</b><small>{c['sub']}</small></span></a>''' for i, c in enumerate(s['cats']))
    return f'''<section class="sec"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>تسوّق بالأقسام</h2><p>كل قسم ليه منتجاته وصفحاته</p></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="tiles" data-stagger="up">{tiles}</div></div></section>'''


def sec_best(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    return f'''<section class="sec soft"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>المنتجات</h2><p>اضغط على أي منتج تشوفه بسرعة</p></div><a class="more" href="shop.html">شوف الكل</a></div>
  <div class="grid3" data-stagger="up" data-step="70">{cards}</div></div></section>'''


def sec_counts(s):
    data = [('6', 'منتجات'), ('4', 'أقسام'), ('48', 'ساعة تنفيذ'), ('100', '% على ذوقك')]
    cells = ''.join(f'<div class="count" data-anim="up" style="--d:{i*70}ms"><b data-count="{n}">0</b><span>{l}</span></div>'
                    for i, (n, l) in enumerate(data))
    return f'<section class="sec"><div class="wrap counts">{cells}</div></section>'


def sec_steps(s):
    steps = [('١ اختار', 'اختار المنتج من الموقع.'), ('٢ ابعت', f'ابعت التفاصيل على {channel(s)}.'),
             ('٣ أكّد', 'نأكد السعر والتوصيل.'), ('٤ استلم', 'بنجهّز وبنوصّل.')]
    cells = ''.join(f'<div class="step" data-anim="up" style="--d:{i*70}ms"><b>{t}</b><p>{d}</p></div>' for i, (t, d) in enumerate(steps))
    return f'''<section class="sec soft"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>إزاي تطلب</h2></div></div>
  <div class="steps" data-stagger="up">{cells}</div></div></section>'''


def sec_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، التوصيل بيتفق عليه على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب التخصيص وبيتأكد قبل التنفيذ.'),
             ('في تصميم بالاسم؟', 'أيوه، للهدايا والتوزيعات.')]
    return f'''<section class="sec"><div class="wrap two">
  <div data-anim="up"><h2 style="font-size:clamp(20px,3vw,30px)">أسئلة شائعة</h2>
    <p class="small" style="margin-top:8px">مش لاقي سؤالك؟ كلّمنا على {channel(s)}.</p></div>
  <div data-anim="fade">{faq_block(s, items)}</div></div></section>'''


def page_index(s):
    body = sec_hero(s) + sec_tiles(s) + sec_best(s) + sec_counts(s) + sec_steps(s) + sec_faq(s)
    return shell(s, f"{s['nameAr']} — {s['tagline']}", s['heroP'], 'index.html', body)


def page_shop(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'المنتجات')])}
  <div class="page-h" data-anim="up"><h1>كل المنتجات</h1><p>اختار القسم، أو اضغط على أي منتج للتفاصيل.</p></div>
  <div id="filters" class="filters"></div><p id="fcount" class="small" style="padding-bottom:10px"></p>
  <div class="grid" id="shop-grid"></div></div></section>'''
    return shell(s, f"المنتجات — {s['nameAr']}", 'منتجات براند جيفت', 'shop.html', body)


def page_product(s, p):
    gal = [f"{p['img']}.jpg"] + s['alts'][:3]
    thumbs = ''.join(f'<img class="{"on" if i == 0 else ""}" src="img/{g}" data-src="img/{g}" alt="{p["name"]}" loading="lazy">' for i, g in enumerate(gal))
    rel = [x for x in s['products'] if x['id'] != p['id']][:3]
    cards = ''.join(product_card(s, x, i) for i, x in enumerate(rel))
    contents = ''.join(f'<li>{c}</li>' for c in p['contents'])
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('shop.html', 'المنتجات'), (None, p['name'])])}
  <div class="pdp">
    <div class="gallery" data-anim="scale"><div class="main"><img src="img/{gal[0]}" alt="{p['name']}"></div>
      <div class="thumbs">{thumbs}</div></div>
    <div class="pdp-info" data-stagger="up" data-buy-anchor>
      <span class="kick">{p['catLabel']}</span><h1>{p['name']}</h1><p class="blurb">{p['blurb']}</p>
      <div class="pdp-price">{price_label(s)}</div>
      <div class="pdp-acts"><button class="btn lime" data-add="{p['id']}">ضيفه للسلة</button>
        <a class="btn ghost" href="{cta_link(s, 'عايز أطلب ' + p['name'])}" target="_blank" rel="noopener">اطلبه على {channel(s)}</a></div>
      <p class="small" style="margin-top:12px">{s['orderNote']}</p>
      <div class="contents"><h2>إيه اللي جوه</h2><ul>{contents}</ul></div>
    </div></div></div></section>
<section class="sec soft"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>ممكن يعجبك كمان</h2></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="grid3" data-stagger="up">{cards}</div></div></section>
<div class="buybar" data-buybar><div class="wrap"><b>{p['name']}</b><button class="btn lime" data-add="{p['id']}">ضيفه للسلة</button></div></div>'''
    return shell(s, f"{p['name']} — {s['nameAr']}", p['blurb'], 'shop.html', body)


def page_cart(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'السلة')])}
  <div class="page-h" data-anim="up"><h1>السلة</h1><p>راجع القطع، وبعدها كمّل بيانات الطلب.</p></div>
  <div class="two"><div id="cart-page"></div>
    <div class="panel"><h3>ملاحظات</h3><p class="small">السعر بيتحدد حسب الطلب وبيتأكد على {channel(s)}.</p>
      <div style="margin-top:12px"><a class="btn lime" href="checkout.html" style="width:100%">كمّل الطلب</a></div></div></div>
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
  <div class="two" style="margin-top:14px"><div class="prose" data-anim="up"><p>{s['heroP']}</p></div>
    <div class="prose" data-anim="up" style="--d:70ms"><h2>الأقسام</h2><ul>{''.join(f'<li>{c["label"]} — {c["sub"]}</li>' for c in s['cats'])}</ul></div></div>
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
  <div class="two" style="margin-top:10px"><div class="prose" data-anim="up"><ul>{''.join(rows)}</ul></div>
    <div class="panel" data-anim="up" style="--d:70ms"><h3>ابعت الطلب</h3><p class="small">اكتب المناسبة والتاريخ والاسم.</p>
      <div style="margin-top:12px"><a class="btn lime" style="width:100%" href="{cta_link(s)}" target="_blank" rel="noopener">افتح {channel(s)}</a></div></div></div>
</div></section>'''
    return shell(s, f"اتصل بنا — {s['nameAr']}", 'تواصل', 'contact.html', body)


def page_shipping(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'الشحن')])}
  <div class="page-h" data-anim="up"><h1>الشحن والتوصيل</h1><p>التكلفة حسب المكان والطلب، وبتتأكد قبل التنفيذ.</p></div>
  <div class="two" style="margin-top:10px"><div class="prose" data-anim="up"><h2>إزاي بيتم</h2><ul><li>بتأكد العنوان على {channel(s)}.</li><li>بنحدد ميعاد التسليم.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:70ms"><h2>ملاحظات</h2><ul><li>التوصيل خارج {s['place']} بيتفق عليه.</li><li>الطلب المخصّص بياخد وقت تجهيز.</li></ul></div></div>
</div></section>'''
    return shell(s, f"الشحن — {s['nameAr']}", 'الشحن', 'shipping.html', body)


def page_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب التخصيص.'),
             ('في تصميم بالاسم؟', 'أيوه.'),
             ('مدة التنفيذ؟', 'من يومين لأسبوع.'),
             ('في ضمان؟', 'بنصلح أي خطأ في الشغل.')]
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'أسئلة شائعة')])}
  <div class="page-h" data-anim="up"><h1>أسئلة شائعة</h1></div>
  <div style="max-width:800px" data-anim="fade">{faq_block(s, items)}</div></div></section>'''
    return shell(s, f"أسئلة شائعة — {s['nameAr']}", 'أسئلة', 'faq.html', body)


def page_offers(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'عروض ومناسبات')])}
  <div class="page-h" data-anim="up"><h1>عروض ومناسبات</h1><p>توزيعات وهدايا شركات وتخرج وعرايس.</p></div>
  <div class="grid" data-stagger="up">{cards}</div></div></section>'''
    return shell(s, f"عروض ومناسبات — {s['nameAr']}", 'عروض', 'offers.html', body)


def build():
    s = by_id('brandgift')
    s['dir'] = 'brandgift-new'
    d = assets(s, {'style.css': CSS})
    pages = {'index.html': page_index(s), 'shop.html': page_shop(s), 'cart.html': page_cart(s),
             'checkout.html': page_checkout(s), 'about.html': page_about(s), 'contact.html': page_contact(s),
             'shipping.html': page_shipping(s), 'faq.html': page_faq(s), 'offers.html': page_offers(s)}
    for p in s['products']:
        pages[f"product-{p['id']}.html"] = page_product(s, p)
    for name, html in pages.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(html)
    print('brandgift', len(pages), 'pages ->', d)


if __name__ == '__main__':
    build()
