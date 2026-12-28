window.STORE = {
  name: 'Blend chocolate',
  nameAr: 'بلاند شوكلت',
  tagline: 'بوكسات هدايا في المنصورة',
  phone: '01044344059',
  phoneLink: '+201044344059',
  wa: '201044344059',
  fb: 'https://www.facebook.com/people/Blend-chocolate/61573329838320/',
  city: 'المنصورة — الدقهلية',
  cartKey: 'blend_cart_v1',
  cta: 'شوف البوكس',
  orderNote: 'الشحن متاح لكل المحافظات. سعر التوصيل بيتأكد معاك على واتساب حسب المحافظة.',
  cats: [
    { id: 'newyear', label: 'راس السنة' },
    { id: 'santa', label: 'بابا نويل' },
    { id: 'girls', label: 'بناتي' },
    { id: 'offer', label: 'عروض' }
  ]
};

/* رسمة البوكس: قالب موحّد بيتغيّر لونه */
function artBlend(bg, box, lid, accent, extra) {
  return '<svg viewBox="0 0 240 240" aria-hidden="true">' +
    '<rect width="240" height="240" fill="' + bg + '"/>' +
    '<circle cx="196" cy="44" r="26" fill="' + accent + '" opacity=".5"/>' +
    '<circle cx="36" cy="196" r="18" fill="' + accent + '" opacity=".35"/>' +
    '<ellipse cx="120" cy="212" rx="74" ry="10" fill="#2A140E" opacity=".12"/>' +
    extra +
    '<rect x="56" y="120" width="128" height="78" rx="12" fill="' + box + '" stroke="#2A140E" stroke-width="4"/>' +
    '<rect x="48" y="100" width="144" height="28" rx="10" fill="' + lid + '" stroke="#2A140E" stroke-width="4"/>' +
    '<rect x="112" y="100" width="16" height="98" fill="' + accent + '" stroke="#2A140E" stroke-width="4"/>' +
    '<path d="M120 100c-16-30-48-24-42-4 5 15 27 10 42 4z" fill="' + accent + '" stroke="#2A140E" stroke-width="4"/>' +
    '<path d="M120 100c16-30 48-24 42-4-5 15-27 10-42 4z" fill="' + accent + '" stroke="#2A140E" stroke-width="4"/>' +
    '</svg>';
}

