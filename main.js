/* ============================================================
   DANDARA GEN.SET — main.js
   Arabic default (RTL), EN/AR toggle persisted in localStorage.
   Handles: translation, mobile menu, scroll reveal, WhatsApp
   prefilled links (data-wa-key), contact form -> WhatsApp,
   footer year. Missing keys keep the existing page text.
   ============================================================ */

const translations = {
  "ar": {
    "skip_link": "تخطَّ إلى المحتوى",
    "nav_home": "الرئيسية",
    "nav_services": "الخدمات",
    "nav_buysell": "شراء وبيع",
    "nav_about": "عن المشروع",
    "nav_contact": "تواصل معنا",
    "logo_tag": "صيانة المولدات",
    "wa_btn": "واتساب",
    "call_btn": "اتصال",
    "footer_brand_d": "مشروع متخصص في صيانة المولدات وإصلاحها، واستبدال قطع الغيار، والمراجعة والاختبارات الكهربائية، والمساعدة في شراء أو بيع المولدات.",
    "footer_nav_t": "روابط سريعة",
    "footer_svc_t": "خدماتنا",
    "footer_contact_t": "تواصل معنا",
    "footer_visit": "لترتيب زيارة وفحص المولد، تواصل معنا عبر واتساب أو الاتصال.",
    "footer_rights": "دندرة Gen.set — جميع الحقوق محفوظة.",
    "page_title": "دندرة Gen.set | صيانة المولدات في السودان",
    "page_title_services": "الخدمات | دندرة Gen.set — صيانة المولدات",
    "page_title_buysell": "شراء وبيع المولدات | دندرة Gen.set",
    "page_title_about": "عن المشروع | دندرة Gen.set — صيانة المولدات",
    "page_title_contact": "تواصل معنا | دندرة Gen.set — صيانة المولدات",
    "page_desc": "دندرة Gen.set — صيانة وإصلاح المولدات، استبدال قطع الغيار، مراجعة واختبارات كهربائية، والمساعدة في شراء أو بيع المولدات في السودان. تواصل واتساب: 0118699098 / 0993747875 / 0907922804.",
    "page_desc_services": "خدمات دندرة Gen.set: صيانة وإصلاح المولدات، استبدال قطع الغيار، مراجعة واختبارات كهربائية، والمساعدة في شراء أو بيع المولدات.",
    "page_desc_buysell": "نساعدك تشتري مولد مناسب أو تبيع مولدك — أرسل صور المولد وتفاصيله على واتساب.",
    "page_desc_about": "تعرف على مشروع دندرة Gen.set لصيانة المولدات: معنى الشعار، ألوان الهوية، ونصائح بسيطة للحفاظ على مولدك.",
    "page_desc_contact": "تواصل مع دندرة Gen.set عبر واتساب أو الاتصال: 0118699098 و 0993747875 و 0907922804 — أو أرسل طلب صيانة عبر النموذج.",
    "hero_eyebrow": "صيانة المولدات في السودان",
    "hero_title": "مولدك يتعطل؟ <span>نفحصه، نصلحه، ونشغّله من جديد.</span>",
    "hero_desc": "دندرة Gen.set — صيانة وإصلاح المولدات، استبدال قطع الغيار، مراجعة واختبارات كهربائية، والمساعدة في شراء أو بيع المولدات. راسلنا واتساب، صف العطل، ونرتب معك الفحص والإصلاح.",
    "hero_btn_wa": "راسلنا واتساب",
    "hero_btn_call": "اتصل الآن",
    "hero_note": "رد سريع عبر واتساب — أرسل صورة المولد ووصف العطل.",
    "hero_card_t": "تواصل مباشر",
    "hero_card_d": "واتساب ومكالمات — اختر الرقم المناسب لك:",
    "trust1_t": "فحص وتشخيص قبل الإصلاح",
    "trust1_d": "نفحص المولد ونحدد العطل قبل أي إصلاح، لتعرف ما يحتاجه مولدك.",
    "trust2_t": "قطع غيار",
    "trust2_d": "استبدال قطع الغيار التالفة بقطع مناسبة، مع اختبار بعد التركيب.",
    "trust3_t": "تواصل مباشر عبر واتساب",
    "trust3_d": "أرسل صور المولد ووصف العطل، ونرد عليك ونرتب معك الخطوة التالية.",
    "svc_eyebrow": "ماذا نقدم",
    "svc_title": "خدماتنا — <span>كل ما يحتاجه مولدك</span>",
    "svc_desc": "أربع خدمات أساسية تغطي صيانة مولدك من الفحص حتى التشغيل، إضافة إلى المساعدة في الشراء والبيع.",
    "srv1_t": "صيانة وإصلاح المولدات",
    "srv1_d": "صيانة عامة وإصلاح الأعطال الميكانيكية والكهربائية للمولدات.",
    "srv1_i1": "فحص عام للمولد وتشخيص الأعطال",
    "srv1_i2": "إصلاح الأعطال الميكانيكية والكهربائية",
    "srv1_i3": "اختبار التشغيل بعد الإصلاح",
    "srv2_t": "استبدال قطع الغيار",
    "srv2_d": "استبدال القطع التالفة بقطع مناسبة لمولدك.",
    "srv2_i1": "تحديد القطعة التالفة بدقة",
    "srv2_i2": "استبدالها بقطعة مناسبة",
    "srv2_i3": "اختبار بعد التركيب",
    "srv3_t": "مراجعة واختبارات كهربائية",
    "srv3_d": "مراجعة كهرباء المولد واختبار أدائه قبل الاعتماد عليه.",
    "srv3_i1": "مراجعة التوصيلات واللوحات الكهربائية",
    "srv3_i2": "قياس الجهد والتردد",
    "srv3_i3": "اختبار التشغيل تحت الحمل",
    "srv4_t": "المساعدة في شراء أو بيع المولدات",
    "srv4_d": "نساعدك تختار مولد مناسب، أو تبيع مولدك بخطوات واضحة.",
    "srv4_i1": "مساعدة في اختيار مولد مناسب لاحتياجك",
    "srv4_i2": "مساعدة في بيع مولدك",
    "srv4_i3": "نصائح قبل الشراء أو البيع",
    "srv_btn": "اطلب هذه الخدمة واتساب",
    "svc_more": "عرض كل الخدمات بالتفصيل",
    "steps_eyebrow": "كيف نعمل",
    "steps_title": "ثلاث خطوات <span>بسيطة وواضحة</span>",
    "steps_desc": "من أول رسالة حتى تشغيل المولد من جديد — تعرف ماذا يحدث في كل خطوة.",
    "step1_t": "تواصل معنا وصف العطل",
    "step1_d": "راسلنا واتساب أو اتصل بنا، وصف ما يحدث مع المولد، وأرسل صورة له إن أمكن.",
    "step2_t": "الفحص والتشخيص",
    "step2_d": "نفحص المولد ونحدد العطل بدقة، ونوضح لك ما يحتاجه قبل أي إصلاح.",
    "step3_t": "الإصلاح والاختبار بعد موافقتك",
    "step3_d": "نصلح بعد موافقتك، ثم نختبر التشغيل للتأكد أن المولد يعمل بشكل سليم.",
    "faults_eyebrow": "أعطال شائعة",
    "faults_title": "هل مولدك يعاني من <span>أحد هذه الأعطال؟</span>",
    "faults_desc": "اضغط على العطل المطابق لحالتك، وستفتح رسالة واتساب جاهزة — فقط أرسلها.",
    "fault1_t": "لا يعمل إطلاقاً",
    "fault1_d": "المولد لا يشتغل نهائياً عند محاولة التشغيل.",
    "fault2_t": "يتوقف تحت الحمل",
    "fault2_d": "يعمل ثم يتوقف عند تشغيل الأجهزة.",
    "fault3_t": "جهد غير مستقر",
    "fault3_d": "الكهرباء تتذبذب أو ضعيفة أو غير ثابتة.",
    "fault4_t": "دخان أو صوت غير طبيعي",
    "fault4_d": "يخرج دخان غير معتاد أو يصدر صوتاً غريباً أثناء التشغيل.",
    "fault5_t": "تسرب زيت أو وقود",
    "fault5_d": "تلاحظ تسرب زيت أو وقود من المولد.",
    "fault6_t": "مشكلة البطارية أو التشغيل",
    "fault6_d": "البطارية ضعيفة أو التشغيل متقطع وصعب.",
    "fault_btn": "أبلغ عن هذا العطل واتساب",
    "faults_note": "عطل آخر؟ راسلنا واتساب وصف ما يحدث مع مولدك وسنساعدك.",
    "faq_eyebrow": "أسئلة شائعة",
    "faq_title": "أسئلة <span>قبل أن تتواصل معنا</span>",
    "faq_q1": "هل تأتون إلى موقع المولد للفحص والإصلاح؟",
    "faq_a1": "تواصل معنا عبر واتساب أو الاتصال وأرسل موقعك وتفاصيل المولد، ونرتب معك موعد الزيارة والفحص.",
    "faq_q2": "ما المعلومات التي أرسلها أولاً على واتساب؟",
    "faq_a2": "أرسل صوراً واضحة للمولد، والماركة والموديل إن عرفتهما، والقدرة (kVA) إن عرفتها، ووصفاً للعطل وما يحدث مع المولد.",
    "faq_q3": "هل تساعدون في شراء أو بيع مولد؟",
    "faq_a3": "نعم، نساعدك في شراء مولد مناسب لاحتياجك أو في بيع مولدك. أرسل التفاصيل والصور على واتساب وسنرشدك للخطوات التالية.",
    "faq_q4": "كم تكلفة الإصلاح؟",
    "faq_a4": "التكلفة تعتمد على العطل وقطع الغيار المطلوبة، وتُحدد بعد الفحص والتشخيص. تواصل معنا لترتيب الفحص أولاً.",
    "cta_title": "مولدك يحتاج صيانة؟ <span>راسلنا الآن.</span>",
    "cta_desc": "أرسل صورة المولد ووصف العطل على واتساب، ونرتب معك الفحص والإصلاح.",
    "cta_btn_wa": "راسلنا واتساب",
    "cta_btn_call": "اتصل بنا",
    "svcpage_eyebrow": "خدماتنا",
    "svcpage_title": "خدمات صيانة المولدات <span>بالتفصيل</span>",
    "svcpage_desc": "كل خدمة تشمل الفحص والتوضيح قبل الإصلاح، واختبار التشغيل بعد الانتهاء — اختر الخدمة وراسلنا واتساب مباشرة.",
    "svcpage_note_t": "قبل أي إصلاح: الفحص والتشخيص أولاً",
    "svcpage_note_d": "نفحص المولد ونحدد العطل ونوضح لك ما يحتاجه، ولا نبدأ الإصلاح إلا بعد موافقتك. بعد الإصلاح نختبر التشغيل للتأكد أن كل شيء يعمل بشكل سليم.",
    "bs_eyebrow": "شراء وبيع",
    "bs_title": "تشتري مولداً أو تبيع مولدك؟ <span>نساعدك.</span>",
    "bs_desc": "سواء كنت تبحث عن مولد مناسب أو تريد بيع مولدك، أرسل التفاصيل والصور على واتساب وسنرشدك للخطوات التالية.",
    "bs_buy_t": "أريد شراء مولد",
    "bs_buy_d": "نساعدك تختار مولد يناسب احتياجك قبل أن تشتري.",
    "bs_buy_i1": "أخبرنا بما ستشغّل عليه (البيت، المحل، أجهزة معينة)",
    "bs_buy_i2": "نرشدك للقدرة المناسبة (kVA) لاحتياجك",
    "bs_buy_i3": "نراجع معك حالة المولد قبل الشراء إن أمكن",
    "bs_buy_i4": "نرتب معك فحص المولد قبل إتمام الشراء",
    "bs_sell_t": "أريد بيع مولدي",
    "bs_sell_d": "نساعدك تعرض مولدك بخطوات واضحة.",
    "bs_sell_i1": "أرسل صوراً واضحة للمولد من عدة جهات",
    "bs_sell_i2": "أخبرنا بالماركة والموديل إن عرفتهما",
    "bs_sell_i3": "أخبرنا بحالة المولد: هل يعمل؟ وما العطل إن وجد؟",
    "bs_sell_i4": "نرشدك للخطوات التالية لعرضه وبيعه",
    "bs_info_t": "ما الذي ترسله لنا على واتساب؟",
    "bs_info_d": "كلما كانت المعلومات أوضح، كان الرد أسرع وأدق. أرسل ما تعرفه — لا مشكلة إن لم تعرف بعض التفاصيل.",
    "bs_info_i1": "صور واضحة للمولد",
    "bs_info_i2": "الماركة والموديل إن عرفتهما",
    "bs_info_i3": "القدرة (kVA) إن عرفتها",
    "bs_info_i4": "حالة المولد: يعمل أم لا، وما العطل إن وجد",
    "bs_info_i5": "موقعك لترتيب المعاينة",
    "bs_btn_buy": "أريد شراء مولد — واتساب",
    "bs_btn_sell": "أريد بيع مولدي — واتساب",
    "bs_note": "نحن نساعد في الشراء والبيع والإرشاد — أرسل التفاصيل على واتساب وسنرد عليك بالخطوات التالية.",
    "ab_eyebrow": "عن المشروع",
    "ab_title": "دندرة Gen.set — <span>صيانة المولدات</span>",
    "ab_p1": "<strong>دندرة Gen.set</strong> مشروع متخصص في صيانة المولدات: نصلح المولدات، نستبدل قطع الغيار، نراجع الكهرباء ونختبرها، ونساعدك تشتري أو تبيع مولد. هدفنا بسيط: مولدك يعمل عندما تحتاجه.",
    "ab_p2": "نبدأ بالفحص والتشخيص قبل أي إصلاح، نوضح لك ما يحتاجه المولد، ولا نعمل إلا بعد موافقتك، ثم نختبر التشغيل بعد الانتهاء. تواصل معنا مباشرة عبر واتساب أو الاتصال.",
    "logo_mean_t": "معنى الشعار",
    "logo_mean_d": "شعارنا يحكي ما نفعله: الترس والصاعقة في نصفين يكملان بعضهما.",
    "logo_gear_t": "الترس",
    "logo_gear_d": "الصيانة الميكانيكية والهندسة وقطع الغيار.",
    "logo_bolt_t": "الصاعقة",
    "logo_bolt_d": "الكهرباء والطاقة وسرعة الاستجابة.",
    "logo_halves_t": "النصفان",
    "logo_halves_d": "الجانب الميكانيكي والجانب الكهربائي معاً — لأن المولد يحتاجهما معاً.",
    "colours_t": "ألوان الهوية",
    "colour_navy_n": "كحلي — الثقة والاحترافية",
    "colour_yellow_n": "أصفر — الطاقة والتنبيه",
    "colour_green_n": "أخضر — التشغيل والاستمرارية",
    "tips_t": "نصائح بسيطة للحفاظ على مولدك",
    "tips_d": "عادات صغيرة تطيل عمر مولدك وتقلل الأعطال — وإذا ظهر عطل، راسلنا مبكراً.",
    "tip1": "افحص زيت المحرك بانتظام وتأكد من مستواه.",
    "tip2": "استخدم وقوداً نظيفاً ومناسباً للمولد.",
    "tip3": "تأكد من سلامة البطارية ونظافة أطرافها.",
    "tip4": "لا تحمّل المولد فوق قدرته.",
    "tip5": "شغّل المولد في مكان جيد التهوية وبعيد عن الأماكن المغلقة.",
    "tip6": "شغّل المولد بانتظام حتى لو لم تحتجه، ليبقى جاهزاً.",
    "ct_eyebrow": "تواصل معنا",
    "ct_title": "راسلنا أو اتصل بنا — <span>نرد عليك.</span>",
    "ct_desc": "اختر الرقم المناسب لك، أو أرسل طلب صيانة عبر النموذج وسيتم تحويله إلى رسالة واتساب جاهزة.",
    "ct_card_t": "واتساب ومكالمات",
    "ct_card_d": "الرقمان متاحان للواتساب والمكالمات.",
    "ct_visit_t": "زيارة وفحص المولد",
    "ct_visit_d": "لترتيب زيارة وفحص مولدك، تواصل معنا عبر واتساب أو الاتصال وأرسل موقعك وتفاصيل المولد.",
    "ct_form_t": "أرسل طلب صيانة",
    "ct_form_d": "املأ النموذج وسيتم فتح واتساب برسالة جاهزة فيها كل التفاصيل — فقط اضغط إرسال. لا تُحفظ أي بيانات على خادم.",
    "form_lbl_name": "الاسم",
    "form_lbl_phone": "رقم الهاتف",
    "form_lbl_service": "نوع الخدمة",
    "form_lbl_details": "تفاصيل المولد (الماركة / الموديل / القدرة kVA)",
    "form_lbl_location": "الموقع",
    "form_lbl_problem": "وصف المشكلة أو العطل",
    "form_opt_choose": "اختر الخدمة…",
    "form_opt_s1": "صيانة وإصلاح المولدات",
    "form_opt_s2": "استبدال قطع الغيار",
    "form_opt_s3": "مراجعة واختبارات كهربائية",
    "form_opt_s4": "المساعدة في شراء أو بيع مولد",
    "form_opt_other": "أخرى",
    "input_name_ph": "مثال: محمد أحمد",
    "input_phone_ph": "مثال: رقم هاتفك",
    "input_details_ph": "مثال: ماركة كذا — موديل كذا — 10 kVA",
    "input_location_ph": "مثال: اسم المنطقة أو الحي",
    "input_problem_ph": "مثال: المولد لا يعمل إطلاقاً / يتوقف تحت الحمل…",
    "btn_send_wa": "إرسال الطلب عبر واتساب",
    "form_note": "هذا النموذج يفتح واتساب برسالة جاهزة (لا تُحفظ أي بيانات على خادم).",
    "form_status_sent": "جارٍ فتح واتساب — أرسل الرسالة من هناك.",
    "form_status_fill": "فضلاً املأ الاسم ورقم الهاتف ونوع الخدمة ووصف المشكلة.",
    "wa_general": "السلام عليكم، أنا أتواصل مع دندرة Gen.set بخصوص صيانة مولد.",
    "wa_srv1": "السلام عليكم، أريد صيانة وإصلاح مولد. هذا وصف العطل: ",
    "wa_srv2": "السلام عليكم، أريد استبدال قطع غيار لمولد. التفاصيل: ",
    "wa_srv3": "السلام عليكم، أريد مراجعة واختبارات كهربائية لمولد.",
    "wa_srv4": "السلام عليكم، أريد المساعدة في شراء أو بيع مولد.",
    "wa_fault1": "السلام عليكم، مولدي لا يعمل إطلاقاً. أريد الفحص والإصلاح.",
    "wa_fault2": "السلام عليكم، مولدي يعمل ثم يتوقف تحت الحمل. أريد الفحص والإصلاح.",
    "wa_fault3": "السلام عليكم، جهد مولدي غير مستقر. أريد الفحص والإصلاح.",
    "wa_fault4": "السلام عليكم، مولدي يخرج دخاناً أو يصدر صوتاً غير طبيعي. أريد الفحص والإصلاح.",
    "wa_fault5": "السلام عليكم، يوجد تسرب زيت أو وقود من مولدي. أريد الفحص والإصلاح.",
    "wa_fault6": "السلام عليكم، عندي مشكلة في البطارية أو تشغيل المولد. أريد الفحص والإصلاح.",
    "wa_buy": "السلام عليكم، أريد شراء مولد. هذه التفاصيل: ",
    "wa_sell": "السلام عليكم، أريد بيع مولدي. هذه التفاصيل: ",
    "msg_hello": "طلب صيانة جديد — دندرة Gen.set",
    "msg_name": "الاسم",
    "msg_phone": "الهاتف",
    "msg_service": "الخدمة",
    "msg_details": "تفاصيل المولد",
    "msg_location": "الموقع",
    "msg_problem": "وصف المشكلة",
    "msg_not_given": "غير مذكور",
    "img_alt": "شعار دندرة Gen.set لصيانة المولدات",
    "menu_open": "فتح القائمة",
    "menu_close": "إغلاق القائمة",
    "theme_toggle": "تبديل المظهر الداكن / الفاتح",
    "theme_dark": "مظهر داكن",
    "theme_light": "مظهر فاتح"
  },
  "en": {
    "skip_link": "Skip to content",
    "nav_home": "Home",
    "nav_services": "Services",
    "nav_buysell": "Buy & Sell",
    "nav_about": "About",
    "nav_contact": "Contact",
    "logo_tag": "Generator Maintenance",
    "wa_btn": "WhatsApp",
    "call_btn": "Call",
    "footer_brand_d": "A project specialised in generator maintenance and repair, spare parts replacement, electrical revision and tests, and help buying or selling generators.",
    "footer_nav_t": "Quick Links",
    "footer_svc_t": "Our Services",
    "footer_contact_t": "Contact Us",
    "footer_visit": "To arrange a visit and inspect your generator, contact us on WhatsApp or by phone.",
    "footer_rights": "Dandara Gen.set — All rights reserved.",
    "page_title": "Dandara Gen.set | Generator Maintenance in Sudan",
    "page_title_services": "Services | Dandara Gen.set — Generator Maintenance",
    "page_title_buysell": "Buy & Sell Generators | Dandara Gen.set",
    "page_title_about": "About | Dandara Gen.set — Generator Maintenance",
    "page_title_contact": "Contact | Dandara Gen.set — Generator Maintenance",
    "page_desc": "Dandara Gen.set — generator maintenance and repair, spare parts replacement, electrical revision and tests, and help buying or selling generators in Sudan. WhatsApp: 0118699098 / 0993747875 / 0907922804.",
    "page_desc_services": "Dandara Gen.set services: generator maintenance and repair, spare parts replacement, electrical revision and tests, and help buying or selling generators.",
    "page_desc_buysell": "We help you buy a suitable generator or sell yours — send the generator photos and details on WhatsApp.",
    "page_desc_about": "About Dandara Gen.set generator maintenance: the logo meaning, brand colours, and simple tips to keep your generator in good shape.",
    "page_desc_contact": "Contact Dandara Gen.set on WhatsApp or by phone: 0118699098, 0993747875 and 0907922804 — or send a service request through the form.",
    "hero_eyebrow": "Generator Maintenance in Sudan",
    "hero_title": "Generator not working? <span>We inspect it, fix it, and get it running again.</span>",
    "hero_desc": "Dandara Gen.set — generator maintenance and repair, spare parts replacement, electrical revision and tests, and help buying or selling generators. Message us on WhatsApp, describe the fault, and we will arrange the inspection and repair with you.",
    "hero_btn_wa": "Message us on WhatsApp",
    "hero_btn_call": "Call Now",
    "hero_note": "Fast reply on WhatsApp — send a photo of the generator and a description of the fault.",
    "hero_card_t": "Direct Contact",
    "hero_card_d": "WhatsApp and calls — choose the number that suits you:",
    "trust1_t": "Inspection & Diagnosis First",
    "trust1_d": "We inspect the generator and identify the fault before any repair, so you know exactly what it needs.",
    "trust2_t": "Spare Parts",
    "trust2_d": "Replacement of worn parts with suitable ones, tested after fitting.",
    "trust3_t": "Direct WhatsApp Contact",
    "trust3_d": "Send photos of the generator and a description of the fault, and we will reply and arrange the next step with you.",
    "svc_eyebrow": "What We Do",
    "svc_title": "Our Services — <span>Everything Your Generator Needs</span>",
    "svc_desc": "Four core services covering your generator from inspection to running, plus help with buying and selling.",
    "srv1_t": "Generator Maintenance & Repair",
    "srv1_d": "General maintenance and repair of mechanical and electrical generator faults.",
    "srv1_i1": "Full generator check and fault diagnosis",
    "srv1_i2": "Repair of mechanical and electrical faults",
    "srv1_i3": "Running test after the repair",
    "srv2_t": "Spare Parts Replacement",
    "srv2_d": "Replacing worn parts with suitable parts for your generator.",
    "srv2_i1": "Accurate identification of the worn part",
    "srv2_i2": "Replacement with a suitable part",
    "srv2_i3": "Test after fitting",
    "srv3_t": "Electrical Revision & Tests",
    "srv3_d": "Reviewing the generator electrics and testing its performance before you rely on it.",
    "srv3_i1": "Checking wiring and electrical panels",
    "srv3_i2": "Measuring voltage and frequency",
    "srv3_i3": "Running test under load",
    "srv4_t": "Help to Buy or Sell Generators",
    "srv4_d": "We help you choose a suitable generator, or sell yours in clear steps.",
    "srv4_i1": "Help choosing a generator that fits your needs",
    "srv4_i2": "Help selling your generator",
    "srv4_i3": "Advice before buying or selling",
    "srv_btn": "Request this service on WhatsApp",
    "svc_more": "View All Services in Detail",
    "steps_eyebrow": "How We Work",
    "steps_title": "Three <span>Simple, Clear Steps</span>",
    "steps_desc": "From your first message until the generator runs again — you know what happens at every step.",
    "step1_t": "Contact Us & Describe the Fault",
    "step1_d": "Message us on WhatsApp or call us, describe what is happening with the generator, and send a photo if you can.",
    "step2_t": "Inspection & Diagnosis",
    "step2_d": "We inspect the generator, identify the fault accurately, and explain what it needs before any repair.",
    "step3_t": "Repair & Test After Your Approval",
    "step3_d": "We repair after your approval, then test the running to make sure the generator works properly.",
    "faults_eyebrow": "Common Faults",
    "faults_title": "Is Your Generator Having <span>One of These Faults?</span>",
    "faults_desc": "Tap the fault that matches your case and a ready WhatsApp message will open — just send it.",
    "fault1_t": "Won't Start at All",
    "fault1_d": "The generator does not start at all when you try to run it.",
    "fault2_t": "Stops Under Load",
    "fault2_d": "It runs, then stops when appliances are switched on.",
    "fault3_t": "Unstable Voltage",
    "fault3_d": "The electricity fluctuates, is weak, or is not steady.",
    "fault4_t": "Smoke or Unusual Noise",
    "fault4_d": "Unusual smoke comes out, or it makes a strange noise while running.",
    "fault5_t": "Oil or Fuel Leak",
    "fault5_d": "You notice oil or fuel leaking from the generator.",
    "fault6_t": "Battery / Starting Problem",
    "fault6_d": "The battery is weak, or starting is intermittent and difficult.",
    "fault_btn": "Report This Fault on WhatsApp",
    "faults_note": "A different fault? Message us on WhatsApp, describe what is happening with your generator, and we will help you.",
    "faq_eyebrow": "Frequently Asked Questions",
    "faq_title": "Questions <span>Before You Contact Us</span>",
    "faq_q1": "Do you come to the generator's location for inspection and repair?",
    "faq_a1": "Contact us on WhatsApp or by phone, send your location and the generator details, and we will arrange a visit and inspection with you.",
    "faq_q2": "What information should I send first on WhatsApp?",
    "faq_a2": "Send clear photos of the generator, the brand and model if you know them, the capacity (kVA) if you know it, and a description of the fault and what is happening with the generator.",
    "faq_q3": "Do you help with buying or selling a generator?",
    "faq_a3": "Yes, we help you buy a generator that fits your needs or sell yours. Send the details and photos on WhatsApp and we will guide you through the next steps.",
    "faq_q4": "How much does the repair cost?",
    "faq_a4": "The cost depends on the fault and the spare parts needed, and is determined after inspection and diagnosis. Contact us to arrange the inspection first.",
    "cta_title": "Your Generator Needs Maintenance? <span>Message Us Now.</span>",
    "cta_desc": "Send a photo of the generator and a description of the fault on WhatsApp, and we will arrange the inspection and repair with you.",
    "cta_btn_wa": "Message Us on WhatsApp",
    "cta_btn_call": "Call Us",
    "svcpage_eyebrow": "Our Services",
    "svcpage_title": "Generator Maintenance Services <span>in Detail</span>",
    "svcpage_desc": "Every service includes inspection and a clear explanation before repair, and a running test afterwards — choose a service and message us on WhatsApp directly.",
    "svcpage_note_t": "Before any repair: inspection and diagnosis first",
    "svcpage_note_d": "We inspect the generator, identify the fault and explain what it needs, and we do not start the repair until you approve. After the repair we test the running to make sure everything works properly.",
    "bs_eyebrow": "Buy & Sell",
    "bs_title": "Buying a Generator or Selling Yours? <span>We Help You.</span>",
    "bs_desc": "Whether you are looking for a suitable generator or want to sell yours, send the details and photos on WhatsApp and we will guide you through the next steps.",
    "bs_buy_t": "I Want to Buy a Generator",
    "bs_buy_d": "We help you choose a generator that fits your needs before you buy.",
    "bs_buy_i1": "Tell us what you will run on it (home, shop, specific appliances)",
    "bs_buy_i2": "We guide you to the right capacity (kVA) for your needs",
    "bs_buy_i3": "We review the generator's condition with you before buying, where possible",
    "bs_buy_i4": "We arrange an inspection of the generator with you before completing the purchase",
    "bs_sell_t": "I Want to Sell My Generator",
    "bs_sell_d": "We help you present your generator in clear steps.",
    "bs_sell_i1": "Send clear photos of the generator from several angles",
    "bs_sell_i2": "Tell us the brand and model if you know them",
    "bs_sell_i3": "Tell us the generator's condition: does it work? What is the fault, if any?",
    "bs_sell_i4": "We guide you through the next steps to present and sell it",
    "bs_info_t": "What Should You Send Us on WhatsApp?",
    "bs_info_d": "The clearer the information, the faster and more accurate the reply. Send what you know — it is fine if you do not know some details.",
    "bs_info_i1": "Clear photos of the generator",
    "bs_info_i2": "Brand and model, if you know them",
    "bs_info_i3": "Capacity (kVA), if you know it",
    "bs_info_i4": "Generator condition: does it work or not, and what is the fault, if any",
    "bs_info_i5": "Your location, to arrange a viewing",
    "bs_btn_buy": "I Want to Buy — WhatsApp",
    "bs_btn_sell": "I Want to Sell — WhatsApp",
    "bs_note": "We help with buying, selling and guidance — send the details on WhatsApp and we will reply with the next steps.",
    "ab_eyebrow": "About the Project",
    "ab_title": "Dandara Gen.set — <span>Generator Maintenance</span>",
    "ab_p1": "<strong>Dandara Gen.set</strong> is a project specialised in generator maintenance: we repair generators, replace spare parts, review and test the electrics, and help you buy or sell a generator. Our goal is simple: your generator works when you need it.",
    "ab_p2": "We start with inspection and diagnosis before any repair, explain what the generator needs, work only after your approval, then test the running when finished. Contact us directly on WhatsApp or by phone.",
    "logo_mean_t": "The Logo Meaning",
    "logo_mean_d": "Our logo tells what we do: a gear and a lightning bolt in two halves that complete each other.",
    "logo_gear_t": "The Gear",
    "logo_gear_d": "Mechanical maintenance, engineering and spare parts.",
    "logo_bolt_t": "The Lightning Bolt",
    "logo_bolt_d": "Electricity, power and fast response.",
    "logo_halves_t": "The Two Halves",
    "logo_halves_d": "The mechanical side and the electrical side together — because a generator needs both.",
    "colours_t": "Brand Colours",
    "colour_navy_n": "Navy — Trust & Professionalism",
    "colour_yellow_n": "Yellow — Energy & Alert",
    "colour_green_n": "Green — Running & Continuity",
    "tips_t": "Simple Tips to Keep Your Generator in Good Shape",
    "tips_d": "Small habits extend your generator's life and reduce faults — and if a fault appears, message us early.",
    "tip1": "Check the engine oil regularly and make sure the level is right.",
    "tip2": "Use clean fuel that is suitable for the generator.",
    "tip3": "Make sure the battery is healthy and its terminals are clean.",
    "tip4": "Do not overload the generator beyond its capacity.",
    "tip5": "Run the generator in a well-ventilated place, away from enclosed spaces.",
    "tip6": "Run the generator regularly even when you do not need it, so it stays ready.",
    "ct_eyebrow": "Contact Us",
    "ct_title": "Message or Call Us — <span>We Will Reply.</span>",
    "ct_desc": "Choose the number that suits you, or send a service request through the form and it will be turned into a ready WhatsApp message.",
    "ct_card_t": "WhatsApp & Calls",
    "ct_card_d": "Both numbers are available on WhatsApp and for calls.",
    "ct_visit_t": "Visit & Generator Inspection",
    "ct_visit_d": "To arrange a visit and inspect your generator, contact us on WhatsApp or by phone and send your location and the generator details.",
    "ct_form_t": "Send a Service Request",
    "ct_form_d": "Fill in the form and WhatsApp will open with a ready message containing all the details — just press send. No data is stored on a server.",
    "form_lbl_name": "Your Name",
    "form_lbl_phone": "Phone Number",
    "form_lbl_service": "Service Type",
    "form_lbl_details": "Generator Details (Brand / Model / Capacity kVA)",
    "form_lbl_location": "Location",
    "form_lbl_problem": "Describe the Problem or Fault",
    "form_opt_choose": "Choose a service…",
    "form_opt_s1": "Generator Maintenance & Repair",
    "form_opt_s2": "Spare Parts Replacement",
    "form_opt_s3": "Electrical Revision & Tests",
    "form_opt_s4": "Help to Buy or Sell a Generator",
    "form_opt_other": "Other",
    "input_name_ph": "e.g. Mohamed Ahmed",
    "input_phone_ph": "e.g. your phone number",
    "input_details_ph": "e.g. Brand X — Model Y — 10 kVA",
    "input_location_ph": "e.g. Area or neighbourhood name",
    "input_problem_ph": "e.g. The generator won't start at all / stops under load…",
    "btn_send_wa": "Send Request via WhatsApp",
    "form_note": "This form opens WhatsApp with a ready message (no data is stored on a server).",
    "form_status_sent": "Opening WhatsApp — please send the message from there.",
    "form_status_fill": "Please fill in your name, phone number, service type and problem description.",
    "wa_general": "Hello, I am contacting Dandara Gen.set about generator maintenance.",
    "wa_srv1": "Hello, I need generator maintenance and repair. Here is a description of the fault: ",
    "wa_srv2": "Hello, I need spare parts replacement for a generator. Details: ",
    "wa_srv3": "Hello, I need an electrical revision and tests for a generator.",
    "wa_srv4": "Hello, I need help buying or selling a generator.",
    "wa_fault1": "Hello, my generator won't start at all. I need inspection and repair.",
    "wa_fault2": "Hello, my generator runs then stops under load. I need inspection and repair.",
    "wa_fault3": "Hello, my generator's voltage is unstable. I need inspection and repair.",
    "wa_fault4": "Hello, my generator produces smoke or an unusual noise. I need inspection and repair.",
    "wa_fault5": "Hello, there is an oil or fuel leak from my generator. I need inspection and repair.",
    "wa_fault6": "Hello, I have a battery / starting problem with my generator. I need inspection and repair.",
    "wa_buy": "Hello, I want to buy a generator. Here are the details: ",
    "wa_sell": "Hello, I want to sell my generator. Here are the details: ",
    "msg_hello": "New service request — Dandara Gen.set",
    "msg_name": "Name",
    "msg_phone": "Phone",
    "msg_service": "Service",
    "msg_details": "Generator details",
    "msg_location": "Location",
    "msg_problem": "Problem description",
    "msg_not_given": "Not given",
    "img_alt": "Dandara Gen.set generator maintenance logo",
    "menu_open": "Open menu",
    "menu_close": "Close menu",
    "theme_toggle": "Toggle dark / light mode",
    "theme_dark": "Dark mode",
    "theme_light": "Light mode"
  }
};

