# -*- coding: utf-8 -*-
"""ميو — ستايل مرح: كروت مدورة جدًا، سلايدر أفقي للأقسام، بادجات ملوّنة، منيو ملء الشاشة"""
import os
from common import (head, scripts, crumb, product_card, faq_block, words, mq, assets,
                    price_label, channel, cta_link, LINKS, V, by_id)

FONTS = 'Baloo+Bhaijaan+2:wght@400;500;600;700;800&family=Almarai:wght@300;400;700;800'
ACCENT = '#7A4BFF'

CSS = r"""
:root{--bg:#FBF5FF;--card:#FFFFFF;--ink:#221A33;--muted:#7A6E92;--p:#7A4BFF;--pink:#FF7A9C;--mint:#2FC2A3;--sun:#FFC24B;--line:#EDE2FA;--r:26px}
body{--cardbg:#fff;--soft:#F4ECFF;--line:var(--line);--fd:'Baloo Bhaijaan 2';--acc:var(--p);--accon:#fff;--accink:var(--p);--chipbg:#F0E6FF;--chipink:#5B33D6;--cr:26px;--pill:40px;background:var(--bg);color:var(--ink);font-family:'Almarai',system-ui,sans-serif;font-size:15.5px;line-height:1.85}
h1,h2,h3,h4{font-family:'Baloo Bhaijaan 2',system-ui,sans-serif;font-weight:700;line-height:1.35;letter-spacing:0}
.wrap{width:min(1200px,100% - 34px);margin-inline:auto}
.small{font-size:12.5px;color:var(--muted)}
.kick{display:inline-flex;align-items:center;gap:8px;background:#F0E6FF;color:#5B33D6;padding:6px 14px;border-radius:40px;font-size:12px;font-weight:700}
/* header */
.hdr{position:sticky;top:0;z-index:120;background:rgba(251,245,255,.94);backdrop-filter:blur(12px)}
.hdr-in{display:flex;align-items:center;gap:12px;padding:14px 0;transition:padding .3s}
.hdr.is-shrunk .hdr-in{padding:8px 0}
.brand{display:flex;align-items:center;gap:9px;font-family:'Baloo Bhaijaan 2';font-weight:800;font-size:21px}
.brand .brand-mark{width:42px;height:42px;border-radius:16px;background:linear-gradient(135deg,#7A4BFF,#FF7A9C);color:#fff;display:grid;place-items:center;font-size:16px;box-shadow:0 10px 20px -12px rgba(122,75,255,.9)}
.brand small{display:block;font-family:'Almarai';font-size:10.5px;color:var(--muted);font-weight:400}
.spill{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:40px;padding:9px 16px;max-width:360px}
.spill input{border:0;outline:0;background:none;font:inherit;font-size:13.5px;width:100%}
.spill i{font-style:normal;color:var(--muted)}
.hacts{display:flex;align-items:center;gap:8px}
.ibtn{width:44px;height:44px;border-radius:16px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font-size:16px;transition:.25s}
.ibtn:hover{background:var(--p);color:#fff;border-color:var(--p)}
.cartlink{position:relative}
.cartlink b{position:absolute;top:-5px;inset-inline-end:-5px;background:var(--pink);color:#fff;font-size:10px;min-width:18px;height:18px;border-radius:10px;display:grid;place-items:center}
.burger{display:none;width:44px;height:44px;border-radius:16px;background:var(--ink);color:#fff;place-items:center;font-size:16px}
/* tabs */
.tabsbar{position:sticky;top:70px;z-index:110;background:rgba(251,245,255,.96);padding:8px 0;border-bottom:1px solid var(--line);transition:top .3s}
.tabs{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.tabs::-webkit-scrollbar{display:none}
.tabs a{white-space:nowrap;padding:9px 16px;border-radius:40px;background:#fff;border:1px solid var(--line);font-size:13px;font-weight:700;transition:.25s}
.tabs a.on,.tabs a:hover{background:var(--p);color:#fff;border-color:var(--p);transform:translateY(-2px)}
/* fullscreen menu */
.fsmenu{position:fixed;inset:0;z-index:200;background:linear-gradient(160deg,#7A4BFF,#5B33D6 55%,#FF7A9C);color:#fff;padding:26px;display:flex;flex-direction:column;opacity:0;visibility:hidden;transform:scale(1.04);transition:.45s cubic-bezier(.22,.61,.36,1)}
.fsmenu.open{opacity:1;visibility:visible;transform:none}
.fsmenu .fs-top{display:flex;justify-content:space-between;align-items:center;font-family:'Baloo Bhaijaan 2';font-size:20px}
.fsmenu .fs-close{width:44px;height:44px;border-radius:16px;background:rgba(255,255,255,.18)}
.fsmenu nav{display:grid;gap:4px;margin-top:30px}
.fsmenu nav a{font-family:'Baloo Bhaijaan 2';font-size:clamp(24px,7vw,38px);padding:8px 0;opacity:0;transform:translateY(16px);transition:.4s}
.fsmenu.open nav a{opacity:1;transform:none}
.fsmenu .fs-foot{margin-top:auto;display:grid;gap:10px}
/* hero */
.hero{padding:clamp(18px,4vw,40px) 0 clamp(30px,5vw,60px)}
.hero-in{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(18px,4vw,44px);align-items:center}
.hero h1{font-size:clamp(30px,5.4vw,58px);line-height:1.12;letter-spacing:-.5px}
.hero h1 em{font-style:normal;color:var(--p)}
.hero p{margin-top:14px;color:var(--muted);font-size:15px;max-width:46ch}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;border-radius:40px;font-size:14px;font-weight:800;font-family:'Baloo Bhaijaan 2';border:1px solid transparent}
.btn.pri{background:var(--p);color:#fff;box-shadow:0 16px 30px -18px rgba(122,75,255,.9)}
.btn.pri:hover{transform:translateY(-2px)}
.btn.soft{background:#fff;color:var(--ink);border-color:var(--line)}
.btn.pink{background:var(--pink);color:#fff}
.hero-art{position:relative}
.hero-art .shot{position:relative;border-radius:40px;overflow:hidden;aspect-ratio:4/4.2;box-shadow:0 40px 70px -50px rgba(34,26,51,.7)}
.hero-art .shot img{width:100%;height:100%;object-fit:cover}
.hero-art .blob{position:absolute;width:180px;height:180px;border-radius:50%;filter:blur(38px);opacity:.6;z-index:-1}
.hero-art .b1{background:#FF7A9C;top:-30px;inset-inline-start:-20px}
.hero-art .b2{background:#2FC2A3;bottom:-24px;inset-inline-end:-16px}
.badge{position:absolute;background:#fff;border-radius:20px;padding:10px 14px;font-size:12px;font-weight:800;box-shadow:0 18px 30px -22px rgba(34,26,51,.8);display:flex;align-items:center;gap:8px}
.badge.a{top:18px;inset-inline-end:14px}
.badge.b{bottom:20px;inset-inline-start:14px}
.badge i{width:9px;height:9px;border-radius:50%;background:var(--mint);display:block;font-style:normal}
/* marquee */
.mq{background:var(--ink);color:#fff;padding:12px 0;font-family:'Baloo Bhaijaan 2';font-size:13.5px}
.mq .mq-track span::after{content:"✺";color:var(--sun);font-size:12px;margin-inline-start:10px}
/* sections */
.sec{padding:clamp(38px,6vw,76px) 0}
.sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px}
.sec-head h2{font-size:clamp(24px,3.8vw,38px);letter-spacing:-.6px}
.sec-head p{color:var(--muted);font-size:13px;margin-top:4px}
.sec-head .more{background:#fff;border:1px solid var(--line);border-radius:40px;padding:9px 16px;font-size:12.5px;font-weight:800;white-space:nowrap}
/* category rail */
.rail{display:flex;gap:14px;padding-bottom:8px}
.rail .cat{flex:0 0 clamp(150px,26vw,210px);background:#fff;border-radius:var(--r);padding:12px;text-align:center;border:1px solid var(--line);transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.rail .cat:hover{transform:translateY(-6px) rotate(-1deg)}
.rail .cat .ph{border-radius:22px;overflow:hidden;aspect-ratio:1/1;background:#F4ECFF}
.rail .cat img{width:100%;height:100%;object-fit:cover}
.rail .cat b{display:block;font-family:'Baloo Bhaijaan 2';font-size:15px;margin-top:10px}
.rail .cat small{display:block;color:var(--muted);font-size:11.5px}
.railnav{display:flex;gap:8px}
.railnav button{width:40px;height:40px;border-radius:14px;background:#fff;border:1px solid var(--line);font-size:15px;transition:.25s}
.railnav button:hover{background:var(--p);color:#fff;border-color:var(--p)}
/* product cards */
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,2.4vw,24px)}
.pcard{background:#fff;border-radius:var(--r);padding:10px;border:1px solid var(--line);box-shadow:0 24px 40px -38px rgba(34,26,51,.9)}
.pcard .pimg{border-radius:20px;aspect-ratio:1/1.06}
.pcard .pimg img{width:100%;height:100%;object-fit:cover}
.pcard .pbody{padding:10px 6px 6px;display:grid;gap:2px}
.pcard .pcat{font-size:10.5px;font-weight:800;color:#5B33D6;background:#F0E6FF;border-radius:20px;padding:2px 10px;justify-self:start}
.pcard h3{font-size:15.5px;margin-top:6px}
.pcard .pprice{font-size:12px;color:var(--muted)}
.pcard .quick{position:absolute;inset-inline:16px;bottom:14px;background:var(--ink);color:#fff;border-radius:40px;padding:11px;font-size:12.5px;font-weight:800;font-family:'Baloo Bhaijaan 2'}
.pcard:hover{box-shadow:0 30px 50px -34px rgba(34,26,51,.55)}
/* features */
.feat{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.feat .f{background:#fff;border-radius:24px;padding:20px;border:1px solid var(--line);display:grid;gap:8px}
.feat .f .ic{width:44px;height:44px;border-radius:16px;display:grid;place-items:center;font-family:'Baloo Bhaijaan 2';font-weight:800;font-size:16px}
.feat .f b{font-family:'Baloo Bhaijaan 2';font-size:15.5px}
.feat .f p{color:var(--muted);font-size:12.5px;line-height:1.7}
/* reviews */
.rev{display:flex;gap:14px;padding-bottom:8px}
.rev .r{flex:0 0 clamp(240px,60vw,340px);background:#fff;border:1px solid var(--line);border-radius:24px;padding:20px}
.rev .r p{font-size:14px;line-height:1.9}
.rev .r .who{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:12.5px;color:var(--muted)}
.rev .r .av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#7A4BFF,#FF7A9C);color:#fff;display:grid;place-items:center;font-family:'Baloo Bhaijaan 2';font-size:13px}
.stars{color:var(--sun);font-size:13px;letter-spacing:2px}
/* footer */
.foot{background:var(--ink);color:#F6EEFF;padding:clamp(36px,5vw,64px) 0 24px;border-radius:36px 36px 0 0;margin-top:20px}
.foot-in{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:26px}
.foot h4{font-family:'Baloo Bhaijaan 2';font-size:14px;color:#C9B4FF;margin-bottom:10px}
.foot a{display:block;padding:5px 0;font-size:13px;color:rgba(246,238,255,.8)}
.foot a:hover{color:#fff}
.foot .big{font-family:'Baloo Bhaijaan 2';font-size:clamp(26px,5vw,44px);font-weight:800;line-height:1.1}
.foot-bot{margin-top:26px;padding-top:14px;border-top:1px solid rgba(246,238,255,.16);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:11.5px;color:rgba(246,238,255,.6)}
/* pages */
.crumb{font-size:12px;color:var(--muted);padding:16px 0 0}
.crumb a{color:var(--p);font-weight:700}
.crumb i{font-style:normal;margin:0 6px;opacity:.5}
.page-h{padding:18px 0 8px}
.page-h h1{font-size:clamp(26px,4.6vw,44px)}
.page-h p{color:var(--muted);margin-top:8px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,3vw,36px)}
.prose p{color:var(--muted);margin-bottom:12px}
.prose h2{font-size:clamp(19px,2.6vw,26px);margin:22px 0 8px}
.prose li{padding:10px 0;border-bottom:1px solid var(--line);font-size:13.5px;color:var(--muted)}
.filters{display:flex;gap:8px;flex-wrap:wrap;padding:10px 0 16px}
.filters button{padding:9px 16px;border-radius:40px;background:#fff;border:1px solid var(--line);font-size:13px;font-weight:700;transition:.25s}
.filters button.on,.filters button:hover{background:var(--p);color:#fff;border-color:var(--p)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,2.4vw,24px)}
/* pdp */
.pdp{display:grid;grid-template-columns:1fr 1fr;gap:clamp(18px,3.4vw,40px);align-items:start;padding-top:10px}
.gallery .main{border-radius:34px;overflow:hidden;aspect-ratio:1/1.08;background:#F4ECFF}
.gallery .main img{width:100%;height:100%;object-fit:cover;transition:opacity .3s,transform .8s}
.gallery .thumbs{display:flex;gap:10px;margin-top:12px}
.gallery .thumbs img{width:74px;height:74px;object-fit:cover;border-radius:18px;cursor:pointer;opacity:.55;border:2px solid transparent;transition:.3s}
.gallery .thumbs img.on,.gallery .thumbs img:hover{opacity:1;border-color:var(--p)}
.pdp-info h1{font-size:clamp(24px,4vw,38px);margin:10px 0 8px}
.pdp-info .blurb{color:var(--muted);font-size:14px}
.pdp-price{background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px;font-family:'Baloo Bhaijaan 2';font-size:19px;margin:16px 0}
.pdp-acts{display:grid;gap:10px}
.contents{margin-top:18px}
.contents h2{font-size:13px;color:var(--p);margin-bottom:8px}
.contents li{padding:9px 0;border-bottom:1px solid var(--line);font-size:13.5px;color:var(--muted)}
.panel{background:#fff;border:1px solid var(--line);border-radius:24px;padding:20px}
.panel h3{font-size:17px;margin-bottom:8px}
.buybar{background:var(--ink);color:#fff;padding:10px 0}
.buybar .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px}
.buybar b{font-family:'Baloo Bhaijaan 2';font-size:14px}
@media(max-width:1000px){
  .hero-in{grid-template-columns:1fr}
  .hero-art{order:-1}
  .pgrid,.grid{grid-template-columns:repeat(2,1fr)}
  .feat{grid-template-columns:1fr 1fr}
  .pdp{grid-template-columns:1fr}
  .foot-in{grid-template-columns:1fr 1fr}
  .two{grid-template-columns:1fr}
}
@media(max-width:900px){
  .spill{display:none}
  .burger{display:grid}
  .tabsbar{top:64px}
}
@media(max-width:620px){
  .wrap{width:calc(100% - 26px)}
  .pgrid,.grid{grid-template-columns:1fr 1fr;gap:12px}
  .pcard{padding:8px;border-radius:22px}
  .pcard .pimg{border-radius:16px}
  .pcard h3{font-size:13.5px}
  .foot-in{grid-template-columns:1fr}
  .feat{grid-template-columns:1fr}
}
"""


