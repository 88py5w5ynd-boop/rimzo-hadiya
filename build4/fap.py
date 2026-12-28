# -*- coding: utf-8 -*-
"""فابريكا — ستايل مجلة/editorial: جريد غير متماثل، عناوين ضخمة، صور بعرض الشاشة، عناوين لازقة"""
from common import (head, scripts, crumb, product_card, faq_block, words, mq, assets,
                    price_label, channel, cta_link, LINKS, V, by_id)

FONTS = 'Alexandria:wght@300;400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700'
ACCENT = '#B4451F'

CSS = r"""
:root{--paper:#F4EFE6;--paper2:#EAE2D4;--ink:#17120D;--muted:#6B6157;--acc:#B4451F;--sage:#59614A;--line:rgba(23,18,13,.16)}
body{--cardbg:#fff;--soft:var(--paper2);--line:rgba(23,18,13,.16);--muted:var(--muted);--fd:'Alexandria';--acc:#B4451F;--accon:#fff;--accink:var(--acc);--cr:2px;--pill:40px;background:var(--paper);color:var(--ink);font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;font-size:15.5px;line-height:1.85}
h1,h2,h3,h4,.disp{font-family:'Alexandria',system-ui,sans-serif;font-weight:700;line-height:1.18;letter-spacing:-.6px}
.wrap{width:min(1240px,100% - 40px);margin-inline:auto}
.small{font-size:12.5px;letter-spacing:.4px;color:var(--muted)}
.kick{font-size:11.5px;letter-spacing:2.6px;text-transform:uppercase;color:var(--acc);font-weight:600}
/* header */
.hdr{position:sticky;top:0;z-index:120;background:rgba(244,239,230,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.hdr-in{display:flex;align-items:center;gap:18px;padding:16px 0;transition:padding .35s ease}
.hdr.is-shrunk .hdr-in{padding:9px 0}
.brand{display:flex;align-items:center;gap:10px;font-family:'Alexandria';font-weight:800;font-size:19px;letter-spacing:-.5px}
.brand .brand-mark{width:38px;height:38px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-size:15px}
.brand small{display:block;font-family:'IBM Plex Sans Arabic';font-size:10.5px;letter-spacing:1.6px;color:var(--muted);font-weight:400}
.nav{display:flex;gap:26px;margin-inline-start:26px;flex:1}
.nav>li>a{position:relative;padding:6px 0;font-size:14px;font-weight:500}
.nav>li>a::after{content:"";position:absolute;inset-inline:0;bottom:0;height:1.5px;background:var(--ink);transform:scaleX(0);transform-origin:right;transition:transform .4s cubic-bezier(.22,.61,.36,1)}
.nav>li>a:hover::after,.nav>li>a.on::after{transform:scaleX(1)}
.nav .mega-wrap{position:relative}
.mega{position:absolute;top:calc(100% + 14px);inset-inline-start:-24px;width:560px;background:var(--paper);border:1px solid var(--line);padding:22px;display:grid;grid-template-columns:1fr 1fr;gap:18px 26px;opacity:0;visibility:hidden;transform:translateY(-8px);transition:.32s cubic-bezier(.22,.61,.36,1);box-shadow:0 30px 60px -40px rgba(23,18,13,.6)}
.mega-wrap:hover .mega,.mega-wrap:focus-within .mega{opacity:1;visibility:visible;transform:none}
.mega a{display:flex;gap:12px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line)}
.mega a b{font-family:'Alexandria';font-size:14px;font-weight:600}
.mega a i{font-style:normal;font-size:11px;color:var(--acc);letter-spacing:1px}
.mega a small{display:block;font-size:11.5px;color:var(--muted)}
.hdr-acts{display:flex;align-items:center;gap:8px}
.ibtn{width:40px;height:40px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-size:15px;transition:.25s}
.ibtn:hover{background:var(--ink);color:var(--paper)}
.cartlink{position:relative}
.cartlink b{position:absolute;top:-4px;inset-inline-end:-4px;background:var(--acc);color:#fff;font-size:10px;min-width:17px;height:17px;border-radius:9px;display:grid;place-items:center}
.burger{display:none;width:42px;height:42px;border:1px solid var(--line);border-radius:50%;place-items:center}
.burger i{display:block;width:16px;height:1.5px;background:var(--ink);position:relative}
.burger i::before,.burger i::after{content:"";position:absolute;left:0;width:16px;height:1.5px;background:var(--ink)}
.burger i::before{top:-5px}.burger i::after{top:5px}
/* drawer */
.scrim{position:fixed;inset:0;background:rgba(23,18,13,.55);opacity:0;visibility:hidden;transition:.3s;z-index:180}
.scrim.show{opacity:1;visibility:visible}
.drawer{position:fixed;top:0;inset-inline-end:0;height:100%;width:min(340px,86vw);background:var(--paper);z-index:190;display:flex;flex-direction:column;transform:translateX(-100%);transition:transform .45s cubic-bezier(.22,.61,.36,1);visibility:hidden}
.drawer.open{transform:none;visibility:visible}
.dr-top{display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid var(--line);font-family:'Alexandria';font-weight:700}
.dr-body{padding:14px 20px;overflow:auto;flex:1}
.dr-body a{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line);font-size:15px}
.dr-body a span{color:var(--acc);font-size:12px}
.dr-foot{padding:16px 20px;border-top:1px solid var(--line)}
/* hero */
.hero{position:relative;min-height:clamp(520px,86vh,760px);display:flex;align-items:flex-end;overflow:hidden;background:var(--ink)}
.hero .hero-img{position:absolute;inset:0}
.hero .hero-img img{width:100%;height:100%;object-fit:cover;opacity:.92}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,10,.45) 0%,rgba(20,15,10,.4) 45%,rgba(20,15,10,.92) 100%)}
.hero-in{position:relative;z-index:2;padding:0 0 clamp(34px,6vw,64px);width:100%;padding-inline:0}
.hero h1{color:#FBF7F0;font-size:clamp(32px,6.6vw,76px);line-height:1.02;letter-spacing:-1.6px;font-weight:800;max-width:100%;overflow-wrap:break-word}
.hero h1 em{font-style:normal;color:#E8A78C}
.hero .lead{color:rgba(251,247,240,.86);max-width:52ch;margin-top:18px;font-size:clamp(14px,1.6vw,17px)}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
.hero .kick{color:#E8A78C}
.hero-meta{display:flex;gap:26px;flex-wrap:wrap;margin-top:34px;padding-top:18px;border-top:1px solid rgba(251,247,240,.22);color:rgba(251,247,240,.8);font-size:12.5px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:2px;font-size:14px;font-weight:600;border:1px solid transparent}
.btn.solid{background:var(--acc);color:#fff}
.btn.solid:hover{background:#9c3a19}
.btn.line{border-color:rgba(251,247,240,.5);color:#FBF7F0}
.btn.line:hover{background:#FBF7F0;color:var(--ink)}
.btn.dark{background:var(--ink);color:var(--paper)}
.btn.ghost{border-color:var(--line);color:var(--ink)}
/* marquee */
.mq{background:var(--ink);color:var(--paper);padding:14px 0;font-family:'Alexandria';font-size:13px;letter-spacing:1px}
.mq .mq-track span::after{content:"✳";color:var(--acc);font-size:11px}
/* sections */
.sec{padding:clamp(46px,7vw,92px) 0}
.sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:34px}
.sec-head h2{font-size:clamp(26px,4.4vw,46px);letter-spacing:-1.2px}
.sec-head p{color:var(--muted);font-size:13.5px;margin-top:8px}
.sec-head .more{font-size:13px;border-bottom:1px solid var(--ink);padding-bottom:3px;white-space:nowrap}
.editorial{display:grid;grid-template-columns:1.35fr .65fr;gap:clamp(20px,4vw,54px);align-items:center}
.editorial .shot{position:relative;overflow:hidden;aspect-ratio:4/3}
.editorial .shot img{width:100%;height:100%;object-fit:cover}
.editorial .txt h2{font-size:clamp(24px,3.6vw,40px);letter-spacing:-1px;margin-bottom:14px}
.editorial .txt p{color:var(--muted);font-size:14.5px}
.editorial .txt p+p{margin-top:12px}
.rule{height:1px;background:var(--line);margin:22px 0}
.drop{font-size:16.5px;line-height:2;color:var(--ink)!important}
/* numbered categories */
.cats-index{border-top:1px solid var(--line)}
.cat-row{display:grid;grid-template-columns:64px 1fr auto;gap:18px;align-items:center;padding:24px 0;border-bottom:1px solid var(--line);position:relative;overflow:hidden}
.cat-row .n{font-family:'Alexandria';font-size:13px;color:var(--acc)}
.cat-row h3{font-size:clamp(20px,3vw,30px);letter-spacing:-.6px}
.cat-row small{display:block;color:var(--muted);font-size:12.5px;margin-top:4px;font-family:'IBM Plex Sans Arabic'}
.cat-row .go{font-size:12px;color:var(--muted)}
.cat-row .thumb{position:absolute;inset-inline-end:120px;top:50%;width:150px;height:100px;overflow:hidden;transform:translateY(-50%) scale(.9) rotate(-3deg);opacity:0;transition:.45s cubic-bezier(.22,.61,.36,1);pointer-events:none}
.cat-row .thumb img{width:100%;height:100%;object-fit:cover}
.cat-row:hover .thumb{opacity:1;transform:translateY(-50%) scale(1) rotate(0)}
.cat-row:hover h3{color:var(--acc)}
/* product cards */
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(16px,2.4vw,30px)}
.pcard{background:transparent}
.pcard .pimg{aspect-ratio:4/5;background:var(--paper2)}
.pcard .pimg img{width:100%;height:100%;object-fit:cover}
.pcard .pbody{padding:14px 0 0;display:grid;gap:4px}
.pcard .pcat{font-size:10.5px;letter-spacing:1.6px;color:var(--acc)}
.pcard h3{font-size:16.5px;font-family:'Alexandria';font-weight:600;letter-spacing:-.3px}
.pcard .pprice{font-size:12.5px;color:var(--muted)}
.pcard .quick{position:absolute;inset-inline:10px;bottom:10px;background:rgba(23,18,13,.92);color:var(--paper);padding:11px;font-size:12.5px;border-radius:2px;text-align:center}
/* counters */
.counts{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:34px 0}
.count b{display:block;font-family:'Alexandria';font-size:clamp(26px,4vw,44px);letter-spacing:-1px}
.count span{font-size:12px;color:var(--muted)}
/* quote */
.quote{border-block:1px solid var(--line);padding:clamp(34px,5vw,64px) 0;text-align:center}
.quote p{font-family:'Alexandria';font-weight:600;font-size:clamp(20px,3.4vw,34px);line-height:1.4;letter-spacing:-.8px;max-width:22ch;margin-inline:auto}
.quote .small{margin-top:16px}
/* footer */
.foot{background:var(--ink);color:#EDE5D8;padding:clamp(40px,6vw,70px) 0 26px;margin-top:20px}
.foot h4{font-family:'Alexandria';font-size:12px;letter-spacing:2px;color:#C9A08A;margin-bottom:14px;font-weight:600}
.foot a{display:block;padding:5px 0;font-size:13px;color:rgba(237,229,216,.82)}
.foot a:hover{color:#fff}
.foot-in{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.2fr;gap:30px}
.foot .bigmark{font-family:'Alexandria';font-size:clamp(30px,5vw,54px);font-weight:800;letter-spacing:-2px;line-height:1}
.foot .foot-p{font-size:13px;color:rgba(237,229,216,.7);margin-top:14px;max-width:34ch}
.foot-bot{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:34px;padding-top:16px;border-top:1px solid rgba(237,229,216,.16);font-size:11.5px;color:rgba(237,229,216,.6)}
/* pages */
.crumb{font-size:12px;color:var(--muted);padding:22px 0 0}
.crumb a{border-bottom:1px solid var(--line)}
.crumb i{font-style:normal;opacity:.5;margin:0 6px}
.page-h{padding:26px 0 10px}
.page-h h1{font-size:clamp(30px,5.6vw,58px);letter-spacing:-1.6px}
.page-h p{color:var(--muted);margin-top:12px;max-width:60ch}
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4vw,48px)}
.prose p{color:var(--muted);margin-bottom:14px}
.prose h2{font-size:clamp(20px,2.6vw,28px);margin:26px 0 10px}
.prose li{padding:8px 0;border-bottom:1px solid var(--line);font-size:14px;color:var(--muted)}
/* shop */
.filters{display:flex;gap:10px;flex-wrap:wrap;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.filters button{padding:9px 16px;border:1px solid var(--line);border-radius:40px;font-size:13px;transition:.25s}
.filters button.on,.filters button:hover{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(16px,2.4vw,30px)}
/* pdp */
.pdp{display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(22px,4vw,56px);align-items:start;padding-top:18px}
.gallery .main{overflow:hidden;background:var(--paper2);aspect-ratio:4/5}
.gallery .main img{width:100%;height:100%;object-fit:cover;transition:opacity .35s ease,transform .8s cubic-bezier(.22,.61,.36,1)}
.gallery .thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}
.gallery .thumbs img{aspect-ratio:1/1;object-fit:cover;cursor:pointer;opacity:.55;transition:.3s;border-bottom:2px solid transparent}
.gallery .thumbs img.on,.gallery .thumbs img:hover{opacity:1;border-color:var(--acc)}
.pdp-info{position:sticky;top:110px}
.pdp-info h1{font-size:clamp(26px,4vw,40px);letter-spacing:-1px;margin:10px 0 12px}
.pdp-info .blurb{color:var(--muted);font-size:14.5px}
.pdp-price{font-family:'Alexandria';font-size:clamp(20px,2.6vw,26px);margin:22px 0;padding-block:16px;border-block:1px solid var(--line)}
.pdp-acts{display:grid;gap:10px}
.contents{margin-top:24px}
.contents h2{font-size:13px;letter-spacing:2px;color:var(--acc);margin-bottom:10px}
.contents li{padding:8px 0;border-bottom:1px solid var(--line);font-size:13.5px;color:var(--muted)}
/* cart / checkout */
.panel{border:1px solid var(--line);padding:22px}
.panel h3{font-family:'Alexandria';font-size:16px;margin-bottom:10px}
#cart-page,#checkout-page{min-height:120px}
.buybar{background:var(--ink);color:var(--paper);padding:12px 0}
.buybar .wrap{display:flex;justify-content:space-between;align-items:center;gap:14px}
.buybar b{font-family:'Alexandria';font-size:14px}
@media(max-width:1000px){
  .editorial{grid-template-columns:1fr}
  .pgrid,.grid{grid-template-columns:repeat(2,1fr)}
  .pdp{grid-template-columns:1fr}
  .pdp-info{position:static}
  .foot-in{grid-template-columns:1fr 1fr}
  .counts{grid-template-columns:1fr 1fr;gap:26px}
  .two{grid-template-columns:1fr}
}
@media(max-width:900px){
  .nav{display:none}
  .burger{display:grid}
  .hero{min-height:78vh}
}
@media(max-width:620px){
  .wrap{width:calc(100% - 30px)}
  .pgrid,.grid{grid-template-columns:1fr}
  .hero h1{letter-spacing:-1px}
  .cat-row{grid-template-columns:34px 1fr;gap:12px}
  .cat-row .go{display:none}
  .cat-row h3{font-size:19px}
  .cat-row .thumb{display:none}
  .pdp{padding-top:10px}
  .foot-in{grid-template-columns:1fr}
  .sec-head{flex-direction:column;align-items:flex-start;gap:12px}
}
"""


