#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""إعدادات متجر روز فلاور — كل البيانات من صفحة المحل، مفيش أي حاجة مخترعة."""

def bloom(cx, cy, r, c1, c2):
    return (f'<circle cx="{cx}" cy="{cy-r}" r="{r*.62:.0f}" fill="{c1}"/>'
            f'<circle cx="{cx+r}" cy="{cy}" r="{r*.62:.0f}" fill="{c1}"/>'
            f'<circle cx="{cx}" cy="{cy+r}" r="{r*.62:.0f}" fill="{c1}"/>'
            f'<circle cx="{cx-r}" cy="{cy}" r="{r*.62:.0f}" fill="{c1}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*.52:.0f}" fill="{c2}"/>')

def art(bg, inner):
    return (f'<svg class="p-art" viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
            f'<rect width="240" height="240" fill="{bg}"/>'
            f'<circle cx="200" cy="46" r="46" fill="#FBE3EA"/>'
            f'<circle cx="34" cy="206" r="34" fill="#EFE2C8" opacity=".55"/>'
            f'{inner}</svg>')

def wrap(color, stroke='#4B1B3A'):
    return (f'<path d="M96 132h48l-10 62h-28z" fill="{color}" stroke="{stroke}" stroke-width="3"/>'
            f'<path d="M92 128h56" stroke="{stroke}" stroke-width="3" stroke-linecap="round"/>')

def stems(color='#7FA98E'):
    return (f'<path d="M120 128v-34M120 112l-22-18M120 104l20-20" stroke="{color}" '
            f'stroke-width="4" stroke-linecap="round" fill="none"/>')

A_BOUQUET = art('#FBE3EA', wrap('#FFF6F4') + stems() +
                bloom(120, 74, 16, '#E4698F', '#FFF6F4') +
                bloom(96, 96, 12, '#C9506F', '#FFF6F4') +
                bloom(146, 92, 12, '#E4698F', '#FFF6F4'))

A_SILK = art('#FFF6F4', wrap('#FBE3EA') + stems() +
             bloom(120, 70, 15, '#C9506F', '#FBE3EA') +
             bloom(94, 92, 11, '#E4698F', '#FBE3EA') +
             bloom(148, 86, 11, '#C9506F', '#FBE3EA') +
             '<circle cx="120" cy="72" r="4" fill="#4B1B3A"/>')

A_MIX = art('#FBE3EA',
            '<ellipse cx="96" cy="86" rx="26" ry="32" fill="#E4698F"/>'
            '<ellipse cx="150" cy="76" rx="22" ry="27" fill="#C9506F"/>'
            '<ellipse cx="124" cy="112" rx="18" ry="22" fill="#A9CBB7"/>'
            '<path d="M96 118v34M150 103v49M124 134v18" stroke="#4B1B3A" stroke-width="2.5" stroke-linecap="round"/>'
            '<rect x="72" y="158" width="96" height="46" rx="10" fill="#FFF6F4" stroke="#4B1B3A" stroke-width="3"/>'
            '<path d="M72 174h96" stroke="#E9D2DA" stroke-width="3"/>')

A_BALLOONS = art('#FFF6F4',
                 '<ellipse cx="82" cy="80" rx="24" ry="30" fill="#E4698F"/>'
                 '<ellipse cx="124" cy="66" rx="22" ry="28" fill="#C9506F"/>'
                 '<ellipse cx="164" cy="86" rx="20" ry="25" fill="#D9C08C"/>'
                 '<path d="M82 110c8 24-6 32 2 54M124 94c6 26-8 34 0 58M164 111c-6 22 6 30-2 52" stroke="#4B1B3A" stroke-width="2" fill="none"/>'
                 '<path d="M78 118l8 6-4 8z" fill="#4B1B3A"/><path d="M120 102l8 6-4 8z" fill="#4B1B3A"/><path d="M160 118l8 6-4 8z" fill="#4B1B3A"/>')

A_BOX = art('#FBE3EA',
            '<circle cx="94" cy="92" r="16" fill="#D9C08C"/><circle cx="80" cy="78" r="8" fill="#D9C08C"/><circle cx="108" cy="78" r="8" fill="#D9C08C"/>'
            '<circle cx="89" cy="92" r="2.5" fill="#4B1B3A"/><circle cx="99" cy="92" r="2.5" fill="#4B1B3A"/>'
            '<rect x="66" y="130" width="108" height="66" rx="12" fill="#FFF6F4" stroke="#4B1B3A" stroke-width="3"/>'
            '<path d="M66 152h108M120 130v66" stroke="#E9D2DA" stroke-width="3"/>' +
            bloom(158, 108, 11, '#E4698F', '#FFF6F4') +
            '<path d="M158 120v12" stroke="#7FA98E" stroke-width="3"/>')

