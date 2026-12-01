export type Language = "en" | "ar";

export interface Translations {
  // Navigation
  nav: {
    home: string;
    howItWorks: string;
    liveNetwork: string;
    about: string;
    contact: string;
    signIn: string;
  };
  // Header
  header: {
    openDashboard: string;
    signOut: string;
  };
  // Hero
  hero: {
    mvpBadge: string;
    title: string;
    subtitle: string;
    getStarted: string;
    howItWorks: string;
  };
  // Stats
  stats: {
    expiryAlertWindows: string;
    oneTap: string;
    nearby: string;
  };
  // Problems
  problems: {
    title: string;
    problem: string;
    problemDesc: string;
    solution: string;
    paperInventory: string;
    paperInventoryDesc: string;
    noLink: string;
    noLinkDesc: string;
    shortages: string;
    shortagesDesc: string;
  };
  // How it works
  howItWorks: {
    title: string;
    eyebrow: string;
    description: string;
    step1: {
      title: string;
      desc: string;
      link: string;
    };
    step2: {
      title: string;
      desc: string;
      link: string;
    };
    step3: {
      title: string;
      desc: string;
      link: string;
    };
  };
  // Live network
  liveNetwork: {
    title: string;
    eyebrow: string;
    sampleData: string;
    signInToSee: string;
    medicine: string;
    route: string;
    quantity: string;
    batchStatus: string;
    status: string;
  };
  // CTA
  cta: {
    badge: string;
    title: string;
    description: string;
    register: string;
    builtFor: string;
    simpleSetup: string;
  };
  // About
  about: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    connectedPharmacies: string;
    expiryAlerts: string;
    exchangeRequests: string;
    pilotRegion: string;
    pilotRegionName: string;
    pilotRegionDesc: string;
    focus: string;
    focusValue: string;
    comparisonEyebrow: string;
    comparisonTitle: string;
    comparisonDesc: string;
    todayBadge: string;
    todayStatus: string;
    isolatedTitle: string;
    connectedBadge: string;
    connectedStatus: string;
    connectedTitle: string;
    outcomeIsolated: string;
    outcomeConnected: string;
    mvpEyebrow: string;
    mvpTitle: string;
    mvpDesc: string;
    ctaLabel: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
  };
  // Contact
  contact: {
    title: string;
    subtitle: string;
    email: string;
    emailValue: string;
    phone: string;
    phoneValue: string;
    location: string;
    locationValue: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    sending: string;
    sendButton: string;
    success: string;
  };
  // Auth
  auth: {
    signIn: string;
    registerPharmacy: string;
    pharmacistEmail: string;
    password: string;
    pharmacyName: string;
    pharmacistName: string;
    phone: string;
    location: string;
    mapCoordinates: string;
    useCurrentLocation: string;
    detectingLocation: string;
    latitude: string;
    longitude: string;
    registerBtn: string;
    signInBtn: string;
  };
  // Dashboard
  dashboard: {
    overview: string;
    inventory: string;
    alerts: string;
    exchange: string;
    notifications: string;
    medicinesTracked: string;
    expiring60Days: string;
    lowOrOutOfStock: string;
    openExchanges: string;
    expiryOutlook: string;
    needsAttention: string;
    viewAll: string;
    inventoryStatus: string;
    recentActivity: string;
    noActivity: string;
  };
  // Admin
  admin: {
    overview: string;
    pharmacies: string;
    inventory: string;
    systemOverview: string;
    viewStats: string;
    registeredPharmacies: string;
    inventoryAllPharmacies: string;
    readOnly: string;
    pharmacy: string;
    medicine: string;
    qty: string;
    expiry: string;
    minStock: string;
    status: string;
    medicineCatalog: string;
    readOnlyCatalog: string;
  };
  common: {
    loading: string;
    error: string;
    refresh: string;
    submit: string;
    cancel: string;
    save: string;
    delete: string;
    edit: string;
    view: string;
    active: string;
    deactivated: string;
    expired: string;
    lowStock: string;
    ok: string;
    warning: string;
    danger: string;
    success: string;
    info: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      howItWorks: "How It Works",
      liveNetwork: "Live Network",
      about: "About",
      contact: "Contact",
      signIn: "Sign In",
    },
    header: {
      openDashboard: "Open Dashboard",
      signOut: "Sign out",
    },
    hero: {
      mvpBadge: "MVP for village pharmacies in the Latakia countryside",
      title: "Zero Stockouts. Zero Medicine Waste. Powered by Nearby Pharmacies.",
      subtitle: "Sanad (سند) helps village pharmacies track their medicine stock, get warned before expiry, and request missing medicines from nearby pharmacies — replacing paper ledgers and closing the gap between pharmacies.",
      getStarted: "Get Started",
      howItWorks: "How It Works",
    },
    stats: {
      expiryAlertWindows: "Expiry alert windows",
      oneTap: "1 tap",
      nearby: "Nearby",
    },
    problems: {
      title: "The everyday problem",
      problem: "When a village pharmacy runs out of an essential medicine, patients travel to the next town — while a pharmacy nearby may hold the same medicine until it expires.",
      problemDesc: "Sanad connects nearby pharmacies so missing and surplus stock can find each other before it is too late.",
      solution: "Built for village pharmacies",
      paperInventory: "Paper-based inventory",
      paperInventoryDesc: "Ledgers and notebooks hide what is on the shelf and when it expires.",
      noLink: "No link between pharmacies",
      noLinkDesc: "A village pharmacy cannot see what its neighbour has in stock.",
      shortages: "Shortages and expired stock",
      shortagesDesc: "Essential medicines run out in one place while they expire unused in another.",
    },
    howItWorks: {
      title: "How Sanad Secures Community Stock",
      eyebrow: "Simple 3-step MVP",
      description: "Built for busy village counters: add a medicine, get alerted, request an exchange.",
      step1: {
        title: "Rapid Batch & Expiry Entry",
        desc: "Add a medicine with its quantity, batch and expiry date. Days left are calculated automatically, so nothing sits forgotten on the back shelf.",
        link: "Add medicine",
      },
      step2: {
        title: "Expiry & Low-Stock Alerts",
        desc: "Amber and red badges warn you 60 and 30 days before a batch expires, and when a medicine drops below your minimum quantity.",
        link: "Get alerted in time",
      },
      step3: {
        title: "Nearby Pharmacy Exchange Request",
        desc: "Missing a medicine? Send an exchange request to nearby pharmacies. Have surplus close to expiry? Offer it before it is wasted.",
        link: "Request or offer stock",
      },
    },
    liveNetwork: {
      title: "Recent Exchanges & Open Requests",
      eyebrow: "Latakia · sample data",
      sampleData: "Latakia Governorate, Syria",
      signInToSee: "Sign in to see your area",
      medicine: "Medicine & Strength",
      route: "Route / Requesting Pharmacy",
      quantity: "Quantity",
      batchStatus: "Batch Status",
      status: "Status",
    },
    cta: {
      badge: "For rural pharmacies",
      title: "Bring Your Pharmacy Onto Sanad",
      description: "Register your pharmacy, add your first medicines, and start receiving expiry alerts and exchange requests from pharmacies near you.",
      register: "Register Your Pharmacy",
      builtFor: "Built for village pharmacies",
      simpleSetup: "Simple setup",
    },
    about: {
      heroBadge: "Our Story & Mission",
      heroTitle: "Every Village Pharmacy, Connected in Care",
      heroSubtitle: "is a medicine inventory platform for rural pharmacies. Pharmacies in villages and remote areas often face sudden shortages of essential medicines, or pile up medicines that expire — because stock is managed on paper and pharmacies are not linked to each other.",
      connectedPharmacies: "Connected Pharmacies",
      expiryAlerts: "Expiry Alerts",
      exchangeRequests: "Exchange Requests",
      pilotRegion: "Pilot Region",
      pilotRegionName: "Latakia",
      pilotRegionDesc: "We start with the pharmacies of the Latakia countryside — for example Jableh, Qardaha, Al-Haffah, Slunfeh and Kessab — then grow to other regions of Syria.",
      focus: "Focus",
      focusValue: "Rural pharmacies",
      comparisonEyebrow: "The problem and the fix",
      comparisonTitle: "Isolated Pharmacies vs Connected Pharmacies",
      comparisonDesc: "How a village pharmacy works today compared to working with Sanad.",
      todayBadge: "Today",
      todayStatus: "Paper-based, disconnected",
      isolatedTitle: "The Isolated Pharmacy",
      connectedBadge: "With Sanad",
      connectedStatus: "Digital, connected",
      connectedTitle: "The Connected Pharmacy",
      outcomeIsolated: "Outcome: shortages and waste",
      outcomeConnected: "Outcome: fewer stockouts, less waste",
      mvpEyebrow: "MVP scope",
      mvpTitle: "A Simple Version That Solves a Daily Problem",
      mvpDesc: "Three actions — add a medicine, get an alert, request an exchange — small enough to build in 24 hours and clear enough to use every day.",
      ctaLabel: "Pharmacy onboarding",
      ctaTitle: "Do You Run a Village Pharmacy?",
      ctaDesc: "Register your pharmacy, add your first medicines, and start seeing expiry alerts and exchange requests from pharmacies near you.",
      ctaButton: "Register Your Pharmacy",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Have questions about Sanad? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
      email: "Email",
      emailValue: "support@sanad.health",
      phone: "Phone",
      phoneValue: "+963 9XX XXX XXX",
      location: "Location",
      locationValue: "Latakia, Syria",
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      subjectLabel: "Subject",
      messageLabel: "Message",
      namePlaceholder: "Your full name",
      emailPlaceholder: "you@example.com",
      subjectPlaceholder: "What is this about?",
      messagePlaceholder: "How can we help you?",
      sending: "Sending...",
      sendButton: "Send Message",
      success: "Message sent successfully! We'll get back to you soon.",
    },
    auth: {
      signIn: "Sign In",
      registerPharmacy: "Register Pharmacy",
      pharmacistEmail: "Pharmacist Email",
      password: "Password",
      pharmacyName: "Pharmacy Name",
      pharmacistName: "Pharmacist Name",
      phone: "Phone Number",
      location: "Pharmacist Location",
      mapCoordinates: "Map Coordinates",
      useCurrentLocation: "Use Current Location",
      detectingLocation: "Detecting location...",
      latitude: "Latitude",
      longitude: "Longitude",
      registerBtn: "Register Pharmacy",
      signInBtn: "Sign In to Workspace",
    },
    dashboard: {
      overview: "Overview",
      inventory: "Inventory",
      alerts: "Alerts",
      exchange: "Exchange",
      notifications: "Notifications",
      medicinesTracked: "Medicines tracked",
      expiring60Days: "Expiring in 60 days",
      lowOrOutOfStock: "Low or out of stock",
      openExchanges: "Open exchanges",
      expiryOutlook: "Expiry outlook",
      needsAttention: "Needs attention",
      viewAll: "View all",
      inventoryStatus: "Inventory status",
      recentActivity: "Recent exchange activity",
      noActivity: "No exchange activity yet — send a request or offer surplus stock.",
    },
    admin: {
      overview: "System overview",
      pharmacies: "Pharmacies",
      inventory: "Inventory",
      systemOverview: "System overview",
      viewStats: "View system-wide statistics and metrics",
      registeredPharmacies: "registered pharmacies",
      inventoryAllPharmacies: "Read-only view of every pharmacy's stock. Only pharmacy owners can change their inventory.",
      readOnly: "Read-only",
      pharmacy: "Pharmacy",
      medicine: "Medicine",
      qty: "Qty",
      expiry: "Expiry",
      minStock: "Min. stock",
      status: "Status",
      medicineCatalog: "Medicine catalog",
      readOnlyCatalog: "Read-only catalog. Pharmacy owners add new medicines themselves when recording inventory.",
    },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      refresh: "Refresh",
      submit: "Submit",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      active: "Active",
      deactivated: "Deactivated",
      expired: "Expired",
      lowStock: "Low stock",
      ok: "OK",
      warning: "Warning",
      danger: "Danger",
      success: "Success",
      info: "Info",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      howItWorks: "كيف يعمل",
      liveNetwork: "الشبكة الحية",
      about: "عن سند",
      contact: "اتصل بنا",
      signIn: "تسجيل الدخول",
    },
    header: {
      openDashboard: "فتح لوحة التحكم",
      signOut: "تسجيل الخروج",
    },
    hero: {
      mvpBadge: "نموذج أولي للصيدليات في ريف اللاذقية",
      title: "لا نفاد من المخزون. لا هدر للأدوية. مدعوم بالصيدليات القريبة.",
      subtitle: "سند يساعد الصيدليات الريفية على تتبع مخزونها، والحصول على تنبيهات قبل انتهاء الصلاحية، وطلب الأدوية الناقصة من الصيدليات القريبة — بدلاً من السجلات الورقية وإغلاق الفجوة بين الصيدليات.",
      getStarted: "ابدأ الآن",
      howItWorks: "كيف يعمل",
    },
    stats: {
      expiryAlertWindows: "نوافذ تنبيهات انتهاء الصلاحية",
      oneTap: "نقرة واحدة",
      nearby: "قريب",
    },
    problems: {
      title: "المشكلة اليومية",
      problem: "عندما تنفد صيدلية ريفية من دواء أساسي، يضطر المرضى للسفر إلى المدينة التالية — بينما قد تحتفظ صيدلية قريبة بنفس الدواء حتى تنتهي صلاحيته.",
      problemDesc: "سند يربط الصيدليات القريبة بحيث يمكن للمخزون الناقصة والفائدة العثرة إيجاد بعضهما البعض قبل فوات الأوان.",
      solution: "مبني للصيدليات الريفية",
      paperInventory: "المخزون الورقي",
      paperInventoryDesc: "السجلات ودفات الملاحظات تخفي ما هو على الرفوف ومتى تنتهي صلاحيته.",
      noLink: "لا رابط بين الصيدليات",
      noLinkDesc: "لا يمكن للصيدلية الريفية رؤية ما لدى جارتها من المخزون.",
      shortages: "النفاد وانتهاء الصلاحية",
      shortagesDesc: "تنفد الأدوية الأساسية في مكان بينما تنتهي غير مستخدمة في مكان آخر.",
    },
    howItWorks: {
      title: "كيف يحمي سند مخزون المجتمع",
      eyebrow: "نموذج أولي بثلاث خطوات بسيطة",
      description: "مبني لموظفي العدادات الريفية المشغولين: أضف دواء، احصل على تنبيهات، اطلب تبادل.",
      step1: {
        title: "إدخال سريع للدفعة وانتهاء الصلاحية",
        desc: "أضف دواء مع كميته ودفعه وتاريخ انتهاء الصلاحية. يتم حساب الأيام المتبقية تلقائياً، بحيث لا يُنسى أي شيء على الرف الخلفي.",
        link: "إضافة دواء",
      },
      step2: {
        title: "تنبيهات انتهاء الصلاحية ونقص المخزون",
        desc: "تنبهك الشارات الصفراء والحمراء قبل 60 و30 يوم من انتهاء الدفعة، وعندما ينخفض الدواء عن الحد الأدنى.",
        link: "احصل على التنبيه في الوقت المناسب",
      },
      step3: {
        title: "طلب تبادل من صيدلية قريبة",
        desc: "ينقصك دواء؟ أرسل طلب تبادل إلى الصيدليات القريبة. لديك فائض قريبة من انتهاء الصلاحية؟ اعرضها قبل أن تضيع.",
        link: "طلب أو عرض المخزون",
      },
    },
    liveNetwork: {
      title: "التبادلات الحديثة والطلبات المفتوحة",
      eyebrow: "اللاذقية · بيانات نموذجية",
      sampleData: "محافظة اللاذقية، سوريا",
      signInToSee: "سجل الدخول لرؤية منطقتك",
      medicine: "الدواء والقوة",
      route: "المسار / الصيدلية الطالبة",
      quantity: "الكمية",
      batchStatus: "حالة الدفعة",
      status: "الحالة",
    },
    cta: {
      badge: "للصيدليات الريف",
      title: "أدخل صيدليتك إلى سند",
      description: "سجل صيدليتك، أضف أدويتك الأولى، وابدأ في استلام تنبيهات انتهاء الصلاحية وطلبات التبادل من الصيدليات القريبة.",
      register: "تسجيل الصيدلية",
      builtFor: "مبني للصيدليات الريفية",
      simpleSetup: "إعداد بسيط",
    },
    about: {
      heroBadge: "قصتنا ومهمتنا",
      heroTitle: "كل صيدلية ريفية، متصلة في الرعاية",
      heroSubtitle: "سند هو منصة مخزون أدوية للصيدليات الريفية. الصيدليات في القرى والمناطق النائية تواجه غالباً نقصاً مفاجئاً في الأدوية الأساسية، أو تكوم أدوية تنتهي صلاحيتها — لأن المخزون يُدار على الورق والصيدليات غير مترابطة مع بعضها.",
      connectedPharmacies: "الصيدليات المتصلة",
      expiryAlerts: "تنبيهات انتهاء الصلاحية",
      exchangeRequests: "طلبات التبادل",
      pilotRegion: "منطقة تجريبية",
      pilotRegionName: "اللاذقية",
      pilotRegionDesc: "نبدأ بصيدليات ريف اللاذقية — على سبيل المثال جبلة، قرداحة، الحفة، صلنفة وكسب — ثم ننمو إلى مناطق أخرى من سوريا.",
      focus: "التركيز",
      focusValue: "الصيدليات الريفية",
      comparisonEyebrow: "المشكلة والحل",
      comparisonTitle: "الصيدليات المعزولة مقابل المتصلة",
      comparisonDesc: "كيف تعمل صيدلية ريفية اليوم مقارنة بالعمل مع سند.",
      todayBadge: "اليوم",
      todayStatus: "قائم على الورق، غير متصل",
      isolatedTitle: "الصيدلية المعزولة",
      connectedBadge: "مع سند",
      connectedStatus: "رقمي، متصل",
      connectedTitle: "الصيدلية المتصلة",
      outcomeIsolated: "النتيجة: نفاد وهدر",
      outcomeConnected: "النتيجة: نقص أقل، هدر أقل",
      mvpEyebrow: "نطاق النموذج الأولي",
      mvpTitle: "نسخة بسيطة تحل مشكلة يومية",
      mvpDesc: "ثلاث إجراءات — أضف دواء، احصل على تنبيه، اطلب تبادل — بسيطة بما يكفي للبناء في 24 ساعة وواضحة بما يكفي للاستخدام اليومي.",
      ctaLabel: "تسجيل الصيدلية",
      ctaTitle: "هل تدير صيدلية ريفية؟",
      ctaDesc: "سجل صيدليتك، أضف أدويتك الأولى، وابدأ في استلام تنبيهات انتهاء الصلاحية وطلبات التبادل من الصيدليات القريبة.",
      ctaButton: "تسجيل الصيدلية",
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "لديك أسئلة عن سند؟ نود سماع رأيك. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن.",
      email: "البريد الإلكتروني",
      emailValue: "support@sanad.health",
      phone: "الهاتف",
      phoneValue: "+963 9XX XXX XXX",
      location: "الموقع",
      locationValue: "اللاذقية، سوريا",
      nameLabel: "اسمك",
      emailLabel: "البريد الإلكتروني",
      subjectLabel: "الموضوع",
      messageLabel: "الرسالة",
      namePlaceholder: "اسمك الكامل",
      emailPlaceholder: "you@example.com",
      subjectPlaceholder: "ما هذا عن؟",
      messagePlaceholder: "كيف يمكننا مساعدتك؟",
      sending: "جاري الإرسال...",
      sendButton: "إرسال الرسالة",
      success: "تم إرسال الرسالة بنجاح! سنعود إليك قريباً.",
    },
    auth: {
      signIn: "تسجيل الدخول",
      registerPharmacy: "تسجيل الصيدلية",
      pharmacistEmail: "بريد الصيدلي",
      password: "كلمة المرور",
      pharmacyName: "اسم الصيدلية",
      pharmacistName: "اسم الصيدلي",
      phone: "رقم الهاتف",
      location: "موقع الصيدلي",
      mapCoordinates: "إحداثيات الخريطة",
      useCurrentLocation: "استخدام الموقع الحالي",
      detectingLocation: "جاري تحديد الموقع...",
      latitude: "خط العرض",
      longitude: "خط الطول",
      registerBtn: "تسجيل الصيدلية",
      signInBtn: "تسجيل الدخول إلى مساحة العمل",
    },
    dashboard: {
      overview: "نظرة عامة",
      inventory: "المخزون",
      alerts: "التنبيهات",
      exchange: "التبادل",
      notifications: "الإشعارات",
      medicinesTracked: "الأدوية المتبعة",
      expiring60Days: "تنتهي في 60 يوم",
      lowOrOutOfStock: "نقص أو نفاد",
      openExchanges: "التبادلات المفتوحة",
      expiryOutlook: "توقعات انتهاء الصلاحية",
      needsAttention: "يحتاج انتباه",
      viewAll: "عرض الكل",
      inventoryStatus: "حالة المخزون",
      recentActivity: "نشاط التبادل الحديث",
      noActivity: "لا يوجد نشاط تبادل بعد — أرسل طلبًا أو عرض مخزون فائض.",
    },
    admin: {
      overview: "نظرة عامة على النظام",
      pharmacies: "الصيدليات",
      inventory: "المخزون",
      systemOverview: "نظرة عامة على النظام",
      viewStats: "عرض الإحصائيات والمقاييس على مستوى النظام",
      registeredPharmacies: "صيدليات مسجلة",
      inventoryAllPharmacies: "عرض للقراءة فقط لمخزون جميع الصيدليات. يمكن فقط لمالكي الصيدليات تغيير مخزونهم.",
      readOnly: "للقراءة فقط",
      pharmacy: "الصيدلية",
      medicine: "الدواء",
      qty: "الكمية",
      expiry: "تاريخ الانتهاء",
      minStock: "الحد الأدنى",
      status: "الحالة",
      medicineCatalog: "كتالوج الأدوية",
      readOnlyCatalog: "كتالوج للقراءة فقط. يضيف أصحاب الصيدليات الأدوية الجديدة بأنفسهم عند تسجيل المخزون.",
    },
    common: {
      loading: "جاري التحميل...",
      error: "حدث خطأ",
      refresh: "تحديث",
      submit: "إرسال",
      cancel: "إلغاء",
      save: "حفظ",
      delete: "حذف",
      edit: "تعديل",
      view: "عرض",
      active: "نشط",
      deactivated: "غير نشط",
      expired: "منتهي",
      lowStock: "نقص",
      ok: "موافق",
      warning: "تحذير",
      danger: "خطر",
      success: "نجاح",
      info: "معلومات",
    },
  },
};