def header(s, active):
    nav_items = ''
    for href, label in LINKS[:6]:
        on = ' on' if href == active else ''
        if href == 'shop.html':
            cats = ''.join(f'<a href="shop.html?cat={c["id"]}"><span><b>{c["label"]}</b><small>{c["sub"]}</small></span><i>0{i+1}</i></a>'
                           for i, c in enumerate(s['cats']))
            nav_items += f'''<li class="mega-wrap"><a class="nav-t{on}" href="{href}">{label} ⌄</a>
      <div class="mega">{cats}<a href="shop.html" style="border:0"><span><b>كل المنتجات</b><small>شوف كل اللي بنجهّزه</small></span><i>→</i></a></div></li>'''
        else:
            nav_items += f'<li><a class="{on.strip()}" href="{href}">{label}</a></li>'
    dr = ''.join(f'<a href="{h}">{l}<span>→</span></a>' for h, l in LINKS)
    return f'''<header class="hdr" id="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html"><span class="brand-mark">{s['mark'][:2]}</span><span>{s['nameAr']}<small>{s['sub']}</small></span></a>
    <ul class="nav">{nav_items}</ul>
    <div class="hdr-acts">
      <a class="ibtn" href="contact.html" aria-label="تواصل">✉</a>
      <a class="ibtn cartlink" href="cart.html" aria-label="السلة">◲<b data-cart-count>0</b></a>
      <button class="burger" id="menu-btn" aria-label="القائمة" aria-expanded="false"><i></i></button>
    </div>
  </div>
</header>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true" aria-label="القائمة">
  <div class="dr-top"><span>القائمة</span><button id="dr-close" aria-label="إغلاق">✕</button></div>
  <div class="dr-body">{dr}</div>
  <div class="dr-foot"><a class="btn solid" style="width:100%;justify-content:center" href="{cta_link(s)}" target="_blank" rel="noopener">{'اطلب على ' + channel(s)}</a></div>
</aside>'''


