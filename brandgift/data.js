window.STORE = {
  name: 'Brand_Gift',
  nameAr: 'براند جيفت',
  tagline: 'هدايا مخصّصة — مدينة السادات',
  phone: '01550403796',
  phoneLink: '+201550403796',
  wa: '201550403796',
  ig: 'https://www.instagram.com/brandgift2025/',
  city: 'مدينة السادات — المنوفية',
  cartKey: 'brandgift_cart_v1',
  cta: 'التفاصيل',
  orderNote: 'الأسعار بتتحدد حسب التصميم والكمية، فبنبعتلك عرض السعر على واتساب.',
  cats: [
    { id: 'grad', label: 'تخرج' },
    { id: 'bridal', label: 'عرايس' },
    { id: 'brand', label: 'براندنج' },
    { id: 'custom', label: 'مخصّص' }
  ]
};

function artBrand(extra) {
  return '<svg viewBox="0 0 240 240" aria-hidden="true">' +
    '<rect width="240" height="240" fill="#17162A"/>' +
    '<circle cx="200" cy="44" r="30" fill="#7A5CFF" opacity=".28"/>' +
    '<circle cx="36" cy="204" r="22" fill="#D8FF3E" opacity=".16"/>' +
    '<path d="M0 200h240" stroke="#7A5CFF" stroke-width="1" opacity=".25"/>' +
    extra + '</svg>';
}

window.PRODUCTS = [
  {
    id: 'grad-stick',
    name: 'استيك تخرج',
    price: null,
    cat: 'grad',
    catLabel: 'تخرج',
    blurb: 'استيك تخرج للصور، بيتطبع بالاسم والتصميم اللي تختاره.',
    contents: ['تصميم حسب الطلب', 'طباعة بالاسم', 'تسليم للمناسبات والجامعات'],
    art: artBrand(
      '<path d="M120 62l58 24-58 24-58-24z" fill="#7A5CFF"/>' +
      '<path d="M86 96v26c0 12 15 20 34 20s34-8 34-20V96" fill="none" stroke="#D8FF3E" stroke-width="5"/>' +
      '<path d="M178 86v34" stroke="#D8FF3E" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="178" cy="126" r="7" fill="#D8FF3E"/>' +
      '<rect x="96" y="156" width="48" height="10" rx="5" fill="#EDEBFF" opacity=".5"/>')
  },
  {
    id: 'senior-tee',
    name: 'تيشرت سينيور',
    price: null,
    cat: 'grad',
    catLabel: 'تخرج',
    blurb: 'تيشرت تخرج بتصميم السينيور واسم الدفعة، بيتجهز للمجموعة.',
    contents: ['تيشرت بتصميم مخصص', 'طباعة اسم الدفعة', 'مقاسات للمجموعة'],
    art: artBrand(
      '<path d="M96 66l24-10 24 10 22 16-14 20-10-6v66H98v-66l-10 6-14-20z" fill="#EDEBFF" opacity=".92"/>' +
      '<rect x="106" y="112" width="28" height="7" rx="3.5" fill="#7A5CFF"/>' +
      '<rect x="106" y="126" width="28" height="7" rx="3.5" fill="#D8FF3E"/>' +
      '<circle cx="120" cy="86" r="7" fill="#7A5CFF"/>')
  },
  {
    id: 'friends-package',
    name: 'باكدج الصحاب للتخرج',
    price: null,
    cat: 'grad',
    catLabel: 'عرض تخرج',
    blurb: 'باكدج للتخرج للصحاب مع بعض، عليه عرض. اسأل عليه على واتساب.',
    contents: ['تجهيز للمجموعة', 'استيكات وتيشرتات', 'عرض خاص للباكدج'],
    art: artBrand(
      '<rect x="70" y="96" width="100" height="76" rx="10" fill="#7A5CFF" opacity=".85"/>' +
      '<rect x="64" y="84" width="112" height="22" rx="8" fill="#D8FF3E"/>' +
      '<rect x="112" y="84" width="16" height="88" fill="#0A0913" opacity=".35"/>' +
      '<circle cx="120" cy="74" r="12" fill="none" stroke="#EDEBFF" stroke-width="4"/>' +
      '<path d="M96 160h48" stroke="#EDEBFF" stroke-width="3" opacity=".5"/>')
  },
  {
    id: 'bridal-gift',
    name: 'هدايا العرايس',
    price: null,
    cat: 'bridal',
    catLabel: 'عرايس',
    blurb: 'توزيعات وهدايا للعروسة والفرح، بتتجهز بالاسم والتصميم.',
    contents: ['توزيعات مخصصة', 'تصميم بالاسم', 'تجهيز حسب العدد'],
    art: artBrand(
      '<path d="M120 64c14 16 22 30 22 44a22 22 0 0 1-44 0c0-14 8-28 22-44z" fill="none" stroke="#EDEBFF" stroke-width="5"/>' +
      '<circle cx="120" cy="108" r="9" fill="#D8FF3E"/>' +
      '<path d="M92 150l-14 34M148 150l14 34" stroke="#7A5CFF" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M84 150h72" stroke="#7A5CFF" stroke-width="5" stroke-linecap="round"/>')
  },
  {
    id: 'branding',
    name: 'براندنج',
    price: null,
    cat: 'brand',
    catLabel: 'براندنج',
    blurb: 'تصميم براند وطباعة على الهدايا والمنتجات، من اللوجو للتغليف.',
    contents: ['تصميم براند', 'طباعة على المنتجات', 'تغليف وتجهيز'],
    art: artBrand(
      '<rect x="66" y="82" width="108" height="76" rx="12" fill="none" stroke="#D8FF3E" stroke-width="4"/>' +
      '<path d="M96 120l16 16 34-36" fill="none" stroke="#7A5CFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="66" y="66" width="40" height="8" rx="4" fill="#7A5CFF"/>')
  },
  {
    id: 'custom-gift',
    name: 'هدية مخصّصة',
    price: null,
    cat: 'custom',
    catLabel: 'مخصّص',
    blurb: 'هدية بتتصمم على حسب المناسبة والاسم، من متجر الهدايا المخصّصة.',
    contents: ['تصميم حسب المناسبة', 'كتابة الاسم', 'تغليف جاهز للإهداء'],
    art: artBrand(
      '<rect x="76" y="104" width="88" height="66" rx="10" fill="#EDEBFF" opacity=".92"/>' +
      '<rect x="70" y="92" width="100" height="20" rx="7" fill="#7A5CFF"/>' +
      '<rect x="112" y="92" width="14" height="78" fill="#D8FF3E"/>' +
      '<path d="M120 92c-12-20-34-16-30-2 3 10 18 8 30 2z" fill="#D8FF3E"/>' +
      '<path d="M120 92c12-20 34-16 30-2-3 10-18 8-30 2z" fill="#D8FF3E"/>')
  }
];
