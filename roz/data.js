window.STORE = {
  name: 'Roz.flower',
  nameAr: 'روز فلاور',
  tagline: 'ورد طبيعي وصناعي — المنصورة',
  phone: '01023261866',
  phoneLink: '+201023261866',
  wa: '201023261866',
  ig: 'https://www.instagram.com/roz.flower39/',
  city: 'المنصورة — طلخا',
  cartKey: 'roz_cart_v1',
  cta: 'شوف البوكيه',
  orderNote: 'الأسعار بتتحدد حسب البوكيه والكمية، فبنأكدها معاك على واتساب قبل التجهيز.',
  cats: [
    { id: 'bouquet', label: 'بوكيهات' },
    { id: 'hamper', label: 'توزيعات' },
    { id: 'balloon', label: 'بالونات' },
    { id: 'occasion', label: 'مناسبات' }
  ]
};

function artRoz(bg, extra) {
  return '<svg viewBox="0 0 240 240" aria-hidden="true">' +
    '<rect width="240" height="240" fill="' + bg + '"/>' +
    '<circle cx="196" cy="52" r="40" fill="#FBE3EA"/>' +
    '<circle cx="42" cy="196" r="28" fill="#A9CBB7" opacity=".35"/>' +
    extra +
    '</svg>';
}

function bloom(cx, cy, r, c1, c2) {
  return '<g><circle cx="' + cx + '" cy="' + (cy - r) + '" r="' + (r * .62) + '" fill="' + c1 + '"/>' +
    '<circle cx="' + (cx + r) + '" cy="' + cy + '" r="' + (r * .62) + '" fill="' + c1 + '"/>' +
    '<circle cx="' + cx + '" cy="' + (cy + r) + '" r="' + (r * .62) + '" fill="' + c1 + '"/>' +
    '<circle cx="' + (cx - r) + '" cy="' + cy + '" r="' + (r * .62) + '" fill="' + c1 + '"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .52) + '" fill="' + c2 + '"/></g>';
}

