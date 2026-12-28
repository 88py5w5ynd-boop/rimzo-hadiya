# -*- coding: utf-8 -*-
"""ديور بابا المجال — ستايل كلاسيك: هيدر بحث أولًا، هيرو مقسوم بإطار مزدوج، فواصل زخرفية، لمسات ذهبية"""
import os
from common import (head, scripts, crumb, product_card, faq_block, words, mq, assets,
                    price_label, channel, cta_link, LINKS, V, by_id)

FONTS = 'Amiri:wght@400;700&family=Almarai:wght@300;400;700;800'
ACCENT = '#8C1B34'

CSS = r"""
:root{--bg:#FBF6F0;--paper:#FFFDFA;--soft:#F5EADF;--ink:#3B1F2B;--muted:#8C7280;--wine:#8C1B34;--gold:#C8A24A;--line:#E7D9C9}
body{--cardbg:#FFFDFA;--soft:var(--soft);--line:var(--line);--fd:'Amiri';--acc:var(--wine);--accon:#fff;--accink:var(--wine);--chipbg:#F5EADF;--chipink:#8C1B34;--cr:0px;--pill:0px;
  background:var(--bg);color:var(--ink);font-family:'Almarai',system-ui,sans-serif;font-weight:300;font-size:15.5px;line-height:1.95}
h1,h2,h3,h4{font-family:'Amiri',Georgia,serif;font-weight:700;line-height:1.35}
.wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.small{font-size:12.5px;color:var(--muted)}
.kick{font-size:10.5px;letter-spacing:3px;text-transform:uppercase;color:var(--gold)}
/* header: search first */
.hdr{position:sticky;top:0;z-index:130;background:rgba(251,246,240,.96);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);transition:box-shadow .35s}
.hdr.is-shrunk{box-shadow:0 16px 30px -26px rgba(59,31,43,.6)}
.hdr-top{display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;padding:14px 0;transition:padding .35s}
.hdr.is-shrunk .hdr-top{padding:8px 0}
.brand{display:flex;align-items:center;gap:10px}
.brand .brand-mark{width:40px;height:40px;border:1px solid var(--gold);color:var(--wine);display:grid;place-items:center;font-family:'Amiri';font-size:17px;font-weight:700}
.brand b{font-family:'Amiri';font-size:19px;letter-spacing:.4px}
.brand small{display:block;font-size:10px;letter-spacing:2.4px;color:var(--muted);text-transform:uppercase}
.searchbar{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--paper);padding:9px 14px;border-radius:2px;max-width:520px;width:100%;justify-self:center}
.searchbar input{border:0;outline:0;background:none;font:inherit;font-size:13px;width:100%}
.searchbar span{color:var(--muted);font-size:13px}
.hacts{display:flex;gap:8px;align-items:center}
.hacts a,.hacts button{font-size:11.5px;letter-spacing:1.4px;text-transform:uppercase;border:1px solid var(--line);padding:9px 14px;transition:.25s;color:var(--ink)}
.hacts a:hover{background:var(--wine);color:#fff;border-color:var(--wine)}
.hacts .cartlink b{color:var(--wine);font-weight:700}
.burger{display:none}
.navbar{border-top:1px solid var(--line);padding:10px 0;transition:max-height .4s,opacity .3s,padding .35s}
.navbar ul{display:flex;justify-content:center;gap:30px;flex-wrap:wrap}
.navbar a{font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:var(--muted);position:relative;padding:4px 0}
.navbar a::after{content:"";position:absolute;inset-inline:0;bottom:0;height:1px;background:var(--gold);transform:scaleX(0);transition:transform .35s}
.navbar a:hover::after,.navbar a.on::after{transform:scaleX(1)}
.navbar a.on,.navbar a:hover{color:var(--ink)}
.hdr.is-shrunk .navbar{max-height:0;opacity:0;padding:0;overflow:hidden;border-color:transparent}
/* drawer */
.scrim{position:fixed;inset:0;background:rgba(59,31,43,.45);opacity:0;visibility:hidden;transition:.3s;z-index:180}
.scrim.show{opacity:1;visibility:visible}
.drawer{position:fixed;top:0;inset-inline-end:0;height:100%;width:min(330px,86vw);background:var(--bg);z-index:190;padding:22px;display:flex;flex-direction:column;transform:translateX(-102%);transition:transform .5s cubic-bezier(.22,.61,.36,1);visibility:hidden}
.drawer.open{transform:none;visibility:visible}
.drawer a{display:block;padding:12px 0;border-bottom:1px solid var(--line);font-size:14px}
/* ornaments */
.orn{display:flex;align-items:center;gap:12px;justify-content:center;color:var(--gold)}
.orn::before,.orn::after{content:"";height:1px;width:64px;background:var(--gold);opacity:.7}
.orn span{width:7px;height:7px;border:1px solid var(--gold);transform:rotate(45deg);display:block}
/* hero */
.hero{padding:clamp(26px,4vw,54px) 0 clamp(30px,5vw,64px)}
.hero-in{display:grid;grid-template-columns:1fr 1.05fr;gap:clamp(22px,4vw,52px);align-items:center}
.hero .panel{border:1px solid var(--gold);padding:clamp(22px,3.4vw,40px);position:relative;background:var(--paper)}
.hero .panel::after{content:"";position:absolute;inset:7px;border:1px solid var(--line);pointer-events:none}
.hero h1{font-size:clamp(28px,4.6vw,50px);line-height:1.25;margin-top:14px}
.hero h1 em{font-style:italic;color:var(--wine)}
.hero p{color:var(--muted);margin-top:14px;font-size:14.5px}
.hero-cta{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.hero-art{position:relative;padding:12px;border:1px solid var(--line);background:var(--paper)}
.hero-art::after{content:"";position:absolute;inset:6px;border:1px solid var(--gold);opacity:.45;pointer-events:none}
.hero-art .shot{overflow:hidden;aspect-ratio:4/3.6}
.hero-art .shot img{width:100%;height:100%;object-fit:cover}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;border:1px solid var(--wine);background:var(--wine);color:#fff;transition:.3s;font-family:'Almarai';font-weight:700}
.btn:hover{background:#741528}
.btn.ghost{background:none;color:var(--wine)}
.btn.ghost:hover{background:var(--wine);color:#fff}
.btn.gold{background:none;border-color:var(--gold);color:var(--ink)}
.btn.gold:hover{background:var(--gold);color:#fff;border-color:var(--gold)}
/* sections */
.sec{padding:clamp(40px,6vw,80px) 0}
.sec-head{text-align:center;margin-bottom:34px}
.sec-head h2{font-size:clamp(24px,3.6vw,36px);margin-top:10px}
.sec-head p{color:var(--muted);font-size:13px;margin-top:6px}
/* grid */
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3vw,34px)}
.pcard{background:var(--paper);border:1px solid var(--line);padding:10px;transition:box-shadow .4s,border-color .4s}
.pcard:hover{border-color:var(--gold);box-shadow:0 24px 44px -34px rgba(59,31,43,.5)}
.pcard .pimg{aspect-ratio:4/4.6;background:var(--soft)}
.pcard .pimg img{width:100%;height:100%;object-fit:cover}
.pcard .pbody{padding:14px 6px 6px;text-align:center;display:grid;gap:3px}
.pcard .pcat{font-size:9.5px;letter-spacing:2.6px;text-transform:uppercase;color:var(--gold);justify-self:center}
.pcard h3{font-size:16px}
.pcard .pprice{font-size:11.5px;color:var(--muted)}
.pcard .quick{position:absolute;inset-inline:10px;bottom:10px;background:var(--wine);color:#fff;padding:10px;font-size:11.5px;letter-spacing:1.4px;text-transform:uppercase;text-align:center}
/* category frames */
.frames{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2.6vw,28px)}
.frame{position:relative;padding:10px;border:1px solid var(--line);background:var(--paper);transition:.4s}
.frame:hover{border-color:var(--gold)}
.frame .shot{overflow:hidden;aspect-ratio:16/9;background:var(--soft)}
.frame .shot img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(.22,.61,.36,1)}
.frame:hover .shot img{transform:scale(1.04)}
.frame .cap{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:12px 4px 2px}
.frame .cap b{font-family:'Amiri';font-size:17px}
.frame .cap small{font-size:11px;color:var(--muted)}
.frame .cap span{font-size:11px;color:var(--gold);letter-spacing:1.4px}
/* quote */
.quote{padding:clamp(36px,5vw,64px) 0;text-align:center;background:var(--soft);border-block:1px solid var(--line)}
.quote p{font-family:'Amiri';font-size:clamp(19px,2.8vw,30px);line-height:1.6;max-width:28ch;margin:18px auto 0}
/* why */
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3vw,34px);text-align:center}
.why .w{border:1px solid var(--line);padding:26px 20px;background:var(--paper)}
.why .w b{display:block;font-family:'Amiri';font-size:19px;margin-bottom:8px}
.why .w p{font-size:12.5px;color:var(--muted)}
.why .w i{font-style:normal;color:var(--gold);font-family:'Amiri';font-size:22px;display:block;margin-bottom:10px}
/* banner */
.banner{position:relative;height:clamp(280px,46vh,440px);overflow:hidden;border-block:1px solid var(--line)}
.banner img{width:100%;height:100%;object-fit:cover}
.banner .cap{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:linear-gradient(180deg,rgba(59,31,43,.35),rgba(59,31,43,.62));color:#fff;padding:20px}
.banner .cap p{font-family:'Amiri';font-size:clamp(19px,3vw,32px);max-width:26ch;margin:14px auto 0}
/* footer */
.foot{background:var(--ink);color:#F3E7DE;padding:clamp(34px,5vw,62px) 0 24px;margin-top:20px}
.foot-in{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.1fr;gap:26px}
.foot h4{font-family:'Amiri';font-size:14px;color:var(--gold);margin-bottom:10px}
.foot a{display:block;padding:5px 0;font-size:12.5px;color:rgba(243,231,222,.8)}
.foot a:hover{color:#fff}
.foot .big{font-family:'Amiri';font-size:clamp(24px,3.6vw,36px)}
.foot-bot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:26px;padding-top:14px;border-top:1px solid rgba(243,231,222,.16);font-size:11px;color:rgba(243,231,222,.6)}
/* pages */
.crumb{font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:var(--muted);padding:20px 0 0}
.crumb a{color:var(--ink)}
.crumb i{font-style:normal;margin:0 8px;opacity:.5}
.page-h{padding:20px 0 6px;text-align:center}
.page-h h1{font-size:clamp(26px,4.4vw,44px)}
.page-h p{color:var(--muted);margin-top:8px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4vw,48px)}
.prose p{color:var(--muted);margin-bottom:14px}
.prose h2{font-size:clamp(19px,2.6vw,26px);margin:24px 0 10px}
.prose li{padding:10px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.filters{display:flex;gap:8px;flex-wrap:wrap;padding:10px 0 18px;justify-content:center}
.filters button{padding:9px 16px;border:1px solid var(--line);font-size:11.5px;letter-spacing:1.2px;text-transform:uppercase;background:var(--paper);transition:.25s}
.filters button.on,.filters button:hover{background:var(--wine);color:#fff;border-color:var(--wine)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3vw,34px)}
/* pdp */
.pdp{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(20px,4vw,52px);align-items:start;padding-top:12px}
.gallery{padding:10px;border:1px solid var(--line);background:var(--paper)}
.gallery .main{overflow:hidden;aspect-ratio:4/4.4;background:var(--soft)}
.gallery .main img{width:100%;height:100%;object-fit:cover;transition:opacity .35s}
.gallery .thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
.gallery .thumbs img{aspect-ratio:1/1;object-fit:cover;cursor:pointer;opacity:.55;border:1px solid transparent;transition:.3s}
.gallery .thumbs img.on,.gallery .thumbs img:hover{opacity:1;border-color:var(--gold)}
.pdp-info h1{font-size:clamp(24px,3.6vw,38px);margin:8px 0 8px}
.pdp-info .blurb{color:var(--muted);font-size:14px}
.pdp-price{border-block:1px solid var(--line);padding-block:16px;margin:18px 0;font-family:'Amiri';font-size:19px;color:var(--wine)}
.pdp-acts{display:grid;gap:10px}
.contents{margin-top:20px}
.contents h2{font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:var(--gold);margin-bottom:8px}
.contents li{padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.panel{border:1px solid var(--line);background:var(--paper);padding:22px}
.panel h3{font-family:'Amiri';font-size:17px;margin-bottom:8px}
.buybar{background:var(--ink);color:#fff;padding:11px 0}
.buybar .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px}
.buybar b{font-family:'Amiri';font-size:15px}
@media(max-width:1000px){
  .hero-in{grid-template-columns:1fr}
  .hero-art{order:-1}
  .pgrid,.grid{grid-template-columns:1fr 1fr}
  .pdp{grid-template-columns:1fr}
  .frames{grid-template-columns:1fr}
  .why{grid-template-columns:1fr}
  .foot-in{grid-template-columns:1fr 1fr}
  .two{grid-template-columns:1fr}
}
@media(max-width:900px){
  .navbar{display:none}
  .burger{display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);width:38px;height:38px;font-size:15px}
  .searchbar{display:none}
  .hdr-top{grid-template-columns:auto auto;justify-content:space-between}
}
@media(max-width:620px){
  .wrap{width:calc(100% - 26px)}
  .pgrid,.grid{grid-template-columns:1fr 1fr;gap:14px}
  .pcard{padding:7px}
  .pcard h3{font-size:14px}
  .foot-in{grid-template-columns:1fr}
  .hero .panel{padding:20px}
}
"""