NAVJS = """
(function(){
  var d=document.getElementById('drawer'),s=document.getElementById('scrim'),b=document.getElementById('menu-btn'),x=document.getElementById('dr-close');
  function op(){d.classList.add('open');s.classList.add('show');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function cl(){d.classList.remove('open');s.classList.remove('show');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  if(b){b.addEventListener('click',op);x.addEventListener('click',cl);s.addEventListener('click',cl);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});}
  var q=document.getElementById('q');
  if(q){q.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.value.trim())location.href='shop.html';});}
  var th=document.querySelectorAll('.gallery .thumbs img');
  th.forEach(function(im){im.addEventListener('click',function(){
    var m=document.querySelector('.gallery .main img');if(m){m.style.opacity=0;setTimeout(function(){m.src=im.getAttribute('data-src')||im.src;m.style.opacity=1;},140);}
    th.forEach(function(o){o.classList.remove('on');});im.classList.add('on');});});
})();
"""


def foot(s):
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    if s['wa']:
        contact = f'<a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">واتساب {s["phone"]}</a><a href="tel:{s["phone"]}">اتصال</a>'
    else:
        contact = f'<a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام @{s["ig"].rstrip("/").split("/")[-1]}</a>'
    return f'''<footer class="foot">
  <div class="wrap foot-in">
    <div><div class="bigmark">{s['nameAr']}</div><p class="foot-p">{s['tagline']}. بنجهّز الطلبات وبنأكد السعر والتسليم على {channel(s)} قبل التنفيذ.</p></div>
    <div><h4>الأقسام</h4>{cats}</div>
    <div><h4>الموقع</h4><a href="shop.html">كل المنتجات</a><a href="offers.html">عروض ومناسبات</a><a href="shipping.html">الشحن</a><a href="faq.html">أسئلة شائعة</a></div>
    <div><h4>تواصل</h4>{contact}<a href="about.html">مين إحنا</a><a href="contact.html">اتصل بنا</a></div>
  </div>
  <div class="wrap foot-bot"><span>© {s['nameAr']} — {s['place']}</span><span>الأسعار والتوصيل بيتأكدوا على {channel(s)}</span></div>
</footer>'''


