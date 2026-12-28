/* بيانات لحظة — الاتجاه أ */

var WA_NUMBER = '201285877968';       // رقم واتساب الطلبات (نفس رقم المتجر)
var WA_DISPLAY = '0128 587 7968';

var OCCASIONS = {
  birthday: 'عيد ميلاد',
  wedding: 'خطوبة وزفاف',
  newborn: 'مولود جديد',
  thankyou: 'شكر وتقدير',
  graduation: 'تخرج'
};

var OCC_ORDER = ['birthday', 'wedding', 'newborn', 'thankyou', 'graduation'];

var WRAP_PRICE = 120;   // تغليف هاند ميد
var CARD_PRICE = 80;    // كارت بخط اليد

var PAYMENTS = [
  { id: 'instapay', name: 'إنستاباي', note: 'بنبعتلك بيانات التحويل بعد تأكيد الطلب' },
  { id: 'vodafone', name: 'فودافون كاش', note: 'بنبعتلك الرقم بعد تأكيد الطلب' },
  { id: 'cod', name: 'دفع عند الاستلام', note: 'بتدفع للمندوب أول ما البوكس يوصلك' }
];

/* التوصيل لكل محافظات مصر — سعر التوصيل بالمحافظة */
var GOVS = [
  { name: 'القاهرة', fee: 65 },
  { name: 'الجيزة', fee: 65 },
  { name: 'الإسكندرية', fee: 55 },
  { name: 'القليوبية', fee: 70 },
  { name: 'الدقهلية', fee: 70 },
  { name: 'الشرقية', fee: 70 },
  { name: 'الغربية', fee: 70 },
  { name: 'المنوفية', fee: 70 },
  { name: 'البحيرة', fee: 70 },
  { name: 'كفر الشيخ', fee: 75 },
  { name: 'دمياط', fee: 75 },
  { name: 'بورسعيد', fee: 75 },
  { name: 'الإسماعيلية', fee: 75 },
  { name: 'السويس', fee: 75 },
  { name: 'الفيوم', fee: 80 },
  { name: 'بني سويف', fee: 80 },
  { name: 'المنيا', fee: 85 },
  { name: 'أسيوط', fee: 85 },
  { name: 'سوهاج', fee: 85 },
  { name: 'قنا', fee: 90 },
  { name: 'الأقصر', fee: 90 },
  { name: 'أسوان', fee: 95 },
  { name: 'البحر الأحمر', fee: 95 },
  { name: 'الوادي الجديد', fee: 90 },
  { name: 'مطروح', fee: 95 },
  { name: 'شمال سيناء', fee: 95 },
  { name: 'جنوب سيناء', fee: 95 }
];

