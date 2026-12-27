export type PantryVariantKey = 'cup' | 'jar';

export interface PantryHeroSlide {
  id: string;
  sku: string;
  image: string;
  alt: string;
  eyebrowEn: string;
  eyebrowBn: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
}

export interface PantryVariantOption {
  key: PantryVariantKey;
  cartCode: string;
  displaySku: string;
  toggleLabelEn: string;
  toggleLabelBn: string;
  sizeLabelEn: string;
  sizeLabelBn: string;
  price: number;
}

export interface PantryItem {
  sku: string;
  image: string;
  alt: string;
  nameEn: string;
  nameBn: string;
  shelfLifeEn: string;
  shelfLifeBn: string;
  noteEn: string;
  noteBn: string;
  batchCap: number;
  remaining: number;
  variants: {
    cup: PantryVariantOption;
    jar: PantryVariantOption;
  };
}

export interface ScaleHighlight {
  labelEn: string;
  labelBn: string;
  valueEn: string;
  valueBn: string;
}

export interface ScaleB2BCard {
  id: string;
  image: string;
  alt: string;
  tagEn: string;
  tagBn: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  highlights: ScaleHighlight[];
  ctaEn: string;
  ctaBn: string;
  whatsappMsgEn: string;
  whatsappMsgBn: string;
}

export const PANTRY_IMAGE_MAP: Record<string, string> = {
  'DP-01': '/images/pantry/dp-01-date-tamarind.jpg',
  'DP-02': '/images/pantry/dp-02-mint-chili.jpg',
  'DP-03': '/images/pantry/dp-03-garlic-mayo.jpg',
  'DP-04': '/images/pantry/dp-04-chili-oil.jpg',
  'SCALE-D2C': '/images/scale/d2c-pantry-mailer.jpg',
  'SCALE-CATERING': '/images/scale/custom-catering-stack.jpg',
  'SCALE-B2B': '/images/scale/b2b-bulk-supply.jpg',
};

export const PANTRY_HERO_SLIDES: PantryHeroSlide[] = [
  {
    id: 'pantry-slide-01',
    sku: 'DP-01',
    image: PANTRY_IMAGE_MAP['DP-01'],
    alt: 'DP-01 Royal Date-Jaggery-Tamarind Sauce glass jar and 30ml serving cups by MOROK',
    eyebrowEn: 'DP-01 • SIGNATURE HERITAGE',
    eyebrowBn: 'DP-01 • সিগনেচার হেরিটেজ',
    titleEn: 'Date • Jaggery • Tamarind',
    titleBn: 'খেজুর • গুড় • তেঁতুল',
    subtitleEn: 'Slow-simmered sweet & sour house recipe.',
    subtitleBn: 'ধীরে জ্বাল দেওয়া টক-মিষ্টি হাউস রেসিপি।',
  },
  {
    id: 'pantry-slide-02',
    sku: 'DP-02',
    image: PANTRY_IMAGE_MAP['DP-02'],
    alt: 'DP-02 Mint-Coriander-Chili Chutney 150ml bottle and 30ml cups by MOROK',
    eyebrowEn: 'DP-02 • FRESH DAILY',
    eyebrowBn: 'DP-02 • প্রতিদিন তাজা',
    titleEn: 'Mint • Coriander • Chili',
    titleBn: 'পুদিনা • ধনেপাতা • মরিচ',
    subtitleEn: 'Bright, cool-spicy balance for every roll and melt.',
    subtitleBn: 'প্রতিটি রোল ও মেল্টের জন্য সতেজ ঝাল-ঠান্ডা ভারসাম্য।',
  },
  {
    id: 'pantry-slide-03',
    sku: 'DP-03',
    image: PANTRY_IMAGE_MAP['DP-03'],
    alt: 'DP-03 Eggless Garlic-Chili House Mayo 200ml squeeze bottle and 30ml cups by MOROK',
    eyebrowEn: 'DP-03 • EGGLESS & SAFE',
    eyebrowBn: 'DP-03 • ডিমছাড়া ও নিরাপদ',
    titleEn: 'Garlic-Chili House Mayo',
    titleBn: 'গার্লিক-চিলি হাউস মায়ো',
    subtitleEn: 'Creamy milk-based emulsion built for Dhaka delivery.',
    subtitleBn: 'ঢাকার ডেলিভারির উপযোগী দুধ-ভিত্তিক ক্রিমি ইমালশন।',
  },
  {
    id: 'pantry-slide-04',
    sku: 'DP-04',
    image: PANTRY_IMAGE_MAP['DP-04'],
    alt: 'DP-04 Roasted Garlic-Chili Oil 180g glass jar with crunchy garlic spoon drizzle by MOROK',
    eyebrowEn: 'DP-04 • FINISHING DRIZZLE',
    eyebrowBn: 'DP-04 • ফিনিশিং ড্রিজল',
    titleEn: 'Roasted Garlic-Chili Oil',
    titleBn: 'রোস্টেড গার্লিক-চিলি অয়েল',
    subtitleEn: 'Slow-infused crunch for pasta, noodles, and rolls.',
    subtitleBn: 'পাস্তা, নুডলস ও রোলের জন্য মচমচে স্লো-ইনফিউজড ক্রাঞ্চ।',
  },
];