def shell(s, title, desc, active, body, extra=''):
    return (head(s, title, desc, FONTS, ACCENT, f'page-{active.replace(".html","")}')
            + header(s, active) + '<main>' + body + '</main>' + foot(s)
            + scripts(f'<script>{NAVJS}</script>{extra}'))


def sec_hero(s):
    l1 = words(s['heroLine1'], 150, 95)
    l2 = words(s['heroLine2'], 380, 95)
    return f'''<section class="hero">
  <div class="hero-img" data-parallax="0.06"><img src="img/hero.jpg" alt="{s['nameAr']}"></div>
  <div class="wrap hero-in">
    <span class="kick" data-anim="up">هدايا وتغليف — {s['place']}</span>
    <h1 class="words" data-anim="fade">{l1} <em>{l2}</em></h1>
    <p class="lead" data-anim="up" style="--d:120ms">{s['heroP']}</p>
    <div class="hero-cta" data-anim="up" style="--d:220ms">
      <a class="btn solid" href="shop.html">اتفرج على المنتجات</a>
      <a class="btn line" href="{cta_link(s)}" target="_blank" rel="noopener">اطلب على {channel(s)}</a>
    </div>
    <div class="hero-meta" data-anim="fade" style="--d:320ms">
      <span>{s['cats'][0]['label']} · {s['cats'][1]['label']}</span><span>{s['city']}</span><span>السعر بيتأكد على {channel(s)}</span>
    </div>
  </div>
</section>'''