def header(s, active):
    tabs = ''.join(f'<a class="{"on" if active == "shop.html" and i == -1 else ""}" href="shop.html?cat={c["id"]}">{c["label"]}</a>'
                   for i, c in enumerate(s['cats']))
    fs_links = ''.join(f'<a href="{h}" style="transition-delay:{60 + i * 45}ms">{l}</a>' for i, (h, l) in enumerate(LINKS))
    return f'''<header class="hdr" id="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html"><span class="brand-mark">{s['mark'][:2]}</span><span>{s['nameAr']}<small>{s['sub']}</small></span></a>
    <div class="spill"><i>⌕</i><input id="q" type="search" placeholder="بتدوّر على إيه؟" aria-label="بحث"></div>
    <div class="hacts">
      <a class="ibtn cartlink" href="cart.html" aria-label="السلة">◲<b data-cart-count>0</b></a>
      <button class="burger" id="menu-btn" aria-label="القائمة" aria-expanded="false">☰</button>
    </div>
  </div>
  <div class="tabsbar"><div class="wrap"><div class="tabs">
    <a href="shop.html">كل المنتجات</a>{tabs}
  </div></div></div>
</header>
<div class="fsmenu" id="fsmenu" aria-hidden="true">
  <div class="fs-top"><span>{s['nameAr']}</span><button class="fs-close" id="fs-close" aria-label="إغلاق">✕</button></div>
  <nav>{fs_links}</nav>
  <div class="fs-foot">
    <a class="btn pink" href="{cta_link(s)}" target="_blank" rel="noopener">{'اطلب على ' + channel(s)}</a>
    <span class="small" style="color:rgba(255,255,255,.75)">{s['city']}</span>
  </div>
</div>'''