A_NY = art('#FFF6F4',
           '<path d="M120 40l26 44h-52z" fill="#A9CBB7"/><path d="M120 66l32 54h-64z" fill="#7FA98E"/>'
           '<rect x="114" y="120" width="12" height="14" fill="#D9C08C"/>'
           '<circle cx="72" cy="66" r="9" fill="#E4698F"/><circle cx="168" cy="70" r="7" fill="#E4698F"/>'
           '<circle cx="120" cy="44" r="6" fill="#C9506F"/>'
           '<rect x="60" y="146" width="120" height="42" rx="10" fill="#FBE3EA" stroke="#4B1B3A" stroke-width="3"/>')

A_HERO = art('#FBE3EA', wrap('#FFF6F4') + stems() +
             bloom(120, 72, 20, '#E4698F', '#FFF6F4') +
             bloom(88, 100, 14, '#C9506F', '#FFF6F4') +
             bloom(154, 96, 14, '#D9C08C', '#FFF6F4') +
             '<circle cx="120" cy="72" r="6" fill="#4B1B3A"/>')

S = {
    'name': 'Roz.flower', 'nameAr': 'روز فلاور', 'mark': 'R',
    'sub': 'ورد وهدايا',
    'tagline': 'ورد طبيعي وصناعي — المنصورة',
    'phone': '01023261866', 'phoneLink': '+201023261866', 'wa': '201023261866',
    'ig': 'https://www.instagram.com/roz.flower39/',
    'city': 'المنصورة — طلخا',
    'cartKey': 'roz_cart_v2',
    'theme': '#3E1B2E',
    'fonts': 'https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;600;700&family=Tajawal:wght@400;500;700;800&display=swap',
    'fav': "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%234B1B3A'/%3E%3Ccircle cx='32' cy='32' r='13' fill='%23E4698F'/%3E%3Ccircle cx='32' cy='32' r='6' fill='%23FFF6F4'/%3E%3C/svg%3E",
    'nav': [('index.html', 'الرئيسية'), ('shop.html', 'الورد'), ('offers.html', 'عروض ومناسبات'),
            ('shipping.html', 'الشحن'), ('faq.html', 'أسئلة'), ('about.html', 'من نحن'), ('contact.html', 'اتصل بنا')],
    'kicker': 'ورد طبيعي وورد صناعي',
    'h1': 'ورد يوصّل <em>اللي مش بتعرف تقوله</em>',
    'heroP': 'بوكيهات ورد وتوزيعات وهدايا، بتتنسّق على حسب المناسبة، وبتتفق على السعر والتوصيل على واتساب.',
    'heroArt': A_HERO, 'heroBadge': 'ورد طبيعي وصناعي',
    'sticker2': 'الأسعار على واتساب',
    'plural': 'الورد', 'pluralH1': 'الورد والهدايا', 'one': 'بوكيه',
    'ticker': ['ورد طبيعي', 'ورد صناعي', 'توزيعات وبالونات', 'المنصورة وطلخا'],
    'offersTitle': 'عروض ومناسبات', 'offersSub': 'توزيعات وورد للمناسبات، والسعر بيتحدد على واتساب.',
    'offersPageSub': 'كل اللي بتجهزه روز للمناسبات في مكان واحد. السعر بيتحدد حسب الطلب والكمية، وبنأكده معاك على واتساب.',
    'bestSub': 'أكتر اللي بيتطلب، والسعر بيتأكد على واتساب.',
    'desc': 'روز فلاور — ورد طبيعي وصناعي وتوزيعات وهدايا في المنصورة وطلخا.',
    'shopSub': 'كل الورد والتوزيعات، وكل واحد بصفحته وتفاصيله.',
    'aboutSub': 'روز فلاور — ورد طبيعي وصناعي وتوزيعات وهدايا في المنصورة وطلخا.',
    'about1': 'بنجهّز بوكيهات ورد طبيعي وصناعي، وتوزيعات وهدايا للمناسبات. كل حاجة بتتنسّق على الطلب.',
    'about2': 'اختار من الموقع، وابعت الطلب على واتساب، وبنأكد معاك التفاصيل والسعر والتوصيل قبل التجهيز.',
    'shipSub': 'التوصيل والاستلام بيتفق عليه على واتساب.',
    'ship1': 'بنوصّل في المنصورة وطلخا، وأي مكان تاني بنتفق عليه على واتساب.',
    'orderNote': 'السعر بيتحدد حسب البوكيه والكمية، فبنأكده معاك على واتساب قبل التجهيز.',
    'waText': 'عايز أستفسر عن',
    'faq': [
        ('بتوصلوا فين؟', 'إحنا في المنصورة — طلخا. التوصيل برّه الاتنين بيتفق عليه على واتساب.'),
        ('السعر ثابت زي ما هو مكتوب؟', 'الأسعار المكتوبة على المنتجات اللي ليها سعر، والباقي سعره بيتحدد حسب البوكيه والكمية وبنأكده على واتساب.'),
        ('الورد طبيعي ولا صناعي؟', 'الاتنين متاحين، وكل منتج مكتوب فيه نوعه في صفحته.'),
        ('أقدر أطلب حاجة مخصوصة؟', 'أيوه، ابعتلنا المناسبة واللون اللي بتحبه على واتساب وبنظبطه معاك.'),
    ],
    'cats': [{'id': 'bouquet', 'label': 'بوكيهات'}, {'id': 'hamper', 'label': 'توزيعات'},
             {'id': 'balloon', 'label': 'بالونات'}, {'id': 'occasion', 'label': 'مناسبات'}],
    'products': [
        {'id': 'fresh-bouquet', 'name': 'بوكيه ورد طبيعي', 'cat': 'bouquet', 'catLabel': 'بوكيهات',
         'blurb': 'ورد طبيعي متنسّق في بوكيه، بيتجهز على حسب المناسبة واللون اللي تحبه.',
         'contents': ['ورد طبيعي طازة', 'تنسيق يدوي', 'تغليف حسب المناسبة'], 'price': None, 'art': A_BOUQUET},
        {'id': 'silk-bouquet', 'name': 'بوكيه ورد صناعي', 'cat': 'bouquet', 'catLabel': 'بوكيهات',
         'blurb': 'ورد صناعي بيدوم زي ما هو، من غير ما يدبل، وبيتنسّق بنفس الطريقة.',
         'contents': ['ورد صناعي', 'تنسيق يدوي', 'تغليف حسب المناسبة'], 'price': None, 'art': A_SILK},
        {'id': 'flowers-balloons', 'name': 'توزيعة ورد وبالونات', 'cat': 'hamper', 'catLabel': 'توزيعات',
         'blurb': 'ورد مع بالونات في توزيعة واحدة، مناسبة للتخرج والخطوبة وأعياد الميلاد.',
         'contents': ['ورد طبيعي أو صناعي', 'بالونات', 'تغليف وتوزيع حسب المناسبة'], 'price': None, 'art': A_MIX},
        {'id': 'balloons', 'name': 'بالونات مناسبات', 'cat': 'balloon', 'catLabel': 'بالونات',
         'blurb': 'بالونات بتترتب على شكل مناسبة، بألوان بتختارها معانا.',
         'contents': ['بالونات بألوان حسب الطلب', 'ترتيب وتنسيق', 'تجهيز للمناسبة'], 'price': None, 'art': A_BALLOONS},
        {'id': 'gift-hamper', 'name': 'بوكس هدايا مع ورد', 'cat': 'hamper', 'catLabel': 'توزيعات',
         'blurb': 'بوكس هدايا فيه ورد ودبدوب وتوزيعة صغيرة، جاهز يتقدم كهدية.',
         'contents': ['بوكس هدايا', 'ورد', 'دبدوب أو لعبة صغيرة', 'تنسيق الهدية'], 'price': None, 'art': A_BOX},
        {'id': 'ny-arrangement', 'name': 'توزيعة راس السنة', 'cat': 'occasion', 'catLabel': 'مناسبات',
         'blurb': 'توزيعة راس السنة بالورد وشجرة صغيرة وبابا نويل، بتتجهز قبل العيد.',
         'contents': ['ورد وتوزيعة', 'شجرة كريسميس صغيرة', 'بابا نويل', 'تنسيق حسب الطلب'], 'price': None, 'art': A_NY},
    ],
}
S['featured'] = [S['products'][0], S['products'][2]]