def sec_marquee(s):
    items = [c['label'] for c in s['cats']] + ['تغليف على ذوقك', 'توزيعات مناسبات', 'هدايا تخرج', s['place']]
    return f'<div class="mq" data-marquee>{mq(items)}</div>'


def sec_editorial(s):
    return f'''<section class="sec"><div class="wrap editorial">
  <div class="shot" data-anim="clip"><img src="img/banner.jpg" alt="{s['nameAr']}" loading="lazy"></div>
  <div class="txt" data-stagger="up">
    <span class="kick">من الورق للهدية</span>
    <h2>بنبني الهدية من التفاصيل الصغيرة</h2>
    <div class="rule"></div>
    <p class="drop">{s['heroP']}</p>
    <p>بتختار الشكل، الورق، والتوزيعة، وبننسّقها معاك خطوة بخطوة لحد ما توصل جاهزة.</p>
    <div style="margin-top:22px"><a class="btn ghost" href="about.html">اعرف أكتر عننا</a></div>
  </div>
</div></section>'''


def sec_cats(s):
    rows = ''.join(f'''<a class="cat-row" href="shop.html?cat={c['id']}" data-anim="up">
    <span class="n">0{i+1}</span>
    <span><h3>{c['label']}</h3><small>{c['sub']}</small></span>
    <span class="go">شوف القسم →</span>
    <span class="thumb"><img src="img/{s['catimgs'][i]}" alt="" loading="lazy"></span></a>''' for i, c in enumerate(s['cats']))
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><span class="kick">فهرس الأقسام</span><h2>اختار القسم</h2></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="cats-index">{rows}</div>
</div></section>'''


def sec_best(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products'][:3]))
    return f'''<section class="sec" style="background:var(--paper2)"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><span class="kick">الأكثر طلبًا</span><h2>حاجات بتتطلب أكتر</h2></div><a class="more" href="shop.html">شوف الكل</a></div>
  <div class="pgrid" data-stagger="up" data-step="90">{cards}</div>