NAVJS = """
(function(){
  var m=document.getElementById('fsmenu'),b=document.getElementById('menu-btn'),x=document.getElementById('fs-close');
  function op(){m.classList.add('open');m.setAttribute('aria-hidden','false');b.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function cl(){m.classList.remove('open');m.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  if(b){b.addEventListener('click',op);x.addEventListener('click',cl);document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});}
  var q=document.getElementById('q');
  if(q){q.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.value.trim())location.href='shop.html';});}
  var th=document.querySelectorAll('.gallery .thumbs img');
  th.forEach(function(im){im.addEventListener('click',function(){
    var mm=document.querySelector('.gallery .main img');if(mm){mm.style.opacity=0;setTimeout(function(){mm.src=im.getAttribute('data-src')||im.src;mm.style.opacity=1;},140);}
    th.forEach(function(o){o.classList.remove('on');});im.classList.add('on');});});
})();
"""


def foot(s):
    cats = ''.join(f'<a href="shop.html?cat={c["id"]}">{c["label"]}</a>' for c in s['cats'])
    contact = (f'<a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">واتساب {s["phone"]}</a><a href="tel:{s["phone"]}">اتصال</a>'
               if s['wa'] else f'<a href="{s["ig"]}" target="_blank" rel="noopener">إنستجرام @{s["ig"].rstrip("/").split("/")[-1]}</a>')
    return f'''<footer class="foot"><div class="wrap foot-in">
  <div><div class="big">{s['nameAr']}</div><p class="small" style="color:rgba(246,238,255,.72);margin-top:10px;max-width:34ch">{s['tagline']} — بنجهّز الطلبات وبنأكد السعر على {channel(s)}.</p></div>
  <div><h4>تسوّق</h4>{cats}</div>
  <div><h4>تواصل</h4>{contact}<a href="about.html">مين إحنا</a><a href="contact.html">اتصل بنا</a><a href="faq.html">أسئلة شائعة</a></div>
</div><div class="wrap foot-bot"><span>© {s['nameAr']}</span><span>الأسعار والتوصيل بيتأكدوا على {channel(s)}</span></div></footer>'''