def header(s, active):
    nav = ''.join(f'<li><a class="{"on" if h == active else ""}" href="{h}">{l}</a></li>' for h, l in LINKS)
    dr = ''.join(f'<a href="{h}">{l}</a>' for h, l in LINKS)
    return f'''<header class="hdr" id="hdr">
  <div class="wrap hdr-top">
    <a class="brand" href="index.html"><span class="brand-mark">{s['mark'][:2]}</span><span><b>{s['nameAr']}</b><small>{s['sub']}</small></span></a>
    <div class="searchbar"><span>⌕</span><input id="q" type="search" placeholder="دوّر على هدية أو اكسسوار" aria-label="بحث"></div>
    <div class="hacts"><a class="cartlink" href="cart.html">السلة <b data-cart-count>0</b></a>
      <a href="{cta_link(s)}" target="_blank" rel="noopener">{channel(s)}</a>
      <button class="burger" id="menu-btn" aria-label="القائمة" aria-expanded="false">☰</button></div>
  </div>
  <nav class="navbar"><ul>{nav}</ul></nav>
</header>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true">
  <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--line)">
    <b style="font-family:'Amiri';font-size:17px">{s['nameAr']}</b><button id="dr-close" aria-label="إغلاق">✕</button></div>
  {dr}
  <a class="btn" style="margin-top:18px" href="{cta_link(s)}" target="_blank" rel="noopener">{'اطلب على ' + channel(s)}</a>
</aside>'''


