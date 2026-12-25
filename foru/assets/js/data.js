/* ==========================================================
   FOR U — الأقسام والمنتجات
   أي تعديل هنا يبان لكل الزوار. تعديلات لوحة التحكم بتتحفظ
   في المتصفح اللي بتشتغل عليه بس (التفاصيل في README).
   ========================================================== */

const FORU_CATEGORIES = [
  { id: 'watches-perfume', name: 'ساعات وبرفيوم',  icon: 'watch',  note: 'برفيوم وساعات رجالي' },
  { id: 'women-gifts',     name: 'هدايا حريمي',    icon: 'gift',   note: 'بوكسات وتوزيعات' },
  { id: 'men-gifts',       name: 'هدايا رجالي',    icon: 'box',    note: 'قريبًا' },
  { id: 'women-acc',       name: 'اكسسوارات حريمي', icon: 'spark',  note: 'قريبًا' },
  { id: 'men-acc',         name: 'اكسسوارات رجالي', icon: 'wallet', note: 'قريبًا' },
  { id: 'mugs-crystals',   name: 'مجات وبلورات',   icon: 'mug',    note: 'قريبًا' }
];

const FORU_PRODUCTS = [
  {
    id: 'box-christmas',
    name: 'بوكس كريسماس',
    cat: 'women-gifts',
    price: 500,
    oldPrice: 650,
    images: ['assets/img/box-christmas-1.jpg', 'assets/img/box-christmas-2.jpg'],
    desc: 'بوكس كريسماس متجمّع بحب: بابا نويل صغير، ايس مان بينور، أنتيكة كريسماس بتنور، شجرة كريسماس ميني، مج ديزني، شوكليت كيت كات، وزينة كريسماس.',
    components: ['بابا نويل صغير', 'ايس مان بينور', 'أنتيكة كريسماس بتنور', 'شجرة كريسماس ميني', 'مج ديزني', 'شوكليت كيت كات', 'زينة كريسماس'],
    badge: 'خصم ١٥٠ ج.م',
    stock: null,
    featured: true,
    video: ''
  },
  {
    id: 'box-stitch',
    name: 'بوكس استيتش',
    cat: 'women-gifts',
    price: 550,
    oldPrice: 650,
    images: ['assets/img/ph-box-stitch.svg'],
    desc: 'بوكس استيتش. الصور والتفاصيل هتتضاف قريبًا — كلّمنا على واتساب لو عايز تعرف اللي جواه.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'perf-sauvage',
    name: 'برفيوم سوفاج',
    cat: 'watches-perfume',
    price: 1200,
    oldPrice: 1400,
    images: ['assets/img/ph-perf-sauvage.svg'],
    desc: 'برفيوم رجالي. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل أو الشكل النهائي كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'perf-scandal',
    name: 'برفيوم سكاندل',
    cat: 'watches-perfume',
    price: 1100,
    oldPrice: null,
    images: ['assets/img/ph-perf-scandal.svg'],
    desc: 'برفيوم. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'perf-one-million',
    name: 'برفيوم وان مليون',
    cat: 'watches-perfume',
    price: 1150,
    oldPrice: null,
    images: ['assets/img/ph-perf-one-million.svg'],
    desc: 'برفيوم رجالي. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'perf-c',
    name: 'برفيوم سي',
    cat: 'watches-perfume',
    price: 1000,
    oldPrice: null,
    images: ['assets/img/ph-perf-c.svg'],
    desc: 'برفيوم. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'watch-rolex',
    name: 'ساعة رولكس',
    cat: 'watches-perfume',
    price: 1500,
    oldPrice: 1750,
    images: ['assets/img/ph-watch-rolex.svg'],
    desc: 'ساعة. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'watch-casio',
    name: 'ساعة كاسيو',
    cat: 'watches-perfume',
    price: 750,
    oldPrice: null,
    images: ['assets/img/ph-watch-casio.svg'],
    desc: 'ساعة. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'watch-leather',
    name: 'ساعة جلد',
    cat: 'watches-perfume',
    price: 650,
    oldPrice: null,
    images: ['assets/img/ph-watch-leather.svg'],
    desc: 'ساعة بحزام جلد. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  },
  {
    id: 'watch-montblanc',
    name: 'ساعة مونت بلانك',
    cat: 'watches-perfume',
    price: 1300,
    oldPrice: null,
    images: ['assets/img/ph-watch-montblanc.svg'],
    desc: 'ساعة. صور المنتج هتتضاف قريبًا — ولو محتاج تعرف التفاصيل كلّمنا على واتساب.',
    components: [],
    badge: '',
    stock: null,
    featured: false,
    video: ''
  }
];