let currentLang = "ar";
try {
  currentLang = localStorage.getItem("dandara_genset_lang") || "ar";
} catch (e) { /* storage blocked — fall back to Arabic */ }

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || null;
}

function setLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem("dandara_genset_lang", lang); } catch (e) {}

  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  const page = document.body && document.body.dataset ? document.body.dataset.page : "home";
  const titleKey = page && page !== "home" ? "page_title_" + page : "page_title";
  const descKey = page && page !== "home" ? "page_desc_" + page : "page_desc";
  const titleText = t(titleKey) || t("page_title");
  const descText = t(descKey) || t("page_desc");

  const pageTitle = document.getElementById("pageTitle");
  if (pageTitle && titleText) pageTitle.textContent = titleText;
  const pageDesc = document.getElementById("pageDesc");
  if (pageDesc && descText) pageDesc.setAttribute("content", descText);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle && titleText) ogTitle.setAttribute("content", titleText);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && descText) ogDesc.setAttribute("content", descText);
  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle && titleText) twTitle.setAttribute("content", titleText);
  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc && descText) twDesc.setAttribute("content", descText);

  document.querySelectorAll("[data-key]").forEach(function (elem) {
    const val = t(elem.getAttribute("data-key"));
    if (val) elem.innerHTML = val;
  });

  /* Prefilled WhatsApp links: data-wa-key + data-wa-num (default 249118699098) */
  document.querySelectorAll(".wa-link[data-wa-key]").forEach(function (a) {
    const msg = t(a.getAttribute("data-wa-key"));
    if (!msg) return;
    const num = a.getAttribute("data-wa-num") || "249118699098";
    a.setAttribute("href", "https://wa.me/" + num + "?text=" + encodeURIComponent(msg));
  });

  /* Form placeholders */
  const ph = { name: "input_name_ph", phone: "input_phone_ph", details: "input_details_ph", location: "input_location_ph", problem: "input_problem_ph" };
  Object.keys(ph).forEach(function (id) {
    const el = document.getElementById(id);
    const val = t(ph[id]);
    if (el && val) el.placeholder = val;
  });

  const logoImg = document.getElementById("logoImg");
  if (logoImg && t("img_alt")) logoImg.alt = t("img_alt");

  const langText = document.getElementById("langText");
  if (langText) langText.textContent = lang === "ar" ? "English" : "العربية";

}