NAVJS = """
(function(){
  var d=document.getElementById('drawer'),s=document.getElementById('scrim'),b=document.getElementById('menu-btn'),x=document.getElementById('dr-close');
  function op(){d.classList.add('open');s.classList.add('show');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function cl(){d.classList.remove('open');s.classList.remove('show');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  if(b){b.addEventListener('click',op);x.addEventListener('click',cl);s.addEventListener('click',cl);document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});}
  var q=document.getElementById('q');
  if(q){q.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.value.trim())location.href='shop.html';});}
  var th=document.querySelectorAll('.gallery .thumbs img');
  th.forEach(function(im){im.addEventListener('click',function(){
    var mm=document.querySelector('.gallery .main img');if(mm){mm.style.opacity=0;setTimeout(function(){mm.src=im.getAttribute('data-src')||im.src;mm.style.opacity=1;},180);}
    th.forEach(function(o){o.classList.remove('on');});im.classList.add('on');});});
})();
"""


def foot(s):
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    contact = (f'<a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">واتساب {s["phone"]}</a><a href="tel:{s["phone"]}">اتصال</a>'
               if s['wa'] else f'<a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام</a>')
    return f'''<footer class="foot"><div class="wrap foot-in">
  <div><div class="big">{s['nameAr']}</div><p class="small" style="color:rgba(243,231,222,.7);margin-top:12px;max-width:34ch">{s['tagline']} — بنجهّز الطلبات وبنأكد السعر على {channel(s)}.</p></div>
  <div><h4>الأقسام</h4>{cats}</div>
  <div><h4>المتجر</h4><a href="shop.html">كل المنتجات</a><a href="offers.html">عروض</a><a href="shipping.html">الشحن</a><a href="faq.html">أسئلة</a></div>
  <div><h4>تواصل</h4>{contact}<a href="about.html">مين إحنا</a><a href="contact.html">اتصل بنا</a></div>
</div><div class="wrap foot-bot"><span>© {s['nameAr']} — {s['place']}</span><span>الأسعار والتوصيل بيتأكدوا على {channel(s)}</span></div></footer>'''


