/* ==========================================================
   FOR U — إعدادات المتجر
   كل اللي محتاج تعدّله من غير ما تلمس أي ملف تاني هنا.
   ========================================================== */

const STORE_CONFIG = {
  /* ===== Supabase: قاعدة البيانات =====
     الـanon key ده مفتاح عام مسموح يبان في الكود (كل حماية البيانات على السيرفر بـRLS).
     ممنوع تحط هنا أي مفتاح service_role. */
  supabase: {
    url: 'https://bgdmtvccgnkmzefhqive.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnZG10dmNjZ25rbXplZmhxaXZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxNTAyMzksImV4cCI6MjExMzcyNjIzOX0.VNgfWWawFrYCeYyqImBWqUVIRITrqU5wflo97EMkDqA'
  },

  /* رقم واتساب المحل (دولي: 20 + الرقم من غير الصفر الأول) */
  whatsapp: '201028147066',

  /* بيانات المحل */
  storeName: 'FOR U',
  tagline: 'Bring HAPPINESS TO YOUR LOVERS',
  address: 'طنطا — مساكن الجلاء، خلف مقلة الجابري',
  hours: 'يوميًا من ١٠ الصبح لـ ١٠ بالليل',
  instagram: 'https://instagram.com/for_u_gifts_and_accessories',
  facebook: 'https://www.facebook.com/giftaawy',
  tiktok: 'https://www.tiktok.com/@mohamed_ref3aat',

  /* الدفع: معلومات بس، مفيش بوابة دفع */
  paymentNote: 'الدفع إنستاباي أو فودافون كاش قبل خروج الأوردر.',

  /* الشحن: ٢٧ محافظة — كل سعر وتوقيت قابل للتعديل من لوحة التحكم */
  /* t1 = الغربية · t2 = الدلتا · t3 = القاهرة والإسكندرية والقناة · t4 = الصعيد · t5 = الحدودية */
  shippingZones: [
    { id: 'gharbia', name: 'الغربية (طنطا)', tier: 't1', fee: 40, eta: 'يوم – يومين' },
    { id: 'dakahlia', name: 'الدقهلية', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'menoufia', name: 'المنوفية', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'qalyubia', name: 'القليوبية', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'sharqia', name: 'الشرقية', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'kafr', name: 'كفر الشيخ', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'damietta', name: 'دمياط', tier: 't2', fee: 60, eta: 'يومين' },
    { id: 'cairo', name: 'القاهرة', tier: 't3', fee: 65, eta: 'يومين' },
    { id: 'giza', name: 'الجيزة', tier: 't3', fee: 65, eta: 'يومين' },
    { id: 'alex', name: 'الإسكندرية', tier: 't3', fee: 65, eta: '٢ – ٣ أيام' },
    { id: 'beheira', name: 'البحيرة', tier: 't3', fee: 70, eta: '٢ – ٣ أيام' },
    { id: 'ismailia', name: 'الإسماعيلية', tier: 't3', fee: 70, eta: 'يومين' },
    { id: 'portsaid', name: 'بورسعيد', tier: 't3', fee: 70, eta: 'يومين' },
    { id: 'suez', name: 'السويس', tier: 't3', fee: 70, eta: 'يومين' },
    { id: 'fayoum', name: 'الفيوم', tier: 't4', fee: 75, eta: '٢ – ٣ أيام' },
    { id: 'benisuef', name: 'بني سويف', tier: 't4', fee: 80, eta: '٣ أيام' },
    { id: 'minya', name: 'المنيا', tier: 't4', fee: 85, eta: '٣ أيام' },
    { id: 'asyut', name: 'أسيوط', tier: 't4', fee: 90, eta: '٣ – ٤ أيام' },
    { id: 'sohag', name: 'سوهاج', tier: 't4', fee: 90, eta: '٣ – ٤ أيام' },
    { id: 'qena', name: 'قنا', tier: 't4', fee: 95, eta: '٤ أيام' },
    { id: 'luxor', name: 'الأقصر', tier: 't4', fee: 100, eta: '٤ أيام' },
    { id: 'aswan', name: 'أسوان', tier: 't4', fee: 100, eta: '٤ أيام' },
    { id: 'redsea', name: 'البحر الأحمر', tier: 't5', fee: 110, eta: '٤ – ٥ أيام' },
    { id: 'matrouh', name: 'مطروح', tier: 't5', fee: 110, eta: '٤ – ٥ أيام' },
    { id: 'newvalley', name: 'الوادي الجديد', tier: 't5', fee: 120, eta: '٥ أيام' },
    { id: 'nsinai', name: 'شمال سيناء', tier: 't5', fee: 130, eta: '٥ أيام' },
    { id: 'ssinai', name: 'جنوب سيناء', tier: 't5', fee: 130, eta: '٥ أيام' }
  ],
  freeShippingOver: 0,   /* 0 = مفيش شحن مجاني تلقائي */
  shippingNote: 'الشحن بيتحدد حسب المحافظة، وبنأكده على واتساب قبل التجهيز.',

  /* الشريط اللي فوق */
  announcement: 'توصيل لكل محافظات مصر · الدفع إنستاباي أو فودافون كاش'
};
