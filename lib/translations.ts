import { APARTMENTS, KITCHEN_DEEP_CLEAN, MINIMUM_SQM, PER_SQM, SERVICE_AREAS, UPHOLSTERY_MINIMUM, minimumFor, money, LINEN_DEPOSIT, LATE_EXTRA } from './pricing';

const gardenFrom = money(APARTMENTS[0].garden[0]);
const gardenTo = money(APARTMENTS[APARTMENTS.length - 1].garden[1]);

export const translations = {
  en: {
    // Header
    nav: {
      services: "Services",
      pricing: "Pricing",
      about: "Who we are",
      work: "Our work",
      reviews: "Reviews",
      clean: "How we clean",
      questions: "Questions",
      shop: "Our shop",
      login: "Log in",
      loginShort: "Log in",
      contact: "Contact",
      bookNow: "Book a visit"
    },
    
    // Hero
    hero: {
      headline: "Work out your cleaning price",
      subheadline: "For service apartments, deep cleaning, moving in and moving out, in New Cairo and on the North Coast.",
      bookNow: "Book a visit",
      newHere: "New to us?",
      whatsappUs: "WhatsApp Us"
    },
    
    // Services
    services: {
      title: "Price list",
      downloadCatalog: "Download our service catalog",
      serviceApartments: {
        title: "Service apartments",
        subtitle: "Between guests, for Airbnb, Booking.com and holiday homes",
        bedrooms: "Bedrooms",
        basePrice: "Cleaning",
        laundry: "Linen laundry",
        garden: "Garden or terrace",
        gardenPrice: `${gardenFrom} to ${gardenTo} EGP, by apartment and garden size`,
        hospitalityItems: "Guest supplies such as soap, shampoo and coffee",
        priceOnRequest: "price on request",
        upholsteryAddons: "Upholstery Add-ons",
        studio: "Studio/1BR"
      },
      linenRental: {
        title: "Linen rental",
        subtitle: "Clean hotel linen for every guest, without buying your own",
        perChange: "Each change",
        perMonth: "Or per month",
        onTop: "This price is added to the laundry price.",
        onRequest: "On request",
        includes: "Sheets, duvet covers, pillowcases, towels and bath mats. Normal wear, stains and tears are covered.",
        notIncluded: "Pillows, duvets and mattress toppers are not included.",
        depositTitle: `Refundable deposit: ${money(LINEN_DEPOSIT)} EGP`,
        deposit: "Paid once for each contract year. We only deduct lost pieces and damage beyond normal use, at cost, and return the rest at the end."
      },
      deepCleaning: {
        title: "Deep cleaning",
        subtitle: "For a place that needs more than a normal clean",
        pricePerSqm: `${PER_SQM.deepCleaning} EGP per square meter`,
        minimum: `(Minimum ${money(minimumFor('deepCleaning'))} EGP / ${MINIMUM_SQM} m²)`,
        includesSteam: "Steam cleaning is included",
        kitchenAddon: "Kitchen deep clean, with heavy grease removal",
        kitchenPrice: `+${money(KITCHEN_DEEP_CLEAN)} EGP`,
        upholsteryAddons: "Upholstery Add-ons"
      },
      moveInOut: {
        title: "Move-in and move-out",
        subtitle: "After building work, before you move in, and to open or close a summer home",
        normal: "Painting, small repairs, light dust",
        normalPrice: `${PER_SQM.moveInOut} EGP/m²`,
        normalMin: `(Minimum ${money(minimumFor('moveInOut'))} EGP / ${MINIMUM_SQM} m²)`,
        heavy: "Full renovation or new building",
        heavyPrice: `${PER_SQM.moveInOutHeavy} EGP/m²`,
        heavyMin: `(Minimum ${money(minimumFor('moveInOutHeavy'))} EGP / ${MINIMUM_SQM} m²)`,
        noAddons: "No add-ons available"
      },
      upholstery: {
        title: "Sofas, chairs and mattresses",
        subtitle: "Deep cleaning of fabric, and we come to you",
        minimum: `Minimum order: ${money(UPHOLSTERY_MINIMUM)} EGP`,
        noAddons: "No add-ons available",
        armchair: "Armchair or salon chair",
        singleSeat: "Single sofa chair",
        twoSeater: "Sofa, 2 seats",
        threeSeater: "Sofa, 3 seats",
        fourSeater: "Sofa, 4 seats",
        lShape: "L-shape sofa",
        sectional: "Sectional sofa",
        smallMattress: "Small mattress",
        largeMattress: "Large mattress",
        chairs: "Chairs",
        sofas: "Sofas",
        mattresses: "Mattresses"
      }
    },
    
    // Pricing Calculator
    calculator: {
      title: "Your price",
      selectService: "Service",
      propertySize: "Apartment size",
      bedrooms: "bedrooms",
      squareMeters: "square meters",
      addOns: "Extras",
      laundry: "Linen laundry",
      linenRental: "Linen rental",
      gardenSize: "Garden or terrace, in m²",
      kitchenDeep: "Kitchen deep clean, with heavy grease removal",
      kitchenToolsOven: "Kitchen Tools/Oven Deep Clean",
      upholsteryItems: "Sofas, chairs and mattresses: how many?",
      selectItems: "Select items to clean",
      estimatedPrice: "Estimated price",
      minimumApplies: "This is the smallest order.",
      confirm: "We confirm the final price on WhatsApp before we come.",
      hello: "Hello, I would like a price for",
      withLaundry: "with linen laundry",
      withLinen: "with linen laundry and linen rental",
      getQuote: "Send on WhatsApp",
      enterSizeInSqm: "Size in m²",
      enterPropertySize: "Enter property size"
    },
    
    // Special Offers
    offers: {
      title: "Offers and extra charges",
      propertyManager: {
        title: "Property managers",
        description: "5% off for 5 to 10 properties, 10% off for 11 or more."
      },
      referral: {
        title: "Bring a friend",
        description: "You and your friend each get 10% off the next service, up to 500 EGP each."
      },
      emergency: {
        title: "Same day",
        description: "If a team is free, for 25% extra."
      },
      late: {
        title: "After 6 PM",
        description: `We can stay later by agreement, for ${LATE_EXTRA}% extra.`
      }
    },
    
    // Service Areas
    serviceAreas: {
      title: "Where we work",
      cairo: "New Cairo",
      cairoList: SERVICE_AREAS[0].en,
      northCoast: "North Coast",
      northCoastBadge: "New",
      samePrices: "Prices are the same in both areas.",
    },
    
    // Booking Form
    booking: {
      title: "Book Your Service",
      name: "Name",
      phone: "Phone Number",
      email: "Email Address",
      serviceType: "Service Type",
      propertySize: "Property Size",
      area: "Area",
      preferredDate: "Preferred Date",
      notes: "Additional Notes",
      submit: "Send Booking Request",
      selectService: "Select a service",
      selectArea: "Select your area"
    },
    
    // Footer
    footer: {
      contact: "Contact",
      phone: "Phone",
      email: "Email",
      location: "Business Plus Complex, New Cairo",
      hours: `Every day, 9 AM to 6 PM`,
      tagline: "Where quality meets hospitality.",
      ready: "Have an apartment to get ready?",
      readyText: "Send us a WhatsApp and we reply with the price and the time.",
      website: "Website",
      home: "Home page",
      privacy: "Privacy",
      payment: "Payment: cash, card, bank transfer",
      followUs: "Follow Us",
      paymentMethods: "Payment Methods",
      copyright: "© 2026 Best of Bedz Home Care"
    },
    
    // Common
    common: {
      egp: "EGP",
      starting: "Starting from",
      from: "from",
      learnMore: "Learn More",
      contactUs: "Contact Us",
      backToTop: "Back to Top"
    }
  },
  
  ar: {
    // Header
    nav: {
      services: "الخدمات",
      pricing: "الأسعار",
      about: "من نحن",
      work: "أعمالنا",
      reviews: "آراء العملاء",
      clean: "كيف ننظف",
      questions: "أسئلة شائعة",
      shop: "متجرنا",
      login: "تسجيل الدخول",
      loginShort: "حسابي",
      contact: "تواصل معنا",
      bookNow: "احجز الآن"
    },
    
    // Hero
    hero: {
      headline: "احسب سعر التنظيف",
      subheadline: "للشقق الفندقية، والتنظيف العميق، والتنظيف قبل السكن وبعد التشطيب، في القاهرة الجديدة والساحل الشمالي.",
      bookNow: "احجز الآن",
      newHere: "أول مرة معنا؟",
      whatsappUs: "تواصل عبر واتساب"
    },
    
    // Services
    services: {
      title: "قائمة الأسعار",
      downloadCatalog: "حمّل كتالوج الخدمات والأسعار",
      serviceApartments: {
        title: "الشقق الفندقية",
        subtitle: "بين الضيوف، لشقق Airbnb وBooking.com وبيوت الإجازات",
        bedrooms: "غرف النوم",
        basePrice: "التنظيف",
        laundry: "غسيل المفروشات",
        garden: "الحديقة أو التراس",
        gardenPrice: `من ${gardenFrom} إلى ${gardenTo} جنيه حسب مساحة الشقة والحديقة`,
        hospitalityItems: "مستلزمات الضيوف مثل الصابون والشامبو والقهوة",
        priceOnRequest: "السعر عند الطلب",
        upholsteryAddons: "إضافة تنظيف الكنب والمراتب",
        studio: "استوديو/غرفة واحدة"
      },
      linenRental: {
        title: "تأجير المفروشات والفوط",
        subtitle: "مفروشات فندقية نظيفة لكل ضيف بدون أن تشتريها",
        perChange: "كل تغيير",
        perMonth: "أو في الشهر",
        onTop: "هذا السعر يضاف إلى سعر الغسيل.",
        onRequest: "عند الطلب",
        includes: "ملايات وأغطية ألحفة وأكياس مخدات وفوط ودواسات حمام. السعر يغطي الاستهلاك العادي والبقع والتمزق.",
        notIncluded: "لا تشمل المخدات والألحفة ومراتب التوبر.",
        depositTitle: `تأمين مسترد: ${money(LINEN_DEPOSIT)} جنيه`,
        deposit: "يُدفع مرة واحدة لكل سنة تعاقد. نخصم منه فقط القطع المفقودة والتلف غير العادي بسعر التكلفة، ونرد الباقي في النهاية."
      },
      deepCleaning: {
        title: "التنظيف العميق",
        subtitle: "لمكان يحتاج أكثر من التنظيف العادي",
        pricePerSqm: `${PER_SQM.deepCleaning} جنيه للمتر المربع`,
        minimum: `(الحد الأدنى ${money(minimumFor('deepCleaning'))} جنيه / ${MINIMUM_SQM} م²)`,
        includesSteam: "التنظيف بالبخار ضمن السعر",
        kitchenAddon: "تنظيف عميق للمطبخ (إزالة الدهون الثقيلة)",
        kitchenPrice: `+${money(KITCHEN_DEEP_CLEAN)} جنيه`,
        upholsteryAddons: "إضافة تنظيف الكنب والمراتب"
      },
      moveInOut: {
        title: "قبل السكن وبعد التشطيب",
        subtitle: "بعد أي تشطيب، أو قبل أن تسكن، أو لفتح بيت المصيف وإغلاقه",
        normal: "دهان وإصلاحات بسيطة وغبار خفيف",
        normalPrice: `${PER_SQM.moveInOut} جنيه/م²`,
        normalMin: `(الحد الأدنى ${money(minimumFor('moveInOut'))} جنيه / ${MINIMUM_SQM} م²)`,
        heavy: "تجديد كامل أو مبنى جديد",
        heavyPrice: `${PER_SQM.moveInOutHeavy} جنيه/م²`,
        heavyMin: `(الحد الأدنى ${money(minimumFor('moveInOutHeavy'))} جنيه / ${MINIMUM_SQM} م²)`,
        noAddons: "لا توجد إضافات متاحة"
      },
      upholstery: {
        title: "الكنب والكراسي والمراتب",
        subtitle: "تنظيف عميق للأقمشة، ونأتي إليك",
        minimum: `الحد الأدنى للطلب: ${money(UPHOLSTERY_MINIMUM)} جنيه`,
        noAddons: "لا توجد إضافات متاحة",
        armchair: "كرسي بذراعين أو كرسي صالون",
        singleSeat: "كرسي كنبة فردي",
        twoSeater: "كنبة مقعدين",
        threeSeater: "كنبة 3 مقاعد",
        fourSeater: "كنبة 4 مقاعد",
        lShape: "كنبة على شكل حرف L",
        sectional: "ركنة كبيرة متعددة القطع",
        smallMattress: "مرتبة صغيرة",
        largeMattress: "مرتبة كبيرة",
        chairs: "كراسي",
        sofas: "كنب",
        mattresses: "مراتب"
      }
    },
    
    // Pricing Calculator
    calculator: {
      title: "سعرك",
      selectService: "الخدمة",
      propertySize: "حجم الشقة",
      bedrooms: "غرف النوم",
      squareMeters: "بالمتر المربع",
      addOns: "الإضافات",
      laundry: "غسيل المفروشات",
      linenRental: "تأجير المفروشات والفوط",
      gardenSize: "مساحة الحديقة أو التراس بالمتر",
      kitchenDeep: "تنظيف عميق للمطبخ وإزالة الدهون الصعبة",
      kitchenToolsOven: "تنظيف عميق لأدوات المطبخ والفرن",
      upholsteryItems: "الكنب والكراسي والمراتب: كم قطعة؟",
      selectItems: "اختر القطع للتنظيف",
      estimatedPrice: "السعر التقديري",
      minimumApplies: "هذا هو الحد الأدنى للطلب.",
      confirm: "نؤكد لك السعر النهائي على واتساب قبل أن نأتي.",
      hello: "مرحباً، أريد سعر",
      withLaundry: "مع غسيل المفروشات",
      withLinen: "مع غسيل المفروشات وتأجيرها",
      getQuote: "أرسل على واتساب",
      enterSizeInSqm: "المساحة بالمتر المربع",
      enterPropertySize: "أدخل حجم العقار"
    },
    
    // Special Offers
    offers: {
      title: "العروض والرسوم الإضافية",
      propertyManager: {
        title: "مديرو العقارات",
        description: "خصم 5% من 5 إلى 10 وحدات، و10% من 11 وحدة فأكثر."
      },
      referral: {
        title: "رشّحنا لصديق",
        description: "خصم 10% لك و10% لصديقك على الخدمة التالية، بحد أقصى 500 جنيه لكل شخص."
      },
      emergency: {
        title: "في نفس اليوم",
        description: "إذا كان هناك فريق متاح، بزيادة 25%."
      },
      late: {
        title: "بعد الساعة 6 مساءً",
        description: `يمكن أن نستمر بعد السادسة بالاتفاق، بزيادة ${LATE_EXTRA}%.`
      }
    },
    
    // Service Areas
    serviceAreas: {
      title: "أين نعمل",
      cairo: "القاهرة الجديدة",
      cairoList: SERVICE_AREAS[0].ar,
      northCoast: "الساحل الشمالي",
      northCoastBadge: "جديد",
      samePrices: "الأسعار واحدة في المنطقتين.",
    },
    
    // Booking Form
    booking: {
      title: "احجز خدمتك",
      name: "الاسم",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      serviceType: "نوع الخدمة",
      propertySize: "حجم العقار",
      area: "المنطقة",
      preferredDate: "التاريخ المفضل",
      notes: "ملاحظات إضافية",
      submit: "إرسال طلب الحجز",
      selectService: "اختر الخدمة",
      selectArea: "اختر منطقتك"
    },
    
    // Footer
    footer: {
      contact: "تواصل معنا",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      location: "مجمع بيزنس بلس، القاهرة الجديدة",
      hours: `كل يوم من 9 صباحاً إلى 6 مساءً`,
      tagline: "حيث تلتقي الجودة بالضيافة.",
      ready: "عندك شقة تريد تجهيزها؟",
      readyText: "اكتب لنا على واتساب ونرد عليك بالسعر والموعد.",
      website: "الموقع",
      home: "الصفحة الرئيسية",
      privacy: "الخصوصية",
      payment: "الدفع: نقداً، بطاقة، تحويل بنكي",
      followUs: "تابعنا",
      paymentMethods: "طرق الدفع",
      copyright: "© 2026 Best of Bedz Home Care"
    },
    
    // Common
    common: {
      egp: "جنيه",
      starting: "يبدأ من",
      from: "من",
      learnMore: "اعرف المزيد",
      contactUs: "تواصل معنا",
      backToTop: "العودة للأعلى"
    }
  }
};

export type Language = 'en' | 'ar';
export type TranslationKey = keyof typeof translations.en;