def shell(s, title, desc, active, body, extra=''):
    return (head(s, title, desc, FONTS, ACCENT, f'page-{active.replace(".html","")}')
            + header(s, active) + '<main>' + body + '</main>' + foot(s)
            + scripts(f'<script>{NAVJS}</script>{extra}'))


def orn():
    return '<div class="orn"><span></span></div>'


def sec_hero(s):
    return f'''<section class="hero"><div class="wrap hero-in">
  <div class="panel" data-stagger="up">
    <span class="kick">ورد واكسسوار وميك اب — {s['place']}</span>
    <h1 class="words">{words(s['heroLine1'], 120, 95)} <em>{words(s['heroLine2'], 340, 95)}</em></h1>
    <p>{s['heroP']}</p>
    <div class="hero-cta"><a class="btn" href="shop.html">المنتجات</a>
      <a class="btn ghost" href="{cta_link(s)}" target="_blank" rel="noopener">اطلب على {channel(s)}</a></div>
  </div>
  <div class="hero-art" data-anim="scale"><div class="shot"><img src="img/hero.jpg" alt="{s['nameAr']}"></div></div>
</div></section>'''


def sec_quote(s):
    return f'''<section class="quote"><div class="wrap">
  {orn()}
  <p data-anim="up">«الهدية اللي بتتفكر — بتبدأ من اختيار صغير ومزاج حلو»</p>
  <div class="small" style="margin-top:14px;letter-spacing:2px" data-anim="fade">{s['nameAr']} — {s['place']}</div>
</div></section>'''


