/* ============================================================
   ده ملف الإعدادات الفاضي — ده اللي بتنسخه لكل عيادة جديدة
   ============================================================
   كل سطر مكتوب جنبه إيه اللي بيتغيّر.
   أي قايمة (خدمات، فريق، صور، أسئلة) لو مسحتها، القسم بتاعها مش هيظهر.
   ============================================================ */
window.CLINIC = {

  /* اسم العيادة زي ما هيتكتب في الصفحة */
  name: "اسم العيادة",
  nameEn: "Clinic Name",
  tagline: "عيادة أسنان · المنطقة",
  lang: "ar",
  dir: "rtl",

  /* الشعار: لو عندك صورة شعار حطها في فولدر العيادة واكتب اسمها هنا،
     أو سيبها فاضية وهيظهر الاسم مكتوب */
  logo: "",
  logoLight: "",

  /* شاشة الافتتاح: لو عايز شعار يظهر أول ثانية، حط مسار صورته هنا.
     سيبه فاضي ومش هتظهر خالص. (بتحتاج صورة الشعار الأبيض على خلفية غامقة) */
  splash: "",

  /* التليفون: اللي بيتعرض، واللي بيتصل، ورقم الواتساب (بصيغة دولية من غير +) */
  phone: "0100 000 0000",
  phoneIntl: "+201000000000",
  whatsapp: "201000000000",
  whatsappMessage: "أهلاً، عايز أحجز ميعاد.",
  bookLabel: "احجز موعدك",

  /* العنوان */
  address: "العنوان بالتفصيل",
  street: "الشارع",
  city: "المنطقة",
  region: "القاهرة",
  country: "EG",
  mapUrl: "",
  mapEmbed: "",

  /* المواعيد */
  hours: [
    { days: "السبت – الخميس", time: "من 10 الصبح لـ 9 بالليل" },
    { days: "الجمعة", time: "مقفول" }
  ],
  hoursNote: "المواعيد بتتأكد على واتساب قبل الحضور.",
  hoursSchema: [
    { days: ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"], opens: "10:00", closes: "21:00" }
  ],

  /* أول حاجة بتظهر في الصفحة */
  hero: {
    eyebrow: "اسم العيادة · المنطقة",
    title: "أول جزء من العنوان",
    titleAccent: "الجزء الملون",
    lead: "سطرين عن العيادة: بتعمل إيه، ومين بتخدم، وإيه اللي بيميزها.",
    secondaryLabel: "شوف الخدمات",
    image: "../../shared/img/hero-clinic.webp",
    imageAlt: "صورة العيادة",
    imageCaption: "صورة توضيحية",
    facts: ["حاجة مهمة", "المواعيد", "حاجة تالتة"]
  },

  bookTitle: "احجز في 30 ثانية",
  bookHint: "اضغط على الزرار، والرسالة هتفتح على واتساب الاستقبال جاهزة.",
  bookNote: "الطلب مش نهائي غير بعد تأكيد العيادة.",

  /* عن العيادة */
  about: {
    eyebrow: "نبذة عن العيادة",
    title: "عنوان القسم",
    lead: "فقرة قصيرة عن طريقة شغل العيادة.",
    cards: [
      { icon: "face", title: "أول نقطة", text: "شرح قصير." },
      { icon: "doc", title: "تاني نقطة", text: "شرح قصير." },
      { icon: "heart", title: "تالت نقطة", text: "شرح قصير." }
    ]
  },

  /* الخدمات: زوّد أو امسح زي ما تحب.
     الأيقونات المتاحة: tooth, sparkle, drop, braces, implant, crown, doc,
     person, face, heart, clock, calendar, pin, phone, shield, star, laser, chat, wallet, baby */
  servicesEyebrow: "خدماتنا",
  servicesTitle: "الخدمات",
  servicesLead: "سطر عن الخدمات.",
  services: [
    { icon: "tooth", name: "خدمة ١", text: "شرح قصير للخدمة.", price: "السعر", tag: "" },
    { icon: "sparkle", name: "خدمة ٢", text: "شرح قصير للخدمة." },
    { icon: "drop", name: "خدمة ٣", text: "شرح قصير للخدمة." }
  ],

  /* ليه إحنا */
  why: {
    eyebrow: "لماذا تختارنا",
    title: "عنوان القسم",
    lead: "سطر توضيحي.",
    cards: [
      { icon: "doc", title: "ميزة ١", text: "شرح قصير." },
      { icon: "clock", title: "ميزة ٢", text: "شرح قصير." },
      { icon: "shield", title: "ميزة ٣", text: "شرح قصير." }
    ]
  },

  /* رحلة المريض (٤ خطوات) */
  stepsEyebrow: "رحلة المريض",
  stepsTitle: "من أول رسالة لحد آخر خطوة",
  steps: [
    { title: "تحجز", text: "شرح قصير." },
    { title: "العيادة تأكد", text: "شرح قصير." },
    { title: "الكشف والخطة", text: "شرح قصير." },
    { title: "الجلسة والمتابعة", text: "شرح قصير." }
  ],

  /* الفريق: photo اختيارية */
  teamEyebrow: "الفريق",
  teamTitle: "اللي هتقابلهم",
  team: [
    { name: "د. اسم", role: "التخصص", photo: "", whatsapp: "", message: "" }
  ],

  /* الصور */
  galleryEyebrow: "العيادة",
  galleryTitle: "شوف المكان",
  galleryLead: "صور توضيحية.",
  gallery: [
    { src: "../../shared/img/gallery-entry.webp", caption: "الاستقبال" },
    { src: "../../shared/img/gallery-room.webp", caption: "غرفة الكشف" }
  ],

  /* الأسئلة الشائعة */
  faqEyebrow: "أسئلة شائعة",
  faqTitle: "أسئلة بتتكرر",
  faq: [
    { q: "سؤال؟", a: "جواب." },
    { q: "سؤال تاني؟", a: "جواب." }
  ],

  /* آخر الصفحة */
  contactEyebrow: "المواعيد والعنوان",
  contactTitle: "تعالى في ميعادك",
  contactLead: "المواعيد والعنوان والتواصل.",
  ctaTitle: "عندك سؤال قبل ما تحجز؟",
  ctaText: "ابعت على واتساب وهنرد عليك في مواعيد العمل.",
  footerNote: "",
  demoBar: "",   /* لو عايز شريط فوق الصفحة مكتوب فيه "نموذج تجريبي" اكتبه هنا */

  /* الألوان والخط: غيّر القيم دي بس، وخليك في النغمات الغامقة للـ blue */
  theme: {
    /* blue: "#0f7aa8", blueDark: "#0a5d82", blueSoft: "#e8f4fb", sky: "#3fb6d9", */
    /* ink: "#0b2231", bg2: "#f6fbfd", gold: "#b98b4a", */
    /* font: '"IBM Plex Sans Arabic",system-ui,sans-serif'  أو  '"Cairo",system-ui,sans-serif' */
  },

  /* بيانات جوجل: أهم حاجة فيها العنوان والوصف واللينك */
  seo: {
    title: "اسم العيادة · التخصص في المنطقة",
    description: "وصف قصير للعيادة في سطر أو سطرين، فيه التخصص والمنطقة.",
    canonical: "https://mohamedali-ui.github.io/clinic-template/clinics/اسم-الفولدر/",
    ogImage: "https://mohamedali-ui.github.io/clinic-template/shared/img/hero-clinic.webp",
    favicon: "",
    schemaType: "Dentist",
    priceRange: ""
  }
};
