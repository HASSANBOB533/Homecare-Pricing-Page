import { APARTMENTS, KITCHEN_DEEP_CLEAN, MINIMUM_SQM, PER_SQM, SERVICE_AREAS, UPHOLSTERY_MINIMUM, minimumFor, money, LINEN_DEPOSIT, LATE_EXTRA } from './pricing';

const gardenFrom = money(APARTMENTS[0].garden[0]);
const gardenTo = money(APARTMENTS[APARTMENTS.length - 1].garden[1]);

export const translations = {
  en: {
    // Header
    nav: {
      services: "Services",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      bookNow: "Book a visit"
    },
    
    // Hero
    hero: {
      headline: "Work out your cleaning price",
      subheadline: "For service apartments, deep cleaning, and move-in and move-out cleaning, in New Cairo and on the North Coast.",
      bookNow: "Book a visit",
      getFreeQuote: "Get the price",
      facts: ["10+ years of experience", "1,000+ clients", "Every day, 9 AM to 6 PM"],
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
    
    // How It Works
    howItWorks: {
      title: "How it works",
      step1: {
        title: "Choose the service",
        description: "And the size."
      },
      step2: {
        title: "See the price",
        description: "It appears straight away."
      },
      step3: {
        title: "Pick a day",
        description: "On WhatsApp, at a time that suits you."
      },
      step4: {
        title: "Pay your way",
        description: "Cash, card or bank transfer."
      },
      step5: {
        title: "We clean",
        description: "We bring all the equipment and products."
      },
      step6: {
        title: "You check",
        description: "If something is not right, we clean it again for free."
      }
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
    
    // Why Choose Us
    whyChooseUs: {
      title: "Who we are",
      text: "BOB Home Care is part of the Best of Bedz hospitality family. We prepare apartments for Airbnb and Booking.com guests every day. We work in New Cairo and on the North Coast, at the same prices.",
      experience: {
        title: "10+ years of experience",
        description: "More than 1,000 clients."
      },
      trained: {
        title: "A trained team",
        description: "The same standards on every visit."
      },
      ecoFriendly: {
        title: "Safe products",
        description: "Safe for children and pets."
      },
      guarantee: {
        title: "Free second clean",
        description: "If something is not right, we clean it again for free."
      },
      checklists: {
        title: "A written checklist",
        description: "70 to 150 tasks, depending on the home."
      },
      equipment: {
        title: "All equipment included",
        description: "We bring everything."
      }
    },
    
    // What we do
    what: {
      title: "What we do",
      apartments: "We clean between guests, make the beds, change the linen and towels, and send you photos after every visit.",
      deep: "Behind the furniture, inside the cupboards, limescale removed. Steam is included.",
      move: "After building work, before you move in, and to open or close a summer home.",
      also: "We also do linen rental, and sofa, chair and mattress cleaning."
    },

    // Our work
    work: {
      title: "Our work",
      before: "Before",
      after: "After",
      kitchen: "A kitchen after a busy day",
      living: "A living room",
      chalet: "A chalet after building work",
      bedroom: "A bedroom"
    },

    // Testimonials
    testimonials: {
      title: "What people say about us",
      testimonial1: {
        name: "Ahmed M.",
        role: "Property Manager, New Cairo",
        text: "BOB Home Care has been managing cleaning for my 12 properties for 3 years. Their consistency and attention to detail is unmatched. Highly recommended!"
      },
      testimonial2: {
        name: "Mona S.",
        role: "Homeowner, Maadi",
        text: "I was amazed at the transformation! My apartment looks brand new. The team was professional, courteous, and incredibly thorough."
      },
      testimonial3: {
        name: "Khaled & Laila H.",
        role: "Villa Owners, Sheikh Zayed",
        text: "We use BOB for our villa's deep cleaning quarterly. The steam cleaning and eco-friendly products give us peace of mind with our children."
      },
      testimonial4: {
        name: "Omar F.",
        role: "Airbnb Host, Heliopolis",
        text: "As an Airbnb host, turnover speed is critical. BOB's service apartment cleaning is fast, thorough, and always on schedule. My guests love the pristine condition!"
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
      northCoastList: "Marina, New Alamein, Marassi, Sidi Abdel Rahman, Hacienda, Telal, Fouka Bay, Almaza Bay, Mountain View"
    },
    
    // FAQ
    faq: {
      title: "Questions people ask",
      q1: {
        question: "Do I need to provide cleaning supplies or equipment?",
        answer: "No. We bring all the equipment and cleaning products."
      },
      q2: {
        question: "Are your products safe for children and pets?",
        answer: "Yes. We use products that are safe for children and pets."
      },
      q3: {
        question: "Do I need to be home during the cleaning?",
        answer: "No. Many clients give us access and get on with their day."
      },
      q4: {
        question: "What if I'm not satisfied with the cleaning?",
        answer: "Tell us, and we clean what you did not like again, for free."
      },
      q5: {
        question: "How far in advance do I need to book?",
        answer: "Two or three days is best. We can also come the same day if a team is free, for 25% extra."
      }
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
      blog: "Blog",
      questions: "Questions",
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
      contact: "تواصل معنا",
      bookNow: "احجز الآن"
    },
    
    // Hero
    hero: {
      headline: "احسب سعر التنظيف",
      subheadline: "للشقق الفندقية، والتنظيف العميق، والتنظيف قبل السكن وبعد التشطيب، في القاهرة الجديدة والساحل الشمالي.",
      bookNow: "احجز الآن",
      getFreeQuote: "اعرف السعر",
      facts: ["خبرة أكثر من 10 سنوات", "أكثر من 1,000 عميل", "كل يوم من 9 صباحاً إلى 6 مساءً"],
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
    
    // How It Works
    howItWorks: {
      title: "كيف نعمل",
      step1: {
        title: "اختر الخدمة",
        description: "والمساحة."
      },
      step2: {
        title: "اعرف السعر",
        description: "يظهر لك فوراً."
      },
      step3: {
        title: "اختر اليوم",
        description: "على واتساب، في الوقت الذي يناسبك."
      },
      step4: {
        title: "ادفع كما تحب",
        description: "نقداً أو بالبطاقة أو بتحويل بنكي."
      },
      step5: {
        title: "نحن ننظف",
        description: "ونحضر كل المعدات والمواد معنا."
      },
      step6: {
        title: "راجع بنفسك",
        description: "إذا لم يعجبك شيء نعيد تنظيفه مجاناً."
      }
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
    
    // Why Choose Us
    whyChooseUs: {
      title: "من نحن",
      text: "BOB Home Care جزء من عائلة Best of Bedz للضيافة. نجهز الشقق لضيوف Airbnb وBooking.com كل يوم. نعمل في القاهرة الجديدة والساحل الشمالي بنفس الأسعار.",
      experience: {
        title: "خبرة أكثر من 10 سنوات",
        description: "أكثر من 1,000 عميل."
      },
      trained: {
        title: "فريق مدرّب",
        description: "نفس المستوى في كل زيارة."
      },
      ecoFriendly: {
        title: "منتجات آمنة",
        description: "آمنة للأطفال والحيوانات الأليفة."
      },
      guarantee: {
        title: "إعادة تنظيف مجانية",
        description: "إذا لم يعجبك شيء نعيد تنظيفه مجاناً."
      },
      checklists: {
        title: "قائمة مهام مكتوبة",
        description: "من 70 إلى 150 مهمة حسب البيت."
      },
      equipment: {
        title: "كل المعدات ضمن السعر",
        description: "نحضر كل شيء معنا."
      }
    },
    
    // What we do
    what: {
      title: "ماذا نقدم",
      apartments: "ننظف بين الضيوف، ونرتب الأسرّة، ونغير المفروشات والفوط، ونرسل لك صوراً بعد كل زيارة.",
      deep: "خلف الأثاث، وداخل الدواليب، وإزالة الترسبات. البخار ضمن السعر.",
      move: "بعد التشطيب، وقبل السكن، ولفتح شاليه الصيف أو إغلاقه.",
      also: "ونقدم أيضاً تأجير المفروشات والفوط، وتنظيف الكنب والكراسي والمراتب."
    },

    // Our work
    work: {
      title: "من أعمالنا",
      before: "قبل",
      after: "بعد",
      kitchen: "مطبخ بعد الاستخدام",
      living: "غرفة معيشة",
      chalet: "شاليه بعد التشطيب",
      bedroom: "غرفة نوم"
    },

    // Testimonials
    testimonials: {
      title: "ماذا يقول الناس عنا",
      testimonial1: {
        name: "أحمد م.",
        role: "مدير عقارات، القاهرة الجديدة",
        text: "فريق BOB Home Care يدير التنظيف لـ 12 عقاراً لدي منذ 3 سنوات. اتساقهم واهتمامهم بالتفاصيل لا مثيل له. أوصي بهم بشدة!"
      },
      testimonial2: {
        name: "منى س.",
        role: "صاحبة منزل، المعادي",
        text: "لقد اندهشت من التحول! شقتي تبدو كأنها جديدة. كان الفريق محترفًا ومهذبًا ودقيقًا بشكل لا يصدق."
      },
      testimonial3: {
        name: "خالد وليلى ح.",
        role: "أصحاب فيلا، الشيخ زايد",
        text: "نستخدم BOB للتنظيف العميق لفيلتنا كل ربع سنة. التنظيف بالبخار والمنتجات الصديقة للبيئة تمنحنا راحة البال مع أطفالنا."
      },
      testimonial4: {
        name: "عمر ف.",
        role: "مضيف Airbnb، مصر الجديدة",
        text: "كمضيف على Airbnb، سرعة التجهيز بين الضيوف مهمة جداً. تنظيف الشقق من BOB سريع وشامل ودائماً في الموعد. ضيوفي يحبون نظافة المكان!"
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
      northCoastList: "مارينا، العلمين الجديدة، مراسي، سيدي عبد الرحمن، هاسيندا، تلال، فوكا باي، ألماظة باي، ماونتن فيو"
    },
    
    // FAQ
    faq: {
      title: "الأسئلة الشائعة",
      q1: {
        question: "هل أحتاج إلى توفير مواد أو معدات التنظيف؟",
        answer: "لا. نحضر معنا كل المعدات ومواد التنظيف."
      },
      q2: {
        question: "هل منتجاتكم آمنة للأطفال والحيوانات الأليفة؟",
        answer: "نعم. نستخدم منتجات آمنة للأطفال والحيوانات الأليفة."
      },
      q3: {
        question: "هل يجب أن أكون في البيت أثناء التنظيف؟",
        answer: "لا. كثير من العملاء يفتحون لنا الباب ثم يكملون يومهم."
      },
      q4: {
        question: "ماذا لو لم أكن راضيًا عن التنظيف؟",
        answer: "أخبرنا، ونعيد تنظيف ما لم يعجبك مجاناً."
      },
      q5: {
        question: "قبل كم يوم أحجز؟",
        answer: "يومان أو ثلاثة أيام أفضل. ويمكن أن نأتي في نفس اليوم إذا كان هناك فريق متاح، بزيادة 25%."
      }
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
      blog: "المدونة",
      questions: "أسئلة شائعة",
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