def sec_best(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products'][:3]))
    return f'''<section class="sec"><div class="wrap">
  <div class="sec-head" data-anim="up">{orn()}<h2>مختارات ديور</h2><p>حاجات بنجهّزها أكتر من غيرها</p></div>
  <div class="pgrid" data-stagger="up" data-step="90">{cards}</div>
  <div style="text-align:center;margin-top:30px"><a class="btn gold" href="shop.html">كل المنتجات</a></div></div></section>'''


def sec_frames(s):
    frames = ''.join(f'''<a class="frame" href="shop.html?cat={c['id']}" data-anim="up" style="--d:{i*80}ms">
      <span class="shot"><img src="img/{s['catimgs'][i]}" alt="{c['label']}" loading="lazy"></span>
      <span class="cap"><span><b>{c['label']}</b><small style="display:block">{c['sub']}</small></span><span>0{i+1}</span></span></a>'''
      for i, c in enumerate(s['cats']))
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up">{orn()}<h2>الأقسام</h2></div>
  <div class="frames" data-stagger="up">{frames}</div></div></section>'''


def sec_banner(s):
    return f'''<section class="banner"><img src="img/banner.jpg" alt="" data-parallax="0.04">
  <div class="cap">{orn()}<p data-anim="up">{s['heroP']}</p></div></section>'''


def sec_why(s):
    items = [('١', 'تجهيز على ذوقك', 'بتختار الشكل والتفاصيل.'),
             ('٢', 'تأكيد قبل التنفيذ', f'السعر والتوصيل بيتأكدوا على {channel(s)}.'),
             ('٣', 'تسليم في الميعاد', 'بنحدد ميعاد التسليم معاك.')]
    cells = ''.join(f'<div class="w" data-anim="up" style="--d:{i*80}ms"><i>{n}</i><b>{t}</b><p>{d}</p></div>'
                    for i, (n, t, d) in enumerate(items))
    return f'<section class="sec"><div class="wrap why" data-stagger="up">{cells}</div></section>'


def sec_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، والتوصيل بيتفق عليه على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب الطلب وبيتأكد قبل التنفيذ.'),
             ('ينفع أطلب بموعد؟', 'أيوه، اكتب التاريخ والمناسبة.')]
    return f'''<section class="sec" style="padding-top:0"><div class="wrap two">
  <div data-anim="up">{orn()}<h2 style="font-size:clamp(22px,3.2vw,32px);margin-top:10px">أسئلة شائعة</h2>
    <p class="small" style="margin-top:10px">كلّمنا على {channel(s)} لأي سؤال.</p></div>
  <div data-anim="fade">{faq_block(s, items)}</div></div></section>'''


def page_index(s):
    body = sec_hero(s) + sec_quote(s) + sec_best(s) + sec_frames(s) + sec_banner(s) + sec_why(s) + sec_faq(s)
    return shell(s, f"{s['nameAr']} — {s['tagline']}", s['heroP'], 'index.html', body)


def page_shop(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'المنتجات')])}
  <div class="page-h" data-anim="up"><h1>المنتجات</h1><p>ورد، اكسسوار، ميك اب، وهدايا بتتجهّز على ذوقك.</p></div>
  <div id="filters" class="filters"></div><p id="fcount" class="small" style="text-align:center;padding-bottom:12px"></p>
  <div class="grid" id="shop-grid"></div></div></section>'''
    return shell(s, f"المنتجات — {s['nameAr']}", 'منتجات ديور', 'shop.html', body)


def page_product(s, p):
    gal = [f"{p['img']}.jpg"] + s['alts'][:3]
    thumbs = ''.join(f'<img class="{"on" if i == 0 else ""}" src="img/{g}" data-src="img/{g}" alt="{p["name"]}" loading="lazy">' for i, g in enumerate(gal))
    rel = [x for x in s['products'] if x['id'] != p['id']][:3]
    cards = ''.join(product_card(s, x, i) for i, x in enumerate(rel))
    contents = ''.join(f'<li>{c}</li>' for c in p['contents'])
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), ('shop.html', 'المنتجات'), (None, p['name'])])}
  <div class="pdp">
    <div class="gallery" data-anim="fade"><div class="main"><img src="img/{gal[0]}" alt="{p['name']}"></div>
      <div class="thumbs">{thumbs}</div></div>
    <div class="pdp-info" data-stagger="up" data-buy-anchor>
      <span class="kick">{p['catLabel']}</span><h1>{p['name']}</h1><p class="blurb">{p['blurb']}</p>
      <div class="pdp-price">{price_label(s)}</div>
      <div class="pdp-acts"><button class="btn" data-add="{p['id']}">ضيفه للسلة</button>
        <a class="btn ghost" href="{cta_link(s, 'عايز أطلب ' + p['name'])}" target="_blank" rel="noopener">اطلبه على {channel(s)}</a></div>
      <p class="small" style="margin-top:12px">{s['orderNote']}</p>
      <div class="contents"><h2>إيه اللي جوه</h2><ul>{contents}</ul></div>
    </div></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up">{orn()}<h2>ممكن يعجبك كمان</h2></div>
  <div class="pgrid" data-stagger="up">{cards}</div></div></section>