</div></section>'''


def sec_counts(s):
    data = [('4', 'أقسام'), ('6', 'منتجات جاهزة'), ('48', 'ساعة للتنفيذ'), ('100', '% على ذوقك')]
    cells = ''.join(f'<div class="count" data-anim="up" style="--d:{i*80}ms"><b data-count="{n}">0</b><span>{lbl}</span></div>'
                    for i, (n, lbl) in enumerate(data))
    return f'<section class="sec" style="padding-block:0"><div class="wrap counts">{cells}</div></section>'


def sec_quote(s):
    return f'''<section class="sec quote"><div class="wrap">
  <p data-anim="up">«الهدية مش بس الحاجة اللي جوه — الشكل اللي بتوصل بيه هو أول كلمة»</p>
  <div class="small" data-anim="fade">{s['nameAr']} — {s['place']}</div>
</div></section>'''


def sec_steps(s):
    steps = [('١', 'اختار', 'اختار المنتج والقسم من الموقع.'), ('٢', 'ابعت', f'ابعت التفاصيل على {channel(s)}.'),
             ('٣', 'أكّد', 'نأكد السعر والتوصيل معاك.'), ('٤', 'استلم', 'بنجهّز وبنوصّل في الميعاد.')]
    cells = ''.join(f'<div data-anim="up" style="--d:{i*90}ms"><b class="disp" style="font-size:26px;color:var(--acc)">{n}</b><h3 style="font-size:17px;margin:8px 0 6px">{t}</h3><p class="small">{d}</p></div>'
                    for i, (n, t, d) in enumerate(steps))
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><span class="kick">إزاي بنشتغل</span><h2>أربع خطوات</h2></div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px" data-stagger="up">{cells}</div>
</div></section>'''


def sec_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'التوصيل بيتفق عليه حسب المكان على {channel(s)} قبل التنفيذ.'),
             ('السعر ثابت؟', 'السعر بيتحدد حسب الهدية والتغليف، فبنأكده معاك قبل ما نبدأ.'),
             ('ينفع أطلب بموعد معين؟', 'أيوه، اكتب التاريخ والمناسبة وأحنا نظبط الميعاد.')]
    return f'''<section class="sec" style="padding-top:0"><div class="wrap two">
  <div data-anim="up"><span class="kick">أسئلة</span><h2 style="font-size:clamp(24px,3.6vw,38px);margin-top:8px">أسئلة بتتكرر</h2>
  <p class="small" style="margin-top:12px">لو سؤالك مش هنا، ابعتهولنا على {channel(s)}.</p></div>
  <div data-anim="fade">{faq_block(s, items)}</div>
</div></section>'''


def page_index(s):
    body = (sec_hero(s) + sec_marquee(s) + sec_editorial(s) + sec_cats(s) + sec_best(s)
            + sec_counts(s) + sec_quote(s) + sec_steps(s) + sec_faq(s))
    return shell(s, f"{s['nameAr']} — {s['tagline']}", s['heroP'], 'index.html', body)


def page_shop(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'المنتجات')])}
  <div class="page-h" data-anim="up"><h1>كل المنتجات</h1><p>اختار القسم، وكل منتج ليه صفحته وتفاصيله.</p></div>
  <div id="filters" class="filters"></div><p id="fcount" class="small" style="padding:12px 0"></p>
  <div class="grid" id="shop-grid"></div>
