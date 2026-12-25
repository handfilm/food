// =========================================================================
// HANDS & HEAD FOOD — CENTRALIZED KITCHEN CONFIGURATION
// Edit items, prices, batch stock, active regional drop, WhatsApp/bKash
// numbers, delivery fees, image URLs, and EN / BN copy in one place.
// =========================================================================

window.KITCHEN_DATA = {
  store: {
    brandEn: 'HANDS & HEAD',
    brandSubEn: 'FOOD',
    brandBn: 'HANDS & HEAD',
    brandSubBn: 'ফুড',
    // TODO: Replace with live WhatsApp business number (country code + digits, no +)
    whatsappNumber: '8801700000000',
    // TODO: Replace with live bKash / Nagad number
    bkashNumber: '01700-000000',
    nagadNumber: '01700-000000',
    paymentLabelEn: 'bKash / Nagad Personal',
    paymentLabelBn: 'বিকাশ / নগদ পার্সোনাল',
    jarReturnDiscount: 25,
    activeDropId: 'RD-01', // Highlighted featured drop in the Regional Drops Spotlight
    staffSopPin: '2026', // Configurable 4-digit PIN unlocking internal Staff SOP tables
    deliveryHoursEn: 'Daily Batches · 12:30 PM – 9:30 PM · Mirpur, Dhaka',
    deliveryHoursBn: 'দৈনিক ব্যাচ · দুপুর ১২:৩০ – রাত ৯:৩০ · মিরপুর, ঢাকা',
    googleReviewUrl: '#order', // TODO: Replace with Google Maps / Google Business Review URL
    legalNoteEn: 'Small-batch home kitchen operating in Mirpur, Dhaka. Direct pre-order slots confirmed upon advance payment or WhatsApp verification.',
    legalNoteBn: 'মিরপুর, ঢাকায় পরিচালিত ক্ষুদ্র-ব্যাচ হোম কিচেন। অগ্রিম পেমেন্ট বা WhatsApp ভেরিফিকেশনের পর স্লট নিশ্চিত করা হয়।'
  },

  mirpurZones: [
    { id: 'mirpur-1', nameEn: 'Mirpur 1', nameBn: 'মিরপুর ১', fee: 60 },
    { id: 'mirpur-2', nameEn: 'Mirpur 2', nameBn: 'মিরপুর ২', fee: 50 },
    { id: 'mirpur-6', nameEn: 'Mirpur 6', nameBn: 'মিরপুর ৬', fee: 50 },
    { id: 'mirpur-10', nameEn: 'Mirpur 10', nameBn: 'মিরপুর ১০', fee: 50 },
    { id: 'mirpur-11', nameEn: 'Mirpur 11', nameBn: 'মিরপুর ১১', fee: 60 },
    { id: 'mirpur-12', nameEn: 'Mirpur 12', nameBn: 'মিরপুর ১২', fee: 70 },
    { id: 'mirpur-13', nameEn: 'Mirpur 13', nameBn: 'মিরপুর ১৩', fee: 60 },
    { id: 'mirpur-14', nameEn: 'Mirpur 14', nameBn: 'মিরপুর ১৪', fee: 65 },
    { id: 'pallabi', nameEn: 'Pallabi', nameBn: 'পল্লবী', fee: 65 },
    { id: 'kazipara', nameEn: 'Kazipara', nameBn: 'কাজীপাড়া', fee: 55 },
    { id: 'shewrapara', nameEn: 'Shewrapara', nameBn: 'শেওড়াপাড়া', fee: 60 }
  ],

  deliverySlots: [
    {
      id: 'lunch',
      labelEn: 'Lunch Batch (1:00–2:00 PM)',
      labelBn: 'দুপুরের ব্যাচ (১:০০–২:০০ PM)'
    },
    {
      id: 'evening',
      labelEn: 'Evening Craving (6:30–8:00 PM)',
      labelBn: 'সন্ধ্যার ক্রেভিং (৬:৩০–৮:০০ PM)'
    },
    {
      id: 'next-drop',
      labelEn: 'Pre-Order Next Regional Drop',
      labelBn: 'পরবর্তী রিজিওনাল ড্রপ প্রি-অর্ডার'
    }
  ],

  // "One Kitchen, Multiple Food Missions" strip
  foodMissions: [
    {
      id: 'mission-comfort',
      category: 'main-course',
      tagEn: 'Mission 01 · Meals',
      tagBn: 'মিশন ০১ · মিলস',
      titleEn: 'Lunch & Dinner Comfort',
      titleBn: 'দুপুর ও রাতের কমফোর্ট মিল',
      descEn: 'Goaland-style Khichuri, Bhorta & House Achar packed hot.',
      descBn: 'গোয়ালন্দ স্টাইলের খিচুড়ি, ভর্তা ও নিজস্ব আমের আচার।',
      image: 'src/assets/images/hero_khichuri_1798227983252.jpg'
    },
    {
      id: 'mission-rolls',
      category: 'dhaka-rolls',
      tagEn: 'Mission 02 · Transit',
      tagBn: 'মিশন ০২ · অন-দ্য-গো',
      titleEn: 'On-The-Go Dhaka Rolls',
      titleBn: 'অন-দ্য-গো ঢাকা রোল',
      descEn: 'Mess-free Keema Rolls built for Mirpur commutes.',
      descBn: 'এক হাতে ঝামেলামুক্ত খাওয়ার জন্য নিখুঁত কিমা রোল।',
      image: 'src/assets/images/hero_keema_roll_1798227983680.jpg'
    },
    {
      id: 'mission-craving',
      category: 'craving-night',
      tagEn: 'Mission 03 · Craving',
      tagBn: 'মিশন ০৩ · রাতের ক্রেভিং',
      titleEn: 'Late-Night Craving',
      titleBn: 'সন্ধ্যা ও রাতের ক্রেভিং',
      descEn: 'Crisp Singara-Chaat & upgraded Maggie Pro bowls.',
      descBn: 'মচমচে সিঙ্গারা চাট ও স্পাইসি ম্যাগি প্রো বোল।',
      image: 'src/assets/images/hero_maggie_pro_1798227984188.jpg'
    },
    {
      id: 'mission-doi',
      category: 'doi-jars',
      tagEn: 'Mission 04 · 400g Glass',
      tagBn: 'মিশন ০৪ · ৪০০ গ্রাম জার',
      titleEn: 'Gifting & 400g Doi Jars',
      titleBn: 'গিফটিং ও ৪০০ গ্রাম দই',
      descEn: 'Zero-plastic glass jars with -৳25 empty jar return credit.',
      descBn: 'প্লাস্টিক-মুক্ত গ্লাস জারে দই—খালি জার ফেরতে ৳২৫ ছাড়।',
      image: 'src/assets/images/hero_doi_jars_1798228652311.jpg'
    },
    {
      id: 'mission-regional',
      category: 'regional-drops',
      tagEn: 'Mission 05 · Pre-Order',
      tagBn: 'মিশন ০৫ · ড্রপ',
      titleEn: 'Weekend Regional Drops',
      titleBn: 'রিজিওনাল হেরিটেজ ড্রপস',
      descEn: 'Goaland Steamer, Khulna Chui Jhal, Shatkora & Mezbani.',
      descBn: 'গোয়ালন্দ স্টিমার, চুইঝাল, সাতকড়া ও মেজবানি বিফ।',
      image: 'src/assets/images/regional_chui_shatkora_1798229651592.jpg'
    }
  ],

  heroSlides: [
    {
      id: 'morok-brand',
      sku: null,
      image: '/images/morok-slide-01.jpg',
      fallbackImage: 'src/assets/images/morok_brand_showcase_1798232761048.jpg',
      alt: 'MOROK by Hands and Head Food aluminum foil wrap, kraft paper sleeve and colorful Dhaka-heritage box in Mirpur, Dhaka',
      badgeEn: 'MIRPUR, DHAKA — CLOUD KITCHEN',
      badgeBn: 'মিরপুর, ঢাকা — ক্লাউড কিচেন',
      priceChipEn: '3-Layer Sealed • Zero Aggregator',
      priceChipBn: '৩-স্তর প্যাকিং • সরাসরি অর্ডার',
      en: {
        title: 'MOROK — Wrapped Right, Sealed Hot.',
        subtitle: 'Aluminum foil inner wrap, branded kraft paper sleeve, and colorful Dhaka-heritage outer box crafted for Mirpur direct delivery.',
        primaryLabel: 'Explore Full Menu',
        secondaryLabel: 'View Process'
      },
      bn: {
        title: 'MOROK — অ্যালুমিনিয়াম ফয়েল, ব্র্যান্ডেড র‍্যাপ ও রঙিন বক্সে।',
        subtitle: 'ভেতরে অ্যালুমিনিয়াম ফয়েল, ব্র্যান্ডেড ক্রাফট পেপার র‍্যাপ ও ঢাকাইয়া কার্টনে মিরপুরে তাজা ডেলিভারি।',
        primaryLabel: 'পুরো মেনু দেখুন',
        secondaryLabel: 'প্রসেস দেখুন'
      },
      primaryAction: { type: 'filterMenu', category: 'all' },
      secondaryAction: { type: 'scroll', targetId: 'how-we-make-it' }
    },
    {
      id: 'hh-r02',
      sku: 'HH-R02',
      image: '/images/morok-slide-02.jpg',
      fallbackImage: 'src/assets/images/morok_beef_keema_roll_1798232760490.jpg',
      alt: 'MOROK Laccha Porata Beef Keema Roll HH-R02 wrapped in aluminum foil and branded sleeve in Mirpur, Dhaka',
      badgeEn: 'DHAKA ROLL • HH-R02',
      badgeBn: 'ঢাকা রোল • HH-R02',
      priceChipEn: '৳265 • 1 Roll',
      priceChipBn: '৳২৬৫ • ১টি রোল',
      en: {
        title: 'Laccha Porata Beef Keema Roll',
        subtitle: 'Flaky laccha porata, spiced beef keema, egg & signature tamarind–mustard chutney — sealed mess-free.',
        primaryLabel: '+ Add Beef Roll',
        secondaryLabel: 'All Dhaka Rolls'
      },
      bn: {
        title: 'লাচ্ছা পরোটা বিফ কিমা রোল',
        subtitle: 'মচমচে লাচ্ছা পরোটা, মশলাদার বিফ কিমা, ডিম ও তেঁতুল-সরিষার চাটনি—হাতে না লাগা প্যাকিংয়ে।',
        primaryLabel: '+ বিফ রোল যোগ করুন',
        secondaryLabel: 'সব ঢাকা রোল'
      },
      primaryAction: { type: 'addSku', sku: 'HH-R02' },
      secondaryAction: { type: 'filterMenu', category: 'dhaka-rolls' }
    },
    {
      id: 'hh-r01',
      sku: 'HH-R01',
      image: '/images/morok-slide-03.jpg',
      fallbackImage: 'src/assets/images/morok_chicken_keema_roll_1798232762661.jpg',
      alt: 'MOROK Egg-Chicken Keema Dhaka Roll HH-R01 in foil wrap and kraft sleeve in Mirpur, Dhaka',
      badgeEn: 'ON-THE-GO • HH-R01',
      badgeBn: 'অন-দ্য-গো • HH-R01',
      priceChipEn: '৳195 • 1 Roll',
      priceChipBn: '৳১৯৫ • ১টি রোল',
      en: {
        title: 'Egg-Chicken Keema Dhaka Roll',
        subtitle: 'Built to travel with zero spill and bold Dhaka street crunch — wrapped hot in MOROK foil.',
        primaryLabel: '+ Add Chicken Roll',
        secondaryLabel: 'Twin Combo ৳370'
      },
      bn: {
        title: 'এগ-চিকেন কিমা ঢাকা রোল',
        subtitle: 'চলার পথে ঝামেলামুক্ত খাওয়ার জন্য নিখুঁত ঢাকা স্ট্রিট ক্রাঞ্চ—গরম MOROK ফয়েল র‍্যাপে।',
        primaryLabel: '+ চিকেন রোল যোগ করুন',
        secondaryLabel: 'টুইন কম্বো ৳৩৭০'
      },
      primaryAction: { type: 'addSku', sku: 'HH-R01' },
      secondaryAction: { type: 'addSku', sku: 'HH-R03' }
    },
    {
      id: 'hh-k02',
      sku: 'HH-K02',
      image: '/images/morok-slide-04.jpg',
      fallbackImage: 'src/assets/images/morok_heritage_khichuri_1798232762724.jpg',
      alt: 'MOROK Heritage Khichuri HH-K02 with chicken kosha and house achar in Mirpur, Dhaka',
      badgeEn: 'MAIN COURSE • HH-K02',
      badgeBn: 'মেইন কোর্স • HH-K02',
      priceChipEn: '৳290 • 420g',
      priceChipBn: '৳২৯০ • ৪২০ গ্রাম',
      en: {
        title: 'Heritage Khichuri & Chicken Kosha',
        subtitle: 'Desi rice & cholar dal, slow-cooked chicken kosha, and signature achar cup packed separately.',
        primaryLabel: '+ Add Khichuri',
        secondaryLabel: 'All Main Course'
      },
      bn: {
        title: 'হেরিটেজ খিচুড়ি ও চিকেন কষা',
        subtitle: 'দেশি চাল ও ছোলার ডাল, ধীমে আঁচে রান্না চিকেন কষা ও আলাদা কাপে নিজস্ব আমের আচার।',
        primaryLabel: '+ খিচুড়ি যোগ করুন',
        secondaryLabel: 'সব মেইন কোর্স'
      },
      primaryAction: { type: 'addSku', sku: 'HH-K02' },
      secondaryAction: { type: 'filterMenu', category: 'main-course' }
    },
    {
      id: 'hh-02',
      sku: 'HH-02',
      image: '/images/morok-slide-05.jpg',
      fallbackImage: 'media/chaat-001.jpg',
      alt: 'MOROK Signature Singara-Chaat HH-02 component-separated bowl in Mirpur, Dhaka',
      badgeEn: 'CRAVING • HH-02',
      badgeBn: 'ক্রেভিং • HH-02',
      priceChipEn: '৳150 • Bowl',
      priceChipBn: '৳১৫০ • ১ বোল',
      en: {
        title: 'Signature Singara-Chaat',
        subtitle: 'Crispy hand-folded singaras with separated chola–alu & tamarind–gur chutney so every bite stays crunchy.',
        primaryLabel: '+ Add Singara-Chaat',
        secondaryLabel: 'View Recipe'
      },
      bn: {
        title: 'সিগনেচার সিঙ্গারা-চাট',
        subtitle: 'হাতে মোড়ানো মচমচে সিঙ্গারা, সাথে আলাদা ছোলা-আলু ও তেঁতুল-গুড়ের চাটনি।',
        primaryLabel: '+ সিঙ্গারা-চাট যোগ করুন',
        secondaryLabel: 'রেসিপি দেখুন'
      },
      primaryAction: { type: 'addSku', sku: 'HH-02' },
      secondaryAction: { type: 'viewRecipe', recipeCode: 'HH-S01' }
    },
    {
      id: 'hh-m01',
      sku: 'HH-M01',
      image: '/images/morok-slide-06.jpg',
      fallbackImage: 'src/assets/images/morok_maggie_pro_1798232766379.jpg',
      alt: 'MOROK Maggie Pro HH-M01 late-night garlic chilli noodle bowl in Mirpur, Dhaka',
      badgeEn: 'NIGHT CRAVING • HH-M01',
      badgeBn: 'রাতের ক্রেভিং • HH-M01',
      priceChipEn: '৳180 • Bowl',
      priceChipBn: '৳১৮০ • ১ বোল',
      en: {
        title: 'Maggie Pro Night Craving',
        subtitle: 'House garlic–chilli oil, slow-cooked protein & creamy spice upgrade served steaming hot.',
        primaryLabel: '+ Add Maggie Pro',
        secondaryLabel: 'Craving Menu'
      },
      bn: {
        title: 'ম্যাগি প্রো — রাতের ক্রেভিং',
        subtitle: 'নিজস্ব গার্লিক-চিলি অয়েল, প্রোটিন ও ক্রিমি মসলার ব্যালান্সে গরম রাতের নুডলস বোল।',
        primaryLabel: '+ ম্যাগি প্রো যোগ করুন',
        secondaryLabel: 'ক্রেভিং মেনু'
      },
      primaryAction: { type: 'addSku', sku: 'HH-M01' },
      secondaryAction: { type: 'filterMenu', category: 'craving-night' }
    },
    {
      id: 'dj-01',
      sku: 'DJ-01',
      image: '/images/morok-slide-07.jpg',
      fallbackImage: 'src/assets/images/morok_doi_glass_jar_1798232762845.jpg',
      alt: 'MOROK 400g Glass Jar Doi Series DJ-01 plastic-free artisan curd in Mirpur, Dhaka',
      badgeEn: 'ZERO PLASTIC • DJ-01',
      badgeBn: 'প্লাস্টিক-মুক্ত • DJ-01',
      priceChipEn: '৳240 • 400g Glass Jar',
      priceChipBn: '৳২৪০ • ৪০০ গ্রাম গ্লাস জার',
      en: {
        title: '400g Glass Jar Doi Series',
        subtitle: 'Zero plastic. Return an empty jar to our Mirpur rider for -৳25 off your next order.',
        primaryLabel: '+ Add Classic Doi',
        secondaryLabel: 'All 5 Doi Flavours'
      },
      bn: {
        title: '৪০০ গ্রাম গ্লাস জার দই সিরিজ',
        subtitle: 'শূন্য প্লাস্টিক। খালি গ্লাস জার ফেরত দিলে পরবর্তী অর্ডারে প্রতিটি জারে ৳২৫ ছাড়।',
        primaryLabel: '+ ক্লাসিক দই যোগ করুন',
        secondaryLabel: 'সব ৫টি দই ফ্লেভার'
      },
      primaryAction: { type: 'addSku', sku: 'DJ-01' },
      secondaryAction: { type: 'filterMenu', category: 'doi-jars' }
    },
    {
      id: 'rd-01',
      sku: 'RD-01',
      image: '/images/morok-slide-08.jpg',
      fallbackImage: 'src/assets/images/regional_chui_shatkora_1798229651592.jpg',
      alt: 'MOROK Regional Drops Goaland Steamer Curry, Chui Jhal Beef and Almond Cheesecake in Mirpur, Dhaka',
      badgeEn: 'LIMITED BATCH • RD-01 / HH-01',
      badgeBn: 'সীমিত ব্যাচ • RD-01 / HH-01',
      priceChipEn: 'Pre-Order • Limited',
      priceChipBn: 'প্রি-অর্ডার • সীমিত',
      en: {
        title: 'Regional Drops & Almond Cheesecake',
        subtitle: 'Goaland Steamer Curry, Chui Jhal Beef, Shatkora & slow-baked house Almond Cheesecake.',
        primaryLabel: 'Reserve Drop Slot',
        secondaryLabel: 'View Archive'
      },
      bn: {
        title: 'রিজিওনাল ড্রপস ও আমন্ড চিজকেক',
        subtitle: 'গোয়ালন্দ স্টিমার কারি, চুইঝাল বিফ, সাতকড়া ও ঘরে বেক করা আমন্ড চিজকেক।',
        primaryLabel: 'ড্রপ স্লট বুক করুন',
        secondaryLabel: 'আর্কাইভ দেখুন'
      },
      primaryAction: { type: 'addSku', sku: 'RD-01', slotId: 'next-drop' },
      secondaryAction: { type: 'scroll', targetId: 'regional-drops' }
    }
  ],

  menuCategories: [
    { id: 'all', labelEn: 'All', labelBn: 'সব পদ' },
    { id: 'main-course', labelEn: 'Main Course', labelBn: 'মেইন কোর্স' },
    { id: 'dhaka-rolls', labelEn: 'Dhaka Rolls', labelBn: 'ঢাকা রোল' },
    { id: 'craving-night', labelEn: 'Craving & Night', labelBn: 'ক্রেভিং ও রাত' },
    { id: 'bhorta-achar', labelEn: 'Bhorta & Achar', labelBn: 'ভর্তা ও আচার' },
    { id: 'regional-drops', labelEn: 'Regional Drops', labelBn: 'রিজিওনাল ড্রপস' },
    { id: 'doi-jars', labelEn: 'Doi 400g Jars', labelBn: 'দই ৪০০ গ্রাম জার' },
    { id: 'desserts', labelEn: 'Desserts', labelBn: 'ডেজার্ট' },
    { id: 'fish-archive', labelEn: 'Fish Archive', labelBn: 'মাছের আর্কাইভ' }
  ],

  menuItems: [
    // MAIN COURSE
    {
      code: 'HH-K01',
      category: 'main-course',
      price: 240,
      batchCap: 14,
      remaining: 6,
      portionEn: '350g',
      portionBn: '৩৫০ গ্রাম',
      nameEn: 'Heritage Comfort Khichuri',
      nameBn: 'হেরিটেজ কমফোর্ট খিচুড়ি',
      descEn: 'Desi rice & cholar dal with Egg Bhuna, seasonal bhorta, and house mango achar.',
      descBn: 'দেশি চাল ও ছোলার ডালের খিচুড়ি, সাথে ডিম ভুনা, ভর্তা ও নিজস্ব আমের আচার।',
      image: 'src/assets/images/hero_khichuri_1798227983252.jpg',
      alt: 'Heritage Comfort Khichuri served with egg bhuna, bhorta and achar',
      preOrderOnly: false
    },
    {
      code: 'HH-K02',
      category: 'main-course',
      price: 290,
      batchCap: 12,
      remaining: 5,
      portionEn: '420g',
      portionBn: '৪২০ গ্রাম',
      nameEn: 'Chicken Kosha Heritage Khichuri',
      nameBn: 'চিকেন কষা হেরিটেজ খিচুড়ি',
      descEn: 'Slow-cooked Goaland-style khichuri paired with 2 pcs Chicken Kosha and achar.',
      descBn: 'গোয়ালন্দ স্টাইলের ঝরঝরে খিচুড়ি, সাথে ২ পিস কষা চিকেন ও সিগনেচার আচার।',
      image: 'src/assets/images/hero_khichuri_1798227983252.jpg',
      alt: 'Chicken Kosha Heritage Khichuri 420g bowl',
      preOrderOnly: false
    },
    {
      code: 'HH-K03',
      category: 'main-course',
      price: 350,
      batchCap: 10,
      remaining: 4,
      portionEn: '420g',
      portionBn: '৪২০ গ্রাম',
      nameEn: 'Beef Bhuna Heritage Khichuri',
      nameBn: 'বিফ ভুনা হেরিটেজ খিচুড়ি',
      descEn: '100g+ slow-braised beef bhuna over aromatic ghee-kissed khichuri with house achar.',
      descBn: '১০০ গ্রাম+ নরম গরুর মাংস ভুনা, ঘি-সুবাসিত দেশি খিচুড়ি ও নিজস্ব আচারসহ।',
      image: 'src/assets/images/khichuri_beef_bhuna_1798228654497.jpg',
      alt: 'Beef Bhuna Heritage Khichuri in dark ceramic bowl',
      preOrderOnly: false
    },
    {
      code: 'HH-TP01',
      category: 'main-course',
      price: 320,
      batchCap: 10,
      remaining: 5,
      portionEn: '350g bowl',
      portionBn: '৩৫০ গ্রাম বোল',
      nameEn: 'Signature Tuna Pasta',
      nameBn: 'সিগনেচার টুনা পাস্তা',
      descEn: 'Canned tuna, Arla cream cheese, mozzarella, pure ghee aroma & sliced chillies.',
      descBn: 'টুনা মাছ, আরলা ক্রিম চিজ, মোজারেলা, খাঁটি ঘি ও কাঁচা মরিচের সুবাসে তৈরি ক্রিমি পাস্তা।',
      image: 'src/assets/images/recipe_tuna_pasta_1798231390962.jpg',
      alt: 'Signature Tuna Pasta bowl with Arla cream cheese and pure ghee',
      preOrderOnly: false
    },

    // DHAKA ROLLS (ON-THE-GO)
    {
      code: 'HH-R01',
      category: 'dhaka-rolls',
      price: 195,
      batchCap: 18,
      remaining: 8,
      portionEn: '1 roll',
      portionBn: '১টি রোল',
      nameEn: 'Egg-Chicken Keema Dhaka Roll',
      nameBn: 'এগ-চিকেন কিমা ঢাকা রোল',
      descEn: 'Spiced chicken keema, flaky egg paratha, onion-chilli crunch & tamarind–mustard chutney.',
      descBn: 'মশলাদার চিকেন কিমা, ডিম পরোটা, পেঁয়াজ-মরিচের ক্রাঞ্চ ও তেঁতুল-সরিষার চাটনি।',
      image: 'src/assets/images/hero_keema_roll_1798227983680.jpg',
      alt: 'Egg-Chicken Keema Dhaka Roll wrapped neatly in kraft sleeve',
      preOrderOnly: false
    },
    {
      code: 'HH-R02',
      category: 'dhaka-rolls',
      price: 265,
      batchCap: 14,
      remaining: 5,
      portionEn: '1 roll',
      portionBn: '১টি রোল',
      nameEn: 'Beef Keema + Cheese Dhaka Roll',
      nameBn: 'বিফ কিমা + চিজ ঢাকা রোল',
      descEn: 'Rich spiced beef keema & melted cheese wrapped tight with optional garlic chapri shell.',
      descBn: 'মশলাদার বিফ কিমা ও মেল্টেড চিজ—অপশনাল গার্লিক চাপড়ি শেলসহ।',
      image: 'src/assets/images/roll_beef_cheese_1798228654804.jpg',
      alt: 'Beef Keema and melted Cheese Dhaka Roll with garlic chapri option',
      preOrderOnly: false
    },
    {
      code: 'HH-R03',
      category: 'dhaka-rolls',
      price: 370,
      batchCap: 10,
      remaining: 4,
      portionEn: '2 rolls',
      portionBn: '২টি রোল',
      nameEn: 'Twin Dhaka Roll Combo',
      nameBn: 'টুইন ঢাকা রোল কম্বো',
      descEn: 'Two full Dhaka Rolls packed mess-free with extra house achar & chutney dip.',
      descBn: '২টি পূর্ণ ঢাকা রোল সাথে বাড়তি সিগনেচার আচার ও চাটনি ডিপ।',
      image: 'src/assets/images/roll_beef_cheese_1798228654804.jpg',
      alt: 'Twin Dhaka Roll Combo with extra achar dip',
      preOrderOnly: false
    },

    // CRAVING & NIGHT
    {
      code: 'HH-02',
      category: 'craving-night',
      price: 150,
      batchCap: 24,
      remaining: 7,
      portionEn: '1 bowl',
      portionBn: '১ বোল',
      nameEn: 'Signature Singara-Chaat',
      nameBn: 'সিগনেচার সিঙ্গারা চাট',
      descEn: 'Crisp singaras, warm chola–alu chaat, and tamarind–date–jaggery chutney packed separately.',
      descBn: 'মচমচে সিঙ্গারা, গরম ছোলা-আলুর চাট ও তেঁতুল-খেজুর-গুড়ের চাটনি আলাদা কাপে।',
      image: 'media/chaat-001.jpg',
      alt: 'Signature Singara Chaat packed crisp component-separated',
      preOrderOnly: false
    },
    {
      code: 'HH-M01',
      category: 'craving-night',
      price: 180,
      batchCap: 16,
      remaining: 6,
      portionEn: '1 bowl',
      portionBn: '১ বোল',
      nameEn: 'Maggie Pro',
      nameBn: 'ম্যাগি প্রো',
      descEn: 'Garlic–chilli oil, slow-cooked protein & creamy spice in our upgraded late-night bowl.',
      descBn: 'গার্লিক-চিলি অয়েল, প্রোটিন ও ক্রিমি মসলার ব্যালান্সে রাতের স্পেশাল নুডলস বোল।',
      image: 'src/assets/images/hero_maggie_pro_1798227984188.jpg',
      alt: 'Maggie Pro late-night noodle bowl with garlic-chilli oil',
      preOrderOnly: false
    },
    {
      code: 'HH-S01',
      category: 'craving-night',
      price: 120,
      batchCap: 12,
      remaining: 7,
      portionEn: '6 pcs + chutney',
      portionBn: '৬ পিস + চাটনি',
      nameEn: 'Heritage Singara Box',
      nameBn: 'হেরিটেজ সিঙ্গারা বক্স',
      descEn: 'Kalizira pastry stuffed with spiced potato, carrot, yardlong beans & peanuts + separated chutney.',
      descBn: 'কালিজিরার মচমচে খোসায় আলু, গাজর, বরবটি ও বাদামের পুর, সাথে আলাদা তেঁতুলের চাটনি।',
      image: 'src/assets/images/recipe_singara_batch_1798231387322.jpg',
      alt: 'Heritage Singara Box with tamarind chutney',
      preOrderOnly: false
    },
    {
      code: 'HH-HB01',
      category: 'craving-night',
      price: 160,
      batchCap: 12,
      remaining: 6,
      portionEn: '2 pcs',
      portionBn: '২ পিস',
      nameEn: 'Crispy Mozzarella Hash Brown',
      nameBn: 'ক্রিস্পি মোজারেলা হ্যাশ ব্রাউন',
      descEn: 'Hand-shredded fresh potato patties pan-seared crisp around a molten mozzarella core.',
      descBn: 'হাতে গ্রেট করা তাজা আলু ও ভেতরে গলানো মোজারেলা চিজের মচমচে প্যান-ফ্রাইড হ্যাশ ব্রাউন।',
      image: 'src/assets/images/recipe_mozzarella_hashbrown_1798231388981.jpg',
      alt: 'Crispy Mozzarella Hash Brown golden patties',
      preOrderOnly: false
    },

    // BHORTA & ACHAR (HIGH-MARGIN ADD-ONS)
    {
      code: 'HH-B01',
      category: 'bhorta-achar',
      price: 140,
      batchCap: 16,
      remaining: 8,
      portionEn: '3 cups',
      portionBn: '৩ কাপ',
      nameEn: 'Signature Bhorta Trio Box',
      nameBn: 'সিগনেচার ভর্তা ট্রায়ো বক্স',
      descEn: 'Burnt Garlic-Chilli, Toasted Black Til & Shutki/Chingri Bhorta smashed fresh in mustard oil.',
      descBn: 'পোড়া রসুন-মরিচ, কালো তিল ও শুঁটকি/চিংড়ি ভর্তা—খাঁটি সরিষার তেলে হাতে মাখা।',
      image: 'src/assets/images/bhorta_achar_trio_1798229652871.jpg',
      alt: 'Signature Bangladeshi Bhorta Trio Box with burnt garlic, til and chingri bhorta',
      preOrderOnly: false
    },
    {
      code: 'HH-A01',
      category: 'bhorta-achar',
      price: 50,
      batchCap: 25,
      remaining: 14,
      portionEn: '2 mini cups',
      portionBn: '২টি মিনি কাপ',
      nameEn: 'House Achar & Chutney Dip Duo',
      nameBn: 'হাউস আচার ও চাটনি ডিপ ডুও',
      descEn: 'Pair of tangy mango-mustard achar & tamarind-date chutney cups to upgrade any roll or rice.',
      descBn: 'রোল বা খিচুড়ির স্বাদ বাড়াতে টক-ঝাল আমের আচার ও তেঁতুল-খেজুরের চাটনি কাপ।',
      image: 'src/assets/images/bhorta_achar_trio_1798229652871.jpg',
      alt: 'House Achar and Chutney Dip Duo',
      preOrderOnly: false
    },
    {
      code: 'HH-A02',
      category: 'bhorta-achar',
      price: 290,
      batchCap: 10,
      remaining: 5,
      portionEn: '250g jar',
      portionBn: '২৫০ গ্রাম জার',
      nameEn: 'Signature Heritage Achar Jar',
      nameBn: 'সিগনেচার হেরিটেজ আচার জার',
      descEn: 'Sun-cured green mango & Panch Phoron slow-infused in cold-pressed mustard oil. Shelf-stable.',
      descBn: 'রোদে শুকানো আম, পাঁচফোড়ন ও খাঁটি সরিষার তেলে তৈরি দীর্ঘদিন সংরক্ষণযোগ্য আচার জার।',
      image: 'src/assets/images/bhorta_achar_trio_1798229652871.jpg',
      alt: 'Signature Heritage Achar 250g shelf-stable glass jar',
      preOrderOnly: false
    },

    // REGIONAL HERITAGE DROPS (LIMITED PRE-ORDER)
    {
      code: 'RD-01',
      category: 'regional-drops',
      price: 390,
      batchCap: 8,
      remaining: 4,
      portionEn: 'Pre-Order · 380g',
      portionBn: 'প্রি-অর্ডার · ৩৮০ গ্রাম',
      nameEn: 'Goaland Steamer Curry',
      nameBn: 'গোয়ালন্দ স্টিমার কারি',
      descEn: 'Our family legacy ferry-ghat curry — caramelized onions, mustard-chilli oil & slow shimmer.',
      descBn: 'গোয়ালন্দ স্টিমার ঘাটের পারিবারিক ঐতিহ্যবাহী কারি—ক্যারামেল পেঁয়াজ ও সরিষার তেলের আসল স্বাদ।',
      image: 'src/assets/images/regional_goaland_curry_1798229667818.jpg',
      alt: 'Goaland Steamer Curry traditional family legacy dish in clay bowl',
      preOrderOnly: true
    },
    {
      code: 'RD-02',
      category: 'regional-drops',
      price: 460,
      batchCap: 8,
      remaining: 3,
      portionEn: 'Pre-Order · 380g',
      portionBn: 'প্রি-অর্ডার · ৩৮০ গ্রাম',
      nameEn: 'Khulna Chui Jhal Beef',
      nameBn: 'খুলনার চুইঝাল বিফ',
      descEn: 'Slow-braised beef infused with woody Khulna Chui Jhal stems, whole garlic cloves & warm spice.',
      descBn: 'খুলনার আসল চুইঝাল ডাঁটা ও আস্ত রসুন দিয়ে ধীরে রান্না করা সুগন্ধি বিফ ভুনা।',
      image: 'src/assets/images/regional_chui_shatkora_1798229651592.jpg',
      alt: 'Khulna Chui Jhal Beef slow-braised with whole garlic and chui jhal stems',
      preOrderOnly: true
    },
    {
      code: 'RD-03',
      category: 'regional-drops',
      price: 480,
      batchCap: 6,
      remaining: 3,
      portionEn: 'Pre-Order · 380g',
      portionBn: 'প্রি-অর্ডার · ৩৮০ গ্রাম',
      nameEn: 'Sylhet Shatkora Beef',
      nameBn: 'সিলেটের সাতকড়া বিফ',
      descEn: 'Tender beef simmered with aromatic Sylheti wild citrus rind (Shatkora) for a bright tangy depth.',
      descBn: 'সিলেটের সুগন্ধি সাতকড়া লেবুর খোসা ও কষানো মসলায় রান্না করা অতুলনীয় বিফ কারি।',
      image: 'src/assets/images/regional_chui_shatkora_1798229651592.jpg',
      alt: 'Sylhet Shatkora Beef citrus-braised heritage curry',
      preOrderOnly: true
    },
    {
      code: 'RD-04',
      category: 'regional-drops',
      price: 440,
      batchCap: 8,
      remaining: 4,
      portionEn: 'Pre-Order · 420g',
      portionBn: 'প্রি-অর্ডার · ৪২০ গ্রাম',
      nameEn: 'Chittagong Mezbani Beef & Cholar Dal',
      nameBn: 'চট্টগ্রামের মেজবানি বিফ ও চোলার ডাল',
      descEn: 'Authentic Chattogram Mezbani roast masala beef paired with slow-cooked Cholar Dal.',
      descBn: 'চট্টগ্রামের খাঁটি মেজবানি মসলায় রান্না বিফ এবং সাথে ঘন চোলার ডালের পারফেক্ট জুটি।',
      image: 'src/assets/images/khichuri_beef_bhuna_1798228654497.jpg',
      alt: 'Chittagong Mezbani Beef and Cholar Dal pre-order drop',
      preOrderOnly: true
    },

    // 400G GLASS JAR DOI SERIES
    {
      code: 'DJ-01',
      category: 'doi-jars',
      price: 240,
      batchCap: 15,
      remaining: 7,
      portionEn: '400g Glass Jar',
      portionBn: '৪০০ গ্রাম গ্লাস জার',
      nameEn: 'Classic Mishti Doi',
      nameBn: 'ক্লাসিক মিষ্টি দই',
      descEn: 'Slow-caramelized milk in Goaland–Rajbari tradition inside a reusable 400g glass jar.',
      descBn: 'গোয়ালন্দ-রাজবাড়ীর ঐতিহ্যে ক্যারামেল দুধে পাতা দই—৪০০ গ্রাম গ্লাস জারে।',
      image: 'src/assets/images/hero_doi_jars_1798228652311.jpg',
      alt: 'Classic Mishti Doi in 400g reusable glass jar',
      preOrderOnly: false
    },
    {
      code: 'DJ-02',
      category: 'doi-jars',
      price: 290,
      batchCap: 12,
      remaining: 5,
      portionEn: '400g Glass Jar',
      portionBn: '৪০০ গ্রাম গ্লাস জার',
      nameEn: 'Khejurer Gur Doi',
      nameBn: 'খেজুরের গুড়ের দই',
      descEn: 'Authentic winter-grade date palm jaggery folded into thick creamy cultured yogurt.',
      descBn: 'খাঁটি খেজুরের গুড়ের সুবাসে ঘন ও ক্রিমি ঐতিহ্যবাহী দই।',
      image: 'src/assets/images/doi_gur_jar_1798228653210.jpg',
      alt: 'Khejurer Gur Doi 400g glass jar with date jaggery',
      preOrderOnly: false
    },
    {
      code: 'DJ-03',
      category: 'doi-jars',
      price: 360,
      batchCap: 8,
      remaining: 3,
      portionEn: '400g Glass Jar',
      portionBn: '৪০০ গ্রাম গ্লাস জার',
      nameEn: 'Kesar-Pista Shahi Doi',
      nameBn: 'কেশর-পেস্তা শাহী দই',
      descEn: 'Gifting-grade saffron-infused doi crowned with crushed green pistachios and almonds.',
      descBn: 'উপহার ও উৎসবের উপযোগী জাফরান ও পেস্তা-বাদাম সমৃদ্ধ শাহী দই।',
      image: 'src/assets/images/doi_kesar_pista_1798228655269.jpg',
      alt: 'Kesar-Pista Shahi Doi 400g glass jar for gifting',
      preOrderOnly: false
    },
    {
      code: 'DJ-04',
      category: 'doi-jars',
      price: 310,
      batchCap: 10,
      remaining: 4,
      portionEn: '400g Glass Jar',
      portionBn: '৪০০ গ্রাম গ্লাস জার',
      nameEn: 'Seasonal Mango / Fruit Doi',
      nameBn: 'সিজনাল আম / ফ্রুট দই',
      descEn: 'Velvety sweet curd layered with ripe orchard mango pulp — zero artificial essence.',
      descBn: 'তাজা আমের পাল্পে তৈরি মোলায়েম ও প্রাকৃতিক স্বাদের ফ্রুট দই।',
      image: 'src/assets/images/doi_mango_tok_1798228654513.jpg',
      alt: 'Seasonal Mango Doi in 400g glass jar',
      preOrderOnly: false
    },
    {
      code: 'DJ-05',
      category: 'doi-jars',
      price: 190,
      batchCap: 16,
      remaining: 8,
      portionEn: '400g Glass Jar',
      portionBn: '৪০০ গ্রাম গ্লাস জার',
      nameEn: 'Probiotic Sour Doi (Plain Tok Doi)',
      nameBn: 'প্রোবায়োটিক টক দই (প্লেইন)',
      descEn: 'Live-culture unsweetened sour curd — clean gut health or everyday Bengali cooking.',
      descBn: 'চিনি ছাড়া জীবন্ত প্রোবায়োটিক কালচারের ঘন টক দই—প্রতিদিনের স্বাস্থ্য ও রান্নার জন্য।',
      image: 'src/assets/images/doi_mango_tok_1798228654513.jpg',
      alt: 'Probiotic Plain Tok Doi in 400g glass jar',
      preOrderOnly: false
    },

    // DESSERTS
    {
      code: 'HH-01',
      category: 'desserts',
      price: 280,
      batchCap: 10,
      remaining: 3,
      portionEn: '1 slice',
      portionBn: '১ স্লাইস',
      nameEn: 'Signature Almond Cheesecake',
      nameBn: 'সিগনেচার আমন্ড চিজকেক',
      descEn: 'Slow-baked dense cheesecake crafted with house-made cream cheese, dark glaze & almonds.',
      descBn: 'ঘরে তৈরি ক্রিম চিজ দিয়ে ধীরে বেক করা ঘন চিজকেক, ডার্ক গ্লেজ ও টোস্টেড আমন্ড।',
      image: 'media/cheesecake-001.jpg',
      alt: 'Signature Almond Cheesecake slice baked in Mirpur',
      preOrderOnly: false
    },
    {
      code: 'HH-03',
      category: 'desserts',
      price: 220,
      batchCap: 16,
      remaining: 4,
      portionEn: '1 jar',
      portionBn: '১ জার',
      nameEn: 'Chocolate Jar Dessert',
      nameBn: 'চকোলেট জার ডেজার্ট',
      descEn: 'Chilled single-serve layered dark cocoa sponge, velvet ganache, and crisp crunch.',
      descBn: 'ডার্ক কোকো স্পঞ্জ, ভেলভেট গানাশ ও ক্রাঞ্চের ঠান্ডা একক-পরিবেশন জার।',
      image: 'media/jar-001.jpg',
      alt: 'Chocolate Jar Dessert single-serve chilled jar',
      preOrderOnly: false
    },
    {
      code: 'HH-03C',
      category: 'desserts',
      price: 290,
      batchCap: 8,
      remaining: 4,
      portionEn: '1 slice',
      portionBn: '১ স্লাইস',
      nameEn: 'Chocolate Cheesecake',
      nameBn: 'ডার্ক চকোলেট চিজকেক',
      descEn: 'Oreo-peanut crunch crust, rich dark chocolate cheesecake layer & chilled ganache finish.',
      descBn: 'ওরিও-চিনাবাদাম ক্রাস্ট, ডার্ক চকোলেট চিজকেক ও চিল্ড গানাশ ফিনিশ।',
      image: 'src/assets/images/recipe_chocolate_cheesecake_1798231387972.jpg',
      alt: 'Dark Chocolate Cheesecake slice with Oreo peanut crust',
      preOrderOnly: false
    },

    // BD FISH ARCHIVE (PRE-ORDER ONLY)
    {
      code: 'FA-01',
      category: 'fish-archive',
      price: 680,
      batchCap: 6,
      remaining: 3,
      portionEn: 'Pre-Order · 2 pcs',
      portionBn: 'প্রি-অর্ডার · ২ পিস',
      nameEn: 'Sorshe Ilish (Mustard Hilsa)',
      nameBn: 'সরিষা ইলিশ',
      descEn: 'Padma-grade Hilsa simmered in hand-ground mustard & green chilli. 24h advance pre-order.',
      descBn: 'বাটা সরিষা ও কাঁচামরিচে রান্না করা পদ্মার ইলিশ—কমপক্ষে ২৪ ঘণ্টা আগে প্রি-অর্ডার।',
      image: 'media/shorshe-ilish-001.jpg',
      alt: 'Traditional Bengali Sorshe Ilish pre-order heritage dish',
      preOrderOnly: true
    },
    {
      code: 'FA-02',
      category: 'fish-archive',
      price: 330,
      batchCap: 8,
      remaining: 4,
      portionEn: 'Pre-Order · 2 steaks',
      portionBn: 'প্রি-অর্ডার · ২ পিস',
      nameEn: 'Rui Macher Crispy Fry / Kalia',
      nameBn: 'রুই মাছের ক্রিস্পি ফ্রাই / কালিয়া',
      descEn: 'Thick river Rui steaks — crisp mustard-oil sear or caramelized onion kalia on pre-order.',
      descBn: 'নদীর বড় রুইয়ের টুকরো—সরিষার তেলে মচমচে ভাজা অথবা কালিয়া, শুধু প্রি-অর্ডারে।',
      image: 'media/rui-deep-fry-001.jpg',
      alt: 'Rui Macher Crispy Fry heritage Bengali dish',
      preOrderOnly: true
    },
    {
      code: 'FA-03',
      category: 'fish-archive',
      price: 620,
      batchCap: 6,
      remaining: 2,
      portionEn: 'Pre-Order · 2 pcs',
      portionBn: 'প্রি-অর্ডার · ২ পিস',
      nameEn: 'Galda Chingri Malai Curry',
      nameBn: 'গলদা চিংড়ি মালাই কারি',
      descEn: 'Freshwater Galda prawns braised in slow-pressed coconut milk and whole garam masala.',
      descBn: 'তাজা নারকেল দুধ ও গোটা গরম মসলায় রান্না করা গলদা চিংড়ির মালাই কারি।',
      image: 'media/chingri-malai-001.jpg',
      alt: 'Galda Chingri Malai Curry in coconut milk gravy',
      preOrderOnly: true
    }
  ],

  // Quick 1-tap upsell chips inside the Slide-out Cart Drawer
  cartUpsells: [
    {
      code: 'HH-B01',
      labelEn: '+ Add Bhorta Trio ৳140',
      labelBn: '+ ভর্তা ট্রায়ো ৳১৪০'
    },
    {
      code: 'HH-A01',
      labelEn: '+ Add Achar Duo ৳50',
      labelBn: '+ আচার ডুও ৳৫০'
    },
    {
      code: 'DJ-01',
      labelEn: '+ Add Classic Doi ৳240',
      labelBn: '+ ক্লাসিক দই ৳২৪০'
    }
  ],

  faqItems: [
    {
      qEn: 'How far in advance should I place an order?',
      qBn: 'কতক্ষণ আগে অর্ডার করা উচিত?',
      aEn: 'Daily batch items (Khichuri, Dhaka Rolls, Singara-Chaat, Maggie Pro, Bhorta, Doi 400g & Cheesecake) dispatch in Lunch (1:00–2:00 PM) or Evening (6:30–8:00 PM) slots — reserve at least 2 hours before sell-out. Regional Drops & Fish Archive dishes require 24h pre-order.',
      aBn: 'দৈনিক ব্যাচের খাবার (খিচুড়ি, ঢাকা রোল, সিঙ্গারা চাট, ম্যাগি প্রো, ভর্তা, দই ও চিজকেক) দুপুর ১–২টা ও সন্ধ্যা ৬:৩০–৮টা স্লটে যায়—কমপক্ষে ২ ঘণ্টা আগে বুক করুন। রিজিওনাল ড্রপস ও ফিশ আর্কাইভের জন্য ২৪ ঘণ্টা আগে প্রি-অর্ডার করতে হয়।'
    },
    {
      qEn: 'Which Mirpur areas do you deliver to?',
      qBn: 'মিরপুরের কোন কোন এলাকায় ডেলিভারি হয়?',
      aEn: 'We deliver directly across Mirpur 1, 2, 6, 10, 11, 12, 13, 14, Pallabi, Kazipara, and Shewrapara with transparent zone fees between ৳50 and ৳70 and zero aggregator commissions.',
      aBn: 'আমরা মিরপুর ১, ২, ৬, ১০, ১১, ১২, ১৩, ১৪, পল্লবী, কাজীপাড়া ও শেওড়াপাড়ায় সরাসরি ৳৫০–৳৭০ ডেলিভারি ফিতে পৌঁছে দিই—কোনো থার্ড-পার্টি কমিশন ছাড়াই।'
    },
    {
      qEn: 'How does the 400g Glass Jar return discount (-৳25) work?',
      qBn: '৪০০ গ্রাম গ্লাস জার ফেরত দিয়ে ৳২৫ ছাড় কীভাবে পাব?',
      aEn: 'Rinse your previous Hands & Head 400g glass jar and hand it to our rider during your next delivery. Toggle the returned jar counter in the Doi section or Cart Drawer to deduct ৳25 per returned jar automatically.',
      aBn: 'আপনার আগের ব্যবহৃত ৪০০ গ্রাম গ্লাস জারটি ধুয়ে রাখুন এবং পরবর্তী ডেলিভারির সময় রাইডারের কাছে দিন। দই সেকশন বা ব্যাগ ড্রয়ারে ফেরত জারের সংখ্যা যোগ করলেই প্রতিটি জারে ৳২৫ স্বয়ংক্রিয়ভাবে বাদ যাবে।'
    },
    {
      qEn: 'How do Regional Heritage Drops (Goaland Steamer, Chui Jhal, Shatkora, Mezbani) work?',
      qBn: 'রিজিওনাল হেরিটেজ ড্রপস (গোয়ালন্দ স্টিমার, চুইঝাল, সাতকড়া, মেজবানি) কীভাবে অর্ডার করব?',
      aEn: 'We cook one highlighted regional drop per batch cycle using authentic district-sourced ingredients (like Khulna Chui Jhal stem and Sylheti Shatkora). Add any drop from the menu or Spotlight, select "Pre-Order Next Regional Drop", and confirm via WhatsApp.',
      aBn: 'প্রতিটি সাপ্তাহিক/ব্যাচ সাইকেলে আসল আঞ্চলিক মসলা (যেমন খুলনার চুইঝাল বা সিলেটের সাতকড়া) দিয়ে সীমিত ব্যাচ রান্না করা হয়। স্পটলাইট বা মেনু থেকে যোগ করে "পরবর্তী রিজিওনাল ড্রপ প্রি-অর্ডার" স্লট সিলেক্ট করুন।'
    },
    {
      qEn: 'How should I store or reheat Khichuri, Rolls, Bhorta & Doi?',
      qBn: 'খিচুড়ি, রোল, ভর্তা ও দই কীভাবে সংরক্ষণ বা গরম করব?',
      aEn: 'Doi 400g jars stay fresh chilled at 4°C for up to 5 days. Khichuri, Regional Curries, and Singara Chaat base come in heat-safe containers while crisp singara shells and chutneys arrive separated. Dhaka Rolls are wrapped tight for immediate mess-free eating.',
      aBn: '৪০০ গ্রাম জারের দই ফ্রিজে (৪°C) ৫ দিন পর্যন্ত ভালো থাকে। খিচুড়ি ও কারি হিট-সেফ কন্টেইনারে এবং মচমচে সিঙ্গারা ও চাটনি আলাদা প্যাক করা থাকে। ঢাকা রোল পৌঁছানোর সাথে সাথেই গরম ও ঝামেলামুক্ত খাওয়া যায়।'
    }
  ],

  ui: {
    en: {
      cartBtn: 'Bag',
      cartTitle: 'Your Direct Order Bag',
      cartSubtitle: 'Zero aggregator markup · Mirpur, Dhaka',
      cartEmptyTitle: 'Your bag is empty.',
      cartEmptyDesc: 'Pick a batch from our menu, Regional Drops, or 400g Doi jars to lock your Mirpur slot.',
      browseMenu: 'Browse Menu',
      addToBag: '+ Add',
      preOrderTag: 'Pre-Order',
      reserveSlot: 'Reserve Slot',
      leftInBatch: '{n} left',
      soldOut: 'Batch Full',
      upsellHeading: 'Quick Add-Ons & Sides',
      returningJarsLabel: 'Returning empty 400g glass jar(s)?',
      returningJarsHint: 'Hand clean jars to rider · -৳{amt} per jar',
      zoneLabel: 'Mirpur Delivery Zone',
      slotLabel: 'Delivery Batch Slot',
      customerHeading: 'Delivery Details',
      namePlaceholder: 'Your Full Name *',
      phonePlaceholder: 'Mobile Number (01XXXXXXXXX) *',
      addressPlaceholder: 'Exact Mirpur House, Road & Block/Section *',
      notePlaceholder: 'Optional note (spice level, garlic preference, landmarks)',
      paymentHeading: 'Advance Payment Locks Your Slot',
      paymentInstruction: 'Send subtotal or full total to our {label} ({number}) and enter TrxID below (optional for repeat regulars).',
      trxPlaceholder: 'bKash / Nagad TrxID (Optional)',
      subtotalLabel: 'Subtotal',
      jarDiscountLabel: 'Empty Jar Return ({n} × ৳{amt})',
      deliveryFeeLabel: 'Delivery ({zone})',
      grandTotalLabel: 'Grand Total',
      confirmWhatsapp: 'Confirm via WhatsApp',
      validationMissingItems: 'Please add at least one item to your bag first.',
      validationMissingFields: 'Please fill in your name, mobile number, and exact Mirpur address.',
      addedToast: '{name} added to bag',
      jarUpdatedToast: 'Jar return discount updated (-৳{total})',
      closeCartAria: 'Close bag drawer'
    },
    bn: {
      cartBtn: 'ব্যাগ',
      cartTitle: 'সরাসরি অর্ডার ব্যাগ',
      cartSubtitle: 'কোনো থার্ড-পার্টি চার্জ নেই · মিরপুর, ঢাকা',
      cartEmptyTitle: 'আপনার ব্যাগ এখনো খালি।',
      cartEmptyDesc: 'মেনু, রিজিওনাল ড্রপস বা ৪০০ গ্রাম দই জার থেকে খাবার যোগ করে মিরপুর ডেলিভারি স্লট নিশ্চিত করুন।',
      browseMenu: 'মেনু দেখুন',
      addToBag: '+ যোগ করুন',
      preOrderTag: 'প্রি-অর্ডার',
      reserveSlot: 'স্লট বুক করুন',
      leftInBatch: '{n}টি বাকি',
      soldOut: 'ব্যাচ শেষ',
      upsellHeading: 'সাথে দ্রুত যোগ করুন',
      returningJarsLabel: 'খালি ৪০০ গ্রাম গ্লাস জার ফেরত দিচ্ছেন?',
      returningJarsHint: 'রাইডারের কাছে দিন · প্রতি জারে -৳{amt}',
      zoneLabel: 'মিরপুর ডেলিভারি জোন',
      slotLabel: 'ডেলিভারি ব্যাচ স্লট',
      customerHeading: 'ডেলিভারি তথ্য',
      namePlaceholder: 'আপনার নাম *',
      phonePlaceholder: 'মোবাইল নম্বর (01XXXXXXXXX) *',
      addressPlaceholder: 'মিরপুর বাসা, রোড ও ব্লক/সেকশনের ঠিকানা *',
      notePlaceholder: 'ঐচ্ছিক নোট (ঝাল, রসুন বা লোকেশন নির্দেশনা)',
      paymentHeading: 'অগ্রিম পেমেন্টে স্লট নিশ্চিত করুন',
      paymentInstruction: 'আমাদের {label} ({number}) নম্বরে পেমেন্ট করে নিচে TrxID লিখুন (নিয়মিত ক্রেতাদের জন্য ঐচ্ছিক)।',
      trxPlaceholder: 'বিকাশ / নগদ TrxID (ঐচ্ছিক)',
      subtotalLabel: 'সাবটোটাল',
      jarDiscountLabel: 'খালি জার ফেরত ছাড় ({n} × ৳{amt})',
      deliveryFeeLabel: 'ডেলিভারি ({zone})',
      grandTotalLabel: 'সর্বমোট',
      confirmWhatsapp: 'WhatsApp-এ অর্ডার কনফার্ম করুন',
      validationMissingItems: 'অনুগ্রহ করে প্রথমে কমপক্ষে একটি খাবার ব্যাগে যোগ করুন।',
      validationMissingFields: 'অনুগ্রহ করে নাম, মোবাইল নম্বর এবং মিরপুরের সম্পূর্ণ ঠিকানা দিন।',
      addedToast: '{name} ব্যাগে যোগ হয়েছে',
      jarUpdatedToast: 'জার ফেরত ছাড় আপডেট হয়েছে (-৳{total})',
      closeCartAria: 'ব্যাগ ড্রয়ার বন্ধ করুন'
    }
  }
};