window.PRODUCTS = [
  {
    id: 'ny-box',
    name: 'بوكس راس السنة',
    price: 500,
    cat: 'newyear',
    catLabel: 'راس السنة',
    blurb: '١٠ قطع في بوكس واحد لراس السنة، ومعاهم مدالية بابا نويل هدية.',
    contents: ['ساعة دهبي أو فضي', 'انسيال معدن دهبي أو فضي', 'بابا نويل حجم وسط', 'برفان سي الأحمر ١٠٠ مللي', 'اسبراي ٧٥ مللي', 'لوشن مرطب للجسم', 'أظافر بأشكال مختلفة', 'ليب بالم مرطب للشفايف', 'مسك بروايح كتير', 'مدالية بابا نويل هدية العرض'],
    art: artBlend('#FFF1DE', '#6B3A22', '#8A4E2E', '#FF3E7F',
      '<circle cx="72" cy="66" r="16" fill="#CBF23F" stroke="#2A140E" stroke-width="4"/><rect x="164" y="58" width="30" height="30" rx="7" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/>')
  },
  {
    id: 'santa-mid',
    name: 'بوكس بابا نويل — وسط',
    price: 600,
    cat: 'santa',
    catLabel: 'بابا نويل',
    blurb: 'بابا نويل وسط مع برفان وسبلاش وساعة، ومعاهم مدالية بابا نويل هدية.',
    contents: ['بابا نويل حجم وسط', 'برفان ١٠٠ مللي سي', 'سبلاش ٢٥٠ مللي سيلكتف', 'ساعة دهبي أو سلفر', 'انسيال فضي أو سلفر', 'أظافر كل الأشكال', 'لوشن مرطب للجسم', 'بوك أو محفظة', 'ليب بالم مرطب للشفايف', 'مدالية بابا نويل هدية العرض'],
    art: artBlend('#FFF9F2', '#3D1F14', '#6B3A22', '#CBF23F',
      '<path d="M120 46c22 0 38 16 38 34 0 10-6 18-6 26H88c0-8-6-16-6-26 0-18 16-34 38-34z" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/><circle cx="120" cy="40" r="9" fill="#FFF1DE" stroke="#2A140E" stroke-width="4"/>')
  },
  {
    id: 'girls-box',
    name: 'بوكس بناتي',
    price: 600,
    cat: 'girls',
    catLabel: 'بناتي',
    blurb: '١٠ قطع بناتي: عطر واكسسوار وميك أب، ومعاهم مدالية ستيتش هدية.',
    contents: ['برفان ١٠٠ مللي يارا', 'ساعة رولكس جولد', 'انسيال جولد', 'سلسلة لازودي استانلس', 'خاتم لازودي استانلس', 'بوك أو محفظة', 'سبلاش ذا بودي شوب', 'لوشن مرطب للجسم', 'ليب جلوس ملمع شفايف', 'مونيكير للأظافر', 'مدالية ستيتش هدية العرض'],
    art: artBlend('#FFF1DE', '#8A4E2E', '#6B3A22', '#FF3E7F',
      '<circle cx="76" cy="60" r="13" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/><path d="M160 44l8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3z" fill="#CBF23F" stroke="#2A140E" stroke-width="4"/>')
  },
  {
    id: 'love-box',
    name: 'بوكس يستاهل حبيبتك',
    price: 600,
    cat: 'girls',
    catLabel: 'هدية حبيبة',
    blurb: 'ساعة وانسيال وعطر يارا وسلسلة وخاتم لازودي، وكل ده في بوكس واحد.',
    contents: ['ساعة دهبي', 'انسيال دهبي', 'برفان يارا ١٠٠ مللي', 'سبلاش ٢٥٠ مللي', 'سلسلة لازودي', 'خاتم لازودي', 'بوك أو محفظة', 'اكلادور', 'لوشن مرطب للجسم', 'أظافر'],
    art: artBlend('#FFF9F2', '#6B3A22', '#8A4E2E', '#FF3E7F',
      '<path d="M120 44c-10-14-32-10-32 8 0 16 32 34 32 34s32-18 32-34c0-18-22-22-32-8z" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/>')
  },
  {
    id: 'ny-offer',
    name: 'عرض راس السنة — ١٤ قطعة',
    price: 999,
    cat: 'offer',
    catLabel: 'عرض',
    blurb: '١٤ قطعة في بوكس واحد، عرض باقل من ١٠٠٠ جنيه لفترة محدودة.',
    contents: ['برفان سي', 'سبلاش بلاند ٢٥٠', 'اسبراي ٧٥ مللي', 'ساعة جلد', 'انسيال سلفر', 'مج كريزة أحمر', 'روج', 'مونيكير', 'بوك', 'شال أحمر', 'طقية بابا نويل', 'شجرة الكريسميس', 'مدالية بابا نويل'],
    art: artBlend('#FFF1DE', '#3D1F14', '#6B3A22', '#CBF23F',
      '<path d="M120 30l16 30h-32z" fill="#CBF23F" stroke="#2A140E" stroke-width="4"/><path d="M120 54l22 40h-44z" fill="#CBF23F" stroke="#2A140E" stroke-width="4"/><circle cx="70" cy="52" r="7" fill="#FF3E7F"/><circle cx="172" cy="64" r="6" fill="#FF3E7F"/>')
  },
  {
    id: 'box-650',
    name: 'بوكس بـ ٦٥٠ — ١٠ قطع',
    price: 650,
    cat: 'offer',
    catLabel: 'عرض',
    blurb: '١٠ قطع بسعر فكة ٦٥٠ جنيه لفترة محدودة. التفاصيل الكاملة على واتساب.',
    contents: ['١٠ قطع مختارة جوه بوكس واحد'],
    art: artBlend('#FFF9F2', '#6B3A22', '#8A4E2E', '#FF3E7F',
      '<circle cx="70" cy="62" r="10" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/><circle cx="120" cy="50" r="10" fill="#CBF23F" stroke="#2A140E" stroke-width="4"/><circle cx="170" cy="62" r="10" fill="#FF3E7F" stroke="#2A140E" stroke-width="4"/>')
  }
];