def shell(s, title, desc, active, body, extra=''):
    return (head(s, title, desc, FONTS, ACCENT, f'page-{active.replace(".html","")}')
            + header(s, active) + '<main>' + body + '</main>' + foot(s)
            + scripts(f'<script>{NAVJS}</script>{extra}'))


def sec_hero(s):
    return f'''<section class="hero"><div class="wrap hero-in">
  <div data-stagger="up">
    <span class="kick">هدايا مخصّصة — {s['place']}</span>
    <h1 style="margin-top:14px" class="words">{words(s['heroLine1'], 120, 90)} <em>{words(s['heroLine2'], 340, 90)}</em></h1>
    <p>{s['heroP']}</p>
    <div class="hero-cta"><a class="btn pri" href="shop.html">اتفرج على المنتجات</a>
      <a class="btn soft" href="{cta_link(s)}" target="_blank" rel="noopener">اطلب على {channel(s)}</a></div>
    <div style="display:flex;gap:18px;margin-top:22px;flex-wrap:wrap" class="small">
      <span>◆ {s['cats'][0]['label']}</span><span>◆ {s['cats'][1]['label']}</span><span>◆ {s['city']}</span></div>
  </div>
  <div class="hero-art" data-anim="scale">
    <span class="blob b1"></span><span class="blob b2"></span>
    <div class="shot"><img src="img/hero.jpg" alt="{s['nameAr']}"></div>
    <div class="badge a"><i></i> شغل مخصّص</div>
    <div class="badge b">✺ {s['cats'][0]['label']}</div>
  </div>
</div></section>'''