export const PANTRY_STORY = {
  headingEn: 'Why We Craft Our Own Finishing Sauces',
  headingBn: 'কেন প্রতিটি মোড়কের সাথে থাকে আমাদের নিজস্ব সস?',
  bodyEn:
    "Great street food isn't just about the main wrap or bowl — it's the final spoon of sauce that ties every bite together. Instead of relying on mismatched store-bought blends, MOROK standardizes the basics and puts real kitchen craft into four house staples: our signature Date-Jaggery-Tamarind reduction, fresh green herb chutney, safe eggless garlic-chili mayo, and slow-infused roasted chili oil. Served chilled in 30ml cups with your order — or bottled to take home.",
  bodyBn:
    'রোল, পাস্তা বা স্যান্ডউইচের আসল স্বাদ পূর্ণ হয় শেষের এক চামচ সসে। একেক ব্র্যান্ডের সস মিশিয়ে নয়—মোড়ক তৈরি করে ৪টি নিজস্ব হাউস ডিপ: খেজুর-গুড়-তেঁতুলের টক-মিষ্টি সস, ফ্রেশ পুদিনা-ধনেপাতা চাটনি, ডিমছাড়া নিরাপদ গার্লিক-চিলি মায়ো এবং রোস্টেড গার্লিক-চিলি অয়েল। অর্ডারের সাথে ৩০ মি.লি. কাপে কিংবা পুরো জার হিসেবে বাসার জন্যও নিতে পারবেন।',
  trustStats: [
    {
      titleEn: 'Eggless Mayo',
      titleBn: 'ডিমছাড়া মায়ো',
      detailEn: 'Safe for Dhaka heat',
      detailBn: 'ঢাকার গরমে নিরাপদ',
    },
    {
      titleEn: 'Small-Batch Fresh',
      titleBn: 'ছোট ব্যাচে তাজা',
      detailEn: 'Made every 2–7 days',
      detailBn: 'প্রতি ২–৭ দিনে তৈরি',
    },
    {
      titleEn: 'Zero Waste',
      titleBn: 'শূন্য অপচয়',
      detailEn: '30ml cups + refillable jars',
      detailBn: '৩০ মি.লি. কাপ + রিফিলেবল জার',
    },
  ],
};

