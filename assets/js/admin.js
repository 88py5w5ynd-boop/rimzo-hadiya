/* لوحة إدارة رمزو — Supabase (Auth + Database + Storage) */
(function () {
  'use strict';
  /* أسماء النصوص اللي بتظهر في تاب النصوص: key -> {g: القسم, l: الوصف} */
  window.TXT_LABELS = {
"t.index.1": {
"g": "الصفحة الرئيسية",
"l": "عنوان تاب المتصفح: رمزو هدايا | بوكسات وورد وتوزيعات متغلفة"
},
"t.head.1": {
"g": "الهيدر والقائمة",
"l": "نص: ر"
},
"t.head.2": {
"g": "الهيدر والقائمة",
"l": "نص: رمزو"
},
"t.head.3": {
"g": "الهيدر والقائمة",
"l": "نص: هدايا هتفرّح"
},
"t.head.4": {
"g": "الهيدر والقائمة",
"l": "رابط: الرئيسية"
},
"t.head.5": {
"g": "الهيدر والقائمة",
"l": "رابط: المتجر ▾"
},
"t.head.6": {
"g": "الهيدر والقائمة",
"l": "رابط: بوكسات شوكولاتة"
},
"t.head.7": {
"g": "الهيدر والقائمة",
"l": "رابط: ورد طبيعي"
},
"t.head.8": {
"g": "الهيدر والقائمة",
"l": "رابط: توزيعات سبوع"
},
"t.head.9": {
"g": "الهيدر والقائمة",
"l": "رابط: توزيعات ميلاد"
},
"t.head.10": {
"g": "الهيدر والقائمة",
"l": "رابط: هدايا تخرج"
},
"t.head.11": {
"g": "الهيدر والقائمة",
"l": "رابط: هدايا بالاسم"
},
"t.head.12": {
"g": "الهيدر والقائمة",
"l": "رابط: دباديب وبالونات"
},
"t.head.13": {
"g": "الهيدر والقائمة",
"l": "رابط: كروت وتغليف"
},
"t.head.14": {
"g": "الهيدر والقائمة",
"l": "رابط: عننا"
},
"t.head.15": {
"g": "الهيدر والقائمة",
"l": "رابط: تواصل معنا"
},
"t.bar.1": {
"g": "شريط الإعلانات فوق",
"l": "نص: رمزو"
},
"t.bar.2": {
"g": "شريط الإعلانات فوق",
"l": "رابط: الرئيسية"
},
"t.bar.3": {
"g": "شريط الإعلانات فوق",
"l": "رابط: المتجر"
},
"t.bar.4": {
"g": "شريط الإعلانات فوق",
"l": "نص: الأقسام"
},
"t.shared.1": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "رابط: السلة"
},
"t.index.2": {
"g": "الصفحة الرئيسية",
"l": "نص: ✦ هدايا لكل مناسبة"
},
"t.index.3": {
"g": "الصفحة الرئيسية",
"l": "عنوان: هدية تفرّح اللي بتحبه"
},
"t.index.4": {
"g": "الصفحة الرئيسية",
"l": "نص: بوكسات شوكولاتة وورد طبيعي وتوزيعات سبوع وميلاد، متغلفة بعناية ومع"
},
"t.index.5": {
"g": "الصفحة الرئيسية",
"l": "رابط: تسوّق الهدايا"
},
"t.index.6": {
"g": "الصفحة الرئيسية",
"l": "رابط: بوكسات جاهزة"
},
"t.index.7": {
"g": "الصفحة الرئيسية",
"l": "نص: ✦ ورد طبيعي"
},
"t.index.8": {
"g": "الصفحة الرئيسية",
"l": "عنوان: ورد طازة يوصل في نفس اليوم"
},
"t.index.9": {
"g": "الصفحة الرئيسية",
"l": "نص: ورد بلدي وجوري متغلف بعناية، وتقدر تحدد يوم التسليم اللي يناسبك."
},
"t.index.10": {
"g": "الصفحة الرئيسية",
"l": "رابط: اطلب ورد"
},
"t.index.11": {
"g": "الصفحة الرئيسية",
"l": "رابط: بوكسات ورد"
},
"t.index.12": {
"g": "الصفحة الرئيسية",
"l": "نص: ✦ بوكسات شوكولاتة"
},
"t.index.13": {
"g": "الصفحة الرئيسية",
"l": "عنوان: بوكسات شوكولاتة تتغلف على مزاجك"
},
"t.index.14": {
"g": "الصفحة الرئيسية",
"l": "نص: من 9 لـ 36 قطعة، ومعاها كارت إهداء مجاني وشنطة هدية."
},
"t.index.15": {
"g": "الصفحة الرئيسية",
"l": "رابط: شوف البوكسات"
},
"t.index.16": {
"g": "الصفحة الرئيسية",
"l": "رابط: بوكس VIP"
},
"t.home.strip.1": {
"g": "الصفحة الرئيسية",
"l": "نص: توصيل لكل المحافظات"
},
"t.home.strip.2": {
"g": "الصفحة الرئيسية",
"l": "نص: دفع عند الاستلام"
},
"t.home.strip.3": {
"g": "الصفحة الرئيسية",
"l": "نص: تغليف وكارت مجانًا"
},
"t.home.strip.4": {
"g": "الصفحة الرئيسية",
"l": "نص: طلب قبل 4 العصر يوصلك بكرة"
},
"t.home.cats.small": {
"g": "الصفحة الرئيسية",
"l": "نص: الأقسام"
},
"t.home.cats.title": {
"g": "الصفحة الرئيسية",
"l": "عنوان: اختار القسم"
},
"t.home.best.small": {
"g": "الصفحة الرئيسية",
"l": "نص: الأكثر مبيعًا"
},
"t.home.best.title": {
"g": "الصفحة الرئيسية",
"l": "عنوان: اللي الناس بتطلبه"
},
"t.home.fresh.small": {
"g": "الصفحة الرئيسية",
"l": "نص: وصل جديد"
},
"t.home.fresh.title": {
"g": "الصفحة الرئيسية",
"l": "عنوان: هدايا لسه واصلة"
},
"t.home.revs.small": {
"g": "الصفحة الرئيسية",
"l": "نص: آراء العملاء"
},
"t.home.revs.title": {
"g": "الصفحة الرئيسية",
"l": "عنوان: كلام من ناس طلبت"
},
"t.home.steps.small": {
"g": "الصفحة الرئيسية",
"l": "نص: إزاي تطلب"
},
"t.home.steps.title": {
"g": "الصفحة الرئيسية",
"l": "عنوان: 3 خطوات وخلاص"
},
"t.home.step1.t": {
"g": "الصفحة الرئيسية",
"l": "عنوان: اختار الهدية"
},
"t.home.step1.d": {
"g": "الصفحة الرئيسية",
"l": "نص: اتفرج على الأقسام، اختار المقاس، وأضف كارت الإهداء لو حابب."
},
"t.home.step2.t": {
"g": "الصفحة الرئيسية",
"l": "عنوان: اكتب بيانات المستلم"
},
"t.home.step2.d": {
"g": "الصفحة الرئيسية",
"l": "نص: الاسم والتليفون والمحافظة والعنوان، واختار يوم التسليم."
},
"t.home.step3.t": {
"g": "الصفحة الرئيسية",
"l": "عنوان: ابعت الطلب على واتساب"
},
"t.home.step3.d": {
"g": "الصفحة الرئيسية",
"l": "نص: بنأكد الطلب معاك، وبنغلف وبنبعت في الميعاد."
},
"t.footer.1": {
"g": "الفوتر",
"l": "نص: هدايا متغلفة بعناية: بوكسات شوكولاتة، ورد طبيعي، توزيعات سبوع وميل"
},
"t.footer.2": {
"g": "الفوتر",
"l": "عنوان: الأقسام"
},
"t.footer.3": {
"g": "الفوتر",
"l": "عنوان: روابط"
},
"t.footer.4": {
"g": "الفوتر",
"l": "رابط: كل المنتجات"
},
"t.footer.5": {
"g": "الفوتر",
"l": "رابط: عن المحل"
},
"t.footer.6": {
"g": "الفوتر",
"l": "رابط: التوصيل"
},
"t.footer.7": {
"g": "الفوتر",
"l": "رابط: الاستبدال"
},
"t.footer.8": {
"g": "الفوتر",
"l": "عنوان: تواصل"
},
"t.footer.9": {
"g": "الفوتر",
"l": "رابط: مواعيد التوصيل"
},
"t.footer.10": {
"g": "الفوتر",
"l": "رابط: اطلب على واتساب"
},
"t.footer.11": {
"g": "الفوتر",
"l": "نص: الدفع عند الاستلام · انستاباي · فودافون كاش"
},
"t.shared.2": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: الرئيسية"
},
"t.shared.3": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: المتجر"
},
"t.shared.4": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: بحث"
},
"t.shared.5": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: السلة"
},
"t.shared.6": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: تواصل"
},
"t.shared.7": {
"g": "حاجات مشتركة بين كل الصفحات",
"l": "نص: السلة"
},
"t.shop.1": {
"g": "صفحة المتجر",
"l": "عنوان تاب المتصفح: المتجر | رمزو هدايا"
},
"t.head.16": {
"g": "الهيدر والقائمة",
"l": "رابط: المتجر ▾"
},
"t.shop.title": {
"g": "صفحة المتجر",
"l": "عنوان: كل المنتجات"
},
"t.shop.intro": {
"g": "صفحة المتجر",
"l": "نص: اختار من الأقسام أو استخدم الفلاتر عشان توصل للي يناسب المناسبة وم"
},
"t.shop.2": {
"g": "صفحة المتجر",
"l": "نص: القسم"
},
"t.shop.3": {
"g": "صفحة المتجر",
"l": "نص: المناسبة"
},
"t.shop.4": {
"g": "صفحة المتجر",
"l": "نص: السعر"
},
"t.shop.5": {
"g": "صفحة المتجر",
"l": "زرار: المفضلة ♥"
},
"t.shop.6": {
"g": "صفحة المتجر",
"l": "اختيار في قائمة: الأكثر مبيعًا"
},
"t.shop.7": {
"g": "صفحة المتجر",
"l": "اختيار في قائمة: الأحدث"
},
"t.shop.8": {
"g": "صفحة المتجر",
"l": "اختيار في قائمة: السعر: الأقل أولًا"
},
"t.shop.9": {
"g": "صفحة المتجر",
"l": "اختيار في قائمة: السعر: الأعلى أولًا"
},
"t.shop.10": {
"g": "صفحة المتجر",
"l": "زرار: الفلاتر"
},
"t.product.1": {
"g": "صفحة المنتج",
"l": "عنوان تاب المتصفح: منتج | رمزو هدايا"
},
"t.product.sim.small": {
"g": "صفحة المنتج",
"l": "نص: ممكن يعجبك كمان"
},
"t.product.sim.title": {
"g": "صفحة المنتج",
"l": "عنوان: منتجات مشابهة"
},
"t.cart.1": {
"g": "صفحة السلة",
"l": "عنوان تاب المتصفح: السلة | رمزو هدايا"
},
"t.cart.title": {
"g": "صفحة السلة",
"l": "نص: السلة"
},
"t.cart.2": {
"g": "صفحة السلة",
"l": "عنوان: السلة"
},
"t.cart.3": {
"g": "صفحة السلة",
"l": "عنوان: المنتجات"
},
"t.checkout.1": {
"g": "إتمام الطلب",
"l": "عنوان تاب المتصفح: إتمام الطلب | رمزو هدايا"
},
"t.checkout.title": {
"g": "إتمام الطلب",
"l": "نص: إتمام الطلب"
},
"t.checkout.2": {
"g": "إتمام الطلب",
"l": "عنوان: إتمام الطلب"
},
"t.checkout.intro": {
"g": "إتمام الطلب",
"l": "نص: املأ البيانات وبعدها هتطلعلك رسالة واتساب جاهزة فيها كل تفاصيل الط"
},
"t.checkout.3": {
"g": "إتمام الطلب",
"l": "عنوان: بيانات المرسل"
},
"t.checkout.4": {
"g": "إتمام الطلب",
"l": "عنوان حقل: اسمك"
},
"t.checkout.5": {
"g": "إتمام الطلب",
"l": "نص: اكتب الاسم"
},
"t.checkout.6": {
"g": "إتمام الطلب",
"l": "عنوان حقل: تليفونك"
},
"t.checkout.7": {
"g": "إتمام الطلب",
"l": "نص: رقم غير صحيح"
},
"t.checkout.8": {
"g": "إتمام الطلب",
"l": "عنوان: بيانات المستلم"
},
"t.checkout.9": {
"g": "إتمام الطلب",
"l": "عنوان حقل: اسم المستلم"
},
"t.checkout.10": {
"g": "إتمام الطلب",
"l": "نص: اكتب اسم المستلم"
},
"t.checkout.11": {
"g": "إتمام الطلب",
"l": "عنوان حقل: تليفون المستلم"
},
"t.checkout.12": {
"g": "إتمام الطلب",
"l": "عنوان حقل: محافظة الشحن"
},
"t.checkout.13": {
"g": "إتمام الطلب",
"l": "نص: اختار المحافظة"
},
"t.checkout.14": {
"g": "إتمام الطلب",
"l": "عنوان حقل: تاريخ التسليم"
},
"t.checkout.15": {
"g": "إتمام الطلب",
"l": "عنوان حقل: العنوان بالتفصيل"
},
"t.checkout.16": {
"g": "إتمام الطلب",
"l": "نص: اكتب العنوان"
},
"t.checkout.17": {
"g": "إتمام الطلب",
"l": "عنوان حقل: ملاحظات (اختياري)"
},
"t.checkout.18": {
"g": "إتمام الطلب",
"l": "عنوان: طريقة الدفع"
},
"t.checkout.19": {
"g": "إتمام الطلب",
"l": "نص: تدفع للمندوب وقت التسليم"
},
"t.checkout.20": {
"g": "إتمام الطلب",
"l": "نص: هنبعتلك رقم التحويل على واتساب"
},
"t.checkout.21": {
"g": "إتمام الطلب",
"l": "نص: هنبعتلك رقم المحفظة على واتساب"
},
"t.checkout.22": {
"g": "إتمام الطلب",
"l": "زرار: تأكيد الطلب وابعت على واتساب"
},
"t.checkout.note": {
"g": "إتمام الطلب",
"l": "نص: بالضغط على تأكيد الطلب، هنحفظ طلبك في المتصفح ونطلعلك رسالة واتساب"
},
"t.about.1": {
"g": "صفحة عننا",
"l": "عنوان تاب المتصفح: عننا | رمزو هدايا"
},
"t.head.17": {
"g": "الهيدر والقائمة",
"l": "رابط: عننا"
},
"t.about.2": {
"g": "صفحة عننا",
"l": "نص: عننا"
},
"t.about.title": {
"g": "صفحة عننا",
"l": "عنوان: عن رمزو"
},
"t.about.head": {
"g": "صفحة عننا",
"l": "عنوان: بنجهز الهدية كأنها رايحة لحد من أهلنا"
},
"t.about.p1": {
"g": "صفحة عننا",
"l": "نص: رمزو بدأت من فكرة بسيطة: نهتم بالتفاصيل — التغليف، الكارت، والرسال"
},
"t.about.p2": {
"g": "صفحة عننا",
"l": "نص: بنشتغل على بوكسات الشوكولاتة والورد الطبيعي وتوزيعات السبوع والميل"
},
"t.about.p3": {
"g": "صفحة عننا",
"l": "نص: بنوصل لكل محافظات مصر، والدفع عند الاستلام متاح في كل المحافظات."
},
"t.about.3": {
"g": "صفحة عننا",
"l": "رابط: اتفرج على الهدايا"
},
"t.about.f1.t": {
"g": "صفحة عننا",
"l": "عنوان: تجهيز في نفس اليوم"
},
"t.about.f1.d": {
"g": "صفحة عننا",
"l": "نص: الطلبات اللي بتوصل قبل 4 العصر بتتجهز وتتبعت في نفس اليوم داخل الق"
},
"t.about.f2.t": {
"g": "صفحة عننا",
"l": "عنوان: تغليف مضمون"
},
"t.about.f2.d": {
"g": "صفحة عننا",
"l": "نص: كل بوكس بيتغلف بطبقتين وبيتغطى كويس عشان يوصل سليم."
},
"t.about.f3.t": {
"g": "صفحة عننا",
"l": "عنوان: توصيل لكل مصر"
},
"t.about.f3.d": {
"g": "صفحة عننا",
"l": "نص: من 60 ج.م داخل القاهرة والجيزة، ومن 75 لـ 140 ج.م لباقي المحافظات."
},
"t.contact.1": {
"g": "صفحة تواصل معنا",
"l": "عنوان تاب المتصفح: تواصل وتوصيل | رمزو هدايا"
},
"t.head.18": {
"g": "الهيدر والقائمة",
"l": "رابط: تواصل معنا"
},
"t.contact.2": {
"g": "صفحة تواصل معنا",
"l": "نص: تواصل وتوصيل"
},
"t.contact.title": {
"g": "صفحة تواصل معنا",
"l": "عنوان: تواصل معنا"
},
"t.contact.intro": {
"g": "صفحة تواصل معنا",
"l": "نص: كل حاجة عن الشحن والاستبدال والمواعيد في صفحة واحدة."
},
"t.contact.shop.t": {
"g": "صفحة تواصل معنا",
"l": "عنوان: المحل"
},
"t.contact.shop.d": {
"g": "صفحة تواصل معنا",
"l": "نص: شارع عباس العقاد، مدينة نصر، القاهرة"
},
"t.contact.hours.t": {
"g": "صفحة تواصل معنا",
"l": "عنوان: المواعيد"
},
"t.contact.hours.d": {
"g": "صفحة تواصل معنا",
"l": "نص: كل يوم من 11 الصبح لـ 10 بالليل"
},
"t.contact.phone.t": {
"g": "صفحة تواصل معنا",
"l": "عنوان: تليفون وواتساب"
},
"brand.phone": {
"g": "phone",
"l": "نص: 01000000000"
},
"t.contact.3": {
"g": "صفحة تواصل معنا",
"l": "نص: أسرع رد على واتساب"
},
"t.contact.form.title": {
"g": "صفحة تواصل معنا",
"l": "عنوان: ابعتلنا رسالة"
},
"t.contact.4": {
"g": "صفحة تواصل معنا",
"l": "عنوان حقل: اسمك"
},
"t.contact.5": {
"g": "صفحة تواصل معنا",
"l": "عنوان حقل: تليفونك"
},
"t.contact.6": {
"g": "صفحة تواصل معنا",
"l": "عنوان حقل: رسالتك"
},
"t.contact.7": {
"g": "صفحة تواصل معنا",
"l": "زرار: ابعت على واتساب"
},
"t.contact.ship.title": {
"g": "صفحة تواصل معنا",
"l": "عنوان: التوصيل"
},
"t.contact.ship.d": {
"g": "صفحة تواصل معنا",
"l": "نص: أسعار الشحن لكل محافظة. الشحن مجاني للطلبات فوق 1500 ج.م."
},
"t.contact.8": {
"g": "صفحة تواصل معنا",
"l": "عنوان جدول: المحافظة"
},
"t.contact.9": {
"g": "صفحة تواصل معنا",
"l": "عنوان جدول: الشحن"
},
"t.contact.10": {
"g": "صفحة تواصل معنا",
"l": "عنوان جدول: المدة"
},
"t.contact.ret.title": {
"g": "صفحة تواصل معنا",
"l": "عنوان: الاستبدال والإرجاع"
},
"t.contact.ret.d": {
"g": "صفحة تواصل معنا",
"l": "نص: لو الهدية وصلت متضررة أو مش مطابقة للوصف، كلّمنا على واتساب خلال 3"
},
"t.ui.addcart": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: أضف للسلة"
},
"t.ui.addfav": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: أضف للمفضلة"
},
"t.ui.emptycart": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: السلة فاضية"
},
"t.ui.viewcart": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: شوف السلة"
},
"t.ui.noresults": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: مفيش نتايج للفلتر ده"
},
"t.ui.clearfilters": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: امسح الفلاتر"
},
"t.ui.allproducts": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: كل المنتجات"
},
"t.ui.alloccs": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: كل المناسبات"
},
"t.ui.anyprice": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: أي سعر"
},
"t.ui.p1": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: أقل من 300"
},
"t.ui.p4": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: فوق 1000"
},
"t.ui.size": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: اختار المقاس"
},
"t.ui.notfound": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: المنتج مش موجود"
},
"t.ui.backshop": {
"g": "نصوص جوّه الكروت والزرار",
"l": "نص: رجوع للمتجر"
}
};

  var SUPA = 'https://synmqwwtpxarffkrhpkz.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN5bm1xd3d0cHhhcmZma3JocGt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTgzNzgsImV4cCI6MjExMzE3NDM3OH0.g0cvCsb8FfA7zJPsgdCg65FKiLKEyB9eb1SM6FUKVHQ';
  var BUCKET = 'product-images';
  var SESS_KEY = 'rimzo_sess_v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var toastT;
  function toast(m) {
    var t = $('#toast'); t.textContent = m; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function confirmBox(msg, okText) {
    return new Promise(function (res) {
      var host = $('#confirmHost');
      host.innerHTML = '<div class="confirm"><div class="confirm-box"><p>' + esc(msg) + '</p><div class="confirm-acts">' +
        '<button class="btn btn--danger" id="cYes" type="button">' + esc(okText || 'أيوه، امسح') + '</button>' +
        '<button class="btn btn--ghost" id="cNo" type="button">إلغاء</button></div></div></div>';
      $('#cYes').onclick = function () { host.innerHTML = ''; res(true); };
      $('#cNo').onclick = function () { host.innerHTML = ''; res(false); };
    });
  }

  /* ---------------- session ---------------- */
  function sess() { try { return JSON.parse(localStorage.getItem(SESS_KEY) || 'null'); } catch (e) { return null; } }
  function setSess(s) { try { localStorage.setItem(SESS_KEY, JSON.stringify(s)); } catch (e) {} }
  function clearSess() { try { localStorage.removeItem(SESS_KEY); } catch (e) {} }

  function normSess(j) {
    return { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: (j.user && j.user.email) || '' };
  }
  var OWNER_EMAIL = 'owner@rimzo.shop';
  async function signIn(email, pass) {
    var r = await fetch(SUPA + '/auth/v1/token?grant_type=password', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: pass })
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error_description || j.msg || j.error || 'بيانات الدخول غلط');
    setSess(normSess(j));
  }
  async function refresh() {
    var s = sess(); if (!s || !s.refresh_token) throw new Error('الدخول انتهى — اكتب كود الدخول تاني');
    var r = await fetch(SUPA + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) { clearSess(); throw new Error('الدخول انتهى — اكتب كود الدخول تاني'); }
    setSess(normSess(j));
  }
  /* قراءة عامة من الجداول (مسموحة للزوار) */
  async function pubGet(path) {
    var CFG = window.RIMZO_CONFIG || {};
    var base = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
    var key = CFG.SUPABASE_ANON_KEY || '';
    var r = await fetch(base + '/rest/v1/' + path, { headers: { apikey: key, Authorization: 'Bearer ' + key } });
    if (!r.ok) throw new Error('مش قادر أجيب البيانات (' + r.status + ')');
    return r.json();
  }

  function writeErr(res) {
    var e = res && res.error;
    if (e === 'bad_passcode') return 'اكتب كود الدخول تاني';
    if (e === 'bad_table') return 'الجدول ده مش مدعوم';
    if (e === 'empty') return 'مفيش بيانات تتحفظ';
    return 'مش قادر أحفظ — جرّب تاني';
  }

  /* نفس الواجهة القديمة، بس الكتابة بقت بكود الدخول بدل جلسة الحساب */
  async function api(path, opts) {
    opts = opts || {};
    var method = String(opts.method || 'GET').toUpperCase();
    var qs = path.indexOf('?') > -1 ? path.slice(path.indexOf('?') + 1) : '';
    var tbl = path.split('?')[0];
    var m = /(?:^|&)id=eq\.([^&]+)/.exec(qs);
    var rowId = m ? decodeURIComponent(m[1]) : '';

    if (method === 'GET') return pubGet(path);

    if (tbl === 'settings') {
      var pairs = opts.body ? JSON.parse(opts.body) : [];
      var rs = await adminRpc('store_admin_settings', { passcode: storeCode(), pairs: pairs });
      if (!rs || rs.ok !== true) throw new Error(writeErr(rs));
      return null;
    }

    var body = opts.body ? JSON.parse(opts.body) : null;
    var op = method === 'DELETE' ? 'delete' : (rowId ? 'update' : 'insert');
    var res = await adminRpc('store_admin_write', {
      passcode: storeCode(), tbl: tbl, op: op, row_id: rowId || null, patch: body
    });
    if (!res || res.ok !== true) throw new Error(writeErr(res));
    return null;
  }

  /* ---------------- images ---------------- */
  function resize(file, max, q) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () {
        var w = img.width, h = img.height, s = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.round(w * s); c.height = Math.round(h * s);
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { b ? res(b) : rej(new Error('الصورة مش مقروءة')); }, 'image/jpeg', q || 0.82);
      };
      img.onerror = function () { rej(new Error('الصورة مش مقروءة')); };
      img.src = URL.createObjectURL(file);
    });
  }
  async function upload(file) {
    if (!sess() || !sess().access_token) throw new Error('رفع الصور محتاج دخول بحساب المالك — من «دخول بحساب المالك» تحت شاشة الكود');
    var blob = await resize(file, 1400, 0.82);
    var name = Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.jpg';
    var s = sess();
    var r = await fetch(SUPA + '/storage/v1/object/' + BUCKET + '/' + name, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'image/jpeg', 'x-upsert': 'true' },
      body: blob
    });
    if (!r.ok) { var t = await r.text(); throw new Error('رفع الصورة فشل: ' + t.slice(0, 100)); }
    return SUPA + '/storage/v1/object/public/' + BUCKET + '/' + name;
  }

  /* ---------------- state ---------------- */
  var DB = { settings: {}, categories: [], products: [], slides: [], offers: [], shipping: [], orders: [], reviews: [], promos: [], occasions: [] };
  var TAB = 'products';
  var tmp = {};

  function sget(k) { return DB.settings[k] == null ? '' : DB.settings[k]; }

  async function loadAll() {
    var res = await Promise.all([
      api('settings?select=*'),
      api('categories?select=*&order=sort_order.asc,id.asc'),
      api('products?select=*&order=sort_order.asc,id.asc'),
      api('slides?select=*&order=sort_order.asc,id.asc'),
      api('offers?select=*&order=sort_order.asc,id.asc'),
      api('shipping?select=*&order=sort_order.asc,id.asc'),
      api('reviews?select=*&order=sort_order.asc,id.asc'),
      api('promos?select=*&order=sort_order.asc,id.asc'),
      api('occasions?select=*&order=sort_order.asc,id.asc')
    ]);
    DB.settings = {};
    (res[0] || []).forEach(function (r) { DB.settings[r.key] = r.value == null ? '' : r.value; });
    DB.categories = res[1] || []; DB.products = res[2] || []; DB.slides = res[3] || [];
    DB.offers = res[4] || []; DB.shipping = res[5] || [];
    DB.reviews = res[6] || []; DB.promos = res[7] || []; DB.occasions = res[8] || [];
  }
  async function reload(t) {
    if (t === 'settings') { DB.settings = {}; (await api('settings?select=*') || []).forEach(function (r) { DB.settings[r.key] = r.value == null ? '' : r.value; }); return; }
    var order = 'sort_order.asc,id.asc';
    DB[t] = await api(t + '?select=*&order=' + order) || [];
  }
  async function saveSettings(pairs) {
    await api('settings?on_conflict=key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(pairs)
    });
    pairs.forEach(function (p) { DB.settings[p.key] = p.value; });
  }

  /* ---------------- views ---------------- */
  function catName(id) {
    var c = DB.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '';
  }
  function thumb(src) {
    if (!src) return 'assets/favicon.svg';
    return /^https?:/.test(src) ? src : 'assets/img/' + src + '-cs.webp';
  }
  function money(n) { return Number(n || 0).toLocaleString('en-US'); }

  function viewProducts() {
    var q = (tmp.q || '').trim();
    var list = DB.products.filter(function (p) { return !q || (p.name + ' ' + (p.category_id || '')).indexOf(q) > -1; });
    var html = '<div class="bar-row"><input class="search" id="q" type="search" placeholder="دوّر على منتج" value="' + esc(q) + '"><button class="btn" id="addP" type="button">+ جديد</button></div>' +
      '<p class="muted" style="margin:0 0 10px">' + list.length + ' منتج · الترتيب بالأرقام الأصغر الأول</p>';
    html += list.map(function (p) {
      return '<div class="pcard"><img class="pimg" src="' + esc(thumb(p.images && p.images[0] || p.image_url)) + '" alt="">' +
        '<div class="pmain"><b class="pname">' + esc(p.name) + '</b>' +
        '<div class="pmeta"><span class="pill">' + esc(catName(p.category_id) || 'بدون قسم') + '</span>' +
        '<span class="pill pill--deal">' + money(p.price) + ' ج.م</span>' +
        (p.compare_price ? '<span class="pill">قبل: ' + money(p.compare_price) + '</span>' : '') +
        (p.hidden ? '<span class="pill pill--off">مخفي</span>' : '') +
        (p.sort_order ? '<span class="pill">#' + p.sort_order + '</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + esc(p.id) + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + esc(p.id) + '" type="button">مسح</button></div></div></div>';
    }).join('');
    if (!list.length) html += '<div class="empty"><b>مفيش منتجات</b>اضغط «+ جديد»</div>';
    $('#view').innerHTML = html;
    $('#q').oninput = function () { tmp.q = this.value; viewProducts(); $('#q').focus(); };
    $('#addP').onclick = function () { formProduct(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formProduct(DB.products.filter(function (x) { return x.id === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-del');
        if (!await confirmBox('تمسح المنتج ده خلاص؟')) return;
        try { await api('products?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); await reload('products'); viewProducts(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }

  var PRODUCT_FIELDS = [
    { k: 'name', label: 'اسم المنتج', type: 'text', req: 1 },
    { k: 'category_id', label: 'القسم', type: 'select', opts: function () { return DB.categories.map(function (c) { return [c.id, c.name]; }); } },
    { k: 'price', label: 'السعر (ج.م)', type: 'num' },
    { k: 'compare_price', label: 'السعر قبل الخصم (اختياري)', type: 'num' },
    { k: 'size', label: 'المقاس أو الكمية', type: 'text' },
    { k: 'description', label: 'الوصف', type: 'textarea', rows: 4 },
    { k: 'images', label: 'صور المنتج', type: 'images' },
    { k: 'video', label: 'فيديو المنتج (رابط mp4 أو يوتيوب — اختياري)', type: 'text' },
    { k: 'tags', label: 'المناسبات (افصل بينها بفاصلة)', type: 'text' },
    { k: 'sort_order', label: 'ترتيب الظهور (الأصغر يظهر الأول)', type: 'num' },
    { k: 'hidden', label: 'إخفاء من الموقع', type: 'check' }
  ];

  function formProduct(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', name: '', category_id: '', price: 0, compare_price: '', size: '', description: '', images: [], tags: [], sort_order: 100, hidden: false };
    tmp.imgs = (row && row.images && row.images.length ? row.images.slice() : (row && row.image_url ? [row.image_url] : []));
    openSheet(row ? 'تعديل منتج' : 'منتج جديد', PRODUCT_FIELDS, tmp.row, async function () {
      var o = readForm(PRODUCT_FIELDS, tmp.row);
      if (!o.name) { toast('اكتب اسم المنتج'); return false; }
      var body = {
        id: tmp.row.id || ('p' + Date.now().toString(36)),
        name: o.name, category_id: o.category_id || null, price: Number(o.price) || 0,
        compare_price: o.compare_price === '' ? null : Number(o.compare_price),
        size: o.size || '', description: o.description || '',
        images: tmp.imgs, image_url: tmp.imgs[0] || '',
        video: (o.video || '').trim() || null,
        tags: String(o.tags || '').split(/[,،]/).map(function (s) { return s.trim(); }).filter(Boolean),
        sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden
      };
      if (tmp.row.id) await api('products?id=eq.' + encodeURIComponent(tmp.row.id), { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('products', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('products'); viewProducts(); toast('اتحفظ');
      return true;
    });
  }

  function viewCats() {
    var html = '<div class="bar-row"><button class="btn" id="addC" type="button">+ قسم جديد</button></div>';
    html += DB.categories.map(function (c) {
      return '<div class="ccard"><div class="ccard-top"><img class="pimg" style="width:52px;height:52px" src="' + esc(thumb(c.img)) + '" alt=""><b style="flex:1 1 auto">' + esc(c.name) + '</b>' +
        (c.hidden ? '<span class="pill pill--off">مخفي</span>' : '') + '<span class="pill">#' + (c.sort_order || 0) + '</span></div>' +
        '<div class="ccard-acts"><button class="btn btn--sm" data-edit="' + esc(c.id) + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + esc(c.id) + '" type="button">مسح</button></div></div>';
    }).join('');
    $('#view').innerHTML = html;
    $('#addC').onclick = function () { formCat(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formCat(DB.categories.filter(function (x) { return x.id === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        var id = b.getAttribute('data-del');
        var n = DB.products.filter(function (p) { return p.category_id === id; }).length;
        if (!await confirmBox('تمسح القسم ده؟' + (n ? ' فيه ' + n + ' منتج هيبقوا بدون قسم.' : ''))) return;
        try { await api('categories?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); await reload('categories'); viewCats(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var CAT_FIELDS = [
    { k: 'name', label: 'اسم القسم', type: 'text', req: 1 },
    { k: 'img', label: 'صورة القسم', type: 'images' },
    { k: 'sort_order', label: 'ترتيب الظهور', type: 'num' },
    { k: 'hidden', label: 'إخفاء من الموقع', type: 'check' }
  ];
  function formCat(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', name: '', img: '', sort_order: 100, hidden: false };
    tmp.imgs = row && row.img ? [row.img] : [];
    openSheet(row ? 'تعديل قسم' : 'قسم جديد', CAT_FIELDS, tmp.row, async function () {
      var o = readForm(CAT_FIELDS, tmp.row);
      if (!o.name) { toast('اكتب اسم القسم'); return false; }
      var body = { id: tmp.row.id || ('cat' + Date.now().toString(36)), name: o.name, img: tmp.imgs[0] || '', sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden };
      if (tmp.row.id) await api('categories?id=eq.' + encodeURIComponent(tmp.row.id), { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('categories', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('categories'); viewCats(); toast('اتحفظ');
      return true;
    });
  }

  function viewSlides() {
    var html = '<div class="bar-row"><button class="btn" id="addS" type="button">+ شريحة جديدة</button></div>';
    html += DB.slides.map(function (s) {
      return '<div class="pcard"><img class="pimg" src="' + esc(thumb(s.image_url)) + '" alt="">' +
        '<div class="pmain"><b class="pname">' + esc(s.title || 'بدون عنوان') + '</b>' +
        '<div class="pmeta"><span class="pill">#' + (s.sort_order || 0) + '</span>' + (s.hidden ? '<span class="pill pill--off">مخفي</span>' : '') +
        (s.btn1_text ? '<span class="pill">' + esc(s.btn1_text) + '</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + s.id + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + s.id + '" type="button">مسح</button></div></div></div>';
    }).join('');
    if (!DB.slides.length) html += '<div class="empty"><b>مفيش شرائح</b>السلايدر هيستخدم الشرائح الثابتة القديمة.</div>';
    $('#view').innerHTML = html;
    $('#addS').onclick = function () { formSlide(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formSlide(DB.slides.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح الشريحة دي؟')) return;
        try { await api('slides?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('slides'); viewSlides(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var SLIDE_FIELDS = [
    { k: 'image_url', label: 'صورة الشريحة', type: 'images' },
    { k: 'kicker', label: 'السطر الصغير فوق', type: 'text' },
    { k: 'title', label: 'العنوان', type: 'text', req: 1 },
    { k: 'description', label: 'الوصف', type: 'textarea', rows: 3 },
    { k: 'btn1_text', label: 'الزرار الأول — النص', type: 'text' },
    { k: 'btn1_link', label: 'الزرار الأول — اللينك', type: 'text' },
    { k: 'btn2_text', label: 'الزرار التاني — النص', type: 'text' },
    { k: 'btn2_link', label: 'الزرار التاني — اللينك', type: 'text' },
    { k: 'sort_order', label: 'ترتيب الظهور', type: 'num' },
    { k: 'hidden', label: 'مخفي', type: 'check' }
  ];
  function formSlide(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', image_url: '', kicker: '', title: '', description: '', btn1_text: '', btn1_link: '', btn2_text: '', btn2_link: '', sort_order: 100, hidden: false };
    tmp.imgs = row && row.image_url ? [row.image_url] : [];
    openSheet(row ? 'تعديل شريحة' : 'شريحة جديدة', SLIDE_FIELDS, tmp.row, async function () {
      var o = readForm(SLIDE_FIELDS, tmp.row);
      if (!o.title) { toast('اكتب العنوان'); return false; }
      var body = {
        image_url: tmp.imgs[0] || '', kicker: o.kicker || '', title: o.title, description: o.description || '',
        btn1_text: o.btn1_text || '', btn1_link: o.btn1_link || '', btn2_text: o.btn2_text || '', btn2_link: o.btn2_link || '',
        sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden
      };
      if (tmp.row.id) await api('slides?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('slides', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('slides'); viewSlides(); toast('اتحفظ');
      return true;
    });
  }

  function viewAnnounce() {
    var on = sget('announce.on') !== '0';
    var lines = String(sget('announce.text') || '').split('|').filter(Boolean);
    $('#view').innerHTML = '<div class="card"><label class="switch"><input id="anOn" type="checkbox" ' + (on ? 'checked' : '') + '> الشريط ظاهر في الموقع</label>' +
      '<label for="anTxt">نصوص الشريط (كل سطر يظهر لوحده)</label>' +
      '<textarea id="anTxt" rows="5">' + esc(lines.join('\n')) + '</textarea>' +
      '<button class="btn btn--block" id="anSave" type="button" style="margin-top:14px">حفظ</button>' +
      '<div class="note">الشريط ده اللي بيلف فوق كل صفحة.</div></div>';
    $('#anSave').onclick = async function () {
      var txt = $('#anTxt').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).join('|');
      try { await saveSettings([{ key: 'announce.on', value: $('#anOn').checked ? '1' : '0' }, { key: 'announce.text', value: txt }]); toast('اتحفظ'); }
      catch (e) { toast(e.message); }
    };
  }

  function targets() {
    var out = [['', '— كل المنتجات —']];
    DB.categories.forEach(function (c) { out.push([c.id, 'قسم: ' + c.name]); });
    DB.products.forEach(function (p) { out.push([p.id, 'منتج: ' + p.name]); });
    return out;
  }
  function viewOffers() {
    var html = '<div class="bar-row"><button class="btn" id="addO" type="button">+ عرض جديد</button></div>';
    html += DB.offers.map(function (o) {
      var label = o.type === 'product' ? 'خصم منتج' : o.type === 'category' ? 'خصم قسم' : 'اشتري ٢ والتالت هدية';
      var t = o.type === 'b2g1' ? (o.target_id ? catName(o.target_id) : 'كل المنتجات') : (o.type === 'product' ? (DB.products.filter(function (p) { return p.id === o.target_id; })[0] || {}).name : catName(o.target_id));
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><b>' + label + '</b>' +
        '<span class="pill ' + (o.active ? 'pill--deal' : 'pill--off') + '">' + (o.active ? 'شغال' : 'مقفول') + '</span></div>' +
        '<div class="pmeta" style="margin-top:8px"><span class="pill">' + esc(t || '—') + '</span>' + (o.type !== 'b2g1' ? '<span class="pill">' + o.value + '%</span>' : '') + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-edit="' + o.id + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-del="' + o.id + '" type="button">مسح</button></div></div>';
    }).join('');
    if (!DB.offers.length) html += '<div class="empty"><b>مفيش عروض</b>ضيف عرض خصم أو هدية.</div>';
    $('#view').innerHTML = html;
    $('#addO').onclick = function () { formOffer(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formOffer(DB.offers.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح العرض ده؟')) return;
        try { await api('offers?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('offers'); viewOffers(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var OFFER_FIELDS = [
    { k: 'type', label: 'نوع العرض', type: 'select', opts: function () { return [['product', 'خصم على منتج'], ['category', 'خصم على قسم'], ['b2g1', 'اشتري ٢ والتالت هدية']]; } },
    { k: 'target_id', label: 'على إيه', type: 'select', opts: targets },
    { k: 'value', label: 'نسبة الخصم % (مش مهمة في عرض الهدية)', type: 'num' },
    { k: 'active', label: 'شغال', type: 'check' },
    { k: 'sort_order', label: 'ترتيب الظهور', type: 'num' }
  ];
  function formOffer(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', type: 'product', target_id: '', value: 10, active: true, sort_order: 100 };
    openSheet(row ? 'تعديل عرض' : 'عرض جديد', OFFER_FIELDS, tmp.row, async function () {
      var o = readForm(OFFER_FIELDS, tmp.row);
      var body = { type: o.type, target_id: o.target_id || '', value: Number(o.value) || 0, active: !!o.active, sort_order: Number(o.sort_order) || 100 };
      if (tmp.row.id) await api('offers?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('offers', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('offers'); viewOffers(); toast('اتحفظ');
      return true;
    });
  }

  function viewShip() {
    var html = '<div class="card"><div class="two"><div><label for="sf">الشحن المجاني فوق (ج.م)</label><input id="sf" type="number" min="0" step="1" value="' + esc(sget('ship.free') || 1500) + '"></div>' +
      '<div><label for="sd">سعر الشحن الافتراضي</label><input id="sd" type="number" min="0" step="1" value="' + esc(sget('ship.def') || 60) + '"></div></div>' +
      '<button class="btn btn--block" id="saveShipTop" type="button" style="margin-top:12px">حفظ</button></div>' +
      '<div class="bar-row"><button class="btn" id="addZ" type="button">+ محافظة</button></div>';
    html += DB.shipping.map(function (z) {
      return '<div class="ccard"><div class="ccard-top"><b style="flex:1 1 auto">' + esc(z.governorate) + '</b><span class="pill">' + money(z.price) + ' ج.م</span><span class="pill">' + esc(z.days || '') + '</span></div>' +
        '<div class="ccard-acts"><button class="btn btn--sm" data-edit="' + z.id + '" type="button">تعديل</button><button class="btn btn--sm btn--danger" data-del="' + z.id + '" type="button">مسح</button></div></div>';
    }).join('');
    $('#view').innerHTML = html;
    $('#saveShipTop').onclick = async function () {
      try { await saveSettings([{ key: 'ship.free', value: String(Number($('#sf').value) || 0) }, { key: 'ship.def', value: String(Number($('#sd').value) || 0) }]); toast('اتحفظ'); }
      catch (e) { toast(e.message); }
    };
    $('#addZ').onclick = function () { formZone(null); };
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { formZone(DB.shipping.filter(function (x) { return String(x.id) === b.getAttribute('data-edit'); })[0]); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        if (!await confirmBox('تمسح المحافظة دي؟')) return;
        try { await api('shipping?id=eq.' + b.getAttribute('data-del'), { method: 'DELETE' }); await reload('shipping'); viewShip(); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }
  var ZONE_FIELDS = [
    { k: 'governorate', label: 'المحافظة', type: 'text', req: 1 },
    { k: 'price', label: 'سعر الشحن', type: 'num' },
    { k: 'days', label: 'المدة (مثال: 2-3 أيام)', type: 'text' },
    { k: 'sort_order', label: 'ترتيب الظهور', type: 'num' }
  ];
  function formZone(row) {
    tmp.row = row ? Object.assign({}, row) : { id: '', governorate: '', price: 60, days: '2-3 أيام', sort_order: 100 };
    openSheet(row ? 'تعديل محافظة' : 'محافظة جديدة', ZONE_FIELDS, tmp.row, async function () {
      var o = readForm(ZONE_FIELDS, tmp.row);
      if (!o.governorate) { toast('اكتب اسم المحافظة'); return false; }
      var body = { governorate: o.governorate, price: Number(o.price) || 0, days: o.days || '', sort_order: Number(o.sort_order) || 100 };
      if (tmp.row.id) await api('shipping?id=eq.' + tmp.row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api('shipping', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload('shipping'); viewShip(); toast('اتحفظ');
      return true;
    });
  }

  var SHOP_FIELDS = [
    { k: 'brand.name', label: 'اسم المحل', type: 'text' },
    { k: 'brand.tag', label: 'السطر تحت الاسم', type: 'text' },
    { k: 'brand.logo', label: 'اللوجو (اختياري)', type: 'images' },
    { k: 'brand.whatsapp', label: 'رقم الواتساب (بكود الدولة)', type: 'text' },
    { k: 'brand.phone', label: 'التليفون', type: 'text' },
    { k: 'brand.email', label: 'الإيميل', type: 'text' },
    { k: 'brand.address', label: 'العنوان', type: 'textarea', rows: 2 },
    { k: 'brand.hours', label: 'المواعيد', type: 'text' },
    { k: 'brand.facebook', label: 'لينك فيسبوك', type: 'text' },
    { k: 'brand.instagram', label: 'لينك انستجرام', type: 'text' },
    { k: 'brand.tiktok', label: 'لينك تيك توك', type: 'text' }
  ];
  function viewShop() {
    tmp.imgs = sget('brand.logo') ? [sget('brand.logo')] : [];
    tmp.aboutImgs = sget('img.about') ? [sget('img.about')] : [];
    var html = '<div class="card">' + SHOP_FIELDS.map(function (f) {
      var v = sget(f.k);
      if (f.type === 'images') return imgBlockHTML('logo');
      if (f.type === 'textarea') return '<label for="s_' + f.k + '">' + f.label + '</label><textarea id="s_' + f.k + '" rows="' + (f.rows || 2) + '">' + esc(v) + '</textarea>';
      return '<label for="s_' + f.k + '">' + f.label + '</label><input id="s_' + f.k + '" type="text" value="' + esc(v) + '">';
    }).join('') +
      '<h3 class="tgrp">صور الصفحات</h3><label>صورة صفحة «عننا»</label>' + imgBlockHTML('about') +
      '<button class="btn btn--block" id="saveShop" type="button" style="margin-top:16px">حفظ بيانات المحل</button></div>';
    $('#view').innerHTML = html;
    bindImgBlock('logo');
    bindImgBlock('about');
    $('#saveShop').onclick = async function () {
      var pairs = SHOP_FIELDS.filter(function (f) { return f.type !== 'images'; }).map(function (f) { var el = document.getElementById('s_' + f.k); return { key: f.k, value: el ? el.value : '' }; });
      pairs.push({ key: 'brand.logo', value: tmp.imgs[0] || '' });
      pairs.push({ key: 'img.about', value: (tmp.aboutImgs || [])[0] || '' });
      try { await saveSettings(pairs); toast('اتحفظ'); } catch (e) { toast(e.message); }
    };
  }

  function viewTexts() {
    var keys = Object.keys(DB.settings).filter(function (k) { return k.indexOf('t.') === 0; });
    var q = (tmp.tq || '').trim();
    var groups = {};
    keys.forEach(function (k) {
      var meta = (window.TXT_LABELS || {})[k] || {};
      var g = meta.g || 'نصوص تانية';
      var lab = meta.l || k;
      if (q && (lab + ' ' + (DB.settings[k] || '')).indexOf(q) < 0) return;
      (groups[g] = groups[g] || []).push([k, lab]);
    });
    var order = ['شريط الإعلانات فوق', 'الهيدر والقائمة', 'القائمة السفلية', 'زرار واتساب العائم', 'الفوتر',
      'الصفحة الرئيسية', 'صفحة المتجر', 'صفحة المنتج', 'صفحة السلة', 'إتمام الطلب', 'صفحة عننا', 'صفحة تواصل معنا', 'نصوص تانية'];
    var html = '<div class="note">كل نص مكتوب في الموقع بيتغير من هنا. غيّر اللي تحبه واضغط «حفظ النصوص» في الآخر.</div>' +
      '<input class="search" id="tq" type="search" placeholder="دوّر على النص اللي عايز تعدّله" value="' + esc(q) + '">';
    var shown = 0;
    order.concat(Object.keys(groups).filter(function (g) { return order.indexOf(g) < 0; })).forEach(function (g) {
      if (!groups[g]) return;
      html += '<h3 class="tgrp">' + esc(g) + '</h3>';
      groups[g].forEach(function (pair) {
        var k = pair[0], lab = pair[1];
        shown++;
        html += '<label class="tlbl" for="t_' + k + '">' + esc(lab) + '</label><textarea id="t_' + k + '" rows="2">' + esc(DB.settings[k] || '') + '</textarea>';
      });
    });
    if (!shown) html += '<div class="empty"><b>مفيش نتايج</b>جرّب كلمة تانية</div>';
    html += '<button class="btn btn--block" id="saveTexts" type="button" style="margin-top:16px">حفظ النصوص</button>';
    $('#view').innerHTML = html;
    $('#tq').oninput = function () { tmp.tq = this.value; viewTexts(); var f = $('#tq'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); };
    $('#saveTexts').onclick = async function () {
      var pairs = keys.map(function (k) { var el = document.getElementById('t_' + k); return el ? { key: k, value: el.value } : null; }).filter(Boolean);
      try { await saveSettings(pairs); toast('اتحفظ'); } catch (e) { toast(e.message); }
    };
  }

  /* ---------------- قوائم بسيطة: تقييمات / بطاقات الرئيسية / مناسبات ---------------- */
  function listView(cfg) {
    var rows = DB[cfg.table] || [];
    var html = '<div class="bar-row"><button class="btn" id="addX" type="button">+ ' + cfg.add + '</button></div>' +
      '<p class="muted" style="margin:0 0 10px">' + rows.length + ' ' + cfg.unit + ' · الترتيب بالأرقام الأصغر الأول</p>';
    html += rows.map(function (r, i) {
      var bits = cfg.summary(r).filter(Boolean).map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('');
      return '<div class="pcard"><div class="pmain"><b class="pname">' + esc(cfg.titleOf(r)) + '</b><div class="pmeta">' + bits + '</div>' +
        '<div class="prow"><button class="btn btn--sm" data-e="' + i + '" type="button">تعديل</button>' +
        '<button class="btn btn--sm btn--danger" data-d="' + i + '" type="button">مسح</button></div></div></div>';
    }).join('');
    if (!rows.length) html += '<div class="empty"><b>مفيش حاجة هنا لسه</b>اضغط «' + cfg.add + '»</div>';
    $('#view').innerHTML = html;
    $('#addX').onclick = function () { editRow(cfg, null); };
    $$('[data-e]').forEach(function (b) { b.onclick = function () { editRow(cfg, rows[Number(b.getAttribute('data-e'))]); }; });
    $$('[data-d]').forEach(function (b) {
      b.onclick = async function () {
        var row = rows[Number(b.getAttribute('data-d'))];
        if (!await confirmBox('تمسح «' + cfg.titleOf(row) + '»؟')) return;
        try { await api(cfg.table + '?id=eq.' + row.id, { method: 'DELETE' }); await reload(cfg.table); listView(cfg); toast('اتمسح'); }
        catch (e) { toast(e.message); }
      };
    });
  }

  function editRow(cfg, row) {
    tmp.imgs = row && row.image_url ? [row.image_url] : [];
    openSheet(row ? 'تعديل' : cfg.add, cfg.fields, row || cfg.blank(), async function () {
      var o = readForm(cfg.fields, row || cfg.blank());
      var body = cfg.body(o, row || cfg.blank());
      if (body === false) return false;
      if (row && row.id) await api(cfg.table + '?id=eq.' + row.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      else await api(cfg.table, { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(body) });
      await reload(cfg.table); listView(cfg); toast('اتحفظ');
      return true;
    });
  }

  var REVIEW_CFG = {
    table: 'reviews', add: 'تقييم جديد', unit: 'تقييم',
    blank: function () { return { name: '', city: '', body: '', stars: 5, sort_order: 100, hidden: false }; },
    titleOf: function (r) { return r.name + ' — ' + (r.city || ''); },
    summary: function (r) { return [r.stars + ' نجوم', r.body, r.hidden ? 'مخفي' : '']; },
    fields: [
      { k: 'name', label: 'اسم صاحب التقييم', type: 'text', req: 1 },
      { k: 'city', label: 'المنطقة / المدينة', type: 'text' },
      { k: 'body', label: 'نص التقييم', type: 'textarea', rows: 4 },
      { k: 'stars', label: 'النجوم (1 لـ 5)', type: 'num' },
      { k: 'sort_order', label: 'ترتيب الظهور (الأصغر يظهر الأول)', type: 'num' },
      { k: 'hidden', label: 'إخفاء من الموقع', type: 'check' }
    ],
    body: function (o) {
      if (!o.name) { toast('اكتب الاسم'); return false; }
      return { name: o.name, city: o.city || '', body: o.body || '', stars: Math.max(1, Math.min(5, Number(o.stars) || 5)), sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden };
    }
  };

  var PROMO_CFG = {
    table: 'promos', add: 'بطاقة جديدة', unit: 'بطاقة',
    blank: function () { return { small: '', title: '', body: '', href: 'shop.html', image_url: '', sort_order: 100, hidden: false, pink: false }; },
    titleOf: function (r) { return r.title; },
    summary: function (r) { return [r.small, r.href, r.hidden ? 'مخفية' : '', r.pink ? 'لون وردي' : '']; },
    fields: [
      { k: 'title', label: 'العنوان الكبير', type: 'text', req: 1 },
      { k: 'small', label: 'السطر الصغير فوق (مثال: عرض الشهر)', type: 'text' },
      { k: 'body', label: 'الوصف', type: 'textarea', rows: 3 },
      { k: 'href', label: 'اللينك (مثال: shop.html?cat=choco)', type: 'text' },
      { k: 'image_url', label: 'الصورة', type: 'images' },
      { k: 'sort_order', label: 'ترتيب الظهور (الأصغر يظهر الأول)', type: 'num' },
      { k: 'pink', label: 'خليها باللون الوردي', type: 'check' },
      { k: 'hidden', label: 'مخفية من الموقع', type: 'check' }
    ],
    body: function (o) {
      if (!o.title) { toast('اكتب العنوان'); return false; }
      return { title: o.title, small: o.small || '', body: o.body || '', href: o.href || 'shop.html', image_url: tmp.imgs[0] || '', sort_order: Number(o.sort_order) || 100, pink: !!o.pink, hidden: !!o.hidden };
    }
  };

  var OCC_CFG = {
    table: 'occasions', add: 'مناسبة جديدة', unit: 'مناسبة',
    blank: function () { return { name: '', sort_order: 100, hidden: false }; },
    titleOf: function (r) { return r.name; },
    summary: function (r) { return [r.hidden ? 'مخفية' : '']; },
    fields: [
      { k: 'name', label: 'اسم المناسبة (زي ما هيظهر في فلتر المتجر)', type: 'text', req: 1 },
      { k: 'sort_order', label: 'ترتيب الظهور (الأصغر يظهر الأول)', type: 'num' },
      { k: 'hidden', label: 'مخفية من الموقع', type: 'check' }
    ],
    body: function (o) {
      if (!o.name) { toast('اكتب اسم المناسبة'); return false; }
      return { name: o.name, sort_order: Number(o.sort_order) || 100, hidden: !!o.hidden };
    }
  };

  function viewReviews() { listView(REVIEW_CFG); }
  function viewPromos() { listView(PROMO_CFG); }
  function viewOccasions() { listView(OCC_CFG); }

  async function viewOrders() {
    var CFG = window.RIMZO_CONFIG || {};
    var tbl = CFG.ORDERS_TABLE || 'store_orders';
    var code = storeCode();
    $('#view').innerHTML = '<div class="empty"><b>بنحمّل الطلبات…</b></div>';
    await loadPublicProducts();

    var rows = null, err1 = null;
    try {
      var res = await adminRpc('store_admin_orders', { passcode: code, max_rows: 100 });
      if (res && res.ok === true) rows = res.orders || [];
      else err1 = new Error(res && res.error === 'bad_passcode' ? 'كود الدخول غلط' : 'مش قادر أجيب الطلبات');
    } catch (e) { err1 = e; }

    if (rows === null) {
      $('#view').innerHTML = '<div class="empty"><b>مش قادر أجيب الطلبات</b>' + esc(err1 ? err1.message : '') +
        '<br><br><button class="btn btn--sm" id="ordRetry" type="button">جرّب تاني</button></div>';
      var rb = $('#ordRetry'); if (rb) rb.onclick = function () { viewOrders(); };
      return;
    }
    DB.orders = rows;
    if (!DB.orders.length) {
      $('#view').innerHTML = '<div class="empty"><b>مفيش طلبات لسه</b>أول ما حد يطلب من الموقع هيظهر هنا، والكمية مش بتتخصم غير لما تأكده.</div>';
      return;
    }

    var LBL = { pending: 'قيد المراجعة', new: 'قيد المراجعة', confirmed: 'مؤكد', done: 'مؤكد', cancelled: 'ملغي' };
    var CLS = { pending: '', new: '', confirmed: ' pill--deal', done: ' pill--deal', cancelled: ' pill--off' };

    $('#view').innerHTML = DB.orders.map(function (o) {
      var c = o.customer && typeof o.customer === 'object' ? o.customer : o;
      var items = Array.isArray(o.items) ? o.items.map(function (i) {
        var pr = DB.products.filter(function (x) { return x.id === i.pid; })[0];
        return (pr ? pr.name : (i.name || i.pid || '')) + ' ×' + (i.qty || 1);
      }).join(' · ') : '';
      var st = o.status || 'pending';
      var stTxt = LBL[st] || st;
      var canConfirm = (st === 'pending' || st === 'new');
      var canCancel = (st === 'pending' || st === 'new' || st === 'confirmed' || st === 'done');
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>' + esc(o.id) + '</b><span class="pill">' + esc(new Date(o.created_at).toLocaleString('en-GB')) + '</span></div>' +
        '<div class="oitems">' + esc(c.sender) + ' → ' + esc(c.recipient) + ' · ' + esc(c.governorate) + ' · ' + esc(c.phone) + '</div>' +
        '<div class="oitems">' + esc(items) + '</div>' +
        '<div class="orow"><span>الإجمالي</span><b>' + money(o.total) + ' ج.م</b></div>' +
        '<div class="orow"><span>الدفع</span><span>' + esc(c.pay) + '</span></div>' +
        '<div class="orow"><span>الحالة</span><span class="pill' + (CLS[st] || '') + '">' + esc(stTxt) + '</span></div>' +
        (c.note ? '<div class="oitems">ملاحظات: ' + esc(c.note) + '</div>' : '') +
        '<div class="ccard-acts"><a class="btn btn--sm btn--ghost" href="https://wa.me/' + String(c.phone || '').replace(/\D/g, '') + '" target="_blank" rel="noopener">واتساب العميل</a>' +
        (canConfirm ? '<button class="btn btn--sm btn--ok" data-conf="' + esc(o.id) + '" type="button">تأكيد الطلب</button>' : '') +
        (canCancel ? '<button class="btn btn--sm btn--danger" data-canc="' + esc(o.id) + '" type="button">إلغاء الطلب</button>' : '') +
        '</div></div>';
    }).join('');

    function nameOf(pid) {
      var p = DB.products.filter(function (x) { return x.id === pid; })[0];
      return p ? p.name : pid;
    }

    $$('[data-conf]').forEach(function (btn) {
      btn.onclick = async function () {
        var id = btn.getAttribute('data-conf');
        btn.disabled = true;
        try {
          var r = await adminRpc('store_admin_confirm_order', { passcode: storeCode(), order_id: id });
          if (r && r.ok === true) {
            toast(r.already ? 'الطلب مؤكد أصلًا' : 'اتأكد — الكمية اتخصمت');
            if (window.StockStore) { try { await StockStore.refresh(); } catch (e) {} }
            viewOrders();
          } else if (r && r.error === 'shortage') {
            toast('الكمية مش كافية: ' + nameOf(r.product_id) + ' — باقي ' + r.available);
            btn.disabled = false;
          } else if (r && r.error === 'cancelled') {
            toast('الطلب ده ملغي — مش هينفع يتأكد');
            viewOrders();
          } else if (r && r.error === 'bad_passcode') {
            toast('كود الدخول غلط');
            btn.disabled = false;
          } else {
            toast('مش قادر أأكد الطلب');
            btn.disabled = false;
          }
        } catch (e) { toast(e.message); btn.disabled = false; }
      };
    });

    $$('[data-canc]').forEach(function (btn) {
      btn.onclick = async function () {
        var id = btn.getAttribute('data-canc');
        if (!(await confirmBox('تلغي الطلب ' + id + '؟ لو كان مؤكد، الكمية هترجع للمخزون.', 'أيوه، الغي'))) return;
        btn.disabled = true;
        try {
          var r = await adminRpc('store_admin_cancel_order', { passcode: storeCode(), order_id: id });
          if (r && r.ok === true) {
            toast(r.restored ? 'اتلغى — الكمية رجعت للمخزون' : 'اتلغى');
            if (window.StockStore) { try { await StockStore.refresh(); } catch (e) {} }
            viewOrders();
          } else {
            toast('مش قادر ألغي الطلب');
            btn.disabled = false;
          }
        } catch (e) { toast(e.message); btn.disabled = false; }
      };
    });
  }

  /* ---------------- sheet form engine ---------------- */
  function imgBlockHTML(id) {
    return '<label>الصور</label><div class="imgrow" id="ib_' + id + '"></div>' +
      '<label class="filebtn" for="fi_' + id + '" style="margin-top:8px">📷 اختار صورة من الموبايل<input id="fi_' + id + '" type="file" accept="image/*" multiple></label>' +
      '<p class="muted" style="margin-top:6px">بتتصغّر لوحدها قبل الرفع. أول صورة هي الصورة الأساسية.</p>';
  }
  function arrOf(id) { if (id === 'about') { tmp.aboutImgs = tmp.aboutImgs || []; return tmp.aboutImgs; } return tmp.imgs; }
  function paintImgs(id) {
    var box = $('#ib_' + id); if (!box) return;
    var arr = arrOf(id) || [];
    box.innerHTML = arr.map(function (u, i) {
      return '<div style="position:relative"><img src="' + esc(thumb(u)) + '" style="width:84px;height:104px;object-fit:cover;border-radius:12px;border:1px solid #EADFD2">' +
        '<button type="button" data-rm="' + i + '" style="position:absolute;top:-6px;left:-6px;width:28px;height:28px;border-radius:50%;border:0;background:#B23A2E;color:#fff;font-weight:700">✕</button></div>';
    }).join('') || '<span class="muted">مفيش صور لسه</span>';
    $$('[data-rm]', box).forEach(function (b) {
      b.onclick = function () { arr.splice(Number(b.getAttribute('data-rm')), 1); paintImgs(id); };
    });
  }
  function bindImgBlock(id) {
    paintImgs(id);
    var input = $('#fi_' + id); if (!input) return;
    input.onchange = async function () {
      var files = Array.prototype.slice.call(input.files || []);
      if (!files.length) return;
      toast('بنرفع الصور…');
      try {
        var arr = arrOf(id);
        for (var i = 0; i < files.length; i++) arr.push(await upload(files[i]));
        paintImgs(id); toast('الصور اترفعت');
      } catch (e) { toast(e.message); }
      input.value = '';
    };
  }

  function fieldHTML(f, v) {
    if (f.type === 'images') return imgBlockHTML('f');
    if (f.type === 'check') return '<label class="switch"><input id="f_' + f.k + '" type="checkbox" ' + (v ? 'checked' : '') + '> ' + f.label + '</label>';
    if (f.type === 'textarea') return '<label for="f_' + f.k + '">' + f.label + '</label><textarea id="f_' + f.k + '" rows="' + (f.rows || 3) + '">' + esc(v) + '</textarea>';
    if (f.type === 'select') {
      var opts = typeof f.opts === 'function' ? f.opts() : f.opts;
      return '<label for="f_' + f.k + '">' + f.label + '</label><select id="f_' + f.k + '">' + opts.map(function (o) {
        return '<option value="' + esc(o[0]) + '"' + (String(v) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select>';
    }
    if (f.type === 'num') return '<label for="f_' + f.k + '">' + f.label + '</label><input id="f_' + f.k + '" type="number" inputmode="decimal" step="1" min="0" value="' + esc(v == null ? '' : v) + '">';
    return '<label for="f_' + f.k + '">' + f.label + '</label><input id="f_' + f.k + '" type="text" value="' + esc(v == null ? '' : v) + '">';
  }
  function readForm(fields, row) {
    var o = {};
    fields.forEach(function (f) {
      if (f.type === 'images') return;
      var el = $('#f_' + f.k); if (!el) return;
      o[f.k] = f.type === 'check' ? el.checked : el.value;
    });
    return o;
  }
  var sheetSave = null;
  function openSheet(title, fields, row, onSave) {
    $('#fTitle').textContent = title;
    var vals = Object.assign({}, row);
    if (fields.some(function (f) { return f.type === 'images'; })) { /* images come from tmp.imgs */ }
    $('#fBody').innerHTML = fields.map(function (f) {
      var v = f.type === 'images' ? '' : vals[f.k];
      if (f.k === 'tags' && Array.isArray(v)) v = v.join('، ');
      return fieldHTML(f, v);
    }).join('');
    if (fields.some(function (f) { return f.type === 'images'; })) bindImgBlock('f');
    sheetSave = onSave;
    $('#sheet').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; sheetSave = null; }
  $('#fCancel').onclick = closeSheet;
  $('#fSave').onclick = async function () {
    if (!sheetSave) return;
    var btn = $('#fSave'); btn.disabled = true;
    try { var ok = await sheetSave(); if (ok !== false) closeSheet(); }
    catch (e) { toast(e.message); }
    finally { btn.disabled = false; }
  };


  /* ---------------- المخزون ---------------- */
  var STQ = { q: '', low: false };

  function stState(cur, LOW) {
    if (cur === null) return { t: 'مش متتبَّع', c: '' };
    if (cur <= 0) return { t: 'خلصان', c: ' stk--out' };
    if (cur <= LOW) return { t: 'قرب يخلص', c: ' stk--low' };
    return { t: 'متاح', c: '' };
  }

  function stRow(p) {
    var SS = window.StockStore;
    var cur = SS.get(p.id);
    var lim = SS.lowOf(p.id);
    var st = stState(cur, lim);
    var live = SS.mode === 'supabase';
    return '<div class="stk-row' + st.c + '">' +
      '<img class="stk-img" src="' + esc(thumb(p.images && p.images[0] || p.image_url)) + '" alt="">' +
      '<div class="stk-main"><b>' + esc(p.name) + '</b><span>' + esc(catName(p.category_id) || 'بدون قسم') + '</span></div>' +
      '<span class="pill' + (cur !== null && cur <= 0 ? ' pill--off' : '') + '">' + st.t + '</span>' +
      '<div class="stk-edit">' +
        '<button class="btn btn--sm btn--ghost" type="button" data-stk="-1" data-id="' + esc(p.id) + '">−</button>' +
        '<input class="stk-in" id="stk-' + esc(p.id) + '" data-id="' + esc(p.id) + '" type="number" min="0" step="1" inputmode="numeric" value="' + (cur === null ? '' : cur) + '" placeholder="—">' +
        '<button class="btn btn--sm btn--ghost" type="button" data-stk="1" data-id="' + esc(p.id) + '">+</button>' +
        (live ? '<label class="stk-low" title="لما الكمية توصل للرقم ده بيتسجل تنبيه"><span>تنبيه</span>' +
          '<input class="stk-in stk-in--low" id="stklow-' + esc(p.id) + '" type="number" min="0" step="1" inputmode="numeric" value="' + lim + '"></label>' : '') +
        '<button class="btn btn--sm" type="button" data-stksave="' + esc(p.id) + '">حفظ</button>' +
      '</div></div>';
  }

  async function viewStock() {
    var host = $('#view');
    var SS = window.StockStore;
    if (!SS) {
      host.innerHTML = '<div class="empty"><b>طبقة المخزون مش محمّلة</b>اتأكد إن assets/js/config.js و assets/js/stock.js متضافين في admin.html قبل admin.js</div>';
      return;
    }
    host.innerHTML = '<div class="empty"><b>لحظة…</b>بنجيب الكميات من قاعدة البيانات</div>';
    await loadPublicProducts();
    try { await SS.ready; await SS.refresh(); } catch (e) {}

    var live = SS.mode === 'supabase';
    var banner = live
      ? '<div class="note stk-live">الكميات متسجلة على السيرفر — أي تعديل هنا بيظهر للزوار على طول.</div>'
      : '<div class="note stk-local">شغّال بالوضع المحلي (المتصفح) — التعديلات مش هتظهر للزوار. السبب: ' + esc(SS.reason || 'مفيش اتصال') + '</div>';

    var q = (STQ.q || '').trim();
    var stats = { ok: 0, low: 0, out: 0, none: 0 };
    DB.products.forEach(function (p) {
      var c = SS.get(p.id);
      if (c === null) stats.none++;
      else if (c <= 0) stats.out++;
      else if (c <= SS.lowOf(p.id)) stats.low++;
      else stats.ok++;
    });
    var list = DB.products.filter(function (p) {
      if (q && (p.name + ' ' + (p.category_id || '')).indexOf(q) < 0) return false;
      if (!STQ.low) return true;
      var c = SS.get(p.id);
      return c !== null && c <= SS.lowOf(p.id);
    });

    host.innerHTML = banner +
      '<div class="stk-stats">' +
        '<span class="pill pill--deal">متاح: ' + stats.ok + '</span>' +
        '<span class="pill">قرب يخلص: ' + stats.low + '</span>' +
        '<span class="pill pill--off">خلصان: ' + stats.out + '</span>' +
        (stats.none ? '<span class="pill">مش متتبَّع: ' + stats.none + '</span>' : '') +
      '</div>' +
      '<div class="bar-row">' +
        '<input class="search" id="stq" type="search" placeholder="دوّر على منتج" value="' + esc(q) + '">' +
        '<button class="btn btn--ghost" id="stlow" type="button">' + (STQ.low ? 'كل المنتجات' : 'اللي قرب يخلص بس') + '</button>' +
      '</div>' +
      '<p class="muted" style="margin:0 0 10px">' + list.length + ' منتج · الحقل الفاضي معناه المنتج مش متتبَّع (مفتوح للبيع من غير حد)</p>' +
      (list.length ? list.map(stRow).join('') : '<div class="empty"><b>مفيش نتايج</b>جرّب بحث تاني</div>');

    function saveRow(id, inp, lowInp) {
      if (!inp) return;
      if (inp.value === '' || !isFinite(Number(inp.value))) { toast('اكتب كمية صحيحة'); return; }
      var val = Math.max(0, Math.round(Number(inp.value)));
      var low = lowInp && lowInp.value !== '' && isFinite(Number(lowInp.value)) ? Math.max(0, Math.round(Number(lowInp.value))) : null;
      inp.disabled = true;
      var code = storeCode();
      var save = (SS.mode === 'supabase' && code)
        ? adminRpc('store_admin_set_stock', { passcode: code, product_id: id, stock: val, low_stock_at: low }).then(function (res) {
            if (!res || res.ok !== true) throw new Error(res && res.error === 'bad_passcode' ? 'كود الدخول غلط' : 'الحفظ فشل');
            return res.stock;
          })
        : SS.set(id, val, { token: (sess() || {}).access_token, low: low });
      save.then(function (q2) {
        toast('اتحفظ: ' + q2);
        var p = DB.products.filter(function (x) { return x.id === id; })[0];
        SS.notifyLowStock([{ id: id, name: p ? p.name : '', stock: q2, low: low == null ? undefined : low }]);
        viewStock();
      }).catch(function (err) {
        toast(err && err.message ? err.message : 'حفظ فشل');
        inp.disabled = false;
      });
    }

    host.oninput = function (e) {
      if (e.target && e.target.id === 'stq') {
        STQ.q = e.target.value;
        viewStock();
        var el = $('#stq');
        if (el) { el.focus(); }
      }
    };

    host.onclick = function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var step = t.closest('[data-stk]');
      if (step) {
        var id = step.getAttribute('data-id');
        var inp = document.getElementById('stk-' + id);
        if (!inp) return;
        var cur = inp.value === '' ? (SS.get(id) === null ? 0 : SS.get(id)) : Number(inp.value);
        inp.value = Math.max(0, (isFinite(cur) ? cur : 0) + Number(step.getAttribute('data-stk')));
        return;
      }
      var sv = t.closest('[data-stksave]');
      if (sv) {
        var sid = sv.getAttribute('data-stksave');
        saveRow(sid, document.getElementById('stk-' + sid), document.getElementById('stklow-' + sid));
        return;
      }
      if (t.id === 'stlow') { STQ.low = !STQ.low; viewStock(); }
    };
  }

  /* ---------------- router ---------------- */
  var VIEWS = { stock: viewStock, products: viewProducts, cats: viewCats, slides: viewSlides, promos: viewPromos, reviews: viewReviews, occasions: viewOccasions, announce: viewAnnounce, offers: viewOffers, ship: viewShip, shop: viewShop, texts: viewTexts, orders: viewOrders };
  function go(tab) {
    TAB = tab;
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab); });
    window.scrollTo(0, 0);
    VIEWS[tab]();
  }

  /* ---------------- boot ---------------- */
  async function enter() {
    $('#gate').hidden = true; $('#app').hidden = false;
    /* البيانات بتتقرا للكل — الجداول مفتوحة للقراءة، والكتابة بكود الدخول */
    try { await loadAll(); } catch (e) { toast(e.message); }
    go(TAB);
  }

  /* ---------------- كود الدخول السري ---------------- */
  var CODE_KEY = 'rimzo_admin_code';
  /* الكود بيتحفظ في الذاكرة الأول، وبعدين sessionStorage، ولو المتصفح مانعها
     (زي متصفح تليجرام أو الوضع الخاص) بنلجأ لـ localStorage — قبل كده كان
     الكود بيضيع وكل طلب بيتبعت فاضي فيرجّع «كود الدخول غلط». */
  var MEM_CODE = '';
  function storeCode() {
    if (MEM_CODE) return MEM_CODE;
    var v = '';
    try { v = sessionStorage.getItem(CODE_KEY) || ''; } catch (e) {}
    if (!v) { try { v = localStorage.getItem(CODE_KEY) || ''; } catch (e) {} }
    MEM_CODE = v;
    return v;
  }
  function setStoreCode(v) {
    MEM_CODE = v || '';
    try { sessionStorage.setItem(CODE_KEY, v || ''); }
    catch (e) { try { localStorage.setItem(CODE_KEY, v || ''); } catch (e2) {} }
  }
  function clearStoreCode() {
    MEM_CODE = '';
    try { sessionStorage.removeItem(CODE_KEY); } catch (e) {}
    try { localStorage.removeItem(CODE_KEY); } catch (e) {}
  }
  /* لو الكود بقى مش مقبول: نرجّعه لشاشة الدخول بدل رسالة مضللة عن ملف SQL */
  function backToGate(msg) {
    clearStoreCode();
    var app = $('#app'), gate = $('#gate');
    if (app) app.hidden = true;
    if (gate) gate.hidden = false;
    var err = $('#gateErr'); if (err) err.textContent = msg || '';
    var c = $('#code'); if (c) { c.value = ''; try { c.focus(); } catch (e) {} }
  }

  async function checkPasscode(code) {
    var CFG = window.RIMZO_CONFIG || {};
    var base = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
    var key = CFG.SUPABASE_ANON_KEY || '';
    var r = await fetch(base + '/rest/v1/rpc/store_admin_login', {
      method: 'POST',
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: code })
    });
    if (!r.ok) throw new Error('مش قادر أوصل لقاعدة البيانات (' + r.status + ')');
    var ok = await r.json();
    return ok === true;
  }

  async function loadPublicProducts() {
    if (DB.products && DB.products.length) return;
    var CFG = window.RIMZO_CONFIG || {};
    var base = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
    var key = CFG.SUPABASE_ANON_KEY || '';
    try {
      var r = await fetch(base + '/rest/v1/products?select=*&order=sort_order.asc,id.asc', { headers: { apikey: key, Authorization: 'Bearer ' + key } });
      if (r.ok) DB.products = await r.json() || [];
    } catch (e) {}
    if (!DB.products) DB.products = [];
    if (!DB.categories) DB.categories = [];
  }

  async function adminRpc(fn, body) {
    var CFG = window.RIMZO_CONFIG || {};
    var base = String(CFG.SUPABASE_URL || '').replace(/\/+$/, '');
    var key = CFG.SUPABASE_ANON_KEY || '';
    var r = await fetch(base + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
    if (!r.ok) throw new Error('خطأ ' + r.status + ': ' + (await r.text()).slice(0, 120));
    var out = await r.json();
    if (out && out.error === 'bad_passcode') backToGate('اكتب كود الدخول تاني');
    return out;
  }
  var codeForm = $('#codeForm');
  if (codeForm) codeForm.onsubmit = async function (e) {
    e.preventDefault();
    var code = $('#code').value.trim();
    if (!code) { $('#gateErr').textContent = 'اكتب كود الدخول'; return; }
    var btn = $('#codeBtn');
    btn.disabled = true; $('#gateErr').textContent = '';
    try {
      var ok = await checkPasscode(code);
      if (!ok) { $('#gateErr').textContent = 'الكود غلط'; return; }
      setStoreCode(code);
      await enter();
    } catch (err) {
      $('#gateErr').textContent = err.message;
    } finally { btn.disabled = false; }
  };

  $('#gateForm').onsubmit = async function (e) {
    e.preventDefault();
    var pw = $('#pw').value;
    if (!pw) { $('#gateErr').textContent = 'اكتب كلمة السر'; return; }
    $('#gateBtn').disabled = true; $('#gateErr').textContent = '';
    try { await signIn(OWNER_EMAIL, pw); await enter(); }
    catch (err) { $('#gateErr').textContent = /Invalid|invalid|credentials/i.test(err.message) ? 'كلمة السر غلط' : err.message; }
    finally { $('#gateBtn').disabled = false; }
  };
  $('#logout').onclick = function () { clearSess(); clearStoreCode(); location.reload(); };
  $$('#tabs button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-tab')); }; });

  if (storeCode()) enter();
  else if (sess() && sess().access_token) enter();
  else { $('#gate').hidden = false; }
})();