def sec_marquee(s):
    items = ['شغل على ذوقك', 'توزيعات مناسبات', 'ألبومات صور', 'دعوات', s['place']]
    return f'<div class="mq" data-marquee>{mq(items)}</div>'


def sec_rail(s):
    cards = ''.join(f'''<a class="cat" href="shop.html?cat={c['id']}"><span class="ph"><img src="img/{s['catimgs'][i]}" alt="{c['label']}" loading="lazy"></span>
      <b>{c['label']}</b><small>{c['sub']}</small></a>''' for i, c in enumerate(s['cats']))
    return f'''<section class="sec"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>اختار القسم</h2><p>اسحب لليسار وشوف الباقي</p></div>
    <div class="railnav"><button data-rail-prev aria-label="السابق">→</button><button data-rail-next aria-label="التالي">←</button></div></div>
  <div class="rail" data-rail>{cards}</div>
</div></section>'''


def sec_best(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products'][:3]))
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>الأكثر طلبًا</h2><p>حاجات بتتطلب أكتر من غيرها</p></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="pgrid" data-stagger="up" data-step="80">{cards}</div>
</div></section>'''


def sec_feat(s):
    feats = [('١', 'تخصيص كامل', 'الاسم والتصميم على ذوقك.', '#7A4BFF', '#F0E6FF'),
             ('٢', 'شحن لكل مصر', 'بنوصّل لكل المحافظات.', '#2FC2A3', '#E4F8F3'),
             ('٣', 'مراجعة قبل التسليم', 'بنبعتلك صورة الشغل.', '#FF7A9C', '#FFE9EF'),
             ('٤', 'رد سريع', f'بنرد على {channel(s)}.', '#FFC24B', '#FFF6E2')]
    cells = ''.join(f'''<div class="f" data-anim="up" style="--d:{i*80}ms"><span class="ic" style="background:{bg};color:{fg}">{n}</span>
      <b>{t}</b><p>{d}</p></div>''' for i, (n, t, d, fg, bg) in enumerate(feats))
    return f'<section class="sec" style="padding-top:0"><div class="wrap feat" data-stagger="up">{cells}</div></section>'


def sec_rev(s):
    revs = [('طلبت ألبوم صور وطلع أحلى من الصور', 'منة'), ('التغليف كان نضيف جدًا والتسليم في الميعاد', 'كريم'), ('التواصل سهل والسعر اتأكد قبل الشغل', 'سارة')]
    cells = ''.join(f'''<div class="r"><div class="stars">★★★★★</div><p style="margin-top:8px">{t}</p>
      <div class="who"><span class="av">{n[0]}</span><span>{n}</span></div></div>''' for t, n in revs)
    return f'''<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>كلام العملاء</h2><p>تجارب حقيقية من طلبات سابقة</p></div>
    <div class="railnav"><button data-rail-prev aria-label="السابق">→</button><button data-rail-next aria-label="التالي">←</button></div></div>
  <div class="rev" data-rail>{cells}</div>
</div></section>'''


def sec_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، والتوصيل بيتفق عليه على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب التخصيص، وبنأكده قبل الشغل.'),
             ('مدة التنفيذ؟', 'من يومين لأسبوع حسب الطلب.')]
    return f'''<section class="sec" style="padding-top:0"><div class="wrap two">
  <div data-anim="up"><h2 style="font-size:clamp(22px,3.4vw,34px)">أسئلة بتتكرر</h2>
    <p class="small" style="margin-top:10px">مش لاقي سؤالك؟ ابعتهولنا على {channel(s)}.</p></div>
  <div data-anim="fade">{faq_block(s, items)}</div>
</div></section>'''


def page_index(s):
    body = sec_hero(s) + sec_marquee(s) + sec_rail(s) + sec_best(s) + sec_feat(s) + sec_rev(s) + sec_faq(s)
    return shell(s, f"{s['nameAr']} — {s['tagline']}", s['heroP'], 'index.html', body)


def page_shop(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'المنتجات')])}
  <div class="page-h" data-anim="up"><h1>كل المنتجات</h1><p>اختار القسم أو دوّر على اللي عايزه.</p></div>
  <div id="filters" class="filters"></div><p id="fcount" class="small" style="padding-bottom:10px"></p>
  <div class="grid" id="shop-grid"></div></div></section>'''
    return shell(s, f"المنتجات — {s['nameAr']}", 'كل منتجات ميو', 'shop.html', body)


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
      <span class="kick">{p['catLabel']}</span>
      <h1>{p['name']}</h1><p class="blurb">{p['blurb']}</p>
      <div class="pdp-price">{price_label(s)}</div>
      <div class="pdp-acts"><button class="btn pri" data-add="{p['id']}">ضيفه للسلة</button>
        <a class="btn soft" href="{cta_link(s, 'عايز أطلب ' + p['name'])}" target="_blank" rel="noopener">اطلبه على {channel(s)}</a></div>
      <p class="small" style="margin-top:12px">{s['orderNote']}</p>
      <div class="contents"><h2>إيه اللي جوه</h2><ul>{contents}</ul></div>
    </div>
  </div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head" data-anim="up"><div><h2>ممكن يعجبك كمان</h2></div><a class="more" href="shop.html">كل المنتجات</a></div>
  <div class="pgrid" data-stagger="up">{cards}</div></div></section>
<div class="buybar" data-buybar><div class="wrap"><b>{p['name']}</b><button class="btn pink" data-add="{p['id']}">ضيفه للسلة</button></div></div>'''
    return shell(s, f"{p['name']} — {s['nameAr']}", p['blurb'], 'shop.html', body)


def page_cart(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'السلة')])}
  <div class="page-h" data-anim="up"><h1>السلة</h1><p>راجع القطع، وبعدها كمّل بيانات الطلب.</p></div>
  <div class="two"><div id="cart-page"></div>
    <div class="panel"><h3>ملاحظات</h3><p class="small">السعر بيتحدد حسب الطلب وبيتأكد على {channel(s)}.</p>
      <div style="margin-top:14px"><a class="btn pri" href="checkout.html" style="width:100%">كمّل الطلب</a></div></div></div>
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
  <div class="hero-art" style="margin-top:10px" data-anim="scale"><div class="shot" style="aspect-ratio:16/7"><img src="img/banner.jpg" alt="" loading="lazy"></div></div>
  <div class="two" style="margin-top:34px">
    <div class="prose" data-anim="up"><p>{s['heroP']}</p></div>
    <div class="prose" data-anim="up" style="--d:80ms"><h2>الأقسام</h2><ul>{''.join(f'<li>{c["label"]} — {c["sub"]}</li>' for c in s['cats'])}</ul></div>
  </div></div></section>'''
    return shell(s, f"مين إحنا — {s['nameAr']}", s['tagline'], 'about.html', body)


def page_contact(s):
    rows = []
    if s['wa']:
        rows.append(f'<li><b>واتساب</b> <a href="https://wa.me/{s["wa"]}" target="_blank" rel="noopener">{s["phone"]}</a></li>')
        rows.append(f'<li><b>اتصال</b> <a href="tel:{s["phone"]}">{s["phone"]}</a></li>')
    else:
        rows.append(f'<li><b>إنستجرام</b> <a href="{s["ig"]}" target="_blank" rel="noopener">@{s["ig"].rstrip("/").split("/")[-1]}</a></li>')
    rows.append(f'<li><b>المكان</b> {s["city"]}</li>')
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'اتصل بنا')])}
  <div class="page-h" data-anim="up"><h1>اتصل بنا</h1><p>أسرع طريقة للطلب أو السؤال هي {channel(s)}.</p></div>
  <div class="two" style="margin-top:12px"><div class="prose" data-anim="up"><ul>{''.join(rows)}</ul></div>
    <div class="panel" data-anim="up" style="--d:80ms"><h3>ابعت الطلب</h3><p class="small">اكتب المناسبة والتاريخ والاسم لو الهدية مخصّصة.</p>
      <div style="margin-top:14px"><a class="btn pink" style="width:100%" href="{cta_link(s)}" target="_blank" rel="noopener">افتح {channel(s)}</a></div></div></div>
