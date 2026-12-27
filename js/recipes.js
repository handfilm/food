// =========================================================================
// HANDS & HEAD FOOD — MODULAR RECIPE PROFILES & STAFF SOP DATABASE
// Add new recipes by appending an entry to window.RECIPES_DATA.
// Each recipe supports:
//   1) publicView : Safe, customer-facing transparency (NO secret ratios)
//   2) sopView    : PIN-locked Staff SOP tables, batch tabs & step checklists
// =========================================================================

window.RECIPES_DATA = [
  {
    code: 'HH-S01',
    menuCode: 'HH-S01',
    image: 'src/assets/images/recipe_singara_batch_1798231387322.jpg',
    batchSizeEn: '50 pcs batch',
    batchSizeBn: '৫০ পিস ব্যাচ',
    nameEn: 'Heritage Singara',
    nameBn: 'ঐতিহ্যবাহী হেরিটেজ সিঙ্গারা',
    subtitleEn: 'Flaky kalizira pastry filled with spiced potato, carrot, yardlong beans & roasted peanuts.',
    subtitleBn: 'কালিজিরা দেওয়া মচমচে খোসায় আলু, গাজর, বরবটি ও ভাজা বাদামের ক্লাসিক পুর।',
    publicView: {
      storyEn: 'Inspired by classic Bengali neighborhood tea-stall singaras, our 50-piece small batch pairs a crisp kalizira-infused shortcrust with skin-on cubed potatoes, sweet carrot, crunchy yardlong beans, roasted peanuts, and toasted panch phoron. Tamarind–jaggery chutney is packed separately so the shell arrives crisp.',
      storyBn: 'বাংলাদেশের চিরচেনা চায়ের দোকানের সিঙ্গারার অনুপ্রেরণায় তৈরি আমাদের ৫০ পিসের ছোট ব্যাচ। কালিজিরা যুক্ত মচমচে খোসার ভেতর থাকে খোসাসহ কিউব আলু, গাজর, বরবটি, ভাজা চিনাবাদাম ও পাঁচফোড়নের সুবাস। ডেলিভারির পরও মচমচে রাখতে তেঁতুল-গুড়ের চাটনি আলাদা কাপে প্যাক করা হয়।',
      keyIngredientsEn: [
        'Potatoes',
        'Carrot',
        'Yardlong Beans',
        'Roasted Peanuts',
        'Kalizira',
        'Panch Phoron',
        'Fresh Coriander'
      ],
      keyIngredientsBn: [
        'আলু',
        'গাজর',
        'বরবটি',
        'ভাজা বাদাম',
        'কালিজিরা',
        'পাঁচফোড়ন',
        'তাজা ধনেপাতা'
      ],
      allergensEn: ['Peanuts', 'Gluten'],
      allergensBn: ['চিনাবাদাম', 'গ্লুটেন'],
      hygieneBadgesEn: ['Small Batch', 'No Preservatives', 'Separated Chutney Packing'],
      hygieneBadgesBn: ['ছোট ব্যাচ', 'প্রিজারভেটিভ মুক্ত', 'আলাদা চাটনি প্যাকিং']
    },
    sopView: {
      batches: [
        {
          id: 'HH-S01-50',
          tabLabelEn: '50 pcs Batch (HH-S01)',
          tabLabelBn: '৫০ পিস ব্যাচ (HH-S01)',
          yieldEn: 'Target Yield: 50 Singaras (~65–70g filled weight per piece)',
          yieldBn: 'লক্ষ্যমাত্রা: ৫০টি সিঙ্গারা (প্রতিটি ~৬৫–৭০ গ্রাম)',
          tables: [
            {
              titleEn: 'Dough (50 pcs)',
              titleBn: 'ডো / খামির (৫০ পিস)',
              rows: [
                { itemEn: 'All-Purpose Flour (Maida)', itemBn: 'ময়দা', qtyEn: '1,250 g', qtyBn: '১,২৫০ গ্রাম', noteEn: 'Sifted once', noteBn: 'একবার চেলে নেওয়া' },
                { itemEn: 'Soybean Oil / Ghee Moin', itemBn: 'তেল / ঘি ময়েন', qtyEn: '220 g', qtyBn: '২২০ গ্রাম', noteEn: 'Rubbed to breadcrumb texture', noteBn: 'ঝুরঝুরে না হওয়া পর্যন্ত মাখা' },
                { itemEn: 'Kalizira (Nigella Seeds)', itemBn: 'কালিজিরা', qtyEn: '18 g', qtyBn: '১৮ গ্রাম', noteEn: 'Whole roasted slightly', noteBn: 'হালকা টেলে নেওয়া' },
                { itemEn: 'Fine Salt', itemBn: 'লবণ', qtyEn: '24 g', qtyBn: '২৪ গ্রাম', noteEn: 'Dissolved in water', noteBn: 'পানিতে গুলে নেওয়া' },
                { itemEn: 'Cool Drinking Water', itemBn: 'ঠান্ডা পানি', qtyEn: '460 ml', qtyBn: '৪৬০ মি.লি.', noteEn: 'Add gradually for stiff dough', noteBn: 'ধীরে ধীরে দিয়ে শক্ত ডো' }
              ]
            },
            {
              titleEn: 'Filling (50 pcs)',
              titleBn: 'ভেতরের পুর (৫০ পিস)',
              rows: [
                { itemEn: 'Potatoes (small 1 cm cubes)', itemBn: 'আলু (ছোট ১ সেমি কিউব)', qtyEn: '1,600 g', qtyBn: '১,৬০০ গ্রাম', noteEn: 'Skin scrubbed, par-steamed 60%', noteBn: 'খোসা ধুয়ে ৬০% ভাপানো' },
                { itemEn: 'Diced Carrot', itemBn: 'গাজর কিউব', qtyEn: '350 g', qtyBn: '৩৫০ গ্রাম', noteEn: 'Fine 8 mm dice', noteBn: 'ছোট ৮ মিমি কিউব' },
                { itemEn: 'Chopped Yardlong Beans (Borboti)', itemBn: 'বরবটি কুচি', qtyEn: '250 g', qtyBn: '২৫০ গ্রাম', noteEn: 'Trimmed & finely cut', noteBn: 'ছোট করে কাটা' },
                { itemEn: 'Roasted Peanuts (skinless halves)', itemBn: 'ভাজা চিনাবাদাম', qtyEn: '180 g', qtyBn: '১৮০ গ্রাম', noteEn: 'Dry-roasted crunchy', noteBn: 'শুকনো খোলায় ভাজা' },
                { itemEn: 'Ginger-Garlic Paste', itemBn: 'আদা-রসুন বাটা', qtyEn: '45 g', qtyBn: '৪৫ গ্রাম', noteEn: 'Fresh ground', noteBn: 'টাটকা বাটা' },
                { itemEn: 'Fresh Green Chillies (minced)', itemBn: 'কাঁচা মরিচ কুচি', qtyEn: '40 g', qtyBn: '৪০ গ্রাম', noteEn: 'Adjust seed heat', noteBn: 'বীজসহ বা ছাড়া' },
                { itemEn: 'Panch Phoron (Whole Tempering)', itemBn: 'গোটা পাঁচফোড়ন', qtyEn: '22 g', qtyBn: '২২ গ্রাম', noteEn: 'Crackle in hot oil first', noteBn: 'গরম তেলে ফোড়ন' },
                { itemEn: 'Roasted Cumin & Coriander Spice Blend', itemBn: 'ভাজা জিরা-ধনে মসলা', qtyEn: '30 g', qtyBn: '৩০ গ্রাম', noteEn: 'Finish aroma spice', noteBn: 'শেষে ছড়িয়ে দেওয়া' },
                { itemEn: 'Turmeric Powder', itemBn: 'হলুদ গুঁড়া', qtyEn: '8 g', qtyBn: '৮ গ্রাম', noteEn: 'Warm color balance', noteBn: 'রঙের জন্য' },
                { itemEn: 'Salt (Filling)', itemBn: 'লবণ (পুর)', qtyEn: '32 g', qtyBn: '৩২ গ্রাম', noteEn: 'Taste-check warm mix', noteBn: 'হালকা গরম অবস্থায় টেস্ট' },
                { itemEn: 'Cooking Oil (Mustard + Soybean)', itemBn: 'রান্নার তেল (সরিষা+সয়াবিন)', qtyEn: '110 ml', qtyBn: '১১০ মি.লি.', noteEn: 'Non-greasy finish', noteBn: 'তেল ছাড়া ঝরঝরে' },
                { itemEn: 'Fresh Coriander Leaves', itemBn: 'তাজা ধনেপাতা কুচি', qtyEn: '65 g', qtyBn: '৬৫ গ্রাম', noteEn: 'Fold off-heat', noteBn: 'চুলা বন্ধ করে মেশানো' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: Prep & Measure',
              titleBn: 'স্টেশন ১: প্রিপ ও পরিমাপ',
              steps: [
                { id: 's1-1', en: 'Weigh Maida (1,250g), moin oil (220g), kalizira (18g) and salt on calibrated digital scale.', bn: 'ডিজিটাল স্কেলে ময়দা (১,২৫০ গ্রাম), ময়েন (২২০ গ্রাম), কালিজিরা (১৮ গ্রাম) ও লবণ মেপে নিন।' },
                { id: 's1-2', en: 'Wash, scrub, and dice potatoes (1,600g), carrots (350g), and yardlong beans (250g) to uniform size.', bn: 'আলু (১,৬০০ গ্রাম), গাজর (৩৫০ গ্রাম) ও বরবটি (২৫০ গ্রাম) ধুয়ে সমান ছোট কিউব করে কাটুন।' },
                { id: 's1-3', en: 'Dry-roast peanuts (180g) and panch phoron tempering spices; keep fresh coriander chopped dry.', bn: 'চিনাবাদাম (১৮০ গ্রাম) ও পাঁচফোড়ন টেলে আলাদা রাখুন এবং ধনেপাতা পানি ঝরিয়ে কুচি করুন।' }
              ]
            },
            {
              titleEn: 'Station 2: Dough & Filling',
              titleBn: 'স্টেশন ২: ডো ও পুর তৈরি',
              steps: [
                { id: 's2-1', en: 'Rub moin fat thoroughly into flour until it holds fist shape, then knead stiff dough with cool water and rest covered 25 mins.', bn: 'ময়দায় তেল/ঘি ভালোভাবে ঘষে মুঠো পাকানো টেক্সচার এলে ঠান্ডা পানি দিয়ে শক্ত ডো মেখে ২৫ মিনিট ঢেকে রাখুন।' },
                { id: 's2-2', en: 'Temper panch phoron in oil, sauté ginger-garlic & green chillies, then fold in vegetables, turmeric, and salt until tender yet intact.', bn: 'তেলে পাঁচফোড়ন ফুটিয়ে আদা-রসুন ও মরিচ কষান; এরপর সবজি, হলুদ ও লবণ দিয়ে নেড়েচেড়ে নরম কিন্তু আস্ত রাখুন।' },
                { id: 's2-3', en: 'Cut heat, fold in roasted peanuts, cumin-coriander blend, and fresh coriander; spread wide on cooling tray to room temp.', bn: 'চুলা বন্ধ করে ভাজা বাদাম, জিরা-ধনে গুঁড়া ও ধনেপাতা মিশিয়ে ট্রেতে ছড়িয়ে সম্পূর্ণ ঠান্ডা করুন।' }
              ]
            },
            {
              titleEn: 'Station 3: Shaping, Frying & QC',
              titleBn: 'স্টেশন ৩: শেপিং, ভাজা ও কিউসি',
              steps: [
                { id: 's3-1', en: 'Divide dough into 25 balls (each cut into 2 half-moons = 50 cones), fill 38–42g cooled mix, and crimp dampened pyramid seams tightly.', bn: 'ডো থেকে ২৫টি লেচি কেটে অর্ধেক করে ৫০টি কোণ বানান; প্রতিটিতে ৩৮–৪২ গ্রাম ঠান্ডা পুর ভরে শক্ত করে মুখ সিল করুন।' },
                { id: 's3-2', en: 'Slide into low-medium oil (135–145°C) for slow blister-free crispness for 10 mins, then raise to 165°C until deep golden brown.', bn: 'হালকা-মাঝারি আঁচে (১৩৫–১৪৫°C) ১০ মিনিট ধীরে ভেজে ফোস্কামুক্ত রাখুন, তারপর ১৬৫°C আঁচে সোনালি মচমচে করুন।' },
                { id: 's3-3', en: 'Drain upright on wire rack for 4 mins; pack tamarind-date chutney in separate sealed cups and run 1st-piece QC crunch test.', bn: 'তারের র‍্যাকে ৪ মিনিট তেল ঝরান; তেঁতুল-খেজুরের চাটনি আলাদা কাপে প্যাক করুন এবং প্রথম পিসের মচমচে ভাব টেস্ট করুন।' }
              ]
            }
          ],
          qcNoteEn: '1st fry piece taste & crunch check completed',
          qcNoteBn: 'প্রথম ব্যাচের সিঙ্গারার স্বাদ ও মচমচে ভাব যাচাই সম্পন্ন'
        }
      ]
    }
  },

  {
    code: 'HH-01',
    menuCode: 'HH-01',
    image: 'media/cheesecake-001.jpg',
    batchSizeEn: '1 kg / 4 kg batches',
    batchSizeBn: '১ কেজি / ৪ কেজি ব্যাচ',
    nameEn: 'Signature Almond Cheesecake with Chocolate Glaze',
    nameBn: 'সিগনেচার আমন্ড চিজকেক ও চকোলেট গ্লেজ',
    subtitleEn: 'Dense slow-baked cheesecake crafted with house-made cream cheese, toasted almonds & dark glaze.',
    subtitleBn: 'ঘরে তৈরি ক্রিম চিজ, টোস্টেড আমন্ড ও ডার্ক চকোলেট গ্লেজে ধীরে বেক করা ঘন চিজকেক।',
    publicView: {
      storyEn: 'Our flagship HH-01 dessert starts from fresh full-cream milk cultured into house-made cream cheese right inside our Mirpur kitchen—never industrial tubs. Slow water-bath baking locks in a dense velvet crumb finished with dark chocolate glaze and roasted sliced almonds.',
      storyBn: 'আমাদের ফ্ল্যাগশিপ HH-01 ডেজার্ট শুরু হয় মিরপুর কিচেনেই খাঁটি দুধ থেকে তৈরি ফ্রেশ ক্রিম চিজ দিয়ে—কোনো বাণিজ্যিক প্রিমিক্স ছাড়াই। ওয়াটার-বাথে ধীরে বেক করার পর ওপরে ডার্ক চকোলেট গ্লেজ ও ভাজা কাঠবাদামের আস্তরণ দেওয়া হয়।',
      keyIngredientsEn: [
        'House-Made Cream Cheese',
        'Full-Cream Milk',
        'Toasted Almonds',
        'Dark Chocolate Glaze',
        'Free-Range Eggs',
        'Digestive Biscuit Base',
        'Unsalted Butter'
      ],
      keyIngredientsBn: [
        'ঘরে তৈরি ক্রিম চিজ',
        'ফুল-ক্রিম দুধ',
        'টোস্টেড কাঠবাদাম',
        'ডার্ক চকোলেট গ্লেজ',
        'ডিম',
        'বিস্কুট ক্রাস্ট',
        'আনসল্টেড মাখন'
      ],
      allergensEn: ['Dairy', 'Egg', 'Nuts', 'Gluten'],
      allergensBn: ['দুগ্ধজাত', 'ডিম', 'বাদাম', 'গ্লুটেন'],
      hygieneBadgesEn: ['House-Made Cream Cheese', 'Slow-Baked Small Batch', 'Zero Preservatives'],
      hygieneBadgesBn: ['ঘরে তৈরি ক্রিম চিজ', 'ধীরে বেক করা ব্যাচ', 'প্রিজারভেটিভ মুক্ত']
    },
    sopView: {
      batches: [
        {
          id: 'HH-01A',
          tabLabelEn: '1 KG Batch (HH-01A)',
          tabLabelBn: '১ কেজি ব্যাচ (HH-01A)',
          yieldEn: 'Target Yield: 1 × 8-inch Round Cheesecake (~1.05 kg / 8 slices)',
          yieldBn: 'লক্ষ্যমাত্রা: ১টি ৮-ইঞ্চি রাউন্ড চিজকেক (~১.০৫ কেজি / ৮ স্লাইস)',
          tables: [
            {
              titleEn: 'Crust & Cream Cheese Batter (1 KG)',
              titleBn: 'ক্রাস্ট ও ক্রিম চিজ ব্যাটার (১ কেজি)',
              rows: [
                { itemEn: 'Digestive / Graham Crumb', itemBn: 'বিস্কুট ক্রাম্ব', qtyEn: '200 g', qtyBn: '২০০ গ্রাম', noteEn: 'Fine ground', noteBn: 'মিহি গুঁড়া' },
                { itemEn: 'Melted Unsalted Butter', itemBn: 'গলানো মাখন', qtyEn: '90 g', qtyBn: '৯০ গ্রাম', noteEn: 'Bind & press 8-inch tin', noteBn: 'প্যানে চেপে বসানো' },
                { itemEn: 'House-Made Cream Cheese (strained)', itemBn: 'ঘরে তৈরি ক্রিম চিজ', qtyEn: '550 g', qtyBn: '৫৫০ গ্রাম', noteEn: 'Room temp smooth whip', noteBn: 'রুম টেম্পারেচারে মিক্স' },
                { itemEn: 'Fine Caster Sugar', itemBn: 'মিহি চিনি', qtyEn: '140 g', qtyBn: '১৪০ গ্রাম', noteEn: 'Whisk smooth', noteBn: 'মসৃণ না হওয়া পর্যন্ত' },
                { itemEn: 'Whole Eggs (room temp)', itemBn: 'ডিম', qtyEn: '3 pcs (150 g)', qtyBn: '৩টি (১৫০ গ্রাম)', noteEn: 'Fold one at a time', noteBn: 'একটি করে মেশানো' },
                { itemEn: 'Thick Dairy Cream & Vanilla', itemBn: 'হেভি ক্রিম ও ভ্যানিলা', qtyEn: '110 g + 5 ml', qtyBn: '১১০ গ্রাম + ৫ মি.লি.', noteEn: 'Gentle fold', noteBn: 'ধীরে ফোল্ড করা' }
              ]
            },
            {
              titleEn: 'Dark Glaze & Almond Finish',
              titleBn: 'ডার্ক গ্লেজ ও আমন্ড টপিং',
              rows: [
                { itemEn: 'Dark Couverture Chocolate', itemBn: 'ডার্ক চকোলেট', qtyEn: '110 g', qtyBn: '১১০ গ্রাম', noteEn: '55–70% cocoa', noteBn: '৫৫–৭০% কোকো' },
                { itemEn: 'Warm Cream + Butter Drop', itemBn: 'গরম ক্রিম ও মাখন', qtyEn: '95 ml + 12 g', qtyBn: '৯৫ মি.লি. + ১২ গ্রাম', noteEn: 'Pour mirror glaze', noteBn: 'মিরর গ্লেজ ঢালা' },
                { itemEn: 'Toasted Sliced Almonds', itemBn: 'ভাজা স্লাইস কাঠবাদাম', qtyEn: '65 g', qtyBn: '৬৫ গ্রাম', noteEn: 'Crisp oven-toasted', noteBn: 'হালকা বেকড বাদাম' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: Crust & Pan Prep',
              titleBn: 'স্টেশন ১: ক্রাস্ট ও প্যান প্রস্তুতি',
              steps: [
                { id: 'hh01a-1', en: 'Line 8-inch springform pan with parchment, double-wrap outer base in heavy foil, and press buttered biscuit crust firmly.', bn: '৮-ইঞ্চি স্প্রিংফর্ম প্যানে পার্চমেন্ট বসিয়ে বাইরে ফয়েল মুড়িয়ে নিন এবং মাখন মেশানো বিস্কুট ক্রাস্ট শক্ত করে চেপে বসান।' },
                { id: 'hh01a-2', en: 'Par-bake crust at 170°C for 8 mins and cool while whipping cream cheese batter.', bn: '১৭০°C তাপমাত্রায় ৮ মিনিট প্রি-বেক করে ঠান্ডা হতে দিন।' }
              ]
            },
            {
              titleEn: 'Station 2: Cream Cheese Batter',
              titleBn: 'স্টেশন ২: ক্রিম চিজ ব্যাটার',
              steps: [
                { id: 'hh01a-3', en: 'Paddle house-made cream cheese and sugar on low speed until silky; fold in eggs one at a time without whipping excess air.', bn: 'ঘরে তৈরি ক্রিম চিজ ও চিনি লো স্পিডে মসৃণ করে একটি একটি ডিম মেশান যেন বাতাস না ঢোকে।' },
                { id: 'hh01a-4', en: 'Tap filled pan gently 3 times to release bubbles and bake in warm water bath at 150°C for 55–60 mins.', bn: 'প্যান ৩ বার হালকা ট্যাপ করে ১৫০°C তাপমাত্রায় ওয়াটার-বাথে ৫৫–৬০ মিনিট বেক করুন।' }
              ]
            },
            {
              titleEn: 'Station 3: Chill, Glaze & QC',
              titleBn: 'স্টেশন ৩: ঠান্ডা, গ্লেজ ও কিউসি',
              steps: [
                { id: 'hh01a-5', en: 'Cool gradually inside cracked oven door 45 mins, chill minimum 8 hours at 4°C, then coat with chocolate glaze and toasted almonds.', bn: 'ওভেন সামান্য খুলে ৪৫ মিনিট ঠান্ডা করে কমপক্ষে ৮ ঘণ্টা ফ্রিজে (৪°C) রাখুন; এরপর চকোলেট গ্লেজ ও আমন্ড দিন।' }
              ]
            }
          ],
          qcNoteEn: 'Center slight wobble after bake, zero surface cracks & glossy glaze verified',
          qcNoteBn: 'বেক শেষে ফাটলমুক্ত টেক্সচার, পারফেক্ট চিল্ড সেট ও চকোলেট গ্লেজ যাচাই সম্পন্ন'
        },
        {
          id: 'HH-01B',
          tabLabelEn: '4 KG Bulk Batch (HH-01B)',
          tabLabelBn: '৪ কেজি বাল্ক ব্যাচ (HH-01B)',
          yieldEn: 'Target Yield: 4 × 1 KG Cheesecakes (~4.2 kg / 32 slices)',
          yieldBn: 'লক্ষ্যমাত্রা: ৪টি ১ কেজি চিজকেক (~৪.২ কেজি / ৩২ স্লাইস)',
          tables: [
            {
              titleEn: 'House-Made Cream Cheese Prep (From 10L Milk)',
              titleBn: 'ঘরে তৈরি ক্রিম চিজ প্রস্তুতি (১০ লি. দুধ)',
              rows: [
                { itemEn: 'Full-Cream Fresh Milk', itemBn: 'খাঁটি ফুল-ক্রিম দুধ', qtyEn: '10 L', qtyBn: '১০ লিটার', noteEn: 'Simmer to 88°C gently', noteBn: '৮৮°C পর্যন্ত গরম করা' },
                { itemEn: 'Live Sour Curd (Tok Doi)', itemBn: 'টক দই (চেনা কাটার জন্য)', qtyEn: '150 g', qtyBn: '১৫০ গ্রাম', noteEn: 'Slow split for soft curd', noteBn: 'নরম ছানার জন্য ধীরে মেশানো' },
                { itemEn: 'Fine Salt', itemBn: 'লবণ', qtyEn: '20 g', qtyBn: '২০ গ্রাম', noteEn: 'Whip with drained curd', noteBn: 'পানি ঝরানো ছানার সাথে ব্লেন্ড' }
              ]
            },
            {
              titleEn: '4 KG Batter, Crust & Glaze Scaling',
              titleBn: '৪ কেজি ব্যাটার, ক্রাস্ট ও গ্লেজ',
              rows: [
                { itemEn: 'House Cream Cheese (Yield from 10L)', itemBn: 'ঘরে তৈরি ক্রিম চিজ', qtyEn: '2,200 g', qtyBn: '২,২০০ গ্রাম', noteEn: 'Pressed dry 4 hrs', noteBn: '৪ ঘণ্টা চাপ দিয়ে পানি ঝরানো' },
                { itemEn: 'Biscuit Crumb + Melted Butter', itemBn: 'বিস্কুট ক্রাম্ব + মাখন', qtyEn: '800 g + 360 g', qtyBn: '৮০০ গ্রাম + ৩৬০ গ্রাম', noteEn: '4 × 8-inch pans', noteBn: '৪টি ৮-ইঞ্চি প্যান' },
                { itemEn: 'Caster Sugar + Heavy Cream', itemBn: 'চিনি + হেভি ক্রিম', qtyEn: '560 g + 440 g', qtyBn: '৫৬০ গ্রাম + ৪৪০ গ্রাম', noteEn: 'Silky emulsion', noteBn: 'মসৃণ ইমালশন' },
                { itemEn: 'Whole Eggs', itemBn: 'ডিম', qtyEn: '12 pcs (600 g)', qtyBn: '১২টি (৬০০ গ্রাম)', noteEn: 'Low-speed fold', noteBn: 'লো স্পিডে মেশানো' },
                { itemEn: 'Dark Glaze + Toasted Almonds', itemBn: 'ডার্ক গ্লেজ + টোস্টেড বাদাম', qtyEn: '820 g + 260 g', qtyBn: '৮২০ গ্রাম + ২৬০ গ্রাম', noteEn: 'Finished across 4 cakes', noteBn: '৪টি কেকের ওপর সমান ভাগ' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: House Cream Cheese Curdling',
              titleBn: 'স্টেশন ১: ১০ লিটার দুধের ক্রিম চিজ',
              steps: [
                { id: 'hh01b-1', en: 'Bring 10L full-cream milk to 88°C, stir in 150g sour curd gradually until clear whey separates, strain in muslin cloth for 4 hrs.', bn: '১০ লিটার দুধ ৮৮°C-এ এনে ১৫০ গ্রাম টক দই দিয়ে ছানা কাটুন এবং মসলিন কাপড়ে ৪ ঘণ্টা ঝুলিয়ে পানি ঝরান।' },
                { id: 'hh01b-2', en: 'Blend strained cheese curds with 20g fine salt until completely smooth and lump-free (~2,200g yield).', bn: 'পানি ঝরানো ছানার সাথে ২০ গ্রাম লবণ দিয়ে মসৃণ পেস্ট তৈরি করুন (~২,২০০ গ্রাম)।' }
              ]
            },
            {
              titleEn: 'Station 2: 4-Pan Crust & Batter Assembly',
              titleBn: 'স্টেশন ২: ৪ প্যান ক্রাস্ট ও ব্যাটার',
              steps: [
                { id: 'hh01b-3', en: 'Press 800g biscuit + 360g butter across four 8-inch pans; paddle 4 KG cream cheese batter cleanly on low speed.', bn: '৪টি ৮-ইঞ্চি প্যানে বিস্কুট ক্রাস্ট বসিয়ে লো স্পিডে মেশানো ৪ কেজি ব্যাটার সমানভাবে ভাগ করুন।' }
              ]
            },
            {
              titleEn: 'Station 3: Bake, Cold-Set & Slice QC',
              titleBn: 'স্টেশন ৩: বেক, চিলিং ও কিউসি',
              steps: [
                { id: 'hh01b-4', en: 'Water-bath bake in rotating deck trays, chill overnight at 4°C, pour dark chocolate glaze, scatter toasted almonds, and weigh 32 slices.', bn: 'ওয়াটার-বাথে বেক করে সারা রাত ৪°C-এ সেট করুন; এরপর চকোলেট গ্লেজ ও ভাজা বাদাম দিয়ে ৩২ স্লাইস মেপে প্যাক করুন।' }
              ]
            }
          ],
          qcNoteEn: '10L house cream cheese creaminess, 4-pan even bake & almond crunch verified',
          qcNoteBn: '১০ লিটার দুধের ক্রিম চিজের মসৃণতা, ৪ প্যানের সমান বেকিং ও বাদামের ক্রাঞ্চ যাচাই সম্পন্ন'
        }
      ]
    }
  },

  {
    code: 'HH-03C',
    menuCode: 'HH-03C',
    image: 'src/assets/images/recipe_chocolate_cheesecake_1798231387972.jpg',
    batchSizeEn: '1.2 kg batch (8 slices)',
    batchSizeBn: '১.২ কেজি ব্যাচ (৮ স্লাইস)',
    nameEn: 'Chocolate Cheesecake',
    nameBn: 'ডার্ক চকোলেট চিজকেক',
    subtitleEn: 'Velvety dark chocolate cream cheese mousse set over an Oreo-peanut crunch crust and ganache.',
    subtitleBn: 'ওরিও-চিনাবাদাম ক্রাস্টের ওপর ভেলভেট ডার্ক চকোলেট চিজকেক ও চকচকে চকোলেট গানাশ।',
    publicView: {
      storyEn: 'Built for true dark cocoa lovers who dislike overly sugary frostings. Our HH-03C pairs a roasted peanut and crushed Oreo crust with a chilled, rich dark chocolate cream cheese core and hand-poured chocolate ganache.',
      storyBn: 'অতিরিক্ত মিষ্টি ছাড়া খাঁটি ডার্ক কোকো-প্রেমীদের জন্য তৈরি আমাদের HH-03C। ওরিও ও ভাজা চিনাবাদামের মচমচে বেসের ওপর থাকে ঠান্ডা ডার্ক চকোলেট চিজকেক লেয়ার এবং হাতে ঢালা চকোলেট গানাশ।',
      keyIngredientsEn: [
        'Dark Couverture Chocolate',
        'Oreo Cookie Crumb',
        'Roasted Crushed Peanuts',
        'House Cream Cheese',
        'Cocoa Powder',
        'Dairy Whipping Cream',
        'Pure Butter'
      ],
      keyIngredientsBn: [
        'ডার্ক চকোলেট',
        'ওরিও বিস্কুট ক্রাম্ব',
        'ভাজা চিনাবাদাম',
        'ঘরে তৈরি ক্রিম চিজ',
        'কোকো পাউডার',
        'ডেইরি হুইপিং ক্রিম',
        'খাঁটি মাখন'
      ],
      allergensEn: ['Dairy', 'Peanuts', 'Gluten'],
      allergensBn: ['দুগ্ধজাত', 'চিনাবাদাম', 'গ্লুটেন'],
      hygieneBadgesEn: ['Chilled 4°C Setting', 'Real Couverture Cocoa', 'Zero Artificial Flavors'],
      hygieneBadgesBn: ['৪°C ঠান্ডা সেটিং', 'আসল চকোলেট', 'কৃত্রিম ফ্লেভার মুক্ত']
    },
    sopView: {
      batches: [
        {
          id: 'HH-03C-MAIN',
          tabLabelEn: '1.2 KG Batch (HH-03C)',
          tabLabelBn: '১.২ কেজি ব্যাচ (HH-03C)',
          yieldEn: 'Target Yield: 1 × 8-inch Chilled Chocolate Cheesecake (~1.2 kg / 8 slices)',
          yieldBn: 'লক্ষ্যমাত্রা: ১টি ৮-ইঞ্চি চিল্ড চকোলেট চিজকেক (~১.২ কেজি / ৮ স্লাইস)',
          tables: [
            {
              titleEn: '1. Base Crust',
              titleBn: '১. বেস ক্রাস্ট',
              rows: [
                { itemEn: 'Oreo Cookie Crumbs (cream removed/light)', itemBn: 'ওরিও বিস্কুট গুঁড়া', qtyEn: '180 g', qtyBn: '১৮০ গ্রাম', noteEn: 'Fine processor pulse', noteBn: 'মিহি গুঁড়া' },
                { itemEn: 'Roasted Crushed Peanuts', itemBn: 'ভাজা চিনাবাদাম কুচি', qtyEn: '65 g', qtyBn: '৬৫ গ্রাম', noteEn: 'Medium crunch grit', noteBn: 'মাঝারি দানা' },
                { itemEn: 'Melted Unsalted Butter', itemBn: 'গলানো মাখন', qtyEn: '85 g', qtyBn: '৮৫ গ্রাম', noteEn: 'Bind evenly', noteBn: 'সমানভাবে মেশানো' },
                { itemEn: 'Sea Salt Pinch', itemBn: 'লবণ', qtyEn: '2 g', qtyBn: '২ গ্রাম', noteEn: 'Balances cocoa sweetness', noteBn: 'মিষ্টির ব্যালান্স' }
              ]
            },
            {
              titleEn: '2. Main Layer',
              titleBn: '২. মেইন চকোলেট লেয়ার',
              rows: [
                { itemEn: 'Cream Cheese (softened)', itemBn: 'ক্রিম চিজ', qtyEn: '450 g', qtyBn: '৪৫০ গ্রাম', noteEn: 'Beat silky smooth', noteBn: 'মসৃণ করে ফেটানো' },
                { itemEn: 'Melted Dark Chocolate (cool-warm)', itemBn: 'গলানো ডার্ক চকোলেট', qtyEn: '220 g', qtyBn: '২২০ গ্রাম', noteEn: '38–40°C before folding', noteBn: '৩৮–৪০°C তাপমাত্রায় মেশানো' },
                { itemEn: 'Cold Heavy Whipping Cream', itemBn: 'ঠান্ডা হুইপিং ক্রিম', qtyEn: '200 ml', qtyBn: '২০০ মি.লি.', noteEn: 'Soft peaks folded gently', noteBn: 'সফট পিক ফোল্ড' },
                { itemEn: 'Icing Sugar', itemBn: 'আইসিং সুগার', qtyEn: '95 g', qtyBn: '৯৫ গ্রাম', noteEn: 'Sifted', noteBn: 'চেলে নেওয়া' },
                { itemEn: 'Dutch Cocoa Powder + Espresso Pinch', itemBn: 'কোকো পাউডার + এসপ্রেসো', qtyEn: '18 g + 2 g', qtyBn: '১৮ গ্রাম + ২ গ্রাম', noteEn: 'Deepens roast tone', noteBn: 'ডার্ক স্বাদ বাড়ায়' }
              ]
            },
            {
              titleEn: '3. Chocolate Ganache',
              titleBn: '৩. চকোলেট গানাশ',
              rows: [
                { itemEn: 'Dark Chocolate Chips / Chopped', itemBn: 'ডার্ক চকোলেট চপড', qtyEn: '140 g', qtyBn: '১৪০ গ্রাম', noteEn: 'In heat-safe bowl', noteBn: 'হিট-সেফ বোলে' },
                { itemEn: 'Scalded Heavy Cream', itemBn: 'গরম হেভি ক্রিম', qtyEn: '125 ml', qtyBn: '১২৫ মি.লি.', noteEn: 'Rest 2 mins then stir smooth', noteBn: '২ মিনিট ঢেকে নেড়ে মসৃণ করা' },
                { itemEn: 'Unsalted Butter (gloss)', itemBn: 'মাখন (গ্লসের জন্য)', qtyEn: '12 g', qtyBn: '১২ গ্রাম', noteEn: 'Finish silky sheen', noteBn: 'চকচকে ফিনিশ' },
                { itemEn: 'Crushed Peanut & Chocolate Shaving Garnish', itemBn: 'ভাজা বাদাম ও চকোলেট শেভিং', qtyEn: '25 g', qtyBn: '২৫ গ্রাম', noteEn: 'Top edge ring', noteBn: 'সাজানোর জন্য' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: Oreo-Peanut Crust',
              titleBn: 'স্টেশন ১: ওরিও-বাদাম ক্রাস্ট',
              steps: [
                { id: 'hh03c-1', en: 'Pulse Oreo cookies + roasted peanuts, blend with melted butter and salt, press firmly into chilled 8-inch ring, and freeze 20 mins.', bn: 'ওরিও বিস্কুট ও ভাজা বাদাম গুঁড়া করে মাখন ও লবণ মিশিয়ে ৮-ইঞ্চি প্যানে চেপে ২০ মিনিট ফ্রিজে সেট করুন।' }
              ]
            },
            {
              titleEn: 'Station 2: Main Layer Assembly',
              titleBn: 'স্টেশন ২: মেইন লেয়ার তৈরি',
              steps: [
                { id: 'hh03c-2', en: 'Whip cream cheese, icing sugar, and cocoa smooth; fold in melted dark chocolate (never hot), then fold softly whipped cream.', bn: 'ক্রিম চিজ, আইসিং সুগার ও কোকো মসৃণ করে হালকা গরম ডার্ক চকোলেট এবং সফট হুইপড ক্রিম আলতোভাবে ফোল্ড করুন।' },
                { id: 'hh03c-3', en: 'Spread smooth onto cold Oreo-peanut base, level top with offset spatula, and chill 4 hours before glazing.', bn: 'ঠান্ডা ক্রাস্টের ওপর সমানভাবে বিছিয়ে লেভেল করুন এবং গানাশের আগে ৪ ঘণ্টা ফ্রিজে রাখুন।' }
              ]
            },
            {
              titleEn: 'Station 3: Ganache & Chilled QC',
              titleBn: 'স্টেশন ৩: গানাশ ও ঠান্ডা কিউসি',
              steps: [
                { id: 'hh03c-4', en: 'Pour warm ganache emulsion evenly over chilled cake, garnish with peanut crunch, set 2 hrs at 4°C, and slice with hot dry knife.', bn: 'ঠান্ডা কেকের ওপর গানাশ ঢেলে বাদাম দিয়ে সাজান; আরও ২ ঘণ্টা ৪°C-এ রেখে গরম শুকনো ছুরি দিয়ে ৮ স্লাইস কাটুন।' }
              ]
            }
          ],
          qcNoteEn: 'Clean slice release, Oreo-peanut crunch contrast & mirror ganache verified',
          qcNoteBn: 'স্লাইসের নিখুঁত সেট, ওরিও-বাদাম ক্রাঞ্চ ও গানাশের শাইন যাচাই সম্পন্ন'
        }
      ]
    }
  },

  {
    code: 'HH-HB01',
    menuCode: 'HH-HB01',
    image: 'src/assets/images/recipe_mozzarella_hashbrown_1798231388981.jpg',
    batchSizeEn: '12 pcs batch',
    batchSizeBn: '১২ পিস ব্যাচ',
    nameEn: 'Crispy Mozzarella Hash Brown',
    nameBn: 'ক্রিস্পি মোজারেলা হ্যাশ ব্রাউন',
    subtitleEn: 'Hand-shredded fresh potatoes pan-seared crisp around a stretchy melted mozzarella core.',
    subtitleBn: 'হাতে গ্রেট করা তাজা আলু আর ভেতরে গলানো মোজারেলা চিজের মচমচে প্যান-ফ্রাইড হ্যাশ ব্রাউন।',
    publicView: {
      storyEn: 'Made from fresh washed, starch-rinsed potato shreds—never frozen reconstituted flakes. Pressed dry and pan-seared crisp to order with a molten mozzarella center that pairs effortlessly with Dhaka Rolls, Khichuri, or late-night cravings.',
      storyBn: 'ফ্রোজেন প্রিমিক্স নয়—তাজা আলু হাতে গ্রেট করে বাড়তি স্টার্চ ও পানি নিংড়ে তৈরি। ভেতরে থাকে খাঁটি মোজারেলা চিজের লেয়ার, যা অর্ডারের সাথে সাথেই প্যানে ভেজে মচমচে করে পাঠানো হয়।',
      keyIngredientsEn: [
        'Fresh Potatoes',
        'Shredded Mozzarella Cheese',
        'Farm Egg Binder',
        'Cornstarch Crisp Dust',
        'Cracked Black Pepper',
        'Butter & Oil Sear'
      ],
      keyIngredientsBn: [
        'তাজা আলু',
        'মোজারেলা চিজ',
        'ডিম',
        'কর্নস্টার্চ',
        'গোলমরিচ গুঁড়া',
        'মাখন ও তেল'
      ],
      allergensEn: ['Dairy', 'Egg', 'Gluten'],
      allergensBn: ['দুগ্ধজাত', 'ডিম', 'গ্লুটেন'],
      hygieneBadgesEn: ['Hand-Shredded Fresh', 'Pan-Seared to Order', 'Vented Crisp Packaging'],
      hygieneBadgesBn: ['তাজা গ্রেট করা আলু', 'অর্ডারের পর প্যান-ফ্রাই', 'ভেন্টেড ক্রিস্প প্যাকিং']
    },
    sopView: {
      batches: [
        {
          id: 'HH-HB01-12',
          tabLabelEn: '12 pcs Prep Batch (HH-HB01)',
          tabLabelBn: '১২ পিস ব্যাচ (HH-HB01)',
          yieldEn: 'Target Yield: 12 Stuffed Hash Browns (~95g each · 2 pcs per serving)',
          yieldBn: 'লক্ষ্যমাত্রা: ১২টি হ্যাশ ব্রাউন (প্রতিটি ~৯৫ গ্রাম · ২ পিস সার্ভিং)',
          tables: [
            {
              titleEn: 'Hash Brown Mix & Mozzarella Core (12 pcs)',
              titleBn: 'হ্যাশ ব্রাউন মিক্স ও মোজারেলা (১২ পিস)',
              rows: [
                { itemEn: 'Large Starchy Potatoes (peeled & shredded)', itemBn: 'বড় আলু (খোসা ছাড়িয়ে গ্রেট)', qtyEn: '1,200 g', qtyBn: '১,২০০ গ্রাম', noteEn: 'Rinse twice & wring bone-dry', noteBn: '২ বার ধুয়ে সম্পূর্ণ পানি নিংড়ানো' },
                { itemEn: 'Mozzarella Cheese (block/shredded)', itemBn: 'মোজারেলা চিজ', qtyEn: '240 g', qtyBn: '২৪০ গ্রাম', noteEn: '20g pocket per patty', noteBn: 'প্রতি প্যাটিতে ২০ গ্রাম ফিলিং' },
                { itemEn: 'Whole Beaten Egg', itemBn: 'ফেটানো ডিম', qtyEn: '1 pc (50 g)', qtyBn: '১টি (৫০ গ্রাম)', noteEn: 'Light binder', noteBn: 'বাইন্ডিংয়ের জন্য' },
                { itemEn: 'All-Purpose Flour + Cornstarch', itemBn: 'ময়দা + কর্নস্টার্চ', qtyEn: '35 g + 35 g', qtyBn: '৩৫ গ্রাম + ৩৫ গ্রাম', noteEn: 'Locks crisp exterior', noteBn: 'বাইরের ক্রিস্পি টেক্সচারের জন্য' },
                { itemEn: 'Garlic Powder + Cracked Black Pepper', itemBn: 'গার্লিক পাউডার + গোলমরিচ', qtyEn: '8 g + 6 g', qtyBn: '৮ গ্রাম + ৬ গ্রাম', noteEn: 'Freshly cracked', noteBn: 'টাটকা গুঁড়া' },
                { itemEn: 'Fine Salt', itemBn: 'লবণ', qtyEn: '14 g', qtyBn: '১৪ গ্রাম', noteEn: 'Add right before shaping', noteBn: 'শেপিংয়ের ঠিক আগে মেশানো' },
                { itemEn: 'Butter & Neutral Oil (Pan Sear)', itemBn: 'মাখন ও তেল (ভাজার জন্য)', qtyEn: '60 g + 80 ml', qtyBn: '৬০ গ্রাম + ৮০ মি.লি.', noteEn: 'Medium-high cast skillet', noteBn: 'মাঝারি-হাই হিটে ভাজা' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: Shred, Rinse & Squeeze Dry',
              titleBn: 'স্টেশন ১: গ্রেট ও পানি নিংড়ানো',
              steps: [
                { id: 'hb-1', en: 'Coarsely grate 1,200g potatoes, rinse in cold water until water runs clear, then twist firmly inside clean kitchen cloth to remove all moisture.', bn: '১,২০০ গ্রাম আলু মোটা গ্রেটারে গ্রেট করে ঠান্ডা পানিতে ধুয়ে পরিষ্কার কাপড়ে শক্ত করে চেপে সব পানি ঝরিয়ে নিন।' }
              ]
            },
            {
              titleEn: 'Station 2: Season, Bind & Cheese Core',
              titleBn: 'স্টেশন ২: বাইন্ডিং ও চিজ স্টাফিং',
              steps: [
                { id: 'hb-2', en: 'Toss dry potato shreds with flour, cornstarch, garlic powder, black pepper, salt, and beaten egg.', bn: 'শুকনো আলুর সাথে ময়দা, কর্নস্টার্চ, গার্লিক পাউডার, গোলমরিচ, লবণ ও ডিম মিশিয়ে নিন।' },
                { id: 'hb-3', en: 'Layer 40g potato mix on parchment, center 20g mozzarella, cap with 35g potato mix, and press oval edge sealed.', bn: 'পার্চমেন্টে ৪০ গ্রাম আলু বিছিয়ে মাঝে ২০ গ্রাম মোজারেলা দিন; ওপরে ৩৫ গ্রাম আলু দিয়ে ওভাল শেপে চেপে সিল করুন।' }
              ]
            },
            {
              titleEn: 'Station 3: Pan Sear & Dispatch QC',
              titleBn: 'স্টেশন ৩: প্যান-ফ্রাই ও কিউসি',
              steps: [
                { id: 'hb-4', en: 'Pan-sear in butter-oil blend 4–5 mins per side at medium heat until deep golden crisp and cheese melts through without leaking; pack in vented box.', bn: 'মাখন-তেলের মিশ্রণে মাঝারি আঁচে প্রতি পাশ ৪–৫ মিনিট সোনালি ও মচমচে করে ভেজে ভেন্টেড বক্সে প্যাক করুন।' }
              ]
            }
          ],
          qcNoteEn: 'Golden crisp crust & stretchy melted mozzarella center verified',
          qcNoteBn: 'সোনালি মচমচে ক্রাস্ট ও গলানো মোজারেলা চিজের স্ট্রেচ যাচাই সম্পন্ন'
        }
      ]
    }
  },

  {
    code: 'NP-01',
    menuCode: 'NP-01',
    image: '/images/pasta/np-01-tuna-cream-pasta.jpg',
    batchSizeEn: 'Oven-Broiled Foil Tray',
    batchSizeBn: 'ওভেন-ব্রয়েলড ফয়েল ট্রে',
    nameEn: 'Garlic-Chili Tuna Cream Pasta',
    nameBn: 'গার্লিক-চিলি টুনা ক্রিম পাস্তা',
    subtitleEn: 'Signature butter-and-ghee cooked tuna pasta loaded with crushed garlic, green chili, velvety cream sauce, and broiled mozzarella crust.',
    subtitleBn: 'বাটার ও ঘিতে ভাজা রসুন-কাঁচামরিচে লোডেড টুনা ক্রিম পাস্তা, উপরে ব্রয়েলড মোজারেলা।',
    publicView: {
      storyEn: 'Comfort pasta meets Bangladeshi kitchen aromatics: tender canned tuna chunks folded into velvety Arla cream cheese, stretchy mozzarella, tangy sour curd balance, sautéed onions and garlic, fresh red and green chillies, cracked black pepper, and a generous swirl of pure cow ghee.',
      storyBn: 'দেশি সুবাস ও ক্রিমি পাস্তার এক অনন্য মেলবন্ধন। ক্যানড টুনা মাছের ফ্লেকস, আরলা ক্রিম চিজ, মোজারেলা, সামান্য টক দই, ভাজা পেঁয়াজ-রসুন, লাল ও সবুজ কাঁচা মরিচ এবং খাঁটি গাওয়া ঘিয়ের অ্যারোমায় তৈরি।',
      keyIngredientsEn: [
        'Canned Tuna',
        'Al Dente Penne Pasta',
        'Arla Cream Cheese',
        'Shredded Mozzarella',
        'Pure Cow Ghee',
        'Sour Curd',
        'Garlic & Onions',
        'Green & Red Chillies'
      ],
      keyIngredientsBn: [
        'ক্যানড টুনা',
        'পেন্নে পাস্তা',
        'আরলা ক্রিম চিজ',
        'মোজারেলা চিজ',
        'খাঁটি গাওয়া ঘি',
        'টক দই',
        'রসুন ও পেঁয়াজ',
        'লাল ও সবুজ কাঁচা মরিচ'
      ],
      allergensEn: ['Fish', 'Dairy', 'Gluten'],
      allergensBn: ['মাছ', 'দুগ্ধজাত', 'গ্লুটেন'],
      hygieneBadgesEn: ['Cooked Fresh Per Order', 'Pure Ghee Aroma', 'Thermal Bowl Seal'],
      hygieneBadgesBn: ['অর্ডারের পর ফ্রেশ রান্না', 'খাঁটি ঘি ব্যবহার', 'থার্মাল বোল সিল']
    },
    sopView: {
      batches: [
        {
          id: 'NP-01-SINGLE',
          tabLabelEn: 'Single Foil Tray (NP-01)',
          tabLabelBn: 'সিঙ্গেল ফয়েল ট্রে ব্যাচ (NP-01)',
          yieldEn: 'Target Yield: 1 × Oven-Broiled Foil Tray',
          yieldBn: 'লক্ষ্যমাত্রা: ১টি ওভেন-ব্রয়েলড ফয়েল ট্রে',
          tables: [
            {
              titleEn: 'Exact Measured Ingredients (Per Bowl)',
              titleBn: 'সঠিক পরিমাপ (প্রতি বোলের জন্য)',
              rows: [
                { itemEn: 'Canned Tuna (drained)', itemBn: 'ক্যানড টুনা (পানি/তেল ঝরানো)', qtyEn: '185 g', qtyBn: '১৮৫ গ্রাম', noteEn: 'Flaked gently, intact chunks', noteBn: 'বড় ফ্লেকস রাখা' },
                { itemEn: 'Pasta (Dry Penne)', itemBn: 'শুকনো পাস্তা', qtyEn: '150 g', qtyBn: '১৫০ গ্রাম', noteEn: 'Boil salted al dente (~9 mins)', noteBn: 'লবণ পানিতে আল ডেন্তে (~৯ মি.)' },
                { itemEn: 'Arla Cream Cheese', itemBn: 'আরলা ক্রিম চিজ', qtyEn: '2 tbsp', qtyBn: '২ টেবিল চামচ', noteEn: 'Creamy sauce base', noteBn: 'ক্রিমি সসের বেস' },
                { itemEn: 'Mozzarella Cheese', itemBn: 'মোজারেলা চিজ', qtyEn: '100 g', qtyBn: '১০০ গ্রাম', noteEn: 'Fold & top melt', noteBn: 'ভেতরে ও ওপরে মেল্ট' },
                { itemEn: 'Pure Cow Ghee', itemBn: 'খাঁটি ঘি', qtyEn: '50 g', qtyBn: '৫০ গ্রাম', noteEn: 'Sauté aromatics & gloss finish', noteBn: 'মসলা ভাজা ও অ্যারোমা ফিনিশ' },
                { itemEn: 'Sour Curd (Tok Doi)', itemBn: 'টক দই', qtyEn: '1 tbsp', qtyBn: '১ টেবিল চামচ', noteEn: 'Whisked smooth', noteBn: 'ফেটিয়ে নেওয়া' },
                { itemEn: 'Sugar', itemBn: 'চিনি', qtyEn: '2 tbsp', qtyBn: '২ টেবিল চামচ', noteEn: 'Sweet-savory glaze balance', noteBn: 'মিষ্টি-নোনতা ব্যালান্স' },
                { itemEn: 'Salt', itemBn: 'লবণ', qtyEn: '1 tsp', qtyBn: '১ চা চামচ', noteEn: 'Check after pasta water', noteBn: 'পাস্তার লবণ বুঝে দিন' },
                { itemEn: 'Garlic (finely minced)', itemBn: 'রসুন কুচি', qtyEn: '2 tbsp', qtyBn: '২ টেবিল চামচ', noteEn: 'Do not burn', noteBn: 'সোনালি কিন্তু পোড়া নয়' },
                { itemEn: 'Onion (sliced)', itemBn: 'পেঁয়াজ কুচি', qtyEn: '3 tbsp', qtyBn: '৩ টেবিল চামচ', noteEn: 'Soft caramel edge', noteBn: 'নরম ক্যারামেল ভাব' },
                { itemEn: 'Green & Red Chillies (sliced)', itemBn: 'লাল ও সবুজ কাঁচা মরিচ', qtyEn: '4–5 pcs', qtyBn: '৪–৫টি', noteEn: 'Fresh heat & visual contrast', noteBn: 'ঝাল ও রঙের জন্য' },
                { itemEn: 'Cracked Black Pepper', itemBn: 'গোলমরিচ গুঁড়া', qtyEn: 'To taste', qtyBn: 'স্বাদমতো', noteEn: 'Fresh cracked finish', noteBn: 'সবার শেষে ছড়ানো' }
              ]
            }
          ],
          stations: [
            {
              titleEn: 'Station 1: Boil & Aromatics Prep',
              titleBn: 'স্টেশন ১: পাস্তা সেদ্ধ ও কাটিং',
              steps: [
                { id: 'tp-1', en: 'Boil 150g pasta in salted water to al dente; reserve 60ml starchy pasta water. Drain 185g canned tuna cleanly.', bn: '১৫০ গ্রাম পাস্তা লবণ পানিতে আল ডেন্তে সেদ্ধ করে ৬০ মি.লি. পানি আলাদা রাখুন। ১৮৫ গ্রাম টুনা পানি ঝরিয়ে নিন।' },
                { id: 'tp-2', en: 'Mince 2 tbsp garlic, slice 3 tbsp onion and 4–5 green/red chillies; measure 50g ghee, 2 tbsp Arla cream cheese, 100g mozzarella & 1 tbsp sour curd.', bn: '২ টেবিল চামচ রসুন, ৩ টেবিল চামচ পেঁয়াজ ও ৪–৫টি মরিচ কেটে বাকি সব উপকরণ মেপে রাখুন।' }
              ]
            },
            {
              titleEn: 'Station 2: Ghee & Cream Cheese Emulsion',
              titleBn: 'স্টেশন ২: ঘি ও ক্রিম চিজ সস',
              steps: [
                { id: 'tp-3', en: 'Melt 50g ghee in wide skillet; sauté 3 tbsp onion and 2 tbsp garlic until fragrant, then add sliced chillies.', bn: 'প্যানে ৫০ গ্রাম ঘি গরম করে ৩ টেবিল চামচ পেঁয়াজ ও ২ টেবিল চামচ রসুন ভেজে মরিচ দিন।' },
                { id: 'tp-4', en: 'Lower heat; whisk in 2 tbsp Arla cream cheese, 1 tbsp sour curd, 2 tbsp sugar, 1 tsp salt, and a splash of pasta water into a glossy sauce.', bn: 'আঁচ কমিয়ে ২ টেবিল চামচ আরলা ক্রিম চিজ, ১ টেবিল চামচ টক দই, ২ টেবিল চামচ চিনি, ১ চা চামচ লবণ ও সামান্য পাস্তা পানি মিশিয়ে ক্রিমি সস বানান।' }
              ]
            },
            {
              titleEn: 'Station 3: Tuna Fold, Melt & QC',
              titleBn: 'স্টেশন ৩: টুনা, মোজারেলা ও কিউসি',
              steps: [
                { id: 'tp-5', en: 'Toss pasta, 185g flaked tuna, and 100g mozzarella gently in the emulsion until cheese stretches; finish with black pepper and seal hot bowl.', bn: 'পাস্তা, ১৮৫ গ্রাম টুনা ও ১০০ গ্রাম মোজারেলা সসে আলতোভাবে মিশিয়ে চিজ গলান; গোলমরিচ ছড়িয়ে গরম বোল সিল করুন।' }
              ]
            }
          ],
          qcNoteEn: 'Al dente pasta bite, pure ghee aroma & creamy tuna balance verified',
          qcNoteBn: 'পাস্তার টেক্সচার, ঘিয়ের সুবাস ও ক্রিমি টুনার স্বাদ যাচাই সম্পন্ন'
        }
      ]
    }
  }
];