const langToggle = document.getElementById("langToggle");
if (langToggle) {
  langToggle.addEventListener("click", function () {
    setLanguage(currentLang === "ar" ? "en" : "ar");
  });
}
setLanguage(currentLang);

/* ---------- Theme: dark / light, follows the phone system setting ---------- */
let currentTheme = "light";
let themeAuto = true;
function applyTheme(theme, persist) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) { try { localStorage.setItem("dandara_genset_theme", theme); } catch (e) {} themeAuto = false; }
  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    const dark = theme === "dark";
    const icon = dark ? "\u2600\uFE0F" : "\uD83C\uDF19";
    const label = dark ? (t("theme_light") || "Light mode") : (t("theme_dark") || "Dark mode");
    const txt = btn.querySelector(".theme-text");
    if (txt) { if (btn.childNodes[0]) btn.childNodes[0].textContent = icon + " "; txt.textContent = label; }
    else { btn.textContent = icon; }
    btn.setAttribute("aria-label", t("theme_toggle") || "Toggle dark / light mode");
  });
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#081f31" : "#0B3857");
}
function initTheme() {
  let stored = null;
  try { stored = localStorage.getItem("dandara_genset_theme"); } catch (e) {}
  if (stored === "dark" || stored === "light") { applyTheme(stored, true); return; }
  themeAuto = true;
  const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(dark ? "dark" : "light", false);
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
      if (themeAuto) applyTheme(e.matches ? "dark" : "light", false);
    });
  }
}
document.querySelectorAll(".theme-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
  });
});
initTheme();