<div class="buybar" data-buybar><div class="wrap"><b>{p['name']}</b><button class="btn" data-add="{p['id']}">ضيفه للسلة</button></div></div>'''
    return shell(s, f"{p['name']} — {s['nameAr']}", p['blurb'], 'shop.html', body)


def page_cart(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'السلة')])}
  <div class="page-h" data-anim="up"><h1>السلة</h1><p>راجع القطع، وبعدها كمّل بيانات الطلب.</p></div>
  <div class="two"><div id="cart-page"></div>
    <div class="panel"><h3>ملاحظات</h3><p class="small">السعر بيتحدد حسب الطلب وبيتأكد على {channel(s)}.</p>
      <div style="margin-top:14px"><a class="btn" href="checkout.html" style="width:100%">كمّل الطلب</a></div></div></div>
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
    <div class="panel" data-anim="up" style="--d:80ms"><h3>ابعت الطلب</h3><p class="small">اكتب المناسبة والتاريخ والاسم.</p>
      <div style="margin-top:14px"><a class="btn" style="width:100%" href="{cta_link(s)}" target="_blank" rel="noopener">افتح {channel(s)}</a></div></div></div>
</div></section>'''
    return shell(s, f"اتصل بنا — {s['nameAr']}", 'تواصل', 'contact.html', body)