</div></section>'''
    return shell(s, f"المنتجات — {s['nameAr']}", 'كل منتجات فابريكا', 'shop.html', body)


def page_product(s, p):
    gal = [f"{p['img']}.jpg"] + s['alts'][:3]
    thumbs = ''.join(f'<img class="{"on" if i == 0 else ""}" src="img/{g}" data-src="img/{g}" alt="{p["name"]}" loading="lazy">' for i, g in enumerate(gal))
    rel = [x for x in s['products'] if x['id'] != p['id']][:3]
    cards = ''.join(product_card(s, x, i) for i, x in enumerate(rel))
    contents = ''.join(f'<li>{c}</li>' for c in p['contents'])
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('shop.html', 'المنتجات'), (None, p['name'])])}
  <div class="pdp">
    <div class="gallery" data-anim="fade">
      <div class="main"><img src="img/{gal[0]}" alt="{p['name']}"></div>
      <div class="thumbs">{thumbs}</div>
    </div>
    <div class="pdp-info" data-stagger="up" data-buy-anchor>
      <span class="kick">{p['catLabel']}</span>
      <h1>{p['name']}</h1>
      <p class="blurb">{p['blurb']}</p>
      <div class="pdp-price">{price_label(s)}</div>
      <div class="pdp-acts">
        <button class="btn dark" data-add="{p['id']}">ضيفه للسلة</button>
        <a class="btn ghost" href="{cta_link(s, 'عايز أطلب ' + p['name'])}" target="_blank" rel="noopener">اطلبه على {channel(s)}</a>
      </div>
      <p class="small" style="margin-top:14px">{s['orderNote']}</p>
      <div class="contents"><h2>إيه اللي جوه</h2><ul>{contents}</ul></div>
    </div>
  </div>
</div></section>
<section class="sec" style="background:var(--paper2)"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><span class="kick">ممكن يعجبك</span><h2>من نفس المتجر</h2></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="pgrid" data-stagger="up">{cards}</div>
</div></section>
<div class="buybar" data-buybar><div class="wrap"><b>{p['name']}</b>
  <button class="btn solid" data-add="{p['id']}">ضيفه للسلة</button></div></div>'''
    return shell(s, f"{p['name']} — {s['nameAr']}", p['blurb'], 'shop.html', body)


def page_cart(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'السلة')])}
  <div class="page-h" data-anim="up"><h1>السلة</h1><p>راجع القطع، وبعدها كمّل بيانات الطلب.</p></div>
  <div class="two"><div id="cart-page"></div>
    <div class="panel"><h3>ملاحظات</h3><p class="small">السعر بيتحدد حسب الطلب وبيتأكد على {channel(s)}. التوصيل بيتفق عليه حسب المكان.</p>
    <div class="rule"></div><a class="btn dark" href="checkout.html" style="width:100%;justify-content:center">كمّل الطلب</a></div>
  </div>
</div></section>'''
    return shell(s, f"السلة — {s['nameAr']}", 'سلة المشتريات', 'cart.html', body)


def page_checkout(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('cart.html', 'السلة'), (None, 'إتمام الطلب')])}
  <div class="page-h" data-anim="up"><h1>إتمام الطلب</h1><p>بياناتك بتتبعت مع الطلب على {channel(s)}.</p></div>
  <div id="checkout-page"></div>
</div></section>'''
    return shell(s, f"إتمام الطلب — {s['nameAr']}", 'إتمام الطلب', 'checkout.html', body)


def page_about(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'مين إحنا')])}
  <div class="page-h" data-anim="up"><h1>{s['nameAr']}</h1><p>{s['tagline']}</p></div>
  <div class="editorial" style="margin-top:10px">
    <div class="shot" data-anim="clip"><img src="img/banner.jpg" alt="" loading="lazy"></div>
    <div class="txt" data-anim="up"><p class="drop">{s['heroP']}</p><div class="rule"></div>
      <p>بنشتغل على الطلبات المخصّصة: بتختار، بتبعت التفاصيل، وأحنا بنجهّز ونأكد السعر والتسليم قبل التنفيذ.</p></div>
  </div>
  <div class="two" style="margin-top:50px">
    <div class="prose" data-anim="up"><h2>بنشتغل إزاي</h2><ul>
      <li>بتختار المنتج من الموقع وتشوف تفاصيله وصوره.</li>
      <li>بتبعت المناسبة والاسم والتاريخ على {channel(s)}.</li>
      <li>بنأكد السعر والتوصيل، وبعدها بنجهّز الطلب.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:100ms"><h2>الأقسام</h2><ul>{''.join(f'<li>{c["label"]} — {c["sub"]}</li>' for c in s['cats'])}</ul></div>
  </div>