/* ---------- Mobile menu: full-screen overlay ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const drawerClose = document.getElementById("drawerClose");
function openMenu() {
  if (!navLinks) return;
  navLinks.classList.add("active");
  document.body.classList.add("menu-open");
  if (menuBtn) { menuBtn.textContent = "\u2715"; menuBtn.setAttribute("aria-expanded", "true"); menuBtn.setAttribute("aria-label", t("menu_close") || "Close menu"); }
  if (drawerClose) drawerClose.focus();
}
function closeMenu() {
  if (!navLinks) return;
  navLinks.classList.remove("active");
  document.body.classList.remove("menu-open");
  if (menuBtn) { menuBtn.textContent = "\u2630"; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", t("menu_open") || "Open menu"); }
}
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (navLinks.classList.contains("active")) closeMenu(); else openMenu();
  });
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
  if (drawerClose) drawerClose.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
}

/* ---------- Scroll reveal ---------- */
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
} else {
  document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
}

/* ---------- Contact form -> WhatsApp ---------- */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const serviceSel = document.getElementById("service");
    const service = serviceSel.options[serviceSel.selectedIndex] ? serviceSel.options[serviceSel.selectedIndex].text.trim() : "";
    const details = document.getElementById("details").value.trim();
    const location = document.getElementById("location").value.trim();
    const problem = document.getElementById("problem").value.trim();
    const statusEl = document.getElementById("formStatus");
    if (!name || !phone || !serviceSel.value || !problem) {
      if (statusEl) statusEl.textContent = t("form_status_fill") || "Please fill in the required fields.";
      return;
    }
    const L = function (k) { return t(k) || k; };
    const na = L("msg_not_given");
    const lines = [
      L("msg_hello"),
      "",
      L("msg_name") + ": " + name,
      L("msg_phone") + ": " + phone,
      L("msg_service") + ": " + service,
      L("msg_details") + ": " + (details || na),
      L("msg_location") + ": " + (location || na),
      "",
      L("msg_problem") + ":",
      problem
    ];
    if (statusEl) statusEl.textContent = t("form_status_sent") || "";
    window.open("https://wa.me/249118699098?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  });
}

/* ---------- Footer year ---------- */
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
