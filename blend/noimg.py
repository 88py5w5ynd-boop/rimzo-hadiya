# -*- coding: utf-8 -*-
import re, io

BOX_SVG = ('<svg class="bxsvg" viewBox="0 0 120 120" aria-hidden="true">'
           '<rect class="bx-body" x="20" y="50" width="80" height="52" rx="9"/>'
           '<rect class="bx-lid" x="14" y="36" width="92" height="16" rx="7"/>'
           '<rect class="bx-rib" x="55" y="36" width="10" height="66"/>'
           '<path class="bx-bow" d="M60 36c-9-15-28-12-28-1s19 9 28 1z"/>'
           '<path class="bx-bow" d="M60 36c9-15 28-12 28-1s-19 9-28 1z"/>'
           '</svg>')

s = open('index.html', encoding='utf-8').read()

hero_new = ('      <div class="boxart g-hero hero-art">\n'
            '        <span class="bx-ico" aria-hidden="true">✨</span>\n'
            '        ' + BOX_SVG + '\n'
            '        <img class="real" src="img/hero.jpg" alt="بوكس هدايا من بلاند شوكلت" hidden>\n'
            '      </div>\n')
s, n = re.subn(r'      <img src="img/hero\.jpg"[^>]*>\n', hero_new, s, count=1)
assert n == 1, 'hero not replaced'

start = s.index('<section class="tight">\n  <div class="wrap">\n    <div class="shead reveal"><div><h2>من جوّه البوكسات</h2>')
end = s.index('</section>', start) + len('</section>')

tiles = [
    ('product-ny-box.html', 'g1', '✨', 'راس السنة — ١٠ قطع'),
    ('product-ny-box-12.html', 'g4', '🎀', 'راس السنة — ١٢ قطعة'),
    ('product-santa-mid.html', 'g6', '🎅', 'بابا نويل — وسط'),
    ('product-love-box.html', 'g2', '💝', 'بوكس يستاهل حبيبتك'),
    ('product-girls-box.html', 'g5', '💖', 'بوكس بناتي — ١٠ قطع'),
    ('product-ny-offer.html', 'g3', '🏷️', 'عرض ١٤ قطعة'),
    ('product-ny-offer-2.html', 'g7', '🎀', 'عرض أقل من ١٠٠٠ج'),
]
figs = ''.join(
    f'      <figure><a href="{href}"><div class="boxart {g} mini"><span class="bx-ico" aria-hidden="true">{ico}</span>{BOX_SVG}</div>'
    f'<figcaption>{cap}</figcaption></a></figure>\n' for href, g, ico, cap in tiles)

strip_new = ('<section class="tight">\n  <div class="wrap">\n'
             '    <div class="shead reveal"><div><h2>البوكسات والأقسام</h2>'
             '<p class="sub">كل بوكس بصفحته، والسعر والمحتويات مكتوبة قبل ما تطلب.</p></div></div>\n'
             '    <div class="strip">\n' + figs + '    </div>\n  </div>\n</section>')

s = s[:start] + strip_new + s[end:]
s = re.sub(r'(style|app|data)\.js\?v=\d+', r'\1.js?v=8', s)
s = re.sub(r'style\.css\?v=\d+', 'style.css?v=8', s)
open('index.html', 'w', encoding='utf-8').write(s)
print('index ok; photos left:', s.count('img/p'), '| hero img:', s.count('img/hero.jpg'))

css = '''
/* ---------- رسم البوكسات بدون صور ---------- */
.boxart{position:relative;display:grid;place-items:center;aspect-ratio:4/3;overflow:hidden;background:linear-gradient(135deg,#FFE9CF,#FFC59B)}
.boxart::before,.boxart::after{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,.42)}
.boxart::before{width:130px;height:130px;top:-46px;left:-34px}
.boxart::after{width:96px;height:96px;bottom:-32px;right:-22px;background:rgba(42,20,14,.08)}
.boxart.g1{background:linear-gradient(135deg,#FFE9CF,#FFC59B)}
.boxart.g2{background:linear-gradient(135deg,#FFDCE6,#FF9FBB)}
.boxart.g3{background:linear-gradient(135deg,#EDF8C9,#CBEB3F)}
.boxart.g4{background:linear-gradient(135deg,#FFE9D6,#F7B267)}
.boxart.g5{background:linear-gradient(135deg,#F4E3FF,#D3A6FF)}
.boxart.g6{background:linear-gradient(135deg,#FFDCDC,#FF8A8A)}
.boxart.g7{background:linear-gradient(135deg,#E4F1E0,#9BD3A6)}
.boxart.g-hero{background:linear-gradient(135deg,#3B1E14,#6B3A22 55%,#2A140E)}
.bxsvg{width:52%;max-width:230px;height:auto;filter:drop-shadow(0 8px 0 rgba(42,20,14,.16));position:relative;z-index:1}
.boxart.mini .bxsvg{width:60%}
.bx-body{fill:#FFF6E7;stroke:#2A140E;stroke-width:3.5}
.bx-lid{fill:#FFEFD6;stroke:#2A140E;stroke-width:3.5}
.bx-rib{fill:#FF3E7F;stroke:#2A140E;stroke-width:3}
.bx-bow{fill:#CBEB3F;stroke:#2A140E;stroke-width:3}
.g-hero .bx-body{fill:#FFF1DE}
.bx-ico{position:absolute;top:10px;left:12px;font-size:22px;line-height:1;z-index:2;filter:drop-shadow(0 2px 3px rgba(42,20,14,.25))}
.boxart .real{display:none}
.hero-art{box-shadow:var(--sh);border:var(--line);border-radius:var(--r)}
'''
open('style.css', 'a', encoding='utf-8').write(css)
print('css ok')