</div></section>'''
    return shell(s, f"مين إحنا — {s['nameAr']}", s['tagline'], 'about.html', body)


def page_contact(s):
    rows = []
    if s['wa']:
        rows.append(f'<li><b>واتساب</b><a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">{s["phone"]}</a></li>')
        rows.append(f'<li><b>اتصال</b><a href="tel:{s["phone"]}">{s["phone"]}</a></li>')
    else:
        rows.append(f'<li><b>إنستجرام</b><a href="{s["ig"]}" target="_blank" rel="noopener">@{s["ig"].rstrip("/").split("/")[-1]}</a></li>')
    rows.append(f'<li><b>المكان</b><span>{s["city"]}</span></li>')
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'اتصل بنا')])}
  <div class="page-h" data-anim="up"><h1>اتصل بنا</h1><p>أسرع طريقة للطلب أو السؤال هي {channel(s)}.</p></div>
  <div class="two" style="margin-top:16px">
    <div data-anim="up"><ul class="prose">{''.join(rows)}</ul>
      <div class="rule"></div><p class="small">{s['orderNote']}</p></div>
    <div class="panel" data-anim="up" style="--d:90ms"><h3>ابعت الطلب</h3>
      <p class="small">اكتب المناسبة والتاريخ والاسم لو الهدية مخصّصة، وأحنا نرد عليك بالسعر.</p>
      <div class="rule"></div><a class="btn dark" style="width:100%;justify-content:center" href="{cta_link(s)}" target="_blank" rel="noopener">افتح {channel(s)}</a></div>
  </div>
</div></section>'''
    return shell(s, f"اتصل بنا — {s['nameAr']}", 'طرق التواصل', 'contact.html', body)


def page_shipping(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'الشحن')])}
  <div class="page-h" data-anim="up"><h1>الشحن والتوصيل</h1><p>بنوصّل لكل مكان بنتفق عليه، والتكلفة بتتحدد حسب المكان والطلب.</p></div>
  <div class="two" style="margin-top:16px">
    <div class="prose" data-anim="up"><h2>إزاي بيتم</h2><ul>
      <li>بتأكد العنوان على {channel(s)}.</li><li>بنحدد ميعاد التسليم.</li><li>الطلب المخصّص بياخد وقت تجهيز حسب الشغل.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:90ms"><h2>ملاحظات</h2><ul>
      <li>التوصيل خارج {s['place']} بيتفق عليه.</li><li>بنأكد السعر النهائي قبل التنفيذ.</li><li>بنبعت صورة الشغل قبل التسليم لو الطلب مخصّص.</li></ul></div>
  </div>
</div></section>'''
    return shell(s, f"الشحن — {s['nameAr']}", 'الشحن والتوصيل', 'shipping.html', body)


def page_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'التوصيل بيتفق عليه حسب المكان على {channel(s)}.'),
             ('السعر ثابت؟', 'السعر بيتحدد حسب الهدية والتغليف، فبنأكده قبل التنفيذ.'),
             ('ينفع أطلب بموعد معين؟', 'أيوه، اكتب التاريخ والمناسبة.'),
             ('بتقبلوا تعديل بعد الطلب؟', 'التعديل ممكن قبل بدء التجهيز.'),
             ('في ضمان؟', 'لو حصل خطأ في الشغل بنصلحه.')]
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'أسئلة شائعة')])}
  <div class="page-h" data-anim="up"><h1>أسئلة شائعة</h1></div>
  <div style="max-width:820px" data-anim="fade">{faq_block(s, items)}</div>
</div></section>'''
    return shell(s, f"أسئلة شائعة — {s['nameAr']}", 'أسئلة شائعة', 'faq.html', body)


def page_offers(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'عروض ومناسبات')])}
  <div class="page-h" data-anim="up"><h1>عروض ومناسبات</h1><p>بوكسات وتوزيعات للمناسبات: تخرج، عرايس، أعياد ميلاد، وهدايا شركات.</p></div>
  <div class="mq" style="margin:20px 0" data-marquee>{mq(['تخرج', 'عرايس', 'أعياد ميلاد', 'شركات', 'توزيعات'])}</div>
  <div class="grid" data-stagger="up">{cards}</div>
</div></section>'''
    return shell(s, f"عروض ومناسبات — {s['nameAr']}", 'عروض ومناسبات', 'offers.html', body)


def build():
    s = by_id('fapreca')
    s['dir'] = 'fapreca-new'
    d = assets(s, {'style.css': CSS})
    pages = {'index.html': page_index(s), 'shop.html': page_shop(s), 'cart.html': page_cart(s),
             'checkout.html': page_checkout(s), 'about.html': page_about(s), 'contact.html': page_contact(s),
             'shipping.html': page_shipping(s), 'faq.html': page_faq(s), 'offers.html': page_offers(s)}
    for p in s['products']:
        pages[f"product-{p['id']}.html"] = page_product(s, p)
    for name, html in pages.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(html)
    print('fapreca', len(pages), 'pages ->', d)


import os  # noqa
if __name__ == '__main__':
    build()