export const PANTRY_ITEMS: PantryItem[] = [
  {
    sku: 'DP-01',
    image: PANTRY_IMAGE_MAP['DP-01'],
    alt: 'DP-01 Royal Date-Jaggery-Tamarind Sauce in 200g glass jar and 30ml cup',
    nameEn: 'Royal Date-Jaggery-Tamarind Sauce',
    nameBn: 'খেজুর-গুড়-তেঁতুল টক-মিষ্টি সস',
    shelfLifeEn: '7–10 Days • Chilled',
    shelfLifeBn: '৭–১০ দিন • ফ্রিজে',
    noteEn: 'Slow-simmered date, palm jaggery & tamarind glaze for rolls and chaat.',
    noteBn: 'রোল, চাট ও খিচুড়ির জন্য ধীরে জ্বাল দেওয়া টক-মিষ্টি সস।',
    batchCap: 24,
    remaining: 16,
    variants: {
      cup: {
        key: 'cup',
        cartCode: 'DP-01-CUP',
        displaySku: 'DP-01 · 30ml Cup',
        toggleLabelEn: '30ml Cup',
        toggleLabelBn: '৩০ মি.লি. কাপ',
        sizeLabelEn: '30ml Cup',
        sizeLabelBn: '৩০ মি.লি. কাপ',
        price: 30,
      },
      jar: {
        key: 'jar',
        cartCode: 'DP-01-JAR',
        displaySku: 'DP-01 · 200g Glass Jar',
        toggleLabelEn: '200g Jar',
        toggleLabelBn: '২০০ গ্রাম জার',
        sizeLabelEn: '200g Glass Jar',
        sizeLabelBn: '২০০ গ্রাম গ্লাস জার',
        price: 240,
      },
    },
  },
  {
    sku: 'DP-02',
    image: PANTRY_IMAGE_MAP['DP-02'],
    alt: 'DP-02 Mint-Coriander-Chili Chutney in 150ml bottle and 30ml cup',
    nameEn: 'Mint-Coriander-Chili Chutney',
    nameBn: 'পুদিনা-ধনেপাতা-মরিচ চাটনি',
    shelfLifeEn: '2–3 Days • Chilled',
    shelfLifeBn: '২–৩ দিন • ফ্রিজে',
    noteEn: 'Fresh herb & green chili blend with bright citrus lift.',
    noteBn: 'রোল ও বাটার-টোস্টেড মেল্টের জন্য তাজা পুদিনা-ধনেপাতার চাটনি।',
    batchCap: 24,
    remaining: 14,
    variants: {
      cup: {
        key: 'cup',
        cartCode: 'DP-02-CUP',
        displaySku: 'DP-02 · 30ml Cup',
        toggleLabelEn: '30ml Cup',
        toggleLabelBn: '৩০ মি.লি. কাপ',
        sizeLabelEn: '30ml Cup',
        sizeLabelBn: '৩০ মি.লি. কাপ',
        price: 25,
      },
      jar: {
        key: 'jar',
        cartCode: 'DP-02-JAR',
        displaySku: 'DP-02 · 150ml Bottle',
        toggleLabelEn: '150ml Bottle',
        toggleLabelBn: '১৫০ মি.লি. বোতল',
        sizeLabelEn: '150ml Bottle',
        sizeLabelBn: '১৫০ মি.লি. বোতল',
        price: 180,
      },
    },
  },
  {
    sku: 'DP-03',
    image: PANTRY_IMAGE_MAP['DP-03'],
    alt: 'DP-03 Garlic-Chili House Mayo Eggless in 200ml squeeze bottle and 30ml cup',
    nameEn: 'Garlic-Chili House Mayo (Eggless)',
    nameBn: 'ডিমছাড়া গার্লিক-চিলি হাউস মায়ো',
    shelfLifeEn: '3–4 Days • Chilled',
    shelfLifeBn: '৩–৪ দিন • ফ্রিজে',
    noteEn: 'Creamy milk-based emulsion spiked with garlic & chili flakes.',
    noteBn: 'ডিমছাড়া দুধ-ভিত্তিক ক্রিমি রসুন ও চিলি ফ্লেক্স মায়ো।',
    batchCap: 24,
    remaining: 15,
    variants: {
      cup: {
        key: 'cup',
        cartCode: 'DP-03-CUP',
        displaySku: 'DP-03 · 30ml Cup',
        toggleLabelEn: '30ml Cup',
        toggleLabelBn: '৩০ মি.লি. কাপ',
        sizeLabelEn: '30ml Cup',
        sizeLabelBn: '৩০ মি.লি. কাপ',
        price: 25,
      },
      jar: {
        key: 'jar',
        cartCode: 'DP-03-JAR',
        displaySku: 'DP-03 · 200ml Squeeze',
        toggleLabelEn: '200ml Squeeze',
        toggleLabelBn: '২০০ মি.লি. বোতল',
        sizeLabelEn: '200ml Squeeze',
        sizeLabelBn: '২০০ মি.লি. স্কুইজ বোতল',
        price: 210,
      },
    },
  },
  {
    sku: 'DP-04',
    image: PANTRY_IMAGE_MAP['DP-04'],
    alt: 'DP-04 Roasted Garlic-Chili Oil in 180g glass jar and tasting bowl',
    nameEn: 'Roasted Garlic-Chili Oil',
    nameBn: 'রোস্টেড গার্লিক-চিলি অয়েল',
    shelfLifeEn: '2–3 Weeks • Ambient',
    shelfLifeBn: '২–৩ সপ্তাহ • স্বাভাবিক',
    noteEn: 'Crispy golden garlic & roasted chili flakes infused in aromatic oil.',
    noteBn: 'পাস্তা, নুডলস ও রোলের জন্য মচমচে রোস্টেড রসুন-মরিচ তেল।',
    batchCap: 24,
    remaining: 18,
    variants: {
      cup: {
        key: 'cup',
        cartCode: 'DP-04-CUP',
        displaySku: 'DP-04 · 30ml Cup',
        toggleLabelEn: '30ml Cup',
        toggleLabelBn: '৩০ মি.লি. কাপ',
        sizeLabelEn: '30ml Cup',
        sizeLabelBn: '৩০ মি.লি. কাপ',
        price: 40,
      },
      jar: {
        key: 'jar',
        cartCode: 'DP-04-JAR',
        displaySku: 'DP-04 · 180g Glass Jar',
        toggleLabelEn: '180g Jar',
        toggleLabelBn: '১৮০ গ্রাম জার',
        sizeLabelEn: '180g Glass Jar',
        sizeLabelBn: '১৮০ গ্রাম গ্লাস জার',
        price: 320,
      },
    },
  },
];