def page_shipping(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'الشحن')])}
  <div class="page-h" data-anim="up"><h1>الشحن والتوصيل</h1><p>التكلفة حسب المكان والطلب، وبتتأكد قبل التنفيذ.</p></div>
  <div class="two" style="margin-top:16px"><div class="prose" data-anim="up"><h2>إزاي بيتم</h2><ul><li>بتأكد العنوان على {channel(s)}.</li><li>بنحدد ميعاد التسليم.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:80ms"><h2>ملاحظات</h2><ul><li>التوصيل خارج {s['place']} بيتفق عليه.</li><li>الطلب المخصّص بياخد وقت تجهيز.</li></ul></div></div>
</div></section>'''
    return shell(s, f"الشحن — {s['nameAr']}", 'الشحن', 'shipping.html', body)


def page_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب الطلب.'),
             ('ينفع أطلب بموعد؟', 'أيوه.'),
             ('في تغليف هدية؟', 'أيوه، وبيتنسّق على حسب المناسبة.'),
             ('في ضمان؟', 'لو حصل خطأ في الشغل بنصلحه.')]
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'أسئلة شائعة')])}
  <div class="page-h" data-anim="up"><h1>أسئلة شائعة</h1></div>
  <div style="max-width:780px;margin-inline:auto" data-anim="fade">{faq_block(s, items)}</div></div></section>'''
    return shell(s, f"أسئلة شائعة — {s['nameAr']}", 'أسئلة', 'faq.html', body)


def page_offers(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'عروض ومناسبات')])}
  <div class="page-h" data-anim="up"><h1>عروض ومناسبات</h1><p>بوكيهات وهدايا للمناسبات: عرايس، تخرج، وأعياد ميلاد.</p></div>
  <div class="grid" style="margin-top:20px" data-stagger="up">{cards}</div></div></section>'''
    return shell(s, f"عروض ومناسبات — {s['nameAr']}", 'عروض', 'offers.html', body)


def build():
    s = by_id('deor')
    s['dir'] = 'deor-new'
    d = assets(s, {'style.css': CSS})
    pages = {'index.html': page_index(s), 'shop.html': page_shop(s), 'cart.html': page_cart(s),
             'checkout.html': page_checkout(s), 'about.html': page_about(s), 'contact.html': page_contact(s),
             'shipping.html': page_shipping(s), 'faq.html': page_faq(s), 'offers.html': page_offers(s)}
    for p in s['products']:
        pages[f"product-{p['id']}.html"] = page_product(s, p)
    for name, html in pages.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(html)
    print('deor', len(pages), 'pages ->', d)


if __name__ == '__main__':
    build()
