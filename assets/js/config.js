/* =========================================================
   رمزو — إعدادات الاتصال والمخزون (config.js)
   ---------------------------------------------------------
   المفتاح اللي تحت ده هو publishable key:
   مفتاح عام مصمم إنه يتحط في كود المتصفح، واللي بيحمي
   البيانات فعليًا هو سياسات RLS في قاعدة البيانات
   (قراءة عامة للمخزون، وكتابة للأدمن المسجّل بس).
   ⚠️ ممنوع تحط هنا service_role key — ده سري وبيتخطى RLS.
   ========================================================= */
window.RIMZO_CONFIG = {
  /* رابط مشروع Supabase (Project URL) */
  SUPABASE_URL: 'https://synmqwwtpxarffkrhpkz.supabase.co',

  /* المفتاح العام (publishable / anon public key) */
  SUPABASE_ANON_KEY: 'sb_publishable_yeJ4EByEJIaHX12FZNEJTg_9opuPyoN',

  /* الوضع:
     'auto'     = Supabase لو الرابط والمفتاح موجودين، وإلا محلي (الافتراضي)
     'supabase' = Supabase بس
     'local'    = محلي بس (للتجربة بدون قاعدة بيانات) */
  STOCK_MODE: 'auto',

  /* أسماء الجداول والدوال في Supabase */
  STOCK_TABLE: 'store_products_stock',
  ALERTS_TABLE: 'store_stock_alerts',
  ORDERS_TABLE: 'store_orders',
  DECREMENT_RPC: 'store_decrement_stock',

  /* حد التنبيه الافتراضي لو المنتج ملوش حد خاص في الجدول */
  LOW_STOCK: 2,

  /* تخصم الكمية على السيرفر عند تأكيد الطلب؟
     true = آمن (دالة store_decrement_stock) — سيبها true */
  DECREMENT_ON_ORDER: true,

  /* الكمية الافتراضية للمنتجات في الوضع المحلي بس */
  LOCAL_DEFAULT_STOCK: 10
};