export const SCALE_B2B_CARDS: ScaleB2BCard[] = [
  {
    id: 'd2c-pantry-mailer',
    image: PANTRY_IMAGE_MAP['SCALE-D2C'],
    alt: 'MOROK Pantry Mailer Kit with DP-01 Date-Jaggery-Tamarind and DP-04 Roasted Garlic-Chili Oil in honeycomb kraft box',
    tagEn: 'NATIONWIDE COURIER',
    tagBn: 'সারা বাংলাদেশে কুরিয়ার',
    titleEn: 'MOROK Pantry Mailer Kit',
    titleBn: 'সারা বাংলাদেশে কুরিয়ার প্যাক',
    descEn:
      'Shelf-stable signature sauces (DP-01 Date-Jaggery-Tamarind & DP-04 Roasted Garlic-Chili Oil) shipped leak-proof across Bangladesh in protective honeycomb kraft mailers with heat-shrink neck seals.',
    descBn:
      'শেলফ-স্টেবল DP-01 খেজুর-গুড়-তেঁতুল সস এবং DP-04 রোস্টেড গার্লিক-চিলি অয়েল — হানিকম্ব ক্রাফট মেইলার ও হিট-শ্রিংক নেক সিলে সারা বাংলাদেশে লিক-প্রুফ ডেলিভারি।',
    highlights: [
      { labelEn: 'MOQ', labelBn: 'সর্বনিম্ন অর্ডার', valueEn: '1 Box / Combo Set', valueBn: '১ বক্স / কম্বো সেট' },
      { labelEn: 'Delivery', labelBn: 'ডেলিভারি', valueEn: 'All Bangladesh (courier charge paid by buyer)', valueBn: 'সারা বাংলাদেশ (কুরিয়ার চার্জ ক্রেতার)' },
      { labelEn: 'Payment', labelBn: 'পেমেন্ট', valueEn: 'Pre-paid bKash / Nagad', valueBn: 'প্রি-পেইড বিকাশ / নগদ' },
    ],
    ctaEn: 'Order Pantry Box →',
    ctaBn: 'প্যান্ট্রি বক্স অর্ডার করুন →',
    whatsappMsgEn:
      'Hello MOROK / মোড়ক! I want to order the Nationwide MOROK Pantry Mailer Kit (DP-01 & DP-04). Please share combo pricing and courier details.',
    whatsappMsgBn:
      'হ্যালো মোড়ক (MOROK)! আমি সারা বাংলাদেশে ডেলিভারির জন্য প্যান্ট্রি মেইলার কিট (DP-01 ও DP-04) অর্ডার করতে চাই। বিস্তারিত জানাবেন।',
  },
  {
    id: 'custom-catering-stack',
    image: PANTRY_IMAGE_MAP['SCALE-CATERING'],
    alt: 'Custom Branded Catering stack of MOROK kraft boxes wrapped with custom MOROK x Your Brand belly bands',
    tagEn: '10–80+ GUESTS • DHAKA',
    tagBn: '১০–৮০+ অতিথি • ঢাকা',
    titleEn: 'Custom Branded Catering',
    titleBn: 'আপনার লোগোসহ কাস্টম ক্যাটারিং',
    descEn:
      'Corporate meetings, launches, and family events served in our signature kraft boxes cinched with a custom MOROK × Your Brand printed belly band — zero custom box waste, fast turnaround.',
    descBn:
      'কর্পোরেট মিটিং, ব্র্যান্ড লঞ্চ ও পারিবারিক আয়োজনে আমাদের সিগনেচার ক্রাফট বক্সে থাকছে MOROK × Your Brand কাস্টম বেলি ব্যান্ড — শূন্য বক্স অপচয়ে দ্রুত ডেলিভারি।',
    highlights: [
      { labelEn: 'MOQ', labelBn: 'সর্বনিম্ন অর্ডার', valueEn: '10–80+ Boxes', valueBn: '১০–৮০+ বক্স' },
      { labelEn: 'Lead Time', labelBn: 'সময়সীমা', valueEn: '48 Hours Notice', valueBn: '৪৮ ঘণ্টা আগে অর্ডার' },
      { labelEn: 'Payment', labelBn: 'পেমেন্ট', valueEn: '70%–100% Advance Required', valueBn: '৭০%–১০০% অগ্রিম প্রযোজ্য' },
    ],
    ctaEn: 'Book Custom Catering →',
    ctaBn: 'কাস্টম ক্যাটারিং বুক করুন →',
    whatsappMsgEn:
      'Hello MOROK / মোড়ক! I would like to book Custom Branded Catering (10–80+ boxes with custom MOROK × Brand belly band). Please share box options and quote.',
    whatsappMsgBn:
      'হ্যালো মোড়ক (MOROK)! আমি কাস্টম ব্র্যান্ডেড ক্যাটারিং (১০–৮০+ বক্স) বুক করতে চাই। মেনু ও কোটেশন জানাবেন।',
  },
  {
    id: 'b2b-bulk-supply',
    image: PANTRY_IMAGE_MAP['SCALE-B2B'],
    alt: 'MOROK B2B Bulk Supply 2.5kg kraft spout pouch and 1kg wide-mouth glass jars of signature sauces',
    tagEn: '1 KG / 2.5 KG PACKS',
    tagBn: '১ কেজি / ২.৫ কেজি প্যাক',
    titleEn: 'B2B Bulk & Foodservice',
    titleBn: 'ক্যাফে ও রেস্টুরেন্টে বাল্ক সাপ্লাই',
    descEn:
      'Consistent commercial-grade 1 kg wide-mouth jars and 2.5 kg kraft spout pouches for cafés, roll shops, and cloud kitchens. Available as Powered by MOROK or private White-Label on recurring monthly volume.',
    descBn:
      'ক্যাফে, রোল শপ ও ক্লাউড কিচেনের জন্য ১ কেজি ওয়াইড-মাউথ জার এবং ২.৫ কেজি ক্রাফট স্পাউট পাউচ। নিয়মিত অর্ডারে Powered by MOROK বা হোয়াইট-লেবেল সুবিধা।',
    highlights: [
      { labelEn: 'Pack Sizes', labelBn: 'প্যাক সাইজ', valueEn: '1 kg Jar • 2.5 kg Spout Pouch', valueBn: '১ কেজি জার • ২.৫ কেজি স্পাউট পাউচ' },
      { labelEn: 'Best For', labelBn: 'উপযোগী', valueEn: 'Cafés, Roll Shops, Kitchens', valueBn: 'ক্যাফে, রোল শপ, কিচেন' },
      { labelEn: 'Payment', labelBn: 'পেমেন্ট', valueEn: 'Advance Invoice', valueBn: 'অ্যাডভান্স ইনভয়েস' },
    ],
    ctaEn: 'Request B2B Sample →',
    ctaBn: 'B2B স্যাম্পল অনুরোধ করুন →',
    whatsappMsgEn:
      'Hello MOROK / মোড়ক! We are interested in B2B Bulk Sauce Supply (1 kg jars / 2.5 kg spout pouches). Please share wholesale rates and tasting sample details.',
    whatsappMsgBn:
      'হ্যালো মোড়ক (MOROK)! আমরা ক্যাফে/কিচেনের জন্য B2B বাল্ক সস সাপ্লাই (১ কেজি জার / ২.৫ কেজি পাউচ) নিতে আগ্রহী। হোলসেল রেট ও স্যাম্পল সম্পর্কে জানাবেন।',
  },
];
