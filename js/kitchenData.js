// =========================================================================
// HANDS & HEAD FOOD — CENTRALIZED KITCHEN CONFIGURATION
// Edit prices, batch stock, WhatsApp/bKash numbers, delivery fees,
// image paths, and EN / BN copy here without touching UI logic.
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
      id: 'next-batch',
      labelEn: 'Pre-Order Next Batch',
      labelBn: 'পরবর্তী ব্যাচ প্রি-অর্ডার'
    }
  ],

  heroSlides: [
    {
      id: 'brand-intro',
      badge: 'MIRPUR, DHAKA — CLOUD KITCHEN',
      image: 'media/cheesecake-001.jpg',
      alt: 'Hands and Head Food Mirpur small-batch cloud kitchen signature plate',
      en: {
        eyebrow: 'MIRPUR, DHAKA — CLOUD KITCHEN',
        title: 'Small-batch food, crafted for craving.',
        subtitle: 'Heritage meals, bold Dhaka rolls, 400g glass-jar Doi, and small-batch desserts — ordered direct from our Mirpur kitchen with zero aggregator markup.'
      },
      bn: {
        eyebrow: 'মিরপুর, ঢাকা — ক্লাউড কিচেন',
        title: 'ছোট ব্যাচে তৈরি খাবার, ক্রেভিং মাথায় রেখে।',
        subtitle: 'ঐতিহ্যবাহী মেইন কোর্স, ঝাঁঝালো ঢাকা রোল, ৪০০ গ্রাম গ্লাস জারের দই ও ডেজার্ট—সরাসরি মিরপুর কিচেন থেকে, কোনো থার্ড-পার্টি চার্জ ছাড়াই।'
      }
    },
    {
      id: 'khichuri',
      badge: 'HH-MAIN • MAIN COURSE',
      image: 'src/assets/images/hero_khichuri_1798227983252.jpg',
      alt: 'Heritage Khichuri bowl cooked with desi rice and cholar dal in Mirpur',
      en: {
        eyebrow: 'MAIN COURSE • HERITAGE',
        title: 'Heritage Khichuri, slow-cooked right.',
        subtitle: 'Aromatic desi rice and cholar dal finished in the traditional Goaland–Rajbari style. Served with signature achar & bhorta.'
      },
      bn: {
        eyebrow: 'মেইন কোর্স • ঐতিহ্য',
        title: 'দেশি চালের চোলার ডালের খিচুড়ি।',
        subtitle: 'গোয়ালন্দ-রাজবাড়ী পারিবারিক স্বাদে ঝরঝরে রান্না, সাথে নিজস্ব সিগনেচার আচার ও ভর্তা।'
      }
    },
    {
      id: 'keema-roll',
      badge: 'HH-ROLL • ON-THE-GO',
      image: 'src/assets/images/hero_keema_roll_1798227983680.jpg',
      alt: 'Spiced Keema Dhaka Roll wrapped in kraft sleeve',
      en: {
        eyebrow: 'ON-THE-GO • DHAKA ROLL',
        title: 'Bold Keema Roll, built to travel.',
        subtitle: 'Spiced beef or chicken keema and egg wrapped tight with onion-chilli crunch and signature tamarind–mustard chutney. Zero mess.'
      },
      bn: {
        eyebrow: 'অন-দ্য-গো • ঢাকা রোল',
        title: 'সিগনেচার কিমা রোল — Dhaka Roll।',
        subtitle: 'মশলাদার কিমা, ডিম, পেঁয়াজ-কাঁচামরিচের ক্রাঞ্চ ও নিজস্ব চাটনি—এক হাতে খাওয়ার জন্য নিখুঁতভাবে মোড়ানো।'
      }
    },
    {
      id: 'singara-chaat',
      badge: 'HH-02 • CRAVING',
      image: 'media/chaat-001.jpg',
      alt: 'Signature Singara-Chaat bowl packed component-separated',
      en: {
        eyebrow: 'CRAVING • HH-02',
        title: 'Singara-Chaat, packed crisp.',
        subtitle: 'Golden crispy singaras with warm chola–alu chaat and our house tamarind–date–jaggery chutney packed separately so every bite stays crunchy.'
      },
      bn: {
        eyebrow: 'ক্রেভিং প্রোডাক্ট • HH-02',
        title: 'সিগনেচার সিঙ্গারা চাট।',
        subtitle: 'মচমচে সিঙ্গারা, গরম ছোলা-আলুর চাট ও তেঁতুল-খেজুর-গুড়ের চাটনি আলাদা কাপে প্যাক করা—প্রতিটি কামড় থাকে তাজা।'
      }
    },
    {
      id: 'maggie-pro',
      badge: 'HH-PRO • LIMITED',
      image: 'src/assets/images/hero_maggie_pro_1798227984188.jpg',
      alt: 'Maggie Pro upgraded comfort noodle bowl with garlic-chilli oil',
      en: {
        eyebrow: 'UPGRADED COMFORT • NIGHT CRAVING',
        title: 'Maggie Pro, upgraded comfort bowl.',
        subtitle: 'Classic noodles elevated with house garlic–chilli oil, slow-cooked protein, creamy richness, and bold aromatic spices.'
      },
      bn: {
        eyebrow: 'রাতের ক্রেভিং • আপগ্রেডেড কমফোর্ট',
        title: 'ম্যাগি প্রো — রাতের ক্রেভিং।',
        subtitle: 'নিজস্ব গার্লিক-চিলি অয়েল, প্রোটিন, ক্রিমি টেক্সচার ও স্পেশাল মসলার ব্যালান্সে সম্পূর্ণ আপগ্রেডেড বোল।'
      }
    },
    {
      id: 'doi-400g',
      badge: 'DJ SERIES • 400G JAR',
      image: 'src/assets/images/hero_doi_jars_1798228652311.jpg',
      alt: 'Artisan Mishti Doi in reusable 400g glass jar in Mirpur Dhaka',
      en: {
        eyebrow: 'NEW SIGNATURE • ZERO PLASTIC',
        title: 'Artisan Doi in 400g Glass Jars.',
        subtitle: 'Slow-cultured Mishti Doi, Khejurer Gur, Kesar-Pista, Mango & Tok Doi set in reusable glass jars. Return an empty jar for ৳25 off.'
      },
      bn: {
        eyebrow: 'নতুন সিগনেচার • প্লাস্টিক-মুক্ত',
        title: '৪০০ গ্রাম গ্লাস জারে সিগনেচার দই সিরিজ।',
        subtitle: 'মিষ্টি দই, খেজুরের গুড়ের দই, শাহী কেশর-পেস্তা ও টক দই—পুনর্ব্যবহারযোগ্য গ্লাস জারে। খালি জার ফেরত দিলে প্রতিটি জারে ৳২৫ ছাড়।'
      }
    },
    {
      id: 'almond-cheesecake',
      badge: 'HH-01 • SMALL BATCH',
      image: 'media/cheesecake-001.jpg',
      alt: 'Signature Almond Cheesecake slice with dark chocolate glaze',
      en: {
        eyebrow: 'DESSERT ANCHOR • HH-01',
        title: 'Signature Almond Cheesecake.',
        subtitle: 'Dense slow-baked cheesecake crafted with house-made cream cheese, finished with dark chocolate glaze and toasted almonds.'
      },
      bn: {
        eyebrow: 'প্রিমিয়াম ডেজার্ট • HH-01',
        title: 'সিগনেচার আমন্ড চিজকেক।',
        subtitle: 'ঘরে তৈরি ক্রিম চিজ দিয়ে ধীরে বেক করা ঘন চিজকেক, সাথে ডার্ক চকলেট গ্লেজ ও টোস্টেড আমন্ড।'
      }
    },
    {
      id: 'fish-archive',
      badge: 'ARCHIVE • PRE-ORDER',
      image: 'media/shorshe-ilish-001.jpg',
      alt: 'Traditional Bengali Sorshe Ilish pre-order fish heritage archive',
      en: {
        eyebrow: 'SPECIAL OCCASION • PRE-ORDER ARCHIVE',
        title: 'Bengal Fish Heritage, documented & cooked.',
        subtitle: 'Seasonal Ilish, Rui, Galda Chingri, Baila & more—rooted in family recipes from Goaland and Goalundo Ghat. Pre-order only.'
      },
      bn: {
        eyebrow: 'বিশেষ আয়োজন • প্রি-অর্ডার আর্কাইভ',
        title: 'বাংলার মাছের ঐতিহ্য আর্কাইভ।',
        subtitle: 'সরিষা ইলিশ, রুই, গলদা চিংড়ি, বাইলা—গোয়ালন্দ-দৌলতদিয়ার পারিবারিক প্রণালীতে, শুধু অগ্রিম অর্ডারে।'
      }
    }
  ],

  menuCategories: [
    { id: 'all', labelEn: 'All', labelBn: 'সব পদ' },
    { id: 'main-course', labelEn: 'Main Course', labelBn: 'মেইন কোর্স' },
    { id: 'dhaka-rolls', labelEn: 'Dhaka Rolls', labelBn: 'ঢাকা রোল' },
    { id: 'craving-night', labelEn: 'Craving & Night', labelBn: 'ক্রেভিং ও রাত' },
    { id: 'doi-jars', labelEn: 'Doi 400g Jars', labelBn: 'দই ৪০০ গ্রাম জার' },
    { id: 'desserts', labelEn: 'Desserts', labelBn: 'ডেজার্ট' },
    { id: 'fish-archive', labelEn: 'Fish Archive (Pre-Order)', labelBn: 'মাছের আর্কাইভ (প্রি-অর্ডার)' }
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
      descEn: 'Desi rice & cholar dal with spiced Egg Bhuna, seasonal bhorta, and house mango achar.',
      descBn: 'দেশি চাল ও ছোলার ডালের খিচুড়ি, সাথে ডিম ভুনা, ভর্তা ও নিজস্ব আমের আচার।',
      image: 'src/assets/images/hero_khichuri_1798227983252.jpg',
      alt: 'Heritage Comfort Khichuri served with egg bhuna and achar in Mirpur',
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
      descEn: 'Slow-cooked Goaland-style khichuri paired with 2 pcs rich Chicken Kosha and signature achar.',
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

    // DHAKA ROLLS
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
      descEn: 'Spiced chicken keema, flaky egg paratha, onion-chilli crunch, and tamarind–mustard chutney.',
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
      alt: 'Beef Keema and melted Cheese Dhaka Roll with garlic chapri wrap',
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
      descEn: 'Two full Dhaka Rolls (Chicken or Mix) packed mess-free with extra house achar & chutney dip.',
      descBn: '২টি পূর্ণ ঢাকা রোল সাথে বাড়তি সিগনেচার আচার ও চাটনি ডিপ।',
      image: 'src/assets/images/roll_beef_cheese_1798228654804.jpg',
      alt: 'Twin Dhaka Roll Combo with extra dipping sauce',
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
      alt: 'Signature Singara Chaat packed crisp in Mirpur',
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
      nameEn: 'Maggie Pro (Night Craving)',
      nameBn: 'ম্যাগি প্রো (রাতের ক্রেভিং)',
      descEn: 'Upgraded comfort noodles with house garlic–chilli oil, slow-cooked protein & creamy spice.',
      descBn: 'নিজস্ব গার্লিক-চিলি অয়েল, প্রোটিন, ক্রিমি টেক্সচার ও স্পেশাল মসলার ব্যালান্স।',
      image: 'src/assets/images/hero_maggie_pro_1798227984188.jpg',
      alt: 'Maggie Pro upgraded night craving noodle bowl',
      preOrderOnly: false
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
      descEn: 'Slow-caramelized milk set in Goaland–Rajbari tradition inside a reusable 400g glass jar.',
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

    // FISH ARCHIVE (PRE-ORDER ONLY)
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

  faqItems: [
    {
      qEn: 'How far in advance should I place an order?',
      qBn: 'কতক্ষণ আগে অর্ডার করা উচিত?',
      aEn: 'Daily batch items (Khichuri, Dhaka Rolls, Singara-Chaat, Maggie Pro, Doi 400g & Cheesecake) can be ordered for our Lunch (1:00–2:00 PM) or Evening (6:30–8:00 PM) dispatch slots—ideally 2 hours ahead before a batch sells out.',
      aBn: 'দৈনিক ব্যাচের খাবার (খিচুড়ি, ঢাকা রোল, সিঙ্গারা চাট, ম্যাগি প্রো, দই ৪০০ গ্রাম ও চিজকেক) দুপুর ১–২টা বা সন্ধ্যা ৬:৩০–৮টা স্লটের জন্য ব্যাচ শেষ হওয়ার আগে—কমপক্ষে ২ ঘণ্টা আগে অর্ডার করা ভালো।'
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
      aBn: 'আপনার আগের ব্যবহৃত ৪০০ গ্রাম গ্লাস জারটি ধুয়ে রাখুন এবং পরবর্তী ডেলিভারির সময় রাইডারের কাছে দিন। দই সেকশন বা কার্ট ড্রয়ারে ফেরত জারের সংখ্যা যোগ করলেই প্রতিটি জারে ৳২৫ স্বয়ংক্রিয়ভাবে বাদ যাবে।'
    },
    {
      qEn: 'How should I store or reheat Khichuri, Rolls, and Doi?',
      qBn: 'খিচুড়ি, রোল ও দই কীভাবে সংরক্ষণ বা গরম করব?',
      aEn: 'Doi 400g jars stay fresh chilled at 4°C for up to 5 days. Khichuri and Singara Chaat base are packed in heat-safe containers—warm lightly on a pan or microwave, while crisp singara shells and chutneys are packed separately. Dhaka Rolls are best enjoyed warm on arrival.',
      aBn: '৪০০ গ্রাম জারের দই ফ্রিজে (৪°C) ৫ দিন পর্যন্ত ভালো থাকে। খিচুড়ি ও চাট বেস হালকা গরম করে নেওয়া যায়, আর মচমচে সিঙ্গারা ও চাটনি আলাদা প্যাক করা থাকে। ঢাকা রোল পৌঁছানোর সাথে সাথেই গরম খাওয়া সবচেয়ে ভালো।'
    },
    {
      qEn: 'How do Fish Heritage Archive pre-orders work?',
      qBn: 'ফিশ হেরিটেজ আর্কাইভের প্রি-অর্ডার কীভাবে কাজ করে?',
      aEn: 'Sorshe Ilish, Rui, and Galda Chingri Malai Curry are sourced fresh from morning market catches and cooked strictly on 24-hour advance pre-order. Select Fish Archive items in your Cart and choose "Pre-Order Next Batch" before confirming via WhatsApp.',
      aBn: 'সরিষা ইলিশ, রুই ও গলদা চিংড়ি মালাই কারি সকালের তাজা মাছ সংগ্রহ করে ২৪ ঘণ্টার অগ্রিম প্রি-অর্ডারে রান্না করা হয়। কার্ট থেকে মাছের পদ বেছে "পরবর্তী ব্যাচ প্রি-অর্ডার" স্লট সিলেক্ট করে WhatsApp-এ কনফার্ম করুন।'
    }
  ],

  ui: {
    en: {
      cartBtn: 'Cart',
      cartTitle: 'Your Direct Order Bag',
      cartSubtitle: 'Zero aggregator markup · Mirpur, Dhaka',
      cartEmptyTitle: 'Your bag is empty.',
      cartEmptyDesc: 'Pick a batch from our menu or 400g Doi jars to lock your Mirpur delivery slot.',
      browseMenu: 'Browse Menu',
      addToBag: '+ Add to Bag',
      preOrderTag: 'Pre-Order',
      leftInBatch: '{n} left in batch',
      soldOut: 'Batch Full',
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
      closeCartAria: 'Close cart drawer'
    },
    bn: {
      cartBtn: 'কার্ট',
      cartTitle: 'সরাসরি অর্ডার ব্যাগ',
      cartSubtitle: 'কোনো থার্ড-পার্টি চার্জ নেই · মিরপুর, ঢাকা',
      cartEmptyTitle: 'আপনার ব্যাগ এখনো খালি।',
      cartEmptyDesc: 'মেনু বা ৪০০ গ্রাম দই জার থেকে পছন্দের খাবার যোগ করে মিরপুর ডেলিভারি স্লট নিশ্চিত করুন।',
      browseMenu: 'মেনু দেখুন',
      addToBag: '+ ব্যাগে যোগ করুন',
      preOrderTag: 'প্রি-অর্ডার',
      leftInBatch: 'ব্যাচে {n}টি বাকি',
      soldOut: 'ব্যাচ শেষ',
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
      closeCartAria: 'কার্ট ড্রয়ার বন্ধ করুন'
    }
  }
};