</div></section>'''
    return shell(s, f"اتصل بنا — {s['nameAr']}", 'تواصل', 'contact.html', body)


def page_shipping(s):
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'الشحن')])}
  <div class="page-h" data-anim="up"><h1>الشحن والتوصيل</h1><p>بنوصّل لكل مكان بنتفق عليه، والتكلفة حسب المكان والطلب.</p></div>
  <div class="two" style="margin-top:12px">
    <div class="prose" data-anim="up"><h2>إزاي بيتم</h2><ul><li>بتأكد العنوان على {channel(s)}.</li><li>بنحدد ميعاد التسليم.</li><li>الطلب المخصّص بياخد وقت تجهيز.</li></ul></div>
    <div class="prose" data-anim="up" style="--d:80ms"><h2>ملاحظات</h2><ul><li>التوصيل خارج {s['place']} بيتفق عليه.</li><li>السعر النهائي بيتأكد قبل التنفيذ.</li></ul></div>
  </div></div></section>'''
    return shell(s, f"الشحن — {s['nameAr']}", 'الشحن', 'shipping.html', body)


def page_faq(s):
    items = [('بتوصلوا لكل مصر؟', f'أيوه، التوصيل بيتفق عليه على {channel(s)}.'),
             ('السعر ثابت؟', 'بيتحدد حسب التخصيص وبيتأكد قبل التنفيذ.'),
             ('ينفع أطلب بموعد؟', 'أيوه، اكتب التاريخ والمناسبة.'),
             ('بتقبلوا تعديل؟', 'قبل بدء التجهيز.'),
             ('في ضمان؟', 'لو حصل خطأ في الشغل بنصلحه.')]
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'أسئلة شائعة')])}
  <div class="page-h" data-anim="up"><h1>أسئلة شائعة</h1></div>
  <div style="max-width:800px" data-anim="fade">{faq_block(s, items)}</div></div></section>'''
    return shell(s, f"أسئلة شائعة — {s['nameAr']}", 'أسئلة', 'faq.html', body)


def page_offers(s):
    cards = ''.join(product_card(s, p, i) for i, p in enumerate(s['products']))
    body = f'''<section class="sec" style="padding-top:0"><div class="wrap">
  {crumb([('index.html', 'الرئيسية'), (None, 'عروض ومناسبات')])}
  <div class="page-h" data-anim="up"><h1>عروض ومناسبات</h1><p>بوكسات ومناسبات: تخرج، عرايس، أعياد ميلاد، وهدايا شركات.</p></div>
  <div class="mq" style="border-radius:20px;margin:16px 0" data-marquee>{mq(['تخرج', 'عرايس', 'أعياد ميلاد', 'شركات', 'دعوات'])}</div>
  <div class="grid" data-stagger="up">{cards}</div></div></section>'''
    return shell(s, f"عروض ومناسبات — {s['nameAr']}", 'عروض', 'offers.html', body)


def build():
    s = by_id('meoowmm')
    s['dir'] = 'meoow-new'
    d = assets(s, {'style.css': CSS})
    pages = {'index.html': page_index(s), 'shop.html': page_shop(s), 'cart.html': page_cart(s),
             'checkout.html': page_checkout(s), 'about.html': page_about(s), 'contact.html': page_contact(s),
             'shipping.html': page_shipping(s), 'faq.html': page_faq(s), 'offers.html': page_offers(s)}
    for p in s['products']:
        pages[f"product-{p['id']}.html"] = page_product(s, p)
    for name, html in pages.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(html)
    print('meoowmm', len(pages), 'pages ->', d)


if __name__ == '__main__':
    build()