window.PRODUCTS = [
  {
    id: 'fresh-bouquet',
    name: 'بوكيه ورد طبيعي',
    price: null,
    cat: 'bouquet',
    catLabel: 'بوكيهات',
    blurb: 'ورد طبيعي متنسّق في بوكيه، بيتجهز على حسب المناسبة واللون اللي تحبه.',
    contents: ['ورد طبيعي طازة', 'تنسيق يدوي', 'تغليف حسب المناسبة'],
    art: artRoz('#FBE3EA',
      '<path d="M96 132h48l-10 62h-28z" fill="#FFF8F6" stroke="#4B1B3A" stroke-width="3"/>' +
      '<path d="M120 128v-34M120 112l-22-18M120 104l20-20" stroke="#7FA98E" stroke-width="4" stroke-linecap="round"/>' +
      bloom(120, 74, 16, '#E4698F', '#FFF8F6') + bloom(96, 96, 12, '#C9506F', '#FFF8F6') + bloom(146, 92, 12, '#E4698F', '#FFF8F6') +
      '<path d="M92 128h56" stroke="#4B1B3A" stroke-width="3" stroke-linecap="round"/>')
  },
  {
    id: 'silk-bouquet',
    name: 'بوكيه ورد صناعي',
    price: null,
    cat: 'bouquet',
    catLabel: 'بوكيهات',
    blurb: 'ورد صناعي بيدوم زي ما هو، من غير ما يدبل، وبيتنسّق بنفس الطريقة.',
    contents: ['ورد صناعي', 'تنسيق يدوي', 'تغليف حسب المناسبة'],
    art: artRoz('#FFF8F6',
      '<path d="M98 134h44l-9 58h-26z" fill="#FBE3EA" stroke="#4B1B3A" stroke-width="3"/>' +
      '<path d="M120 130v-40M120 110l-24-20M120 100l22-22" stroke="#7FA98E" stroke-width="4" stroke-linecap="round"/>' +
      bloom(120, 70, 15, '#C9506F', '#FBE3EA') + bloom(94, 92, 11, '#E4698F', '#FBE3EA') + bloom(148, 86, 11, '#C9506F', '#FBE3EA') +
      '<circle cx="120" cy="72" r="4" fill="#4B1B3A"/>')
  },
  {
    id: 'flowers-balloons',
    name: 'توزيعة ورد وبالونات',
    price: null,
    cat: 'hamper',
    catLabel: 'توزيعات',
    blurb: 'ورد مع بالونات في توزيعة واحدة، مناسبة للتخرج والخطوبة وأعياد الميلاد.',
    contents: ['ورد طبيعي أو صناعي', 'بالونات', 'تغليف وتوزيع حسب المناسبة'],
    art: artRoz('#FBE3EA',
      '<ellipse cx="96" cy="86" rx="26" ry="32" fill="#E4698F"/><ellipse cx="150" cy="76" rx="22" ry="27" fill="#C9506F"/><ellipse cx="124" cy="112" rx="18" ry="22" fill="#A9CBB7"/>' +
      '<path d="M96 118v34M150 103v49M124 134v18" stroke="#4B1B3A" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="72" y="158" width="96" height="46" rx="10" fill="#FFF8F6" stroke="#4B1B3A" stroke-width="3"/>' +
      '<path d="M72 174h96" stroke="#E9D2DA" stroke-width="3"/>')
  },
  {
    id: 'balloons',
    name: 'بالونات مناسبات',
    price: null,
    cat: 'balloon',
    catLabel: 'بالونات',
    blurb: 'بالونات بتترتب على شكل مناسبة، بألوان بتختارها معانا.',
    contents: ['بالونات بألوان حسب الطلب', 'ترتيب وتنسيق', 'تجهيز للمناسبة'],
    art: artRoz('#FFF8F6',
      '<ellipse cx="82" cy="80" rx="24" ry="30" fill="#E4698F"/><ellipse cx="124" cy="66" rx="22" ry="28" fill="#C9506F"/><ellipse cx="164" cy="86" rx="20" ry="25" fill="#A9CBB7"/>' +
      '<path d="M82 110c8 24-6 32 2 54M124 94c6 26-8 34 0 58M164 111c-6 22 6 30-2 52" stroke="#4B1B3A" stroke-width="2" fill="none"/>' +
      '<path d="M78 118l8 6-4 8z" fill="#4B1B3A"/><path d="M120 102l8 6-4 8z" fill="#4B1B3A"/><path d="M160 118l8 6-4 8z" fill="#4B1B3A"/>')
  },
  {
    id: 'gift-hamper',
    name: 'بوكس هدايا مع ورد',
    price: null,
    cat: 'hamper',
    catLabel: 'توزيعات',
    blurb: 'بوكس هدايا فيه ورد ودبدوب وتوزيعة صغيرة، جاهز يتقدم كهدية.',
    contents: ['بوكس هدايا', 'ورد', 'دبدوب أو لعبة صغيرة', 'تنسيق الهدية'],
    art: artRoz('#FBE3EA',
      '<circle cx="94" cy="92" r="16" fill="#C9A27E"/><circle cx="80" cy="78" r="8" fill="#C9A27E"/><circle cx="108" cy="78" r="8" fill="#C9A27E"/>' +
      '<circle cx="89" cy="92" r="2.5" fill="#4B1B3A"/><circle cx="99" cy="92" r="2.5" fill="#4B1B3A"/>' +
      '<rect x="66" y="130" width="108" height="66" rx="12" fill="#FFF8F6" stroke="#4B1B3A" stroke-width="3"/>' +
      '<path d="M66 152h108" stroke="#E9D2DA" stroke-width="3"/>' +
      '<path d="M120 130v66" stroke="#E9D2DA" stroke-width="3"/>' +
      bloom(158, 108, 11, '#E4698F', '#FFF8F6') + '<path d="M158 120v12" stroke="#7FA98E" stroke-width="3"/>')
  },
  {
    id: 'ny-arrangement',
    name: 'توزيعة راس السنة',
    price: null,
    cat: 'occasion',
    catLabel: 'مناسبات',
    blurb: 'توزيعة راس السنة بالورد وشجرة صغيرة وبابا نويل، بتتجهز قبل العيد.',
    contents: ['ورد وتوزيعة', 'شجرة كريسميس صغيرة', 'بابا نويل', 'تنسيق حسب الطلب'],
    art: artRoz('#FFF8F6',
      '<path d="M120 40l26 44h-52z" fill="#A9CBB7"/><path d="M120 66l32 54h-64z" fill="#7FA98E"/>' +
      '<rect x="114" y="120" width="12" height="14" fill="#C9A27E"/>' +
      '<circle cx="72" cy="66" r="9" fill="#E4698F"/><circle cx="168" cy="70" r="7" fill="#E4698F"/>' +
      '<circle cx="120" cy="44" r="6" fill="#C9506F"/>' +
      '<rect x="60" y="146" width="120" height="42" rx="10" fill="#FBE3EA" stroke="#4B1B3A" stroke-width="3"/>')
  }
];