var PRODUCTS = [
  {
    id: 'choc-nine',
    name: 'بوكس شوكولاتة ناين',
    tagline: 'شوكولاتة دارك بحشو البندق والكراميل',
    price: 850,
    img: 'assets/img/choc.jpg',
    gallery: ['assets/img/choc.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['birthday', 'thankyou', 'graduation'],
    desc: 'تسع قطع شوكولاتة دارك محضّرة على البارد، جواها بندق وكراميل وملح البحر. البوكس كريمي بقفل وشريطة، وبيتبعت ومعاه معلقة صغيرة.',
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
    desc: 'ورد جوري بلاش وأبيض مع أوراق أوكاليبتس، ملفوف بورق كريمي مطفي ومربوط بشريطة ساتان. بنجهزه صبح يوم التسليم عشان يوصلك طازة.',
    sizes: [
      { label: '١٥ وردة', delta: -350 },
      { label: '٢٥ وردة', delta: 0 },
      { label: '٤٠ وردة', delta: 450 }
    ],
    inside: ['ورد جوري بلاش', 'ورد أبيض', 'أوكاليبتس', 'شريطة ساتان']
  },
  {
    id: 'perfume-layl',
    name: 'عطر ليل',
    tagline: 'مسك وعود وخشب الصندل',
    price: 1600,
    img: 'assets/img/perfume.jpg',
    gallery: ['assets/img/perfume.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'birthday'],
    desc: 'عطر شرقي دافي: مسك وعود وخشب صندل، ثباته بيطول على الهدوم. بييجي في بوكس كريمي ومعه كارت بخط اليد لو حبيت.',
    sizes: [
      { label: '٥٠ مل', delta: -250 },
      { label: '٧٥ مل', delta: 0 },
      { label: '١٠٠ مل', delta: 320 }
    ],
    inside: ['زجاجة ٧٥ مل', 'بوكس كريمي', 'كارت إهداء', 'شنطة هدية']
  },
  {
    id: 'acc-gold',
    name: 'بوكس إكسسوار',
    tagline: 'سلسلة وإسورة ذهب مطلي',
    price: 1100,
    img: 'assets/img/acc.jpg',
    gallery: ['assets/img/acc.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'birthday', 'graduation'],
    desc: 'سلسلة رفيعة وإسورة ذهب مطلي في بوكس مخملي، ومعاهم كارت بخط اليد. مناسبة كهدية هادية ومميزة.',
    sizes: [
      { label: 'سلسلة', delta: -300 },
      { label: 'سلسلة + إسورة', delta: 0 },
      { label: 'الطقم كامل', delta: 260 }
    ],
    inside: ['سلسلة ذهب مطلي', 'إسورة ذهب مطلي', 'بوكس مخملي', 'كارت إهداء']
  },
  {
    id: 'written-letter',
    name: 'الهدية المكتوبة',
    tagline: 'كارت مكتوب بخط اليد + رسالة',
    price: 450,
    img: 'assets/img/written.jpg',
    gallery: ['assets/img/written.jpg', 'assets/img/card.jpg', 'assets/img/pack.jpg'],
    occ: ['thankyou', 'graduation', 'birthday', 'newborn'],
    desc: 'كارت سميك مكتوب بخط اليد بالرسالة اللي تقولها، جوه ظرف ورقي مقفول بشمع. هدية صغيرة لكن بتفضل.',
    sizes: [
      { label: 'كارت', delta: 0 },
      { label: 'كارت + ظرف شمع', delta: 60 }
    ],
    inside: ['كارت سميك', 'خط يد', 'ظرف ورقي', 'قفل شمع']
  },
  {
    id: 'big-moment',
    name: 'البوكس الكبير',
    tagline: 'شوكولاتة وورد وعطر وكارت',
    price: 2400,
    img: 'assets/img/boxes.jpg',
    gallery: ['assets/img/boxes.jpg', 'assets/img/wrap.jpg', 'assets/img/card.jpg'],
    occ: ['wedding', 'newborn', 'birthday'],
    desc: 'البوكس اللي فيه كل حاجة: شوكولاتة، ورد، عطر صغير، وكارت بخط اليد. مناسب للخطوبة والزفاف والمناسبات الكبيرة.',
    sizes: [
      { label: 'وسط', delta: -400 },
      { label: 'كبير', delta: 0 },
      { label: 'كبير جدًا', delta: 500 }
    ],
    inside: ['٩ قطع شوكولاتة', 'بوكيه ورد صغير', 'عطر ٣٠ مل', 'كارت بخط اليد']
  },
  {
    id: 'newborn-soft',
    name: 'بوكس المولود',
    tagline: 'بطانية قطن وكارت باسم البيبي',
    price: 950,
    img: 'assets/img/baby.jpg',
    gallery: ['assets/img/baby.jpg', 'assets/img/pack.jpg', 'assets/img/card.jpg'],
    occ: ['newborn'],
    desc: 'بطانية قطن ناعمة بلون هادي، مع كارت مكتوب باسم البيبي ودعوة حلوة. بيتغلف في بوكس كريمي بشريطة.',
    sizes: [
      { label: 'بطانية صغيرة', delta: -150 },
      { label: 'بطانية وسط', delta: 0 },
      { label: 'بطانية كبيرة + كاب', delta: 220 }
    ],
    inside: ['بطانية قطن', 'كارت باسم البيبي', 'بوكس كريمي', 'شريطة']
  }
];

function productById(id){
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}
function govFee(name){
  for (var i = 0; i < GOVS.length; i++) if (GOVS[i].name === name) return GOVS[i].fee;
  return 0;
}
