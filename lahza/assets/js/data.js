/* بيانات منتجات لحظة */

var OCCASIONS = {
  birthday: 'عيد ميلاد',
  wedding: 'خطوبة وزفاف',
  newborn: 'مولود جديد',
  thankyou: 'شكر وتقدير',
  graduation: 'تخرج'
};

var SIZES_DEFAULT = [
  { label: 'صغير', delta: -120 },
  { label: 'وسط', delta: 0 },
  { label: 'كبير', delta: 180 }
];

var WRAP_PRICE = 120;
var CARD_PRICE = 80;

var PRODUCTS = [
  {
    id: 'choc-nine',
    name: 'بوكس شوكولاتة ناين',
    tagline: 'شوكولاتة دارك بحشو البندق والكراميل',
    price: 850,
    img: 'assets/img/choc.jpg',
    gallery: ['assets/img/choc.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['birthday', 'thankyou', 'graduation'],
    desc: 'تسع قطع شوكولاتة دارك محضّرة على البارد، جواها بندق وكراميل وملح البحر. البوكس كريمي بقفل وشريطة، وبيتبعت ومعاه معلقة صغيرة عشان محدش يزنق نفسه.',
    sizes: [
      { label: '٦ قطع', delta: -200 },
      { label: '٩ قطع', delta: 0 },
      { label: '١٥ قطعة', delta: 280 }
    ],
    inside: ['شوكولاتة دارك ٧٠٪', 'قطعتين بحشو البندق', 'قطعتين كراميل وملح', 'بوكس كريمي بقفل']
  },
  {
    id: 'roses-blush',
    name: 'بوكيه ورد بلاش',
    tagline: 'ورد جوري بلاش وأبيض',
    price: 1250,
    img: 'assets/img/roses.jpg',
    gallery: ['assets/img/roses.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'birthday', 'thankyou'],
    desc: 'ورد جوري بلاش وأبيض مع أوراق أوكاليبتس، ملفوف بورق كريمي مطفي ومربوط بشريطة ساتان خضرا. بنجهزه صبح يوم التسليم عشان يوصلك طازة.',
    sizes: [
      { label: '١٥ وردة', delta: -350 },
      { label: '٢٥ وردة', delta: 0 },
      { label: '٤٠ وردة', delta: 450 }
    ],
    inside: ['ورد جوري بلاش', 'ورد أبيض', 'أوكاليبتس', 'شريطة ساتان خضرا']
  },
  {
    id: 'perfume-layl',
    name: 'عطر ليل',
    tagline: 'مسك وعود وخشب الصندل',
    price: 1600,
    img: 'assets/img/perfume.jpg',
    gallery: ['assets/img/perfume.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'birthday'],
    desc: 'عطر شرقي هادي: مسك وعود وخشب الصندل، بيفضل على الهدوم لآخر اليوم. الزجاجة أمبر بغطا ذهبي مطفي، وبتيجي في علبة كريمي جاهزة للاهداء.',
    sizes: [
      { label: '٣٠ مل', delta: -400 },
      { label: '٥٠ مل', delta: 0 },
      { label: '١٠٠ مل', delta: 600 }
    ],
    inside: ['عطر شرقي مركز', 'زجاجة أمبر بغطا ذهبي', 'علبة اهداء كريمي']
  },
  {
    id: 'acc-gold',
    name: 'بوكس إكسسوار',
    tagline: 'سلسلة وإسورة ذهب مطلي',
    price: 1100,
    img: 'assets/img/acc.jpg',
    gallery: ['assets/img/acc.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'birthday', 'graduation'],
    desc: 'سلسلة رفيعة وإسورة بنفس الطقم، ذهب مطلي بطبقة سميكة ومقاوم للعرق. جوه بوكس مخملي كريمي، ومعاه كيس صغير للحفظ.',
    sizes: [
      { label: 'سلسلة بس', delta: -300 },
      { label: 'الطقم كامل', delta: 0 }
    ],
    inside: ['سلسلة رفيعة', 'إسورة مطابقة', 'بوكس مخملي', 'كيس حفظ']
  },
  {
    id: 'written-letter',
    name: 'الهدية المكتوبة',
    tagline: 'كارت مكتوب بخط اليد + رسالة',
    price: 450,
    img: 'assets/img/written.jpg',
    gallery: ['assets/img/written.jpg', 'assets/img/card.jpg', 'assets/img/pack.jpg'],
    occ: ['thankyou', 'graduation', 'birthday', 'newborn'],
    desc: 'انت بتكتب الكلام وإحنا بنكتبه بخط اليد على كارت كريمي بحرف ذهبي، وبيتقفل بمظروف وشمع أحمر. لو مش عارف تكتب ايه، بنبعتلك ٣ صيغ تختار منها.',
    sizes: [
      { label: 'كارت بس', delta: 0 },
      { label: 'كارت وورد مجفف', delta: 90 },
      { label: 'بوكس صغير', delta: 220 }
    ],
    inside: ['كارت كريمي بحرف ذهبي', 'مظروف مقفول بالشمع', 'ورد مجفف', 'كتابة بخط اليد']
  },
  {
    id: 'big-moment',
    name: 'البوكس الكبير',
    tagline: 'شوكولاتة وورد وعطر وكارت',
    price: 2400,
    img: 'assets/img/boxes.jpg',
    gallery: ['assets/img/boxes.jpg', 'assets/img/pack.jpg', 'assets/img/written.jpg'],
    occ: ['wedding', 'newborn', 'birthday'],
    desc: 'البوكس اللي بيقول كل حاجة مرة واحدة: شوكولاتة، بوكيه ورد صغير، عطر، وكارت مكتوب بإيدك. بنجهزه في بوكس كبير مقسّم من جوه، وبيتغلف هاند ميد.',
    sizes: [
      { label: 'وسط', delta: 0 },
      { label: 'كبير', delta: 700 }
    ],
    inside: ['شوكولاتة ٩ قطع', 'بوكيه ورد صغير', 'عطر ٣٠ مل', 'كارت بخط اليد']
  },
  {
    id: 'newborn-soft',
    name: 'بوكس المولود',
    tagline: 'بطانية قطن وكارت باسم البيبي',
    price: 950,
    img: 'assets/img/baby.jpg',
    gallery: ['assets/img/baby.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['newborn'],
    desc: 'بطانية قطن ناعمة بلون كريمي، وقبعة صغيرة، وكارت مكتوب باسم البيبي وتاريخ وصوله. بنغلفه بورق كريمي وبنحط شريطة خضرا، وبيتبعت لحد باب البيت.',
    sizes: [
      { label: 'بطانية بس', delta: -250 },
      { label: 'بطانية وقبعة', delta: 0 }
    ],
    inside: ['بطانية قطن', 'قبعة صغيرة', 'كارت باسم البيبي', 'تغليف كريمي']
  }
];
