// ---------------------------------------------------------
// Hands & Head Food — Mirpur Cloud Kitchen Web App
// Powered by centralized window.KITCHEN_DATA (js/kitchenData.js)
// Features:
//  - Live EN / বাং bilingual synchronization
//  - 8-slide GPU-accelerated Hero Carousel
//  - Categorized Menu with live batch remaining counts & steppers
//  - 400g Glass Jar Doi Showcase + -৳25 Empty Jar Return stepper
//  - Slide-out Direct-Order Cart Drawer & WhatsApp Checkout
//  - Mirpur Delivery Zones, FAQ Accordion, Masonry Gallery & Story Sharing
// ---------------------------------------------------------

(function () {
  var LANG_STORAGE_KEY = 'hh-lang';
  var ORDER_STORAGE_KEY = 'hh-order-state-v1';

  var DATA = window.KITCHEN_DATA || {};
  var STORE = DATA.store || {
    whatsappNumber: '8801700000000',
    bkashNumber: '01700-000000',
    nagadNumber: '01700-000000',
    paymentLabelEn: 'bKash / Nagad Personal',
    paymentLabelBn: 'বিকাশ / নগদ পার্সোনাল',
    jarReturnDiscount: 25,
    deliveryHoursEn: 'Daily Batches · 12:30 PM – 9:30 PM · Mirpur, Dhaka',
    deliveryHoursBn: 'দৈনিক ব্যাচ · দুপুর ১২:৩০ – রাত ৯:৩০ · মিরপুর, ঢাকা',
    googleReviewUrl: '#order'
  };

  var HERO_SLIDES = Array.isArray(DATA.heroSlides) ? DATA.heroSlides : [];
  var FOOD_MISSIONS = Array.isArray(DATA.foodMissions) ? DATA.foodMissions : [];
  var MENU_CATEGORIES = Array.isArray(DATA.menuCategories) ? DATA.menuCategories : [];
  var PASTA_SUB_FILTERS = Array.isArray(DATA.pastaSubFilters) ? DATA.pastaSubFilters : [];
  var PASTA_UPSELL = DATA.pastaUpsell || null;
  var PASTA_IMAGE_MAP = DATA.pastaImageMap || {};
  var MENU_ITEMS = Array.isArray(DATA.menuItems) ? DATA.menuItems.slice() : [];
  var DESSERTS_DATA = window.DESSERTS_DATA || {};
  var DESSERT_SLIDES = Array.isArray(DESSERTS_DATA.slides) ? DESSERTS_DATA.slides : [];
  var DESSERT_FILTERS = Array.isArray(DESSERTS_DATA.filters) ? DESSERTS_DATA.filters : [];
  var DESSERT_ITEMS = Array.isArray(DESSERTS_DATA.items) ? DESSERTS_DATA.items : [];
  if (DESSERT_ITEMS.length) {
    DESSERT_ITEMS.forEach(function (dItem) {
      var exists = MENU_ITEMS.some(function (m) { return m.code === dItem.code; });
      if (!exists) MENU_ITEMS.push(dItem);
    });
  }
  var PANTRY_DATA = window.PANTRY_DATA || {};
  var PANTRY_SLIDES = Array.isArray(PANTRY_DATA.slides) ? PANTRY_DATA.slides : [];
  var PANTRY_ITEMS = Array.isArray(PANTRY_DATA.items) ? PANTRY_DATA.items : [];
  var PANTRY_CART_ITEMS = Array.isArray(PANTRY_DATA.cartItems) ? PANTRY_DATA.cartItems : [];
  var SCALE_B2B_CARDS = Array.isArray(PANTRY_DATA.scaleCards) ? PANTRY_DATA.scaleCards : [];
  if (PANTRY_CART_ITEMS.length) {
    PANTRY_CART_ITEMS.forEach(function (pItem) {
      var exists = MENU_ITEMS.some(function (m) { return m.code === pItem.code; });
      if (!exists) MENU_ITEMS.push(pItem);
    });
  }
  var SANDWICH_PACKAGING = Array.isArray(DATA.sandwichPackaging) ? DATA.sandwichPackaging : [];
  var CART_UPSELLS = Array.isArray(DATA.cartUpsells) ? DATA.cartUpsells : [];
  var MIRPUR_ZONES = Array.isArray(DATA.mirpurZones) ? DATA.mirpurZones : [];
  var DELIVERY_SLOTS = Array.isArray(DATA.deliverySlots) ? DATA.deliverySlots : [];
  var FAQ_ITEMS = Array.isArray(DATA.faqItems) ? DATA.faqItems : [];
  var RECIPES = Array.isArray(window.RECIPES_DATA) ? window.RECIPES_DATA : [];
  var SOP_CHECKLIST_KEY = 'hh-sop-checks-v1';
  var SOP_SESSION_KEY = 'hh-sop-unlocked';

  var heroActiveIndex = 0;
  var heroSyncLangFn = null;
  var dessertSlideIndex = 0;
  var dessertSliderSyncLangFn = null;
  var activeDessertFilter = 'all';
  var pantrySlideIndex = 0;
  var pantrySliderSyncLangFn = null;
  var pantrySelectedVariant = {
    'DP-01': 'cup',
    'DP-02': 'cup',
    'DP-03': 'cup',
    'DP-04': 'cup'
  };
  var activeMenuCategory = 'all';
  var activePastaSubFilter = 'all';
  var activeDropId = STORE.activeDropId || 'RD-01';
  var activeRecipeCode = RECIPES[0] ? RECIPES[0].code : 'HH-S01';
  var activeSopBatchByRecipe = {};
  var recipeViewMode = 'public'; // 'public' | 'staff'
  var sopUnlocked = loadSopUnlocked();
  var sopChecklistState = loadSopChecklistState();
  var openFaqIndex = 0;
  var currentLightboxIndex = -1;
  var visibleGalleryCards = [];
  var currentMeltsLightboxIndex = -1;
  var meltsLightboxItems = [];
  var meltsLightboxZoomed = false;
  var currentDessertsLightboxIndex = -1;
  var dessertsLightboxItems = [];
  var dessertsLightboxZoomed = false;
  var currentPantryLightboxIndex = -1;
  var pantryLightboxItems = [];
  var pantryLightboxZoomed = false;
  var currentStoryLightboxIndex = -1;
  var storyLightboxZoomed = false;

  // =========================================================
  // MOROK 15-PHOTO CAMPAIGN SHOWCASE (ZERO REPEATED IMAGES)
  // Set A (Hero): 28, 29, 30, 31, 32
  // Set B (Every Angle Macro): 27, 26, 25, 24, 23
  // Set C (Quick Order Catalog): 22, 20, 19, 18, 17
  // =========================================================
  var CAMPAIGN_HERO_SLIDES = [
    {
      sku: 'HH-R01',
      categoryLabelEn: 'Roll',
      categoryLabelBn: 'রোল',
      image: '/assets/aistudio/Gemini_Generated_Image_28__1999484f.jpeg',
      objectPosition: '50% 8%',
      accent: '#D62828',
      surface: '#241717',
      fallbackPrice: 195,
      alt: 'Smiling woman holding crisp Dhaka Chicken Roll in signature মোড়ক wrap',
      titleEn: 'Crisp. Flaky. Wrapped.',
      titleBn: 'মচমচে ঢাকা রোল',
      subtitleEn: 'Slim natural Dhaka chicken roll in signature মোড়ক wrap.',
      subtitleBn: 'সিগনেচার মোড়ক র‍্যাপে মচমচে ঢাকা চিকেন রোল।'
    },
    {
      sku: 'MP-03',
      categoryLabelEn: 'Noodles',
      categoryLabelBn: 'নুডলস',
      image: '/assets/aistudio/Gemini_Generated_Image_29__4fdb3a83.jpeg',
      objectPosition: '50% 8%',
      accent: '#0F5A42',
      surface: '#112621',
      fallbackPrice: 270,
      alt: 'Smiling woman lifting steaming Chili-Garlic Street Noodles from kraft মোড়ক bowl',
      titleEn: 'Street Heat, Bowl Ready.',
      titleBn: 'চিলি-গার্লিক নুডলস',
      subtitleEn: 'Chili-Garlic Street Noodles • ৳270',
      subtitleBn: 'চিলি-গার্লিক স্ট্রিট নুডলস • ৳২৭০'
    },
    {
      sku: 'SW-02',
      categoryLabelEn: 'Sandwich',
      categoryLabelBn: 'স্যান্ডউইচ',
      image: '/assets/aistudio/Gemini_Generated_Image_30__e8f43c02.jpeg',
      objectPosition: '50% 8%',
      accent: '#C6AA88',
      surface: '#231D15',
      fallbackPrice: 195,
      alt: 'Smiling woman enjoying butter-toasted Keema-Egg Melt in মোড়ক belt',
      titleEn: 'Melted to the Edge.',
      titleBn: 'কিমা-এগ বাটার মেল্ট',
      subtitleEn: 'Butter-toasted Keema-Egg Melt • ৳195',
      subtitleBn: 'বাটার-টোস্টেড কিমা-এগ মেল্ট • ৳১৯৫'
    },
    {
      sku: 'HH-K03',
      categoryLabelEn: 'Khichuri',
      categoryLabelBn: 'খিচুড়ি',
      image: '/assets/aistudio/Gemini_Generated_Image_31__2e3b1f65.jpeg',
      objectPosition: '50% 8%',
      accent: '#B54A30',
      surface: '#251914',
      fallbackPrice: 350,
      alt: 'Smiling woman holding white plate of Jhorjhore Khichuri and Beef Bhuna with মোড়ক card',
      titleEn: 'Jhorjhore, Never Mushy.',
      titleBn: 'ঝরঝরে ভুনা খিচুড়ি',
      subtitleEn: 'Separate-grain Khichuri & Beef Bhuna on a clean white plate.',
      subtitleBn: 'সাদা প্লেটে ঝরঝরে খিচুড়ি ও ধীমে আঁচে রান্না বিফ ভুনা।'
    },
    {
      sku: 'CC-01',
      categoryLabelEn: 'Dessert',
      categoryLabelBn: 'ডেজার্ট',
      image: '/assets/aistudio/Gemini_Generated_Image_32__05b3a937.jpeg',
      objectPosition: '50% 8%',
      accent: '#D62828',
      surface: '#1E1A18',
      fallbackPrice: 280,
      alt: 'Smiling woman holding spoonful of Royal Nut Cheesecake with মোড়ক box',
      titleEn: 'Ruby. Creamy. Royal.',
      titleBn: 'রয়্যাল নাট চিজকেক',
      subtitleEn: 'Royal Nut Cheesecake Slice • ৳280',
      subtitleBn: 'রয়্যাল নাট চিজকেক স্লাইস • ৳২৮০'
    },
    {
      sku: 'MOROK',
      isBrandSlide: true,
      ctaTargetId: 'how-we-make-it',
      categoryLabelEn: '3-Layer Pack',
      categoryLabelBn: '৩-স্তর প্যাকিং',
      priceTextEn: 'Sealed Hot',
      priceTextBn: 'গরম সিলড',
      image: '/images/morok-slide-01.jpg',
      objectPosition: '50% 45%',
      accent: '#D62828',
      surface: '#191412',
      fallbackPrice: 0,
      alt: 'MOROK aluminum foil inner wrap, kraft sleeve, and Dhaka heritage delivery box',
      titleEn: 'Wrapped Right, Sealed Hot.',
      titleBn: 'গরম ও নিখুঁত মোড়ক',
      subtitleEn: 'Foil inner wrap, branded kraft sleeve, and Dhaka-heritage outer box.',
      subtitleBn: 'ভেতরে অ্যালুমিনিয়াম ফয়েল, ক্রাফট স্লিভ ও ঢাকাইয়া হেরিটেজ বক্স।'
    },
    {
      sku: 'DJ-01',
      categoryLabelEn: 'Doi 400g',
      categoryLabelBn: 'দই ৪০০ গ্রাম',
      image: '/images/morok-slide-07.jpg',
      objectPosition: '50% 50%',
      accent: '#0F5A42',
      surface: '#162019',
      fallbackPrice: 240,
      alt: 'MOROK 400g Glass Jar Classic Mishti Doi with return credit badge',
      titleEn: 'Zero Plastic. Pure Doi.',
      titleBn: '৪০০ গ্রাম গ্লাস জার মিষ্টি দই',
      subtitleEn: 'Classic Mishti Doi • Return empty jar for ৳25 off next order.',
      subtitleBn: 'ক্লাসিক মিষ্টি দই • খালি জার ফেরতে পরবর্তী অর্ডারে ৳২৫ ছাড়।'
    },
    {
      sku: 'RD-01',
      categoryLabelEn: 'Regional Drop',
      categoryLabelBn: 'রিজিওনাল ড্রপ',
      image: '/images/morok-slide-08.jpg',
      objectPosition: '50% 50%',
      accent: '#B54A30',
      surface: '#211812',
      fallbackPrice: 390,
      alt: 'MOROK Goaland Steamer Curry and Chui Jhal Regional Heritage Beef Drops',
      titleEn: 'Bold Regional Beef Drops.',
      titleBn: 'রিজিওনাল হেরিটেজ বিফ ড্রপস',
      subtitleEn: 'Goaland Steamer Curry, Chui Jhal & Shatkora in weekend small batches.',
      subtitleBn: 'গোয়ালন্দ স্টিমার কারি, চুইঝাল ও সাতকড়া—সীমিত উইকেন্ড ব্যাচে।'
    }
  ];

  var CAMPAIGN_ANGLE_CARDS = [
    {
      sku: 'HH-R01',
      fallbackPrice: 195,
      image: '/assets/aistudio/Gemini_Generated_Image_27__23166f6e.jpeg',
      objectPosition: '50% 50%',
      badgeEn: 'TOP-DOWN 90°',
      badgeBn: 'টপ-ডাউন ৯০°',
      titleEn: 'Flake & Foil',
      titleBn: 'ফ্লেক ও ফয়েল',
      productEn: 'Dhaka Chicken Roll',
      productBn: 'ঢাকা চিকেন রোল',
      descEn: 'Overhead 90° study of crisp flaky paratha tucked inside signature মোড়ক parchment wrap.',
      descBn: 'সিগনেচার মোড়ক পার্চমেন্ট র‍্যাপে মচমচে পরোটার ৯০° ওভারহেড ভিউ।'
    },
    {
      sku: 'MP-03',
      fallbackPrice: 270,
      image: '/assets/aistudio/Gemini_Generated_Image_26__db5c7be4.jpeg',
      objectPosition: '50% 42%',
      badgeEn: 'LOW RIM VIEW',
      badgeBn: 'লো রিম ভিউ',
      titleEn: 'Steam & Spice',
      titleBn: 'স্টিম ও স্পাইস',
      productEn: 'Chili-Garlic Street Noodles',
      productBn: 'চিলি-গার্লিক স্ট্রিট নুডলস',
      descEn: 'Worm’s-eye rim perspective capturing rising steam, chili oil sheen, and toasted sesame.',
      descBn: 'ক্রাফট বোলের ধার থেকে ধোঁয়া ওঠা চিলি-গার্লিক নুডলস ও তিলের ঘ্রাণ।'
    },
    {
      sku: 'SW-02',
      fallbackPrice: 195,
      image: '/assets/aistudio/Gemini_Generated_Image_25__3b82d1f5.jpeg',
      objectPosition: '50% 50%',
      badgeEn: 'DUTCH TILT',
      badgeBn: 'ডাচ টিল্ট',
      titleEn: 'Cheese Pull Layers',
      titleBn: 'চিজ পুল লেয়ারস',
      productEn: 'Keema-Egg Melt',
      productBn: 'কিমা-এগ মেল্ট',
      descEn: 'Diagonal cross-section revealing golden sourdough, spiced keema, fluffy egg, and melted cheese.',
      descBn: 'সোনালি টোস্টের ভেতর মশলা কিমা, ডিম, কাঁচামরিচ ও গলানো চিজের স্তর।'
    },
    {
      sku: 'HH-K03',
      fallbackPrice: 350,
      image: '/assets/aistudio/Gemini_Generated_Image_24__1121f307.jpeg',
      objectPosition: '50% 48%',
      badgeEn: '45° REVERSE',
      badgeBn: '৪৫° রিভার্স',
      titleEn: 'Grain & Bhuna',
      titleBn: 'ঝরঝরে চাল ও ভুনা',
      productEn: 'Jhorjhore Khichuri & Beef Bhuna',
      productBn: 'ঝরঝরে খিচুড়ি ও বিফ ভুনা',
      descEn: 'Over-the-shoulder view of separate-grain golden khichuri paired beside slow-braised beef bhuna.',
      descBn: 'সাদা প্লেটে প্রতিটি আলাদা দানা ঝরঝরে খিচুড়ি ও কষানো বিফ ভুনা।'
    },
    {
      sku: 'CC-01',
      fallbackPrice: 280,
      image: '/assets/aistudio/Gemini_Generated_Image_23__2c31b983.jpeg',
      objectPosition: '50% 50%',
      badgeEn: 'BACKLIT MACRO',
      badgeBn: 'ব্যাকলিট ম্যাক্রো',
      titleEn: 'Ruby Glaze Glow',
      titleBn: 'রুবি গ্লেজ গ্লো',
      productEn: 'Royal Nut Cheesecake',
      productBn: 'রয়্যাল নাট চিজকেক',
      descEn: 'Low backlit close-up catching translucent ruby pomegranate glaze, pistachios, and almonds.',
      descBn: 'ব্যাকলিট ক্লোজ-আপে ঝকঝকে ডালিমের রুবি গ্লেজ, পেস্তা ও কাঠবাদাম।'
    }
  ];

  var CAMPAIGN_CATALOG_FILTERS = [
    { id: 'all', labelEn: 'All', labelBn: 'সব' },
    { id: 'rolls', labelEn: 'Rolls', labelBn: 'রোল' },
    { id: 'noodles', labelEn: 'Noodles', labelBn: 'নুডলস' },
    { id: 'sandwich', labelEn: 'Sandwich', labelBn: 'স্যান্ডউইচ' },
    { id: 'khichuri', labelEn: 'Khichuri', labelBn: 'খিচুড়ি' },
    { id: 'dessert', labelEn: 'Dessert', labelBn: 'ডেজার্ট' }
  ];

  var CAMPAIGN_CATALOG_ITEMS = [
    {
      sku: 'HH-R01',
      filter: 'rolls',
      categoryLabelEn: 'Rolls',
      categoryLabelBn: 'রোল',
      fallbackPrice: 195,
      image: '/assets/aistudio/Gemini_Generated_Image_22__ed2ef1fe.jpeg',
      objectPosition: '50% 30%',
      nameEn: 'Dhaka Chicken Roll',
      nameBn: 'ঢাকা চিকেন রোল',
      descEn: 'Slim flaky paratha wrapped with spiced roasted chicken in মোড়ক parchment.',
      descBn: 'মোড়ক পার্চমেন্টে মশলাদার রোস্টেড চিকেন ও মচমচে পরোটা রোল।'
    },
    {
      sku: 'MP-03',
      filter: 'noodles',
      categoryLabelEn: 'Noodles',
      categoryLabelBn: 'নুডলস',
      fallbackPrice: 270,
      image: '/assets/aistudio/Gemini_Generated_Image_20__48383665.jpeg',
      objectPosition: '50% 25%',
      nameEn: 'Chili-Garlic Street Noodles',
      nameBn: 'চিলি-গার্লিক স্ট্রিট নুডলস',
      descEn: 'Fiery garlic chili oil, toasted sesame, and scallions in vented kraft bowl.',
      descBn: 'ভেন্টেড ক্রাফট বোলে চিলি-গার্লিক অয়েল, তিল ও স্প্রিং অনিয়ন নুডলস।'
    },
    {
      sku: 'SW-02',
      filter: 'sandwich',
      categoryLabelEn: 'Sandwich',
      categoryLabelBn: 'স্যান্ডউইচ',
      fallbackPrice: 195,
      image: '/assets/aistudio/Gemini_Generated_Image_19__9eea11ab.jpeg',
      objectPosition: '50% 14%',
      nameEn: 'Keema-Egg Butter Melt',
      nameBn: 'কিমা-এগ বাটার মেল্ট',
      descEn: 'Golden butter-toasted sourdough melt with spiced keema, egg, and green chili.',
      descBn: 'সোনালি বাটার-টোস্টেড সাওয়ারডোতে মশলা কিমা, ডিম ও কাঁচামরিচ মেল্ট।'
    },
    {
      sku: 'HH-K03',
      filter: 'khichuri',
      categoryLabelEn: 'Khichuri',
      categoryLabelBn: 'খিচুড়ি',
      fallbackPrice: 350,
      image: '/assets/aistudio/Gemini_Generated_Image_18__11ce3cf6.jpeg',
      objectPosition: '50% 35%',
      nameEn: 'Jhorjhore Khichuri & Beef Bhuna',
      nameBn: 'ঝরঝরে ভুনা খিচুড়ি ও বিফ',
      descEn: 'Dry separate-grain golden khichuri plated cleanly beside slow-cooked beef bhuna.',
      descBn: 'সাদা প্লেটে ঝরঝরে সোনালি খিচুড়ি ও ধীমে আঁচে রান্না বিফ ভুনা।'
    },
    {
      sku: 'CC-01',
      filter: 'dessert',
      categoryLabelEn: 'Dessert',
      categoryLabelBn: 'ডেজার্ট',
      fallbackPrice: 280,
      image: '/assets/aistudio/Gemini_Generated_Image_17__42256384.jpeg',
      objectPosition: '50% 25%',
      nameEn: 'Royal Nut Cheesecake',
      nameBn: 'রয়্যাল নাট চিজকেক',
      descEn: 'Velvety cheesecake slice crowned with ruby pomegranate glaze and pistachios.',
      descBn: 'ডালিমের রুবি গ্লেজ ও পেস্তায় সাজানো ভেলভেটি চিজকেক স্লাইস।'
    }
  ];

  var activeCatalogFilter = 'all';
  var catalogSortMode = 'featured'; // 'featured' | 'price-asc'
  var campaignLightboxState = { open: false, items: [], index: 0 };

  function getCampaignPrice(sku, fallbackPrice) {
    var item = getMenuItem(sku);
    return item && typeof item.price === 'number' ? item.price : (fallbackPrice || 0);
  }

  function bindInteractiveCardRole(el, onActivate) {
    if (!el || typeof onActivate !== 'function') return;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target && e.target.closest && e.target.closest('button')) return;
        e.preventDefault();
        onActivate(e);
      }
    });
  }

  function refreshResilientFallback(container, lang) {
    if (!container) return;
    var fb = container.querySelector('.morok-img-fallback');
    if (!fb) return;
    var l = lang || currentLang();
    var sku = container.dataset.fbSku || '';
    var titleEn = container.dataset.fbTitleEn || 'MOROK Dish';
    var titleBn = container.dataset.fbTitleBn || titleEn;
    var brandEl = fb.querySelector('.morok-fallback-brand');
    var titleEl = fb.querySelector('.morok-fallback-title');
    var noteEl = fb.querySelector('.morok-fallback-note');
    var btnTextEl = fb.querySelector('.morok-retry-label');
    if (brandEl) {
      brandEl.textContent = sku ? 'MOROK · মোড়ক · ' + sku : 'MOROK · মোড়ক';
    }
    if (titleEl) {
      titleEl.textContent = l === 'bn' ? titleBn : titleEn;
    }
    if (noteEl) {
      noteEl.textContent = l === 'bn' ? 'ছবি লোড করা যায়নি' : 'Image unavailable';
    }
    if (btnTextEl) {
      var retryBtn = fb.querySelector('.morok-retry-btn');
      var busy = retryBtn && retryBtn.classList.contains('is-retrying');
      btnTextEl.textContent = busy
        ? (l === 'bn' ? 'চেষ্টা হচ্ছে...' : 'Retrying...')
        : (l === 'bn' ? 'আবার চেষ্টা করুন' : 'Retry');
    }
  }

  function refreshAllResilientFallbacks(lang) {
    var l = lang || currentLang();
    var containers = document.querySelectorAll('.morok-img-resilient');
    containers.forEach(function (c) {
      refreshResilientFallback(c, l);
    });
  }

  function attachResilientImage(img, container, opts) {
    if (!img || !container) return;
    var o = opts || {};
    var cleanSrc = o.cleanSrc || img.getAttribute('src') || '';
    var theme = o.theme === 'light' ? 'light' : 'dark';

    container.classList.add('morok-img-resilient');
    container.dataset.fbSku = o.sku || '';
    container.dataset.fbTitleEn = o.titleEn || img.alt || 'MOROK Kitchen';
    container.dataset.fbTitleBn = o.titleBn || o.titleEn || img.alt || 'মোড়ক কিচেন';
    container.dataset.fbTheme = theme;
    if (cleanSrc) {
      container.dataset.fbCleanSrc = cleanSrc;
    }

    var fb = container.querySelector(':scope > .morok-img-fallback');
    if (!fb) {
      fb = document.createElement('div');
      fb.className = 'morok-img-fallback' + (theme === 'light' ? ' is-light' : '');
      fb.innerHTML =
        '<span class="morok-fallback-brand"></span>' +
        '<p class="morok-fallback-title"></p>' +
        '<p class="morok-fallback-note"></p>' +
        '<button type="button" class="morok-retry-btn">' +
          '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="23 4 23 10 17 10"></polyline>' +
            '<polyline points="1 20 1 14 7 14"></polyline>' +
            '<path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>' +
          '</svg>' +
          '<span class="morok-retry-label"></span>' +
        '</button>';

      var retryBtn = fb.querySelector('.morok-retry-btn');
      retryBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var srcToLoad = container.dataset.fbCleanSrc || cleanSrc;
        if (!srcToLoad) return;
        var nextTry = Number(container.dataset.fbRetryCount || '0') + 1;
        container.dataset.fbRetryCount = String(nextTry);
        retryBtn.classList.add('is-retrying');
        refreshResilientFallback(container, currentLang());
        img.style.display = '';
        container.classList.remove('is-img-broken');
        var sep = srcToLoad.indexOf('?') === -1 ? '?' : '&';
        img.src = srcToLoad + sep + 'retry=' + nextTry + '&t=' + Date.now();
      });

      container.appendChild(fb);
    } else {
      fb.classList.toggle('is-light', theme === 'light');
    }

    refreshResilientFallback(container, currentLang());

    if (!img.dataset.resilientBound) {
      img.dataset.resilientBound = '1';
      img.addEventListener('load', function () {
        var btn = container.querySelector(':scope > .morok-img-fallback .morok-retry-btn');
        if (btn) btn.classList.remove('is-retrying');
        img.style.display = '';
        container.classList.remove('is-img-broken');
      });
      img.addEventListener('error', function () {
        var currentAttr = img.getAttribute('src');
        if (!currentAttr) return;
        var btn = container.querySelector(':scope > .morok-img-fallback .morok-retry-btn');
        if (btn) btn.classList.remove('is-retrying');
        img.style.display = 'none';
        container.classList.add('is-img-broken');
        refreshResilientFallback(container, currentLang());
      });
    }

    if (img.complete && img.getAttribute('src') && img.naturalWidth === 0) {
      img.style.display = 'none';
      container.classList.add('is-img-broken');
    } else if (img.complete && img.naturalWidth > 0) {
      img.style.display = '';
      container.classList.remove('is-img-broken');
    }
  }

  function initStaticImageFallbacks() {
    var imgs = document.querySelectorAll('#gallery-grid img, #how-we-make-it img, .story-grid img');
    imgs.forEach(function (img) {
      var container = img.closest('.gallery-img-wrap, .img-ph, .story-media, .hero-bg-slide');
      if (!container) return;
      var card = img.closest('.gallery-card, .story-card');
      var badge = card ? card.getAttribute('data-badge-en') : '';
      var skuMatch = badge ? badge.split('·')[0].trim() : '';
      var titleEn = (card && card.getAttribute('data-title-en')) || img.alt || 'MOROK Kitchen';
      var titleBn = (card && card.getAttribute('data-title-bn')) || titleEn;
      var legacyFb = container.querySelector(':scope > .ph-fallback');
      if (!skuMatch && legacyFb) {
        var l1 = legacyFb.querySelector('.ph-label1');
        var l2 = legacyFb.querySelector('.ph-label2');
        if (l1) skuMatch = l1.textContent.trim();
        if (l2) {
          titleEn = l2.getAttribute('data-en') || l2.textContent.trim();
          titleBn = l2.getAttribute('data-bn') || titleEn;
        }
      }
      img.removeAttribute('onerror');
      attachResilientImage(img, container, {
        sku: skuMatch,
        titleEn: titleEn,
        titleBn: titleBn,
        theme: 'light',
        cleanSrc: img.getAttribute('src') || ''
      });
    });
  }


  var EDITORIAL_STORY_ITEMS = [
    {
      image: '/assets/aistudio/Gemini_Generated_Image_3__d9eb909a.jpeg',
      alt: 'Commuter holding a kraft-belted MOROK butter-toasted Keema-Egg Melt on the Dhaka Metro Rail platform',
      tagEn: 'ON THE GO • DHAKA',
      tagBn: 'অন দ্য গো • ঢাকা',
      titleEn: 'Metro Ready. Zero Mess.',
      titleBn: 'মেট্রো পথেও, মোড়কে গরম স্বাদ।',
      descEn: 'Butter-toasted Keema-Egg Melt cinched tight for real commutes.',
      descBn: 'ব্যস্ত যাতায়াতের জন্য শক্ত করে মোড়ানো গরম বাটার-টোস্টেড কিমা-ডিম মেল্ট।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_2__2243d501.jpeg',
      alt: 'Developer enjoying a MOROK ghee-fried chicken roll with fresh green mint dip at a dual-monitor workstation desk',
      tagEn: 'WFH • LATE NIGHT',
      tagBn: 'ওয়ার্ক ফ্রম হোম • রাতের খাবার',
      titleEn: 'Built for Late-Night Deadlines.',
      titleBn: 'রাতের ডেডলাইন, এক হাতে চিকেন রোল।',
      descEn: 'Ghee-fried chicken roll + fresh mint dip beside your keyboard.',
      descBn: 'কীবোর্ডের পাশেই ঘিয়ে ভাজা চিকেন রোল ও ফ্রেশ পুদিনা চাটনি।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_6__4ab9c33c.jpeg',
      alt: 'Smiling home cloud kitchen cook sealing a MOROK kraft box with a printed belly band beside fresh 30ml dip cups',
      tagEn: 'MIRPUR CLOUD KITCHEN',
      tagBn: 'মিরপুর ক্লাউড কিচেন',
      titleEn: 'Small Batch. Honest Hands.',
      titleBn: 'ঘরের আঁচে, আন্তরিক হাতে প্রতিটি মোড়ক।',
      descEn: 'No heavy factory lines. Every box is belted, sealed, and paired with house-made chutney right before dispatch.',
      descBn: 'ভারী ফ্যাক্টরি লাইন নয়—প্রতিটি বক্স হাতে বেল্ট দিয়ে সিল করে এবং হাউস-মেড চাটনির সাথে সাজিয়ে তবেই ডেলিভারিতে পাঠানো হয়।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_7__9bd11301.jpeg',
      alt: 'Smiling customer unboxing a warm MOROK butter-toasted melt with green chutney dip at a sunlit Dhaka dining table',
      tagEn: 'LUNCH BREAK',
      tagBn: 'লাঞ্চ ব্রেক',
      titleEn: 'First Bite Happiness.',
      titleBn: 'বক্স খুললেই গরম বাটার-মেল্টের ঘ্রাণ।',
      descEn: 'Freshly toasted butter melt unboxed warm with cool green herb chutney.',
      descBn: 'দুপুরের বিরতিতে সদ্য টোস্ট করা বাটার মেল্ট ও ঠান্ডা পুদিনা চাটনি।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_4__a22b87c9.jpeg',
      alt: 'Steaming MOROK kraft bowl of roasted chili-garlic noodles topped with egg on a Dhaka street',
      tagEn: 'STREET FUSION',
      tagBn: 'স্ট্রিট ফিউশন',
      titleEn: 'Fork Ready Anywhere.',
      titleBn: 'রাস্তার মোড়েই গরম চিলি-গার্লিক নুডলস।',
      descEn: 'Hot roasted chili-garlic noodles packed in sturdy leak-resistant kraft bowls.',
      descBn: 'লিক-প্রুফ ক্রাফট বোলে গরম রোস্টেড চিলি-গার্লিক নুডলস।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_5__b8319810.jpeg',
      alt: 'Chilled MOROK CC-01 ruby nut cheesecake slice in hinged clear box beside a late-night workstation keyboard',
      tagEn: 'AFTER HOURS',
      tagBn: 'রাতের বিরতি',
      titleEn: 'Reward the Grind.',
      titleBn: 'কাজের শেষে এক চামচ চিজকেক বিরতি।',
      descEn: 'Chilled CC-01 ruby nut cheesecake slice sealed in a clear hinged wedge box.',
      descBn: 'কাজের শেষে ক্লিয়ার হিঞ্জড ওয়েজ বক্সে চিলড চিজকেক স্লাইস।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_8__d54ab76d.jpeg',
      alt: 'Two friends laughing and sharing MOROK cheesecake slices and shor-cream doi on a sunny Dhaka rooftop',
      tagEn: 'DESSERT LIBRARY • SHARE A SLICE',
      tagBn: 'ডেজার্ট লাইব্রেরি • প্রিয় স্লাইস ভাগাভাগি',
      titleEn: 'Golden Hour. Sweetest Company.',
      titleBn: 'পড়ন্ত বিকেল, ছাদের আড্ডায় প্রিয় স্লাইস।',
      descEn: '8 mirror-glazed cheesecake slices and 4 shor-cream doi bowls chilled and packed for rooftop adda.',
      descBn: 'ছাদের আড্ডার জন্য ৮টি মিরর-গ্লেজ চিজকেক স্লাইস ও ৪টি ঘন সর-ক্রিম দই বোল।'
    },
    {
      image: '/assets/aistudio/Gemini_Generated_Image_9__1c273f63.jpeg',
      alt: 'MOROK rider in bottle-green polo handing a kraft bag to a smiling customer at a Mirpur apartment door',
      tagEn: 'DIRECT MIRPUR DELIVERY',
      tagBn: 'সরাসরি মিরপুর ডেলিভারি',
      titleEn: 'Straight From Our Kitchen to Your Door.',
      titleBn: 'কিচেন থেকে সরাসরি আপনার দরজায়।',
      descEn: 'Zero aggregator commissions — handled carefully in kraft carry bags across Mirpur.',
      descBn: 'কোনো থার্ড-পার্টি কমিশন ছাড়াই মিরপুরে যত্নসহকারে ডেলিভারি।'
    }
  ];

  var orderState = loadOrderState();

  function loadOrderState() {
    var defaultZone = MIRPUR_ZONES[3] ? MIRPUR_ZONES[3].id : (MIRPUR_ZONES[0] ? MIRPUR_ZONES[0].id : 'mirpur-10');
    var defaultSlot = DELIVERY_SLOTS[0] ? DELIVERY_SLOTS[0].id : 'lunch';
    var fallback = {
      cart: {},
      returnedJars: 0,
      zoneId: defaultZone,
      slotId: defaultSlot,
      customer: {
        name: '',
        phone: '',
        address: '',
        note: '',
        trxId: ''
      }
    };

    try {
      var raw = localStorage.getItem(ORDER_STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;

      return {
        cart: parsed.cart && typeof parsed.cart === 'object' ? parsed.cart : {},
        returnedJars: Math.max(0, Math.min(20, parseInt(parsed.returnedJars, 10) || 0)),
        zoneId: MIRPUR_ZONES.some(function (z) { return z.id === parsed.zoneId; }) ? parsed.zoneId : defaultZone,
        slotId: DELIVERY_SLOTS.some(function (s) { return s.id === parsed.slotId; }) ? parsed.slotId : defaultSlot,
        customer: {
          name: parsed.customer && parsed.customer.name ? String(parsed.customer.name) : '',
          phone: parsed.customer && parsed.customer.phone ? String(parsed.customer.phone) : '',
          address: parsed.customer && parsed.customer.address ? String(parsed.customer.address) : '',
          note: parsed.customer && parsed.customer.note ? String(parsed.customer.note) : '',
          trxId: parsed.customer && parsed.customer.trxId ? String(parsed.customer.trxId) : ''
        }
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveOrderState() {
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orderState));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function currentLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch (e) {
      /* ignore */
    }
    return saved === 'bn' ? 'bn' : 'en';
  }

  function getUi(lang) {
    var l = lang || currentLang();
    return (DATA.ui && DATA.ui[l]) ? DATA.ui[l] : (DATA.ui && DATA.ui.en) || {};
  }

  function toBengaliDigits(num) {
    var bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(num).replace(/[0-9]/g, function (w) {
      return bnDigits[+w];
    });
  }

  function formatNum(num, lang) {
    var l = lang || currentLang();
    return l === 'bn' ? toBengaliDigits(num) : String(num);
  }

  function formatBdt(amount, lang) {
    return '৳' + formatNum(amount, lang);
  }

  // Toast notification management
  var toastTimeout = null;
  function showToast(message, icon) {
    var toast = document.getElementById('share-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'share-toast';
      toast.className = 'share-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }
    var symbol = icon || '✓';
    toast.innerHTML = '';
    var iconSpan = document.createElement('span');
    iconSpan.className = 'toast-icon';
    iconSpan.textContent = symbol;
    var msgSpan = document.createElement('span');
    msgSpan.textContent = message;
    toast.appendChild(iconSpan);
    toast.appendChild(msgSpan);
    toast.classList.add('active');

    toastTimeout = setTimeout(function () {
      toast.classList.remove('active');
    }, 3000);
  }

  function getMenuItem(code) {
    for (var i = 0; i < MENU_ITEMS.length; i++) {
      if (MENU_ITEMS[i].code === code) return MENU_ITEMS[i];
    }
    return null;
  }

  function getCartQty(code) {
    return Math.max(0, parseInt(orderState.cart[code], 10) || 0);
  }

  function getRemainingForItem(item) {
    var qty = getCartQty(item.code);
    return Math.max(0, (item.remaining || 0) - qty);
  }

  function getTotalCartCount() {
    var sum = 0;
    MENU_ITEMS.forEach(function (item) {
      sum += getCartQty(item.code);
    });
    return sum;
  }

  function getSelectedZone() {
    for (var i = 0; i < MIRPUR_ZONES.length; i++) {
      if (MIRPUR_ZONES[i].id === orderState.zoneId) return MIRPUR_ZONES[i];
    }
    return MIRPUR_ZONES[0] || { id: 'mirpur-10', nameEn: 'Mirpur 10', nameBn: 'মিরপুর ১০', fee: 50 };
  }

  function getSelectedSlot() {
    for (var i = 0; i < DELIVERY_SLOTS.length; i++) {
      if (DELIVERY_SLOTS[i].id === orderState.slotId) return DELIVERY_SLOTS[i];
    }
    return DELIVERY_SLOTS[0] || { id: 'lunch', labelEn: 'Lunch Batch (1:00–2:00 PM)', labelBn: 'দুপুরের ব্যাচ (১:০০–২:০০ PM)' };
  }

  function computeCartTotals() {
    var subtotal = 0;
    var itemsList = [];

    MENU_ITEMS.forEach(function (item) {
      var qty = getCartQty(item.code);
      if (qty > 0) {
        var lineTotal = item.price * qty;
        subtotal += lineTotal;
        itemsList.push({ item: item, qty: qty, lineTotal: lineTotal });
      }
    });

    var jarUnit = STORE.jarReturnDiscount || 25;
    var rawDiscount = (orderState.returnedJars || 0) * jarUnit;
    var jarDiscount = Math.min(subtotal, rawDiscount);
    var zone = getSelectedZone();
    var deliveryFee = itemsList.length > 0 ? (zone.fee || 0) : 0;
    var grandTotal = Math.max(0, subtotal - jarDiscount) + deliveryFee;

    return {
      items: itemsList,
      totalQty: getTotalCartCount(),
      subtotal: subtotal,
      returnedJars: orderState.returnedJars || 0,
      jarUnit: jarUnit,
      jarDiscount: jarDiscount,
      zone: zone,
      deliveryFee: deliveryFee,
      grandTotal: grandTotal
    };
  }

  function applyLang(lang) {
    var normalized = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.setAttribute('lang', normalized);

    var textEls = document.querySelectorAll('[data-en]');
    textEls.forEach(function (el) {
      var value = normalized === 'bn' ? el.getAttribute('data-bn') : el.getAttribute('data-en');
      if (value !== null) el.textContent = value;
    });

    var htmlEls = document.querySelectorAll('[data-en-html]');
    htmlEls.forEach(function (el) {
      var value = normalized === 'bn' ? el.getAttribute('data-bn-html') : el.getAttribute('data-en-html');
      if (value !== null) el.innerHTML = value;
    });

    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      var enSpan = toggleBtn.querySelector('.lang-en');
      var bnSpan = toggleBtn.querySelector('.lang-bn');
      if (enSpan && bnSpan) {
        enSpan.classList.toggle('active', normalized !== 'bn');
        bnSpan.classList.toggle('active', normalized === 'bn');
      }
    }

    if (typeof heroSyncLangFn === 'function') {
      heroSyncLangFn(normalized);
    }

    if (typeof dessertSliderSyncLangFn === 'function') {
      dessertSliderSyncLangFn(normalized);
    }

    if (typeof pantrySliderSyncLangFn === 'function') {
      pantrySliderSyncLangFn(normalized);
    }

    if (currentLightboxIndex >= 0 && visibleGalleryCards[currentLightboxIndex]) {
      renderLightboxCard(visibleGalleryCards[currentLightboxIndex], normalized);
    }

    if (currentMeltsLightboxIndex >= 0 && meltsLightboxItems[currentMeltsLightboxIndex]) {
      renderMeltsLightbox(normalized);
    }

    if (currentDessertsLightboxIndex >= 0 && dessertsLightboxItems[currentDessertsLightboxIndex]) {
      renderDessertsLightbox(normalized);
    }

    if (currentPantryLightboxIndex >= 0 && pantryLightboxItems[currentPantryLightboxIndex]) {
      renderPantryLightbox(normalized);
    }

    if (currentStoryLightboxIndex >= 0 && EDITORIAL_STORY_ITEMS[currentStoryLightboxIndex]) {
      renderStoryLightbox(normalized);
    }

    renderEveryAngleSlider(normalized);
    renderQuickOrderCatalog(normalized);
    if (campaignLightboxState.open) {
      renderCampaignLightbox(normalized);
    }
    refreshAllResilientFallbacks(normalized);

    renderMissionsStrip(normalized);
    renderMenuTabs(normalized);
    renderMenuSubFilters(normalized);
    renderMenuGrid(normalized);
    renderMenuUpsellNote(normalized);
    renderButterMeltsSection(normalized);
    renderDessertsSection(normalized);
    renderPantrySection(normalized);
    renderScaleB2BSection(normalized);
    renderRegionalDropsSpotlight(normalized);
    renderRecipesSection(normalized);
    syncJarReturnControls(normalized);
    renderCartDrawer(normalized);
    renderDeliveryZones(normalized);
    renderFaqList(normalized);
    syncStoreLinks(normalized);

    try {
      localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch (e) {
      /* ignore */
    }
  }

  function toggleLang() {
    var next = currentLang() === 'bn' ? 'en' : 'bn';
    applyLang(next);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    try {
      var urlCategory = new URLSearchParams(window.location.search).get('category');
      if (urlCategory && MENU_CATEGORIES.some(function (cat) { return cat.id === urlCategory; })) {
        activeMenuCategory = urlCategory;
      }
    } catch (e) {
      /* ignore URL parsing issues */
    }

    initHeroCarousel();
    initNavMoreDropdown();
    initEveryAngleSlider();
    initQuickOrderCatalog();
    initCampaignLightbox();
    initDessertHeroSlider();
    initPantryHeroSlider();
    initMenuAndCart();
    initMeltsLightbox();
    initDessertsLightbox();
    initPantryLightbox();
    initStoryLightbox();
    initDoiShowcaseControls();
    initRecipesTransparency();
    initDeliveryAndFaq();
    initScrollReveal();
    initTilt();
    initSmoothScroll();
    initGallery();
    initStorySharing();
    initStaticImageFallbacks();

    applyLang(currentLang());

    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggleLang);
    }
  });

  // ---------------------------------------------------------
  // SECTION 1 — Full-Bleed 5-Slide Colorful Campaign Hero (Set A)
  // ---------------------------------------------------------
  function initHeroCarousel() {
    var heroSection = document.getElementById('top');
    var textStage = document.getElementById('hero-text-stage');
    var eyebrowEl = document.getElementById('hero-eyebrow');
    var priceChipEl = document.getElementById('hero-price-chip');
    var titleEl = document.getElementById('hero-title');
    var subtitleEl = document.getElementById('hero-subtitle');
    var mediaStage = document.getElementById('hero-media-stage');
    var prevBtn = document.getElementById('hero-prev');
    var nextBtn = document.getElementById('hero-next');
    var dotsContainer = document.getElementById('hero-dots');
    var counterEl = document.getElementById('hero-counter');
    var primaryBtn = document.getElementById('hero-order-btn');
    var secondaryBtn = document.getElementById('hero-secondary-btn');

    var slides = CAMPAIGN_HERO_SLIDES;
    if (!heroSection || !textStage || !eyebrowEl || !titleEl || !subtitleEl || !mediaStage || !slides.length) return;

    heroActiveIndex = 0;
    var totalSlides = slides.length;
    var AUTOPLAY_INTERVAL = 5500;
    var autoPlayTimer = null;
    var textSwapTimer = null;
    var isHovered = false;
    var isFocused = false;
    var isTransitioning = false;

    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function pad2(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function formatCounter(index, lang) {
      var cur = pad2(index + 1);
      var tot = pad2(totalSlides);
      return lang === 'bn' ? toBengaliDigits(cur) + ' / ' + toBengaliDigits(tot) : cur + ' / ' + tot;
    }

    mediaStage.innerHTML = '';
    var mediaSlides = slides.map(function (slide, idx) {
      var frame = document.createElement('div');
      frame.className = 'hero-bg-slide morok-hero-slide' + (idx === heroActiveIndex ? ' is-active' : '');
      frame.setAttribute('data-slide-index', String(idx));
      frame.setAttribute('aria-hidden', idx === heroActiveIndex ? 'false' : 'true');

      var img = document.createElement('img');
      img.className = 'hero-bg-img morok-hero-img';
      img.style.objectPosition = slide.objectPosition || '50% 18%';
      img.src = slide.image;
      img.alt = slide.alt || slide.titleEn;
      img.setAttribute('referrerpolicy', 'no-referrer');
      if (idx === 0) {
        img.loading = 'eager';
        img.setAttribute('fetchpriority', 'high');
      } else {
        img.loading = 'lazy';
      }

      var fallback = document.createElement('div');
      fallback.className = 'hero-bg-fallback';
      fallback.setAttribute('aria-hidden', 'true');

      frame.appendChild(img);
      frame.appendChild(fallback);
      attachResilientImage(img, frame, {
        sku: slide.sku,
        titleEn: slide.titleEn,
        titleBn: slide.titleBn,
        theme: 'dark',
        cleanSrc: slide.image
      });
      mediaStage.appendChild(frame);
      return frame;
    });

    var dotButtons = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach(function (slide, idx) {
        var btn = document.createElement('button');
        btn.className = 'morok-progress-bar' + (idx === heroActiveIndex ? ' is-active' : '');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === heroActiveIndex ? 'true' : 'false');
        btn.setAttribute('data-slide-index', String(idx));
        btn.setAttribute('aria-label', 'Slide ' + (idx + 1) + ': ' + slide.titleEn);

        var fill = document.createElement('span');
        fill.className = 'morok-progress-fill';
        fill.setAttribute('aria-hidden', 'true');
        btn.appendChild(fill);

        btn.addEventListener('click', function () {
          if (idx === heroActiveIndex) return;
          var dir = idx > heroActiveIndex ? 'next' : 'prev';
          goToSlide(idx, dir, true);
        });
        dotsContainer.appendChild(btn);
        dotButtons.push(btn);
      });
    }

    if (primaryBtn) {
      primaryBtn.addEventListener('click', function () {
        var slide = slides[heroActiveIndex];
        if (!slide) return;
        if (slide.isBrandSlide) {
          scrollToTargetId(slide.ctaTargetId || 'quick-order-classics');
          return;
        }
        var item = getMenuItem(slide.sku);
        var l = currentLang();
        if (item && getRemainingForItem(item) > 0) {
          adjustCartQty(item.code, 1, true);
          openCartDrawer();
        } else {
          scrollToTargetId('quick-order-classics');
          if (item && getRemainingForItem(item) === 0) {
            var ui = getUi(l);
            showToast(ui.soldOut || 'Batch Full', '!');
          }
        }
      });
    }

    if (secondaryBtn) {
      secondaryBtn.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToTargetId('quick-order-classics');
      });
    }

    function applySlideText(index, lang) {
      var slide = slides[index];
      if (!slide) return;
      var price = getCampaignPrice(slide.sku, slide.fallbackPrice);
      var cat = lang === 'bn' ? slide.categoryLabelBn : slide.categoryLabelEn;
      var slideTitle = lang === 'bn' ? slide.titleBn : slide.titleEn;

      var accentHex = (slide.accent || '#D62828').toUpperCase();
      var accentInk = accentHex === '#C6AA88' ? '#1E1A18' : '#FFFFFF';
      heroSection.style.setProperty('--hero-accent', accentHex);
      heroSection.style.setProperty('--hero-accent-ink', accentInk);
      heroSection.style.setProperty('--hero-surface', slide.surface || '#1E1A18');
      eyebrowEl.textContent = slide.sku + ' · ' + cat;
      if (priceChipEl) {
        priceChipEl.textContent = slide.isBrandSlide
          ? (lang === 'bn' ? slide.priceTextBn : slide.priceTextEn)
          : formatBdt(price, lang);
      }
      titleEl.textContent = slideTitle;
      subtitleEl.textContent = lang === 'bn' ? slide.subtitleBn : slide.subtitleEn;

      var capNum = document.getElementById('hero-slide-caption-num');
      var capTitle = document.getElementById('hero-slide-caption-title');
      if (capNum) capNum.textContent = lang === 'bn' ? toBengaliDigits(pad2(index + 1)) : pad2(index + 1);
      if (capTitle) capTitle.textContent = slideTitle;

      if (primaryBtn) {
        if (slide.isBrandSlide) {
          primaryBtn.textContent = lang === 'bn' ? 'প্রসেস দেখুন' : 'See Packaging';
        } else {
          primaryBtn.textContent = lang === 'bn' ? 'অর্ডার করুন' : 'Order Now';
        }
      }
      if (secondaryBtn) {
        secondaryBtn.textContent = lang === 'bn' ? 'মেনু দেখুন' : 'View Menu';
      }

      if (counterEl) {
        counterEl.textContent = formatCounter(index, lang);
        counterEl.setAttribute(
          'aria-label',
          lang === 'bn'
            ? 'স্লাইড ' + toBengaliDigits(index + 1) + ' / ' + toBengaliDigits(totalSlides)
            : 'Slide ' + (index + 1) + ' of ' + totalSlides
        );
      }

      if (prevBtn) {
        var prevLabel = lang === 'bn' ? prevBtn.getAttribute('data-aria-bn') : prevBtn.getAttribute('data-aria-en');
        if (prevLabel) prevBtn.setAttribute('aria-label', prevLabel);
      }
      if (nextBtn) {
        var nextLabel = lang === 'bn' ? nextBtn.getAttribute('data-aria-bn') : nextBtn.getAttribute('data-aria-en');
        if (nextLabel) nextBtn.setAttribute('aria-label', nextLabel);
      }

      dotButtons.forEach(function (dot, i) {
        var s = slides[i];
        var slideTitle = lang === 'bn' ? s.titleBn : s.titleEn;
        dot.setAttribute(
          'aria-label',
          lang === 'bn'
            ? 'স্লাইড ' + toBengaliDigits(i + 1) + ': ' + slideTitle
            : 'Slide ' + (i + 1) + ': ' + slideTitle
        );
      });
    }

    function updateIndicators(index) {
      dotButtons.forEach(function (dot, i) {
        var active = i === index;
        var fill = dot.querySelector('.morok-progress-fill');
        dot.classList.remove('is-active');
        if (fill) {
          fill.style.animation = 'none';
          void fill.offsetWidth;
          fill.style.animation = '';
        }
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function syncPausedState() {
      heroSection.classList.toggle('is-paused', isHovered || isFocused || document.hidden);
    }

    function goToSlide(targetIndex, direction, userTriggered) {
      var nextIndex = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      if (nextIndex === heroActiveIndex) return;

      var prevIndex = heroActiveIndex;
      var lang = currentLang();
      heroActiveIndex = nextIndex;
      updateIndicators(nextIndex);

      if (userTriggered) {
        restartAutoPlay();
      }

      var oldSlide = mediaSlides[prevIndex];
      var newSlide = mediaSlides[nextIndex];

      mediaSlides.forEach(function (el, idx) {
        if (idx !== prevIndex && idx !== nextIndex) {
          el.classList.remove('is-active');
          el.setAttribute('aria-hidden', 'true');
        }
      });

      if (oldSlide) {
        oldSlide.classList.remove('is-active');
        oldSlide.setAttribute('aria-hidden', 'true');
      }
      if (newSlide) {
        newSlide.classList.add('is-active');
        newSlide.setAttribute('aria-hidden', 'false');
      }

      if (prefersReducedMotion) {
        applySlideText(nextIndex, lang);
        return;
      }

      if (textSwapTimer) clearTimeout(textSwapTimer);
      textStage.classList.add('is-swapping');
      isTransitioning = true;
      textSwapTimer = setTimeout(function () {
        applySlideText(nextIndex, currentLang());
        textStage.classList.remove('is-swapping');
        isTransitioning = false;
      }, 160);
    }

    function nextSlide(userTriggered) {
      goToSlide(heroActiveIndex + 1, 'next', userTriggered);
    }

    function prevSlide(userTriggered) {
      goToSlide(heroActiveIndex - 1, 'prev', userTriggered);
    }

    function startAutoPlay() {
      syncPausedState();
      if (prefersReducedMotion || autoPlayTimer || isHovered || isFocused || document.hidden) return;
      autoPlayTimer = setInterval(function () {
        if (!isHovered && !isFocused && !document.hidden && !isTransitioning) {
          nextSlide(false);
        }
      }, AUTOPLAY_INTERVAL);
    }

    function stopAutoPlay() {
      syncPausedState();
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function restartAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { prevSlide(true); });
    if (nextBtn) nextBtn.addEventListener('click', function () { nextSlide(true); });

    heroSection.addEventListener('mouseenter', function () {
      isHovered = true;
      stopAutoPlay();
    });
    heroSection.addEventListener('mouseleave', function () {
      isHovered = false;
      startAutoPlay();
    });
    heroSection.addEventListener('focusin', function () {
      isFocused = true;
      stopAutoPlay();
    });
    heroSection.addEventListener('focusout', function (e) {
      if (!heroSection.contains(e.relatedTarget)) {
        isFocused = false;
        startAutoPlay();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAutoPlay();
      else startAutoPlay();
    });

    var touchStartX = 0;
    var touchStartY = 0;
    heroSection.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isHovered = true;
      stopAutoPlay();
    }, { passive: true });

    heroSection.addEventListener('touchend', function (e) {
      isHovered = false;
      if (!e.changedTouches || !e.changedTouches.length) {
        startAutoPlay();
        return;
      }
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (dx < 0) nextSlide(true);
        else prevSlide(true);
      } else {
        startAutoPlay();
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (campaignLightboxState.open) return;
      var lightbox = document.getElementById('gallery-lightbox');
      var meltsLightbox = document.getElementById('melts-lightbox');
      var dessertsLightbox = document.getElementById('desserts-lightbox');
      var pantryLightbox = document.getElementById('pantry-lightbox');
      var storyLightbox = document.getElementById('story-lightbox');
      var drawer = document.getElementById('cart-drawer');
      if ((lightbox && lightbox.classList.contains('active')) ||
          (meltsLightbox && meltsLightbox.classList.contains('active')) ||
          (dessertsLightbox && dessertsLightbox.classList.contains('active')) ||
          (pantryLightbox && pantryLightbox.classList.contains('active')) ||
          (storyLightbox && storyLightbox.classList.contains('active')) ||
          (drawer && drawer.classList.contains('active'))) {
        return;
      }
      var angleTrack = document.getElementById('angle-track');
      if (angleTrack && angleTrack.contains(document.activeElement)) return;
      var activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' ||
          (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }
      var rect = heroSection.getBoundingClientRect();
      var heroInView = rect.bottom > 140 && rect.top < window.innerHeight * 0.65;
      var focusInHero = heroSection.contains(document.activeElement);
      if (!focusInHero && !heroInView) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide(true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide(true);
      }
    });

    heroSyncLangFn = function (lang) {
      applySlideText(heroActiveIndex, lang);
    };

    applySlideText(heroActiveIndex, currentLang());
    updateIndicators(heroActiveIndex);
    startAutoPlay();
  }

  // ---------------------------------------------------------
  // One Kitchen, Multiple Food Missions Strip (#missions)
  // ---------------------------------------------------------
  function renderMissionsStrip(lang) {
    var gridEl = document.getElementById('missions-grid');
    if (!gridEl || !FOOD_MISSIONS.length) return;
    var l = lang || currentLang();

    gridEl.innerHTML = '';
    FOOD_MISSIONS.forEach(function (mission) {
      var btn = document.createElement('div');
      btn.className = 'mission-card' + (activeMenuCategory === mission.category ? ' is-active' : '');
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('tabindex', '0');
      btn.setAttribute('data-category', mission.category);

      var thumb = document.createElement('div');
      thumb.className = 'mission-thumb';
      var img = document.createElement('img');
      img.src = mission.image;
      img.alt = l === 'bn' ? mission.titleBn : mission.titleEn;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      thumb.appendChild(img);
      attachResilientImage(img, thumb, {
        sku: (mission.category || '').toUpperCase(),
        titleEn: mission.titleEn,
        titleBn: mission.titleBn,
        theme: 'light',
        cleanSrc: mission.image
      });

      var body = document.createElement('div');
      body.className = 'mission-body';

      var tagEl = document.createElement('span');
      tagEl.className = 'mission-tag';
      tagEl.textContent = l === 'bn' ? mission.tagBn : mission.tagEn;

      var titleEl = document.createElement('span');
      titleEl.className = 'mission-title';
      titleEl.textContent = l === 'bn' ? mission.titleBn : mission.titleEn;

      var descEl = document.createElement('span');
      descEl.className = 'mission-desc';
      descEl.textContent = l === 'bn' ? mission.descBn : mission.descEn;

      body.appendChild(tagEl);
      body.appendChild(titleEl);
      body.appendChild(descEl);

      btn.appendChild(thumb);
      btn.appendChild(body);

      function activateMission() {
        selectMenuCategory(mission.category, currentLang());
        scrollToTargetId('menu');
      }
      btn.addEventListener('click', activateMission);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target && e.target.closest && e.target.closest('button')) return;
          e.preventDefault();
          activateMission();
        }
      });

      gridEl.appendChild(btn);
    });

    applyTiltToElements(gridEl.querySelectorAll('.mission-card'));
  }

  // ---------------------------------------------------------
  // Categorized Menu, Live Cart & Slide-Out WhatsApp Checkout
  // ---------------------------------------------------------
  function selectMenuCategory(categoryId, lang) {
    activeMenuCategory = categoryId || 'all';
    activePastaSubFilter = 'all';
    var l = lang || currentLang();
    renderMissionsStrip(l);
    renderMenuTabs(l);
    renderMenuSubFilters(l);
    renderMenuGrid(l);
    renderMenuUpsellNote(l);
  }

  function renderMenuTabs(lang) {
    var tabsEl = document.getElementById('menu-category-tabs');
    if (!tabsEl || !MENU_CATEGORIES.length) return;
    var l = lang || currentLang();

    tabsEl.innerHTML = '';
    MENU_CATEGORIES.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (activeMenuCategory === cat.id ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', activeMenuCategory === cat.id ? 'true' : 'false');
      btn.setAttribute('data-category', cat.id);
      btn.textContent = l === 'bn' ? cat.labelBn : cat.labelEn;
      btn.addEventListener('click', function () {
        if (activeMenuCategory === cat.id) return;
        selectMenuCategory(cat.id, currentLang());
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderMenuSubFilters(lang) {
    var subEl = document.getElementById('menu-subfilters');
    if (!subEl) return;
    var l = lang || currentLang();

    if (activeMenuCategory !== 'pasta-noodles' || !PASTA_SUB_FILTERS.length) {
      subEl.hidden = true;
      subEl.innerHTML = '';
      return;
    }

    subEl.hidden = false;
    subEl.innerHTML = '';

    PASTA_SUB_FILTERS.forEach(function (sub) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var isActive = activePastaSubFilter === sub.id;
      btn.className = 'subfilter-btn' + (isActive ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('data-subfilter', sub.id);
      btn.textContent = l === 'bn' ? sub.labelBn : sub.labelEn;
      btn.addEventListener('click', function () {
        if (activePastaSubFilter === sub.id) return;
        activePastaSubFilter = sub.id;
        var curL = currentLang();
        renderMenuSubFilters(curL);
        renderMenuGrid(curL);
      });
      subEl.appendChild(btn);
    });
  }

  function renderMenuUpsellNote(lang) {
    var upsellEl = document.getElementById('menu-upsell-note');
    if (!upsellEl) return;
    var l = lang || currentLang();

    var showUpsell = PASTA_UPSELL && (activeMenuCategory === 'pasta-noodles' || activeMenuCategory === 'all');
    if (!showUpsell) {
      upsellEl.hidden = true;
      upsellEl.innerHTML = '';
      return;
    }

    upsellEl.hidden = false;
    upsellEl.innerHTML = '';

    var textWrap = document.createElement('div');
    textWrap.className = 'menu-upsell-copy';

    var tag = document.createElement('span');
    tag.className = 'menu-upsell-tag';
    tag.textContent = l === 'bn' ? 'কম্পো সাজেশন' : 'COMPLETE BOX';

    var msg = document.createElement('p');
    msg.className = 'menu-upsell-text';
    msg.textContent = l === 'bn' ? PASTA_UPSELL.textBn : PASTA_UPSELL.textEn;

    textWrap.appendChild(tag);
    textWrap.appendChild(msg);

    upsellEl.appendChild(textWrap);

    var rollItem = PASTA_UPSELL.sku ? getMenuItem(PASTA_UPSELL.sku) : null;
    if (rollItem && getRemainingForItem(rollItem) > 0) {
      var addUpsellBtn = document.createElement('button');
      addUpsellBtn.type = 'button';
      addUpsellBtn.className = 'btn btn-sm menu-upsell-btn';
      addUpsellBtn.textContent = l === 'bn' ? PASTA_UPSELL.ctaBn : PASTA_UPSELL.ctaEn;
      addUpsellBtn.addEventListener('click', function () {
        adjustCartQty(rollItem.code, 1, true);
      });
      upsellEl.appendChild(addUpsellBtn);
    }
  }

  function renderMenuGrid(lang) {
    var gridEl = document.getElementById('menu-grid');
    if (!gridEl) return;
    var l = lang || currentLang();
    var ui = getUi(l);

    var filtered = MENU_ITEMS.filter(function (item) {
      if (activeMenuCategory !== 'all' && item.category !== activeMenuCategory) return false;
      if (activeMenuCategory === 'pasta-noodles' && activePastaSubFilter !== 'all') {
        return item.subCategory === activePastaSubFilter;
      }
      return true;
    });

    gridEl.innerHTML = '';
    filtered.forEach(function (item) {
      var qtyInCart = getCartQty(item.code);
      var remainingNow = getRemainingForItem(item);
      var isLow = remainingNow > 0 && remainingNow <= 4;
      var itemNamePrimary = l === 'bn' ? item.nameBn : item.nameEn;
      var itemNameSecondary = l === 'bn' ? item.nameEn : item.nameBn;
      var itemDesc = l === 'bn' ? item.descBn : item.descEn;
      var packagingText = l === 'bn'
        ? (item.packagingBn || item.portionBn)
        : (item.packagingEn || item.portionEn);
      var badgeText = l === 'bn' ? item.badgeBn : item.badgeEn;
      var subCatText = l === 'bn'
        ? (item.subCategoryLabelBn || item.flavorTagBn)
        : (item.subCategoryLabelEn || item.flavorTagEn);
      var skuLabel = item.displaySku || item.code;
      var imgSrc = PASTA_IMAGE_MAP[item.code] || item.image;

      var card = document.createElement('article');
      card.className = 'card menu-card';
      card.setAttribute('data-code', item.code);

      // Media box
      var imgPh = document.createElement('div');
      imgPh.className = 'img-ph aspect-43';

      if (item.preOrderOnly) {
        var preBadge = document.createElement('span');
        preBadge.className = 'menu-preorder-pill';
        preBadge.textContent = ui.preOrderTag || 'Pre-Order';
        imgPh.appendChild(preBadge);
      }

      var stockPill = document.createElement('div');
      stockPill.className = 'batch-stock-pill' + (isLow || remainingNow === 0 ? ' stock-low' : '');
      var dot = document.createElement('span');
      dot.className = 'stock-live-dot';
      dot.setAttribute('aria-hidden', 'true');
      var stockText = document.createElement('span');
      stockText.className = 'stock-pill-text';
      if (remainingNow > 0) {
        stockText.textContent = (ui.leftInBatch || '{n} left in batch').replace('{n}', formatNum(remainingNow, l));
      } else {
        stockText.textContent = ui.soldOut || 'Batch Full';
      }
      stockPill.appendChild(dot);
      stockPill.appendChild(stockText);
      imgPh.appendChild(stockPill);

      var img = document.createElement('img');
      img.src = imgSrc;
      img.alt = item.alt || itemNamePrimary;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      imgPh.appendChild(img);

      var fallback = document.createElement('div');
      fallback.className = 'ph-fallback';
      fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1"></span><span class="ph-label2"></span></div>';
      fallback.querySelector('.ph-label1').textContent = skuLabel;
      fallback.querySelector('.ph-label2').textContent = itemNamePrimary;
      imgPh.appendChild(fallback);

      attachResilientImage(img, imgPh, {
        sku: skuLabel,
        titleEn: item.nameEn || item.name,
        titleBn: item.nameBn || item.nameEn || item.name,
        theme: 'light',
        cleanSrc: imgSrc
      });

      // Body
      var body = document.createElement('div');
      body.className = 'card-body';

      // Meta row: SKU badge + Sub-category label + Tag badge
      var metaRow = document.createElement('div');
      metaRow.className = 'menu-card-meta';

      var metaLeft = document.createElement('div');
      metaLeft.className = 'menu-card-meta-left';

      var skuBadge = document.createElement('span');
      skuBadge.className = 'menu-sku-badge';
      skuBadge.textContent = skuLabel;
      metaLeft.appendChild(skuBadge);

      if (subCatText) {
        var subLabel = document.createElement('span');
        subLabel.className = 'menu-subcat-label';
        subLabel.textContent = subCatText;
        metaLeft.appendChild(subLabel);
      }

      metaRow.appendChild(metaLeft);

      if (badgeText) {
        var tagBadge = document.createElement('span');
        tagBadge.className = 'menu-tag-badge ' + (item.badgeTone === 'green' ? 'is-green' : 'is-red');
        tagBadge.textContent = badgeText;
        metaRow.appendChild(tagBadge);
      }

      // Title block (EN + BN bilingual)
      var titleBlock = document.createElement('div');
      titleBlock.className = 'menu-title-block';

      var h3 = document.createElement('h3');
      h3.textContent = itemNamePrimary;
      titleBlock.appendChild(h3);

      if (itemNameSecondary && itemNameSecondary !== itemNamePrimary) {
        var secondaryTitle = document.createElement('p');
        secondaryTitle.className = 'menu-title-secondary';
        secondaryTitle.textContent = itemNameSecondary;
        titleBlock.appendChild(secondaryTitle);
      }

      // Short 1-line description
      var descEl = document.createElement('p');
      descEl.className = 'description menu-desc-oneline';
      descEl.textContent = itemDesc;
      descEl.title = itemDesc;

      // Packaging note
      var packagingEl = document.createElement('div');
      packagingEl.className = 'menu-packaging-note';
      var pkgLabel = document.createElement('span');
      pkgLabel.className = 'menu-packaging-text';
      pkgLabel.textContent = packagingText;
      packagingEl.appendChild(pkgLabel);

      var footer = document.createElement('div');
      footer.className = 'menu-card-footer';

      var priceEl = document.createElement('span');
      priceEl.className = 'menu-price';
      priceEl.textContent = formatBdt(item.price, l);
      footer.appendChild(priceEl);

      if (qtyInCart > 0) {
        var stepper = document.createElement('div');
        stepper.className = 'menu-qty-stepper';

        var minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'stepper-btn';
        minusBtn.setAttribute('aria-label', 'Decrease ' + itemNamePrimary);
        minusBtn.textContent = '−';
        minusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, -1);
        });

        var qtyVal = document.createElement('span');
        qtyVal.className = 'stepper-val';
        qtyVal.textContent = formatNum(qtyInCart, l);

        var plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'stepper-btn';
        plusBtn.setAttribute('aria-label', 'Increase ' + itemNamePrimary);
        plusBtn.textContent = '+';
        plusBtn.disabled = remainingNow <= 0;
        plusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1);
        });

        stepper.appendChild(minusBtn);
        stepper.appendChild(qtyVal);
        stepper.appendChild(plusBtn);
        footer.appendChild(stepper);
      } else if (remainingNow > 0) {
        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn-primary btn-sm menu-add-btn';
        addBtn.textContent = ui.addToBag || 'Add to Cart';
        addBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1, true);
        });
        footer.appendChild(addBtn);
      } else {
        var soldLabel = document.createElement('span');
        soldLabel.className = 'menu-sold-out-label';
        soldLabel.textContent = ui.soldOut || 'Batch Full';
        footer.appendChild(soldLabel);
      }

      body.appendChild(metaRow);
      body.appendChild(titleBlock);
      body.appendChild(descEl);
      body.appendChild(packagingEl);
      body.appendChild(footer);

      card.appendChild(imgPh);
      card.appendChild(body);
      gridEl.appendChild(card);
    });

    applyTiltToElements(gridEl.querySelectorAll('.menu-card'));
  }

  function adjustCartQty(code, delta, showAddedToast) {
    var item = getMenuItem(code);
    if (!item) return;

    var cur = getCartQty(code);
    var maxAllowed = item.remaining || 0;
    var next = Math.max(0, Math.min(maxAllowed, cur + delta));
    if (next === cur) return;

    if (next === 0) {
      delete orderState.cart[code];
    } else {
      orderState.cart[code] = next;
    }

    saveOrderState();
    var l = currentLang();
    renderQuickOrderCatalog(l);
    if (campaignLightboxState.open) {
      renderCampaignLightbox(l);
    }
    renderMenuGrid(l);
    renderButterMeltsSection(l);
    renderDessertsSection(l);
    renderPantrySection(l);
    renderRegionalDropsSpotlight(l);
    renderCartDrawer(l);
    if (currentMeltsLightboxIndex >= 0 && meltsLightboxItems[currentMeltsLightboxIndex]) {
      renderMeltsLightbox(l);
    }
    if (currentDessertsLightboxIndex >= 0 && dessertsLightboxItems[currentDessertsLightboxIndex]) {
      renderDessertsLightbox(l);
    }
    if (currentPantryLightboxIndex >= 0 && pantryLightboxItems[currentPantryLightboxIndex]) {
      renderPantryLightbox(l);
    }
    bumpCartBadge();

    if (showAddedToast && delta > 0) {
      var ui = getUi(l);
      var itemName = l === 'bn' ? item.nameBn : item.nameEn;
      showToast((ui.addedToast || '{name} added to bag').replace('{name}', itemName), '✓');
    }
  }

  // ---------------------------------------------------------
  // Butter-Toasted Melts Section (#butter-toasted-melts) & Lightbox
  // ---------------------------------------------------------
  function buildMeltsLightboxList() {
    var melts = MENU_ITEMS.filter(function (item) {
      return item.category === 'butter-melts';
    });
    var list = [];
    melts.forEach(function (item) {
      list.push({ type: 'menu', item: item });
    });
    SANDWICH_PACKAGING.forEach(function (pkg) {
      list.push({ type: 'packaging', pkg: pkg });
    });
    return list;
  }

  function setMeltsZoomState(zoomed) {
    meltsLightboxZoomed = !!zoomed;
    var mediaEl = document.getElementById('melts-lightbox-media');
    var viewportEl = document.getElementById('melts-lightbox-viewport');
    var zoomBtn = document.getElementById('melts-lightbox-zoom');
    var l = currentLang();
    if (mediaEl) {
      mediaEl.classList.toggle('is-zoomed', meltsLightboxZoomed);
    }
    if (viewportEl && !meltsLightboxZoomed) {
      viewportEl.scrollTop = 0;
      viewportEl.scrollLeft = 0;
    }
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', meltsLightboxZoomed ? 'true' : 'false');
      if (meltsLightboxZoomed) {
        zoomBtn.textContent = l === 'bn' ? 'রিসেট জুম' : 'Reset Zoom';
      } else {
        zoomBtn.textContent = l === 'bn' ? 'জুম' : 'Zoom';
      }
    }
  }

  function renderMeltsLightbox(lang) {
    if (currentMeltsLightboxIndex < 0 || !meltsLightboxItems[currentMeltsLightboxIndex]) return;
    var l = lang || currentLang();
    var ui = getUi(l);
    var entry = meltsLightboxItems[currentMeltsLightboxIndex];

    var imgEl = document.getElementById('melts-lightbox-img');
    var fbCodeEl = document.getElementById('melts-lightbox-fb-code');
    var fbTitleEl = document.getElementById('melts-lightbox-fb-title');
    var codeEl = document.getElementById('melts-lightbox-code');
    var tagEl = document.getElementById('melts-lightbox-tag');
    var titleEl = document.getElementById('melts-lightbox-title');
    var subEl = document.getElementById('melts-lightbox-subtitle');
    var descEl = document.getElementById('melts-lightbox-desc');
    var pkgRowEl = document.getElementById('melts-lightbox-pkg-row');
    var orderRowEl = document.getElementById('melts-lightbox-order-row');
    var priceEl = document.getElementById('melts-lightbox-price');
    var addBtn = document.getElementById('melts-lightbox-add');
    var counterEl = document.getElementById('melts-lightbox-counter');

    if (entry.type === 'menu') {
      var item = entry.item;
      var titlePrimary = l === 'bn' ? item.nameBn : item.nameEn;
      var titleSecondary = l === 'bn' ? item.nameEn : item.nameBn;
      var badgeLabel = l === 'bn' ? item.badgeBn : item.badgeEn;
      var descText = l === 'bn' ? item.descBn : item.descEn;
      var pkgText = l === 'bn' ? (item.packagingBn || item.portionBn) : (item.packagingEn || item.portionEn);
      var remainingNow = getRemainingForItem(item);

      if (imgEl) {
        imgEl.style.display = '';
        imgEl.src = item.image;
        imgEl.alt = item.alt || titlePrimary;
      }
      if (fbCodeEl) fbCodeEl.textContent = item.code;
      if (fbTitleEl) fbTitleEl.textContent = titlePrimary;
      if (codeEl) codeEl.textContent = item.code;
      if (tagEl) {
        tagEl.textContent = badgeLabel || '';
        tagEl.className = 'menu-tag-badge ' + (item.badgeTone === 'green' ? 'is-green' : 'is-red');
        tagEl.hidden = !badgeLabel;
      }
      if (titleEl) titleEl.textContent = titlePrimary;
      if (subEl) {
        subEl.textContent = titleSecondary || '';
        subEl.hidden = !titleSecondary;
      }
      if (descEl) descEl.textContent = descText || '';
      if (pkgRowEl) {
        pkgRowEl.textContent = pkgText || '';
        pkgRowEl.hidden = !pkgText;
      }
      if (orderRowEl) orderRowEl.hidden = false;
      if (priceEl) priceEl.textContent = formatBdt(item.price, l);
      if (addBtn) {
        if (remainingNow > 0) {
          addBtn.disabled = false;
          addBtn.textContent = ui.addToBag || 'Add to Cart';
          addBtn.onclick = function () {
            adjustCartQty(item.code, 1, true);
          };
        } else {
          addBtn.disabled = true;
          addBtn.textContent = ui.soldOut || 'Batch Full';
          addBtn.onclick = null;
        }
      }
    } else {
      var pkg = entry.pkg;
      var pkgTitle = l === 'bn' ? pkg.titleBn : pkg.titleEn;
      var pkgTitleSub = l === 'bn' ? pkg.titleEn : pkg.titleBn;
      var pkgTag = l === 'bn' ? pkg.tagBn : pkg.tagEn;
      var pkgCap = l === 'bn' ? pkg.captionBn : pkg.captionEn;

      if (imgEl) {
        imgEl.style.display = '';
        imgEl.src = pkg.image;
        imgEl.alt = pkg.alt || pkgTitle;
      }
      if (fbCodeEl) fbCodeEl.textContent = pkgTag || 'PACKAGING';
      if (fbTitleEl) fbTitleEl.textContent = pkgTitle;
      if (codeEl) codeEl.textContent = l === 'bn' ? 'প্যাকেজিং' : 'PACKAGING';
      if (tagEl) {
        tagEl.textContent = pkgTag || '';
        tagEl.className = 'menu-tag-badge is-green';
        tagEl.hidden = !pkgTag;
      }
      if (titleEl) titleEl.textContent = pkgTitle;
      if (subEl) {
        subEl.textContent = pkgTitleSub || '';
        subEl.hidden = !pkgTitleSub;
      }
      if (descEl) descEl.textContent = pkgCap || '';
      if (pkgRowEl) {
        pkgRowEl.textContent = l === 'bn' ? 'মোড়ক সিলড ডেলিভারি সিস্টেম' : 'MOROK Sealed Delivery System';
        pkgRowEl.hidden = false;
      }
      if (orderRowEl) orderRowEl.hidden = true;
    }

    if (counterEl && meltsLightboxItems.length > 0) {
      counterEl.textContent = formatNum(currentMeltsLightboxIndex + 1, l) + ' / ' + formatNum(meltsLightboxItems.length, l);
    }

    setMeltsZoomState(meltsLightboxZoomed);
  }

  function openMeltsLightbox(index) {
    var lightbox = document.getElementById('melts-lightbox');
    if (!lightbox) return;
    meltsLightboxItems = buildMeltsLightboxList();
    if (!meltsLightboxItems.length) return;

    if (index < 0) index = 0;
    if (index >= meltsLightboxItems.length) index = meltsLightboxItems.length - 1;
    currentMeltsLightboxIndex = index;
    meltsLightboxZoomed = false;
    renderMeltsLightbox(currentLang());

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var closeBtn = document.getElementById('melts-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeMeltsLightbox() {
    var lightbox = document.getElementById('melts-lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentMeltsLightboxIndex = -1;
    setMeltsZoomState(false);
  }

  function initMeltsLightbox() {
    var lightbox = document.getElementById('melts-lightbox');
    var closeBtn = document.getElementById('melts-lightbox-close');
    var prevBtn = document.getElementById('melts-lightbox-prev');
    var nextBtn = document.getElementById('melts-lightbox-next');
    var zoomBtn = document.getElementById('melts-lightbox-zoom');
    var imgEl = document.getElementById('melts-lightbox-img');

    function showPrev() {
      if (!meltsLightboxItems.length) return;
      var nextIdx = currentMeltsLightboxIndex - 1;
      if (nextIdx < 0) nextIdx = meltsLightboxItems.length - 1;
      currentMeltsLightboxIndex = nextIdx;
      meltsLightboxZoomed = false;
      renderMeltsLightbox(currentLang());
    }

    function showNext() {
      if (!meltsLightboxItems.length) return;
      var nextIdx = currentMeltsLightboxIndex + 1;
      if (nextIdx >= meltsLightboxItems.length) nextIdx = 0;
      currentMeltsLightboxIndex = nextIdx;
      meltsLightboxZoomed = false;
      renderMeltsLightbox(currentLang());
    }

    if (closeBtn) closeBtn.addEventListener('click', closeMeltsLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        setMeltsZoomState(!meltsLightboxZoomed);
      });
    }
    if (imgEl) {
      imgEl.addEventListener('click', function () {
        setMeltsZoomState(!meltsLightboxZoomed);
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeMeltsLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeMeltsLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });
  }

  function renderButterMeltsSection(lang) {
    var meltsGrid = document.getElementById('melts-grid');
    var pkgGrid = document.getElementById('melts-packaging-grid');
    if (!meltsGrid && !pkgGrid) return;

    var l = lang || currentLang();
    var ui = getUi(l);
    var meltsItems = MENU_ITEMS.filter(function (item) {
      return item.category === 'butter-melts';
    });

    if (meltsGrid) {
      meltsGrid.innerHTML = '';
      meltsItems.forEach(function (item, idx) {
        var qtyInCart = getCartQty(item.code);
        var remainingNow = getRemainingForItem(item);
        var itemNamePrimary = l === 'bn' ? item.nameBn : item.nameEn;
        var itemNameSecondary = l === 'bn' ? item.nameEn : item.nameBn;
        var itemDesc = l === 'bn' ? item.descBn : item.descEn;
        var packagingText = l === 'bn' ? (item.packagingBn || item.portionBn) : (item.packagingEn || item.portionEn);
        var badgeText = l === 'bn' ? item.badgeBn : item.badgeEn;

        var card = document.createElement('article');
        card.className = 'card melt-card';
        card.setAttribute('data-code', item.code);

        var imgBtn = document.createElement('div');
        imgBtn.className = 'melt-img-trigger img-ph aspect-43';
        imgBtn.setAttribute('aria-label', (l === 'bn' ? 'বড় করে দেখুন: ' : 'Preview photo: ') + itemNamePrimary);
        imgBtn.addEventListener('click', function () {
          openMeltsLightbox(idx);
        });
        bindInteractiveCardRole(imgBtn, function () { openMeltsLightbox(idx); });

        var isLow = remainingNow > 0 && remainingNow <= 4;
        var stockPill = document.createElement('div');
        stockPill.className = 'batch-stock-pill melt-stock-pill' + (isLow || remainingNow === 0 ? ' stock-low' : '');
        var dot = document.createElement('span');
        dot.className = 'stock-live-dot';
        dot.setAttribute('aria-hidden', 'true');
        var stockText = document.createElement('span');
        stockText.className = 'stock-pill-text';
        stockText.textContent = remainingNow > 0
          ? (ui.leftInBatch || '{n} left').replace('{n}', formatNum(remainingNow, l))
          : (ui.soldOut || 'Batch Full');
        stockPill.appendChild(dot);
        stockPill.appendChild(stockText);
        imgBtn.appendChild(stockPill);

        var img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt || itemNamePrimary;
        img.loading = 'lazy';
        img.setAttribute('referrerpolicy', 'no-referrer');
        imgBtn.appendChild(img);

        var zoomHint = document.createElement('span');
        zoomHint.className = 'melt-zoom-hint';
        zoomHint.setAttribute('aria-hidden', 'true');
        zoomHint.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
        imgBtn.appendChild(zoomHint);

        var fallback = document.createElement('div');
        fallback.className = 'ph-fallback';
        fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1">' + item.code + '</span><span class="ph-label2"></span></div>';
        fallback.querySelector('.ph-label2').textContent = itemNamePrimary;
        imgBtn.appendChild(fallback);

        attachResilientImage(img, imgBtn, {
          sku: item.code,
          titleEn: item.nameEn || item.name,
          titleBn: item.nameBn || item.nameEn || item.name,
          theme: 'light',
          cleanSrc: item.image
        });

        var body = document.createElement('div');
        body.className = 'card-body';

        var metaRow = document.createElement('div');
        metaRow.className = 'menu-card-meta';

        var skuBadge = document.createElement('span');
        skuBadge.className = 'menu-sku-badge';
        skuBadge.textContent = item.code;
        metaRow.appendChild(skuBadge);

        if (badgeText) {
          var tagBadge = document.createElement('span');
          tagBadge.className = 'menu-tag-badge ' + (item.badgeTone === 'green' ? 'is-green' : 'is-red');
          tagBadge.textContent = badgeText;
          metaRow.appendChild(tagBadge);
        }

        var titleBlock = document.createElement('div');
        titleBlock.className = 'menu-title-block';
        var h3 = document.createElement('h3');
        h3.textContent = itemNamePrimary;
        titleBlock.appendChild(h3);

        if (itemNameSecondary && itemNameSecondary !== itemNamePrimary) {
          var secondaryTitle = document.createElement('p');
          secondaryTitle.className = 'menu-title-secondary';
          secondaryTitle.textContent = itemNameSecondary;
          titleBlock.appendChild(secondaryTitle);
        }

        var descEl = document.createElement('p');
        descEl.className = 'melt-desc';
        descEl.textContent = itemDesc;

        var packagingEl = document.createElement('div');
        packagingEl.className = 'menu-packaging-note';
        var pkgLabel = document.createElement('span');
        pkgLabel.className = 'menu-packaging-text';
        pkgLabel.textContent = packagingText;
        packagingEl.appendChild(pkgLabel);

        var footer = document.createElement('div');
        footer.className = 'menu-card-footer';

        var priceEl = document.createElement('span');
        priceEl.className = 'menu-price';
        priceEl.textContent = formatBdt(item.price, l);
        footer.appendChild(priceEl);

        if (qtyInCart > 0) {
          var stepper = document.createElement('div');
          stepper.className = 'menu-qty-stepper';

          var minusBtn = document.createElement('button');
          minusBtn.type = 'button';
          minusBtn.className = 'stepper-btn';
          minusBtn.setAttribute('aria-label', 'Decrease ' + itemNamePrimary);
          minusBtn.textContent = '−';
          minusBtn.addEventListener('click', function () {
            adjustCartQty(item.code, -1);
          });

          var qtyVal = document.createElement('span');
          qtyVal.className = 'stepper-val';
          qtyVal.textContent = formatNum(qtyInCart, l);

          var plusBtn = document.createElement('button');
          plusBtn.type = 'button';
          plusBtn.className = 'stepper-btn';
          plusBtn.setAttribute('aria-label', 'Increase ' + itemNamePrimary);
          plusBtn.textContent = '+';
          plusBtn.disabled = remainingNow <= 0;
          plusBtn.addEventListener('click', function () {
            adjustCartQty(item.code, 1);
          });

          stepper.appendChild(minusBtn);
          stepper.appendChild(qtyVal);
          stepper.appendChild(plusBtn);
          footer.appendChild(stepper);
        } else if (remainingNow > 0) {
          var addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn btn-primary btn-sm menu-add-btn';
          addBtn.textContent = ui.addToBag || 'Add to Cart';
          addBtn.addEventListener('click', function () {
            adjustCartQty(item.code, 1, true);
          });
          footer.appendChild(addBtn);
        } else {
          var soldLabel = document.createElement('span');
          soldLabel.className = 'menu-sold-out-label';
          soldLabel.textContent = ui.soldOut || 'Batch Full';
          footer.appendChild(soldLabel);
        }

        body.appendChild(metaRow);
        body.appendChild(titleBlock);
        body.appendChild(descEl);
        body.appendChild(packagingEl);
        body.appendChild(footer);

        card.appendChild(imgBtn);
        card.appendChild(body);
        meltsGrid.appendChild(card);
      });

      applyTiltToElements(meltsGrid.querySelectorAll('.melt-card'));
    }

    if (pkgGrid) {
      pkgGrid.innerHTML = '';
      var offset = meltsItems.length;
      SANDWICH_PACKAGING.forEach(function (pkg, pkgIdx) {
        var pkgTitle = l === 'bn' ? pkg.titleBn : pkg.titleEn;
        var pkgTitleSub = l === 'bn' ? pkg.titleEn : pkg.titleBn;
        var pkgTag = l === 'bn' ? pkg.tagBn : pkg.tagEn;
        var pkgCap = l === 'bn' ? pkg.captionBn : pkg.captionEn;

        var card = document.createElement('article');
        card.className = 'card melt-pkg-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', (l === 'bn' ? 'প্যাকেজিং জুম করুন: ' : 'Inspect packaging: ') + pkgTitle);

        card.addEventListener('click', function () {
          openMeltsLightbox(offset + pkgIdx);
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openMeltsLightbox(offset + pkgIdx);
          }
        });

        var imgWrap = document.createElement('div');
        imgWrap.className = 'img-ph aspect-43 melt-pkg-media';

        var img = document.createElement('img');
        img.src = pkg.image;
        img.alt = pkg.alt || pkgTitle;
        img.loading = 'lazy';
        img.setAttribute('referrerpolicy', 'no-referrer');
        imgWrap.appendChild(img);

        var zoomBadge = document.createElement('span');
        zoomBadge.className = 'melt-zoom-hint';
        zoomBadge.setAttribute('aria-hidden', 'true');
        zoomBadge.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
        imgWrap.appendChild(zoomBadge);

        var pkgFallback = document.createElement('div');
        pkgFallback.className = 'ph-fallback';
        pkgFallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1"></span><span class="ph-label2"></span></div>';
        pkgFallback.querySelector('.ph-label1').textContent = pkgTag || 'MOROK';
        pkgFallback.querySelector('.ph-label2').textContent = pkgTitle;
        imgWrap.appendChild(pkgFallback);

        attachResilientImage(img, imgWrap, {
          sku: pkgTag || 'MOROK',
          titleEn: pkg.titleEn || pkgTitle,
          titleBn: pkg.titleBn || pkgTitle,
          theme: 'light',
          cleanSrc: pkg.image
        });

        var body = document.createElement('div');
        body.className = 'card-body melt-pkg-body';

        var tagRow = document.createElement('div');
        tagRow.className = 'melt-pkg-tag-row';
        var tagEl = document.createElement('span');
        tagEl.className = 'melt-pkg-tag';
        tagEl.textContent = pkgTag;
        var inspectHint = document.createElement('span');
        inspectHint.className = 'melt-pkg-zoom-label';
        inspectHint.textContent = l === 'bn' ? 'ক্লিক করে জুম করুন' : 'Click to Zoom';
        tagRow.appendChild(tagEl);
        tagRow.appendChild(inspectHint);

        var h4 = document.createElement('h4');
        h4.textContent = pkgTitle;

        var sub = document.createElement('p');
        sub.className = 'menu-title-secondary';
        sub.textContent = pkgTitleSub;

        var cap = document.createElement('p');
        cap.className = 'melt-pkg-caption';
        cap.textContent = pkgCap;

        body.appendChild(tagRow);
        body.appendChild(h4);
        body.appendChild(sub);
        body.appendChild(cap);

        card.appendChild(imgWrap);
        card.appendChild(body);
        pkgGrid.appendChild(card);
      });

      applyTiltToElements(pkgGrid.querySelectorAll('.melt-pkg-card'));
    }
  }

  // ---------------------------------------------------------
  // MOROK / মোড়ক Dessert Section (#desserts)
  // PART 1: Animated 4-Slide Panoramic Hero Slider
  // PART 2: Filterable 12-Item 2-Base Grid & Lightbox Zoom
  // ---------------------------------------------------------
  function initDessertHeroSlider() {
    var sliderEl = document.getElementById('dessert-hero-slider');
    var stageEl = document.getElementById('dessert-slider-stage');
    var prevBtn = document.getElementById('dessert-slider-prev');
    var nextBtn = document.getElementById('dessert-slider-next');
    var dotsEl = document.getElementById('dessert-slider-dots');
    var counterEl = document.getElementById('dessert-slider-counter');
    var progressEl = document.getElementById('dessert-slider-progress');
    var exploreBtn = document.getElementById('dessert-explore-btn');

    if (!sliderEl || !stageEl || !DESSERT_SLIDES.length) return;

    var total = DESSERT_SLIDES.length;
    var SLIDE_DURATION = 5500;
    var autoTimer = null;
    var remainingMs = SLIDE_DURATION;
    var startedAt = 0;
    var isHovered = false;
    var isFocused = false;
    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function pad2(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function formatCounter(idx, lang) {
      var cur = pad2(idx + 1);
      var tot = pad2(total);
      if (lang === 'bn') {
        return toBengaliDigits(cur) + ' / ' + toBengaliDigits(tot);
      }
      return cur + ' / ' + tot;
    }

    stageEl.innerHTML = '';
    var slideFrames = DESSERT_SLIDES.map(function (slide, idx) {
      var frame = document.createElement('div');
      frame.className = 'dessert-slide' + (idx === dessertSlideIndex ? ' is-active' : '');
      frame.setAttribute('data-slide-index', String(idx));
      frame.setAttribute('aria-hidden', idx === dessertSlideIndex ? 'false' : 'true');

      var img = document.createElement('img');
      img.className = 'dessert-slide-img';
      img.src = slide.image;
      img.alt = slide.alt;
      img.setAttribute('referrerpolicy', 'no-referrer');
      if (idx > 1) {
        img.loading = 'lazy';
      }

      var fallback = document.createElement('div');
      fallback.className = 'dessert-slide-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      var fbCode = document.createElement('span');
      fbCode.className = 'dessert-slide-fallback-code';
      fbCode.textContent = 'MOROK · মোড়ক';
      var fbAlt = document.createElement('span');
      fbAlt.className = 'dessert-slide-fallback-alt';
      fbAlt.textContent = slide.alt;
      fallback.appendChild(fbCode);
      fallback.appendChild(fbAlt);

      frame.appendChild(img);
      frame.appendChild(fallback);
      attachResilientImage(img, frame, {
        sku: 'DESSERTS',
        titleEn: slide.alt,
        titleBn: slide.alt,
        theme: 'dark',
        cleanSrc: slide.image
      });
      stageEl.appendChild(frame);
      return frame;
    });

    var dotBtns = [];
    if (dotsEl) {
      dotsEl.innerHTML = '';
      DESSERT_SLIDES.forEach(function (slide, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dessert-slider-dot' + (idx === dessertSlideIndex ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', idx === dessertSlideIndex ? 'true' : 'false');
        dot.setAttribute('aria-label', slide.alt);
        dot.addEventListener('click', function () {
          goToSlide(idx, true);
        });
        dotsEl.appendChild(dot);
        dotBtns.push(dot);
      });
    }

    function syncSliderCopy(lang) {
      var l = lang || currentLang();
      if (counterEl) {
        counterEl.textContent = formatCounter(dessertSlideIndex, l);
      }
      if (prevBtn) {
        var pAria = l === 'bn' ? prevBtn.getAttribute('data-aria-bn') : prevBtn.getAttribute('data-aria-en');
        if (pAria) prevBtn.setAttribute('aria-label', pAria);
      }
      if (nextBtn) {
        var nAria = l === 'bn' ? nextBtn.getAttribute('data-aria-bn') : nextBtn.getAttribute('data-aria-en');
        if (nAria) nextBtn.setAttribute('aria-label', nAria);
      }
    }

    function restartProgressAnimation() {
      if (!progressEl) return;
      progressEl.classList.remove('is-animating');
      void progressEl.offsetWidth;
      if (!prefersReducedMotion) {
        progressEl.classList.add('is-animating');
      }
    }

    function restartKenBurns(frame) {
      if (!frame || prefersReducedMotion) return;
      var img = frame.querySelector('.dessert-slide-img');
      if (!img) return;
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    }

    function updatePausedVisual() {
      var paused = isHovered || isFocused || document.hidden;
      sliderEl.classList.toggle('is-paused', paused);
    }

    function clearTimer() {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
    }

    function scheduleAutoAdvance() {
      clearTimer();
      updatePausedVisual();
      if (prefersReducedMotion || isHovered || isFocused || document.hidden) return;
      startedAt = Date.now();
      autoTimer = setTimeout(function () {
        remainingMs = SLIDE_DURATION;
        goToSlide(dessertSlideIndex + 1, false);
      }, Math.max(120, remainingMs));
    }

    function pauseAutoAdvance() {
      if (autoTimer && startedAt) {
        var elapsed = Date.now() - startedAt;
        remainingMs = Math.max(120, remainingMs - elapsed);
      }
      clearTimer();
      updatePausedVisual();
    }

    function goToSlide(targetIdx, resetFull) {
      var nextIdx = ((targetIdx % total) + total) % total;
      if (nextIdx === dessertSlideIndex && !resetFull) {
        remainingMs = SLIDE_DURATION;
        restartProgressAnimation();
        scheduleAutoAdvance();
        return;
      }

      slideFrames.forEach(function (frame, idx) {
        var active = idx === nextIdx;
        frame.classList.toggle('is-active', active);
        frame.setAttribute('aria-hidden', active ? 'false' : 'true');
        if (active) {
          restartKenBurns(frame);
        }
      });

      dotBtns.forEach(function (dot, idx) {
        var active = idx === nextIdx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      dessertSlideIndex = nextIdx;
      syncSliderCopy(currentLang());
      remainingMs = SLIDE_DURATION;
      restartProgressAnimation();
      scheduleAutoAdvance();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(dessertSlideIndex - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(dessertSlideIndex + 1, true);
      });
    }
    if (exploreBtn) {
      exploreBtn.addEventListener('click', function () {
        scrollToTargetId('desserts-menu-bar');
      });
    }

    sliderEl.addEventListener('mouseenter', function () {
      isHovered = true;
      pauseAutoAdvance();
    });
    sliderEl.addEventListener('mouseleave', function () {
      isHovered = false;
      scheduleAutoAdvance();
    });
    sliderEl.addEventListener('focusin', function () {
      isFocused = true;
      pauseAutoAdvance();
    });
    sliderEl.addEventListener('focusout', function (e) {
      if (!sliderEl.contains(e.relatedTarget)) {
        isFocused = false;
        scheduleAutoAdvance();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseAutoAdvance();
      } else {
        scheduleAutoAdvance();
      }
    });

    var touchStartX = 0;
    var touchStartY = 0;

    sliderEl.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      pauseAutoAdvance();
    }, { passive: true });

    sliderEl.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) {
        scheduleAutoAdvance();
        return;
      }
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (dx < 0) {
          goToSlide(dessertSlideIndex + 1, true);
        } else {
          goToSlide(dessertSlideIndex - 1, true);
        }
      } else {
        scheduleAutoAdvance();
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var lightbox = document.getElementById('gallery-lightbox');
      var meltsLightbox = document.getElementById('melts-lightbox');
      var dessertsLightbox = document.getElementById('desserts-lightbox');
      var pantryLightbox = document.getElementById('pantry-lightbox');
      var storyLightbox = document.getElementById('story-lightbox');
      var pantrySlider = document.getElementById('pantry-hero-slider');
      var drawer = document.getElementById('cart-drawer');
      if ((lightbox && lightbox.classList.contains('active')) ||
          (meltsLightbox && meltsLightbox.classList.contains('active')) ||
          (dessertsLightbox && dessertsLightbox.classList.contains('active')) ||
          (pantryLightbox && pantryLightbox.classList.contains('active')) ||
          (storyLightbox && storyLightbox.classList.contains('active')) ||
          (drawer && drawer.classList.contains('active'))) {
        return;
      }

      if (pantrySlider && pantrySlider.contains(document.activeElement)) {
        return;
      }

      var activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' ||
          (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }

      var focusInside = sliderEl.contains(document.activeElement);
      var rect = sliderEl.getBoundingClientRect();
      var inView = rect.bottom > 140 && rect.top < window.innerHeight * 0.7;
      if (!focusInside && !inView) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(dessertSlideIndex - 1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(dessertSlideIndex + 1, true);
      }
    });

    dessertSliderSyncLangFn = syncSliderCopy;
    syncSliderCopy(currentLang());
    restartProgressAnimation();
    scheduleAutoAdvance();
  }

  function getFilteredDessertItems() {
    if (activeDessertFilter === 'all') return DESSERT_ITEMS.slice();
    return DESSERT_ITEMS.filter(function (item) {
      return item.base === activeDessertFilter;
    });
  }

  function setDessertsZoomState(zoomed) {
    dessertsLightboxZoomed = !!zoomed;
    var mediaEl = document.getElementById('desserts-lightbox-media');
    var viewportEl = document.getElementById('desserts-lightbox-viewport');
    var zoomBtn = document.getElementById('desserts-lightbox-zoom');
    var l = currentLang();
    if (mediaEl) {
      mediaEl.classList.toggle('is-zoomed', dessertsLightboxZoomed);
    }
    if (viewportEl && !dessertsLightboxZoomed) {
      viewportEl.scrollTop = 0;
      viewportEl.scrollLeft = 0;
    }
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', dessertsLightboxZoomed ? 'true' : 'false');
      zoomBtn.textContent = dessertsLightboxZoomed
        ? (l === 'bn' ? 'রিসেট জুম' : 'Reset Zoom')
        : (l === 'bn' ? 'জুম' : 'Zoom');
    }
  }

  function renderDessertsLightbox(lang) {
    if (currentDessertsLightboxIndex < 0 || !dessertsLightboxItems[currentDessertsLightboxIndex]) return;
    var l = lang || currentLang();
    var ui = getUi(l);
    var item = dessertsLightboxItems[currentDessertsLightboxIndex];
    var skuText = item.displaySku || item.code;
    var titlePrimary = l === 'bn' ? item.nameBn : item.nameEn;
    var titleSecondary = l === 'bn' ? item.nameEn : item.nameBn;
    var flavorText = l === 'bn' ? item.flavorTagBn : item.flavorTagEn;
    var badgeLabel = l === 'bn' ? item.badgeBn : item.badgeEn;
    var descText = l === 'bn' ? item.descBn : item.descEn;
    var pkgText = l === 'bn' ? item.packagingBn : item.packagingEn;
    var qtyInCart = getCartQty(item.code);
    var remainingNow = getRemainingForItem(item);

    var imgEl = document.getElementById('desserts-lightbox-img');
    var fbCodeEl = document.getElementById('desserts-lightbox-fb-code');
    var fbTitleEl = document.getElementById('desserts-lightbox-fb-title');
    var codeEl = document.getElementById('desserts-lightbox-code');
    var flavorEl = document.getElementById('desserts-lightbox-flavor');
    var tagEl = document.getElementById('desserts-lightbox-tag');
    var titleEl = document.getElementById('desserts-lightbox-title');
    var subEl = document.getElementById('desserts-lightbox-subtitle');
    var descEl = document.getElementById('desserts-lightbox-desc');
    var pkgRowEl = document.getElementById('desserts-lightbox-pkg-row');
    var priceEl = document.getElementById('desserts-lightbox-price');
    var addWrap = document.getElementById('desserts-lightbox-add-wrap');
    var counterEl = document.getElementById('desserts-lightbox-counter');

    if (imgEl) {
      imgEl.style.display = '';
      imgEl.src = item.image;
      imgEl.alt = item.alt || titlePrimary;
    }
    if (fbCodeEl) fbCodeEl.textContent = skuText;
    if (fbTitleEl) fbTitleEl.textContent = titlePrimary;
    if (codeEl) codeEl.textContent = skuText;
    if (flavorEl) {
      flavorEl.textContent = flavorText || '';
      flavorEl.hidden = !flavorText;
    }
    if (tagEl) {
      tagEl.textContent = badgeLabel || '';
      tagEl.className = 'menu-tag-badge ' + (item.badgeTone === 'green' ? 'is-green' : 'is-red');
      tagEl.hidden = !badgeLabel;
    }
    if (titleEl) titleEl.textContent = titlePrimary;
    if (subEl) {
      subEl.textContent = titleSecondary || '';
      subEl.hidden = !titleSecondary;
    }
    if (descEl) descEl.textContent = descText || '';
    if (pkgRowEl) {
      pkgRowEl.textContent = pkgText || '';
      pkgRowEl.hidden = !pkgText;
    }
    if (priceEl) priceEl.textContent = formatBdt(item.price, l);

    if (addWrap) {
      addWrap.innerHTML = '';
      if (qtyInCart > 0) {
        var stepper = document.createElement('div');
        stepper.className = 'menu-qty-stepper';

        var minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'stepper-btn';
        minusBtn.setAttribute('aria-label', 'Decrease ' + titlePrimary);
        minusBtn.textContent = '−';
        minusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, -1);
        });

        var qtyVal = document.createElement('span');
        qtyVal.className = 'stepper-val';
        qtyVal.textContent = formatNum(qtyInCart, l);

        var plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'stepper-btn';
        plusBtn.setAttribute('aria-label', 'Increase ' + titlePrimary);
        plusBtn.textContent = '+';
        plusBtn.disabled = remainingNow <= 0;
        plusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1);
        });

        stepper.appendChild(minusBtn);
        stepper.appendChild(qtyVal);
        stepper.appendChild(plusBtn);
        addWrap.appendChild(stepper);
      } else if (remainingNow > 0) {
        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn-primary btn-sm';
        addBtn.textContent = ui.addToBag || 'Add to Cart';
        addBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1, true);
        });
        addWrap.appendChild(addBtn);
      } else {
        var soldSpan = document.createElement('span');
        soldSpan.className = 'menu-sold-out-label';
        soldSpan.textContent = ui.soldOut || 'Batch Full';
        addWrap.appendChild(soldSpan);
      }
    }

    if (counterEl && dessertsLightboxItems.length > 0) {
      counterEl.textContent = formatNum(currentDessertsLightboxIndex + 1, l) + ' / ' + formatNum(dessertsLightboxItems.length, l);
    }

    setDessertsZoomState(dessertsLightboxZoomed);
  }

  function openDessertsLightbox(index) {
    var lightbox = document.getElementById('desserts-lightbox');
    if (!lightbox) return;
    dessertsLightboxItems = getFilteredDessertItems();
    if (!dessertsLightboxItems.length) return;

    if (index < 0) index = 0;
    if (index >= dessertsLightboxItems.length) index = dessertsLightboxItems.length - 1;
    currentDessertsLightboxIndex = index;
    dessertsLightboxZoomed = false;
    renderDessertsLightbox(currentLang());

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var closeBtn = document.getElementById('desserts-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDessertsLightbox() {
    var lightbox = document.getElementById('desserts-lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentDessertsLightboxIndex = -1;
    setDessertsZoomState(false);
  }

  function initDessertsLightbox() {
    var lightbox = document.getElementById('desserts-lightbox');
    var closeBtn = document.getElementById('desserts-lightbox-close');
    var prevBtn = document.getElementById('desserts-lightbox-prev');
    var nextBtn = document.getElementById('desserts-lightbox-next');
    var zoomBtn = document.getElementById('desserts-lightbox-zoom');
    var imgEl = document.getElementById('desserts-lightbox-img');

    function showPrev() {
      if (!dessertsLightboxItems.length) return;
      var nextIdx = currentDessertsLightboxIndex - 1;
      if (nextIdx < 0) nextIdx = dessertsLightboxItems.length - 1;
      currentDessertsLightboxIndex = nextIdx;
      dessertsLightboxZoomed = false;
      renderDessertsLightbox(currentLang());
    }

    function showNext() {
      if (!dessertsLightboxItems.length) return;
      var nextIdx = currentDessertsLightboxIndex + 1;
      if (nextIdx >= dessertsLightboxItems.length) nextIdx = 0;
      currentDessertsLightboxIndex = nextIdx;
      dessertsLightboxZoomed = false;
      renderDessertsLightbox(currentLang());
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDessertsLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        setDessertsZoomState(!dessertsLightboxZoomed);
      });
    }
    if (imgEl) {
      imgEl.addEventListener('click', function () {
        setDessertsZoomState(!dessertsLightboxZoomed);
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeDessertsLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeDessertsLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });
  }

  function renderDessertsSection(lang) {
    var tabsEl = document.getElementById('desserts-filter-tabs');
    var statusEl = document.getElementById('desserts-grid-status');
    var gridEl = document.getElementById('desserts-grid');
    if (!tabsEl && !gridEl) return;

    var l = lang || currentLang();
    var ui = getUi(l);

    if (tabsEl && DESSERT_FILTERS.length) {
      tabsEl.innerHTML = '';
      DESSERT_FILTERS.forEach(function (f) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var isActive = activeDessertFilter === f.id;
        btn.className = 'filter-btn' + (isActive ? ' active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('data-dessert-filter', f.id);
        btn.textContent = l === 'bn' ? f.labelBn : f.labelEn;
        btn.addEventListener('click', function () {
          if (activeDessertFilter === f.id) return;
          activeDessertFilter = f.id;
          renderDessertsSection(currentLang());
        });
        tabsEl.appendChild(btn);
      });
    }

    var filtered = getFilteredDessertItems();
    if (statusEl) {
      statusEl.textContent = l === 'bn'
        ? formatNum(filtered.length, l) + 'টি ডেজার্ট প্রদর্শিত হচ্ছে'
        : 'Showing ' + filtered.length + ' of ' + DESSERT_ITEMS.length + ' desserts';
    }

    if (!gridEl) return;
    gridEl.innerHTML = '';

    filtered.forEach(function (item, idx) {
      var skuLabel = item.displaySku || item.code;
      var qtyInCart = getCartQty(item.code);
      var remainingNow = getRemainingForItem(item);
      var isLow = remainingNow > 0 && remainingNow <= 4;
      var itemNamePrimary = l === 'bn' ? item.nameBn : item.nameEn;
      var itemNameSecondary = l === 'bn' ? item.nameEn : item.nameBn;
      var flavorLabel = l === 'bn' ? item.flavorTagBn : item.flavorTagEn;
      var badgeLabel = l === 'bn' ? item.badgeBn : item.badgeEn;
      var itemDesc = l === 'bn' ? item.descBn : item.descEn;
      var pkgLabel = l === 'bn' ? item.packagingBn : item.packagingEn;

      var card = document.createElement('article');
      card.className = 'card dessert-card';
      card.setAttribute('data-code', item.code);

      // Media trigger (16:9 aspect-video)
      var imgBtn = document.createElement('div');
      imgBtn.className = 'dessert-img-trigger img-ph';
      imgBtn.setAttribute('aria-label', (l === 'bn' ? 'জুম করে দেখুন: ' : 'Lightbox zoom: ') + itemNamePrimary);
      imgBtn.addEventListener('click', function () {
        openDessertsLightbox(idx);
      });
      bindInteractiveCardRole(imgBtn, function () { openDessertsLightbox(idx); });

      var stockPill = document.createElement('div');
      stockPill.className = 'batch-stock-pill melt-stock-pill' + (isLow || remainingNow === 0 ? ' stock-low' : '');
      var dot = document.createElement('span');
      dot.className = 'stock-live-dot';
      dot.setAttribute('aria-hidden', 'true');
      var stockText = document.createElement('span');
      stockText.className = 'stock-pill-text';
      stockText.textContent = remainingNow > 0
        ? (ui.leftInBatch || '{n} left').replace('{n}', formatNum(remainingNow, l))
        : (ui.soldOut || 'Batch Full');
      stockPill.appendChild(dot);
      stockPill.appendChild(stockText);
      imgBtn.appendChild(stockPill);

      var img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt || itemNamePrimary;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      imgBtn.appendChild(img);

      var zoomHint = document.createElement('span');
      zoomHint.className = 'melt-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
      imgBtn.appendChild(zoomHint);

      var fallback = document.createElement('div');
      fallback.className = 'ph-fallback';
      fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1"></span><span class="ph-label2"></span></div>';
      fallback.querySelector('.ph-label1').textContent = skuLabel;
      fallback.querySelector('.ph-label2').textContent = itemNamePrimary;
      imgBtn.appendChild(fallback);

      attachResilientImage(img, imgBtn, {
        sku: skuLabel,
        titleEn: item.nameEn || item.name,
        titleBn: item.nameBn || item.nameEn || item.name,
        theme: 'light',
        cleanSrc: item.image
      });

      // Card body
      var body = document.createElement('div');
      body.className = 'card-body';

      var metaRow = document.createElement('div');
      metaRow.className = 'menu-card-meta';

      var metaLeft = document.createElement('div');
      metaLeft.className = 'dessert-card-meta-left';

      var skuBadge = document.createElement('span');
      skuBadge.className = 'menu-sku-badge';
      skuBadge.textContent = skuLabel;
      metaLeft.appendChild(skuBadge);

      if (flavorLabel) {
        var flavorBadge = document.createElement('span');
        flavorBadge.className = 'dessert-flavor-tag';
        flavorBadge.textContent = flavorLabel;
        metaLeft.appendChild(flavorBadge);
      }

      metaRow.appendChild(metaLeft);

      if (badgeLabel) {
        var tagBadge = document.createElement('span');
        tagBadge.className = 'menu-tag-badge ' + (item.badgeTone === 'green' ? 'is-green' : 'is-red');
        tagBadge.textContent = badgeLabel;
        metaRow.appendChild(tagBadge);
      }

      var titleBlock = document.createElement('div');
      titleBlock.className = 'menu-title-block';
      var h3 = document.createElement('h3');
      h3.textContent = itemNamePrimary;
      titleBlock.appendChild(h3);

      if (itemNameSecondary && itemNameSecondary !== itemNamePrimary) {
        var secondaryTitle = document.createElement('p');
        secondaryTitle.className = 'menu-title-secondary';
        secondaryTitle.textContent = itemNameSecondary;
        titleBlock.appendChild(secondaryTitle);
      }

      var descEl = document.createElement('p');
      descEl.className = 'dessert-desc-oneline';
      descEl.textContent = itemDesc;
      descEl.title = itemDesc;

      var packagingEl = document.createElement('div');
      packagingEl.className = 'menu-packaging-note';
      var pkgTextEl = document.createElement('span');
      pkgTextEl.className = 'menu-packaging-text';
      pkgTextEl.textContent = pkgLabel;
      packagingEl.appendChild(pkgTextEl);

      var footer = document.createElement('div');
      footer.className = 'menu-card-footer';

      var priceEl = document.createElement('span');
      priceEl.className = 'menu-price';
      priceEl.textContent = formatBdt(item.price, l);
      footer.appendChild(priceEl);

      if (qtyInCart > 0) {
        var stepper = document.createElement('div');
        stepper.className = 'menu-qty-stepper';

        var minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'stepper-btn';
        minusBtn.setAttribute('aria-label', 'Decrease ' + itemNamePrimary);
        minusBtn.textContent = '−';
        minusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, -1);
        });

        var qtyVal = document.createElement('span');
        qtyVal.className = 'stepper-val';
        qtyVal.textContent = formatNum(qtyInCart, l);

        var plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'stepper-btn';
        plusBtn.setAttribute('aria-label', 'Increase ' + itemNamePrimary);
        plusBtn.textContent = '+';
        plusBtn.disabled = remainingNow <= 0;
        plusBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1);
        });

        stepper.appendChild(minusBtn);
        stepper.appendChild(qtyVal);
        stepper.appendChild(plusBtn);
        footer.appendChild(stepper);
      } else if (remainingNow > 0) {
        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn-primary btn-sm menu-add-btn';
        addBtn.textContent = ui.addToBag || 'Add to Cart';
        addBtn.addEventListener('click', function () {
          adjustCartQty(item.code, 1, true);
        });
        footer.appendChild(addBtn);
      } else {
        var soldLabel = document.createElement('span');
        soldLabel.className = 'menu-sold-out-label';
        soldLabel.textContent = ui.soldOut || 'Batch Full';
        footer.appendChild(soldLabel);
      }

      body.appendChild(metaRow);
      body.appendChild(titleBlock);
      body.appendChild(descEl);
      body.appendChild(packagingEl);
      body.appendChild(footer);

      card.appendChild(imgBtn);
      card.appendChild(body);
      gridEl.appendChild(card);
    });

    applyTiltToElements(gridEl.querySelectorAll('.dessert-card'));
  }

  // ---------------------------------------------------------
  // MOROK / মোড়ক Dips & Pantry Slider, Story & Cards (#dips-pantry)
  // + B2B & Scaling Showcase (#scale-b2b) + Shared Lightbox
  // ---------------------------------------------------------
  function buildScaleWhatsappUrl(card, lang) {
    var l = lang || currentLang();
    var waPhone = (STORE.whatsappNumber || '8801700000000').replace(/[^0-9]/g, '');
    var msg = l === 'bn' ? card.whatsappMsgBn : card.whatsappMsgEn;
    return 'https://wa.me/' + waPhone + '?text=' + encodeURIComponent(msg);
  }

  function initPantryHeroSlider() {
    var sliderEl = document.getElementById('pantry-hero-slider');
    var stageEl = document.getElementById('pantry-slider-stage');
    var prevBtn = document.getElementById('pantry-slider-prev');
    var nextBtn = document.getElementById('pantry-slider-next');
    var dotsEl = document.getElementById('pantry-slider-dots');
    var counterEl = document.getElementById('pantry-slider-counter');
    var progressEl = document.getElementById('pantry-slider-progress');
    var eyebrowEl = document.getElementById('pantry-slide-eyebrow');
    var titleEl = document.getElementById('pantry-slide-title');
    var subtitleEl = document.getElementById('pantry-slide-subtitle');

    if (!sliderEl || !stageEl || !PANTRY_SLIDES.length) return;

    var total = PANTRY_SLIDES.length;
    var SLIDE_DURATION = 5500;
    var autoTimer = null;
    var startedAt = 0;
    var remainingMs = SLIDE_DURATION;
    var isHovered = false;
    var isFocused = false;

    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function pad2(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function formatCounter(idx, lang) {
      var cur = pad2(idx + 1);
      var tot = pad2(total);
      if (lang === 'bn') {
        return toBengaliDigits(cur) + ' / ' + toBengaliDigits(tot);
      }
      return cur + ' / ' + tot;
    }

    stageEl.innerHTML = '';
    var slideFrames = PANTRY_SLIDES.map(function (slide, idx) {
      var frame = document.createElement('div');
      frame.className = 'pantry-slide' + (idx === pantrySlideIndex ? ' is-active' : '');
      frame.setAttribute('data-slide-index', String(idx));
      frame.setAttribute('aria-hidden', idx === pantrySlideIndex ? 'false' : 'true');

      var img = document.createElement('img');
      img.className = 'pantry-slide-img';
      img.src = slide.image;
      img.alt = slide.alt;
      img.setAttribute('referrerpolicy', 'no-referrer');
      if (idx > 1) {
        img.loading = 'lazy';
      }

      var fallback = document.createElement('div');
      fallback.className = 'dessert-slide-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      var fbCode = document.createElement('span');
      fbCode.className = 'dessert-slide-fallback-code';
      fbCode.textContent = slide.sku + ' · MOROK / মোড়ক';
      var fbAlt = document.createElement('span');
      fbAlt.className = 'dessert-slide-fallback-alt';
      fbAlt.textContent = slide.titleEn;
      fallback.appendChild(fbCode);
      fallback.appendChild(fbAlt);

      frame.appendChild(img);
      frame.appendChild(fallback);
      attachResilientImage(img, frame, {
        sku: slide.sku,
        titleEn: slide.titleEn,
        titleBn: slide.titleBn || slide.titleEn,
        theme: 'dark',
        cleanSrc: slide.image
      });
      stageEl.appendChild(frame);
      return frame;
    });

    var dotBtns = [];
    if (dotsEl) {
      dotsEl.innerHTML = '';
      PANTRY_SLIDES.forEach(function (slide, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dessert-slider-dot' + (idx === pantrySlideIndex ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', idx === pantrySlideIndex ? 'true' : 'false');
        dot.setAttribute('aria-label', slide.titleEn);
        dot.addEventListener('click', function () {
          goToSlide(idx, true);
        });
        dotsEl.appendChild(dot);
        dotBtns.push(dot);
      });
    }

    function syncSliderCopy(lang) {
      var l = lang || currentLang();
      var activeSlide = PANTRY_SLIDES[pantrySlideIndex];
      if (activeSlide) {
        if (eyebrowEl) {
          eyebrowEl.textContent = l === 'bn' ? activeSlide.eyebrowBn : activeSlide.eyebrowEn;
        }
        if (titleEl) {
          titleEl.textContent = l === 'bn' ? activeSlide.titleBn : activeSlide.titleEn;
        }
        if (subtitleEl) {
          subtitleEl.textContent = l === 'bn' ? activeSlide.subtitleBn : activeSlide.subtitleEn;
        }
      }
      if (counterEl) {
        counterEl.textContent = formatCounter(pantrySlideIndex, l);
      }
      if (prevBtn) {
        var pAria = l === 'bn' ? prevBtn.getAttribute('data-aria-bn') : prevBtn.getAttribute('data-aria-en');
        if (pAria) prevBtn.setAttribute('aria-label', pAria);
      }
      if (nextBtn) {
        var nAria = l === 'bn' ? nextBtn.getAttribute('data-aria-bn') : nextBtn.getAttribute('data-aria-en');
        if (nAria) nextBtn.setAttribute('aria-label', nAria);
      }
    }

    function restartProgressAnimation() {
      if (!progressEl) return;
      progressEl.classList.remove('is-animating');
      void progressEl.offsetWidth;
      if (!prefersReducedMotion) {
        progressEl.classList.add('is-animating');
      }
    }

    function restartKenBurns(frame) {
      if (!frame || prefersReducedMotion) return;
      var img = frame.querySelector('.pantry-slide-img');
      if (!img) return;
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    }

    function updatePausedVisual() {
      var paused = isHovered || isFocused || document.hidden;
      sliderEl.classList.toggle('is-paused', paused);
    }

    function clearTimer() {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
    }

    function scheduleAutoAdvance() {
      clearTimer();
      updatePausedVisual();
      if (prefersReducedMotion || isHovered || isFocused || document.hidden) return;
      startedAt = Date.now();
      autoTimer = setTimeout(function () {
        remainingMs = SLIDE_DURATION;
        goToSlide(pantrySlideIndex + 1, false);
      }, Math.max(120, remainingMs));
    }

    function pauseAutoAdvance() {
      if (autoTimer && startedAt) {
        var elapsed = Date.now() - startedAt;
        remainingMs = Math.max(120, remainingMs - elapsed);
      }
      clearTimer();
      updatePausedVisual();
    }

    function goToSlide(targetIdx, resetFull) {
      var nextIdx = ((targetIdx % total) + total) % total;
      if (nextIdx === pantrySlideIndex && !resetFull) {
        remainingMs = SLIDE_DURATION;
        restartProgressAnimation();
        scheduleAutoAdvance();
        return;
      }

      slideFrames.forEach(function (frame, idx) {
        var active = idx === nextIdx;
        frame.classList.toggle('is-active', active);
        frame.setAttribute('aria-hidden', active ? 'false' : 'true');
        if (active) {
          restartKenBurns(frame);
        }
      });

      dotBtns.forEach(function (dot, idx) {
        var active = idx === nextIdx;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      pantrySlideIndex = nextIdx;
      syncSliderCopy(currentLang());
      remainingMs = SLIDE_DURATION;
      restartProgressAnimation();
      scheduleAutoAdvance();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(pantrySlideIndex - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(pantrySlideIndex + 1, true);
      });
    }

    sliderEl.addEventListener('mouseenter', function () {
      isHovered = true;
      pauseAutoAdvance();
    });
    sliderEl.addEventListener('mouseleave', function () {
      isHovered = false;
      scheduleAutoAdvance();
    });
    sliderEl.addEventListener('focusin', function () {
      isFocused = true;
      pauseAutoAdvance();
    });
    sliderEl.addEventListener('focusout', function (e) {
      if (!sliderEl.contains(e.relatedTarget)) {
        isFocused = false;
        scheduleAutoAdvance();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseAutoAdvance();
      } else {
        scheduleAutoAdvance();
      }
    });

    var touchStartX = 0;
    var touchStartY = 0;

    sliderEl.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      pauseAutoAdvance();
    }, { passive: true });

    sliderEl.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) {
        scheduleAutoAdvance();
        return;
      }
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (dx < 0) {
          goToSlide(pantrySlideIndex + 1, true);
        } else {
          goToSlide(pantrySlideIndex - 1, true);
        }
      } else {
        scheduleAutoAdvance();
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var lightbox = document.getElementById('gallery-lightbox');
      var meltsLightbox = document.getElementById('melts-lightbox');
      var dessertsLightbox = document.getElementById('desserts-lightbox');
      var pantryLightbox = document.getElementById('pantry-lightbox');
      var storyLightbox = document.getElementById('story-lightbox');
      var drawer = document.getElementById('cart-drawer');
      if ((lightbox && lightbox.classList.contains('active')) ||
          (meltsLightbox && meltsLightbox.classList.contains('active')) ||
          (dessertsLightbox && dessertsLightbox.classList.contains('active')) ||
          (pantryLightbox && pantryLightbox.classList.contains('active')) ||
          (storyLightbox && storyLightbox.classList.contains('active')) ||
          (drawer && drawer.classList.contains('active'))) {
        return;
      }

      var activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' ||
          (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }

      var focusInside = sliderEl.contains(document.activeElement);
      var rect = sliderEl.getBoundingClientRect();
      var inView = rect.bottom > 140 && rect.top < window.innerHeight * 0.7;
      if (!focusInside && !inView) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(pantrySlideIndex - 1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(pantrySlideIndex + 1, true);
      }
    });

    pantrySliderSyncLangFn = syncSliderCopy;
    syncSliderCopy(currentLang());
    restartProgressAnimation();
    scheduleAutoAdvance();
  }

  function getActivePantryVariant(item) {
    var vKey = pantrySelectedVariant[item.sku] === 'jar' ? 'jar' : 'cup';
    return item.variants[vKey] || item.variants.cup;
  }

  function setPantryZoomState(zoomed) {
    pantryLightboxZoomed = !!zoomed;
    var mediaEl = document.getElementById('pantry-lightbox-media');
    var viewportEl = document.getElementById('pantry-lightbox-viewport');
    var zoomBtn = document.getElementById('pantry-lightbox-zoom');
    var l = currentLang();
    if (mediaEl) {
      mediaEl.classList.toggle('is-zoomed', pantryLightboxZoomed);
    }
    if (viewportEl && !pantryLightboxZoomed) {
      viewportEl.scrollTop = 0;
      viewportEl.scrollLeft = 0;
    }
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', pantryLightboxZoomed ? 'true' : 'false');
      zoomBtn.textContent = pantryLightboxZoomed
        ? (l === 'bn' ? 'রিসেট জুম' : 'Reset Zoom')
        : (l === 'bn' ? 'জুম' : 'Zoom');
    }
  }

  function renderPantryLightbox(lang) {
    if (currentPantryLightboxIndex < 0 || !pantryLightboxItems[currentPantryLightboxIndex]) return;
    var l = lang || currentLang();
    var ui = getUi(l);
    var entry = pantryLightboxItems[currentPantryLightboxIndex];

    var imgEl = document.getElementById('pantry-lightbox-img');
    var fbCodeEl = document.getElementById('pantry-lightbox-fb-code');
    var fbTitleEl = document.getElementById('pantry-lightbox-fb-title');
    var codeEl = document.getElementById('pantry-lightbox-code');
    var chipEl = document.getElementById('pantry-lightbox-chip');
    var titleEl = document.getElementById('pantry-lightbox-title');
    var subEl = document.getElementById('pantry-lightbox-subtitle');
    var descEl = document.getElementById('pantry-lightbox-desc');
    var extraEl = document.getElementById('pantry-lightbox-extra');
    var priceEl = document.getElementById('pantry-lightbox-price');
    var actionWrap = document.getElementById('pantry-lightbox-action-wrap');
    var counterEl = document.getElementById('pantry-lightbox-counter');

    if (entry.type === 'pantry') {
      var item = entry.item;
      var variant = getActivePantryVariant(item);
      var cartItem = getMenuItem(variant.cartCode);
      var titlePrimary = l === 'bn' ? item.nameBn : item.nameEn;
      var titleSecondary = l === 'bn' ? item.nameEn : item.nameBn;
      var shelfText = l === 'bn' ? item.shelfLifeBn : item.shelfLifeEn;
      var descText = l === 'bn' ? item.noteBn : item.noteEn;
      var qtyInCart = getCartQty(variant.cartCode);
      var remainingNow = cartItem ? getRemainingForItem(cartItem) : (item.remaining || 0);

      if (imgEl) {
        imgEl.style.display = '';
        imgEl.src = item.image;
        imgEl.alt = item.alt || titlePrimary;
      }
      if (fbCodeEl) fbCodeEl.textContent = item.sku;
      if (fbTitleEl) fbTitleEl.textContent = titlePrimary;
      if (codeEl) codeEl.textContent = variant.displaySku;
      if (chipEl) {
        chipEl.textContent = shelfText;
        chipEl.hidden = false;
      }
      if (titleEl) titleEl.textContent = titlePrimary;
      if (subEl) {
        subEl.textContent = titleSecondary;
        subEl.hidden = !titleSecondary;
      }
      if (descEl) descEl.textContent = descText;

      if (extraEl) {
        extraEl.innerHTML = '';
        var toggleWrap = document.createElement('div');
        toggleWrap.className = 'pantry-variant-toggle';
        toggleWrap.setAttribute('role', 'group');
        toggleWrap.setAttribute('aria-label', l === 'bn' ? 'সাইজ বাছুন' : 'Choose pack size');

        ['cup', 'jar'].forEach(function (vKey) {
          var vObj = item.variants[vKey];
          var isSelected = (pantrySelectedVariant[item.sku] || 'cup') === vKey;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pantry-variant-btn' + (isSelected ? ' is-active' : '');
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          btn.textContent = l === 'bn' ? vObj.toggleLabelBn : vObj.toggleLabelEn;
          btn.addEventListener('click', function () {
            pantrySelectedVariant[item.sku] = vKey;
            renderPantrySection(currentLang());
            renderPantryLightbox(currentLang());
          });
          toggleWrap.appendChild(btn);
        });
        extraEl.appendChild(toggleWrap);
      }

      if (priceEl) {
        priceEl.hidden = false;
        priceEl.textContent = formatBdt(variant.price, l);
      }

      if (actionWrap) {
        actionWrap.innerHTML = '';
        if (qtyInCart > 0) {
          var stepper = document.createElement('div');
          stepper.className = 'menu-qty-stepper';

          var minusBtn = document.createElement('button');
          minusBtn.type = 'button';
          minusBtn.className = 'stepper-btn';
          minusBtn.setAttribute('aria-label', 'Decrease ' + titlePrimary);
          minusBtn.textContent = '−';
          minusBtn.addEventListener('click', function () {
            adjustCartQty(variant.cartCode, -1);
          });

          var qtyVal = document.createElement('span');
          qtyVal.className = 'stepper-val';
          qtyVal.textContent = formatNum(qtyInCart, l);

          var plusBtn = document.createElement('button');
          plusBtn.type = 'button';
          plusBtn.className = 'stepper-btn';
          plusBtn.setAttribute('aria-label', 'Increase ' + titlePrimary);
          plusBtn.textContent = '+';
          plusBtn.disabled = remainingNow <= 0;
          plusBtn.addEventListener('click', function () {
            adjustCartQty(variant.cartCode, 1);
          });

          stepper.appendChild(minusBtn);
          stepper.appendChild(qtyVal);
          stepper.appendChild(plusBtn);
          actionWrap.appendChild(stepper);
        } else if (remainingNow > 0) {
          var addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn btn-primary btn-sm';
          addBtn.textContent = ui.addToBag || 'Add to Cart';
          addBtn.addEventListener('click', function () {
            adjustCartQty(variant.cartCode, 1, true);
          });
          actionWrap.appendChild(addBtn);
        } else {
          var soldSpan = document.createElement('span');
          soldSpan.className = 'menu-sold-out-label';
          soldSpan.textContent = ui.soldOut || 'Batch Full';
          actionWrap.appendChild(soldSpan);
        }
      }
    } else if (entry.type === 'scale') {
      var card = entry.card;
      var sTitlePrimary = l === 'bn' ? card.titleBn : card.titleEn;
      var sTitleSecondary = l === 'bn' ? card.titleEn : card.titleBn;
      var sTag = l === 'bn' ? card.tagBn : card.tagEn;
      var sDesc = l === 'bn' ? card.descBn : card.descEn;

      if (imgEl) {
        imgEl.style.display = '';
        imgEl.src = card.image;
        imgEl.alt = card.alt || sTitlePrimary;
      }
      if (fbCodeEl) fbCodeEl.textContent = sTag;
      if (fbTitleEl) fbTitleEl.textContent = sTitlePrimary;
      if (codeEl) codeEl.textContent = 'MOROK · মোড়ক';
      if (chipEl) {
        chipEl.textContent = sTag;
        chipEl.hidden = false;
      }
      if (titleEl) titleEl.textContent = sTitlePrimary;
      if (subEl) {
        subEl.textContent = sTitleSecondary;
        subEl.hidden = !sTitleSecondary;
      }
      if (descEl) descEl.textContent = sDesc;

      if (extraEl) {
        extraEl.innerHTML = '';
        var hlList = document.createElement('ul');
        hlList.className = 'scale-highlights';
        card.highlights.forEach(function (hl) {
          var li = document.createElement('li');
          li.className = 'scale-highlight-row';
          var lbl = document.createElement('span');
          lbl.className = 'scale-hl-label';
          lbl.textContent = l === 'bn' ? hl.labelBn : hl.labelEn;
          var val = document.createElement('span');
          val.className = 'scale-hl-value';
          val.textContent = l === 'bn' ? hl.valueBn : hl.valueEn;
          li.appendChild(lbl);
          li.appendChild(val);
          hlList.appendChild(li);
        });
        extraEl.appendChild(hlList);
      }

      if (priceEl) {
        priceEl.hidden = true;
      }

      if (actionWrap) {
        actionWrap.innerHTML = '';
        var waLink = document.createElement('a');
        waLink.className = 'btn btn-primary btn-sm';
        waLink.href = buildScaleWhatsappUrl(card, l);
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.textContent = l === 'bn' ? card.ctaBn : card.ctaEn;
        actionWrap.appendChild(waLink);
      }
    }

    if (counterEl && pantryLightboxItems.length > 0) {
      counterEl.textContent = formatNum(currentPantryLightboxIndex + 1, l) + ' / ' + formatNum(pantryLightboxItems.length, l);
    }

    setPantryZoomState(pantryLightboxZoomed);
  }

  function openPantryLightbox(mode, index) {
    var lightbox = document.getElementById('pantry-lightbox');
    if (!lightbox) return;

    if (mode === 'scale') {
      pantryLightboxItems = SCALE_B2B_CARDS.map(function (c) {
        return { type: 'scale', card: c };
      });
    } else {
      pantryLightboxItems = PANTRY_ITEMS.map(function (item) {
        return { type: 'pantry', item: item };
      });
    }

    if (!pantryLightboxItems.length) return;
    if (index < 0) index = 0;
    if (index >= pantryLightboxItems.length) index = pantryLightboxItems.length - 1;
    currentPantryLightboxIndex = index;
    pantryLightboxZoomed = false;
    renderPantryLightbox(currentLang());

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var closeBtn = document.getElementById('pantry-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closePantryLightbox() {
    var lightbox = document.getElementById('pantry-lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentPantryLightboxIndex = -1;
    setPantryZoomState(false);
  }

  function initPantryLightbox() {
    var lightbox = document.getElementById('pantry-lightbox');
    var closeBtn = document.getElementById('pantry-lightbox-close');
    var prevBtn = document.getElementById('pantry-lightbox-prev');
    var nextBtn = document.getElementById('pantry-lightbox-next');
    var zoomBtn = document.getElementById('pantry-lightbox-zoom');
    var imgEl = document.getElementById('pantry-lightbox-img');

    function showPrev() {
      if (!pantryLightboxItems.length) return;
      var nextIdx = currentPantryLightboxIndex - 1;
      if (nextIdx < 0) nextIdx = pantryLightboxItems.length - 1;
      currentPantryLightboxIndex = nextIdx;
      pantryLightboxZoomed = false;
      renderPantryLightbox(currentLang());
    }

    function showNext() {
      if (!pantryLightboxItems.length) return;
      var nextIdx = currentPantryLightboxIndex + 1;
      if (nextIdx >= pantryLightboxItems.length) nextIdx = 0;
      currentPantryLightboxIndex = nextIdx;
      pantryLightboxZoomed = false;
      renderPantryLightbox(currentLang());
    }

    if (closeBtn) closeBtn.addEventListener('click', closePantryLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        setPantryZoomState(!pantryLightboxZoomed);
      });
    }
    if (imgEl) {
      imgEl.addEventListener('click', function () {
        setPantryZoomState(!pantryLightboxZoomed);
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closePantryLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closePantryLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });
  }

  function renderPantrySection(lang) {
    var gridEl = document.getElementById('pantry-grid');
    if (!gridEl || !PANTRY_ITEMS.length) return;

    var l = lang || currentLang();
    var ui = getUi(l);
    gridEl.innerHTML = '';

    PANTRY_ITEMS.forEach(function (item, idx) {
      var activeKey = pantrySelectedVariant[item.sku] === 'jar' ? 'jar' : 'cup';
      var activeVariant = item.variants[activeKey] || item.variants.cup;
      var cartItem = getMenuItem(activeVariant.cartCode);
      var qtyInCart = getCartQty(activeVariant.cartCode);
      var remainingNow = cartItem ? getRemainingForItem(cartItem) : (item.remaining || 0);

      var titlePrimary = l === 'bn' ? item.nameBn : item.nameEn;
      var titleSecondary = l === 'bn' ? item.nameEn : item.nameBn;
      var shelfLabel = l === 'bn' ? item.shelfLifeBn : item.shelfLifeEn;
      var noteText = l === 'bn' ? item.noteBn : item.noteEn;

      var card = document.createElement('article');
      card.className = 'card pantry-card';
      card.setAttribute('data-sku', item.sku);

      // Clickable image opening Lightbox Zoom (loading="lazy")
      var imgBtn = document.createElement('div');
      imgBtn.className = 'pantry-img-trigger img-ph';
      imgBtn.setAttribute('aria-label', (l === 'bn' ? 'জুম করে দেখুন: ' : 'Lightbox zoom: ') + titlePrimary);
      imgBtn.addEventListener('click', function () {
        openPantryLightbox('pantry', idx);
      });
      bindInteractiveCardRole(imgBtn, function () { openPantryLightbox('pantry', idx); });

      var img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt || titlePrimary;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      imgBtn.appendChild(img);

      var zoomHint = document.createElement('span');
      zoomHint.className = 'melt-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
      imgBtn.appendChild(zoomHint);

      var fallback = document.createElement('div');
      fallback.className = 'ph-fallback';
      fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1"></span><span class="ph-label2"></span></div>';
      fallback.querySelector('.ph-label1').textContent = item.sku;
      fallback.querySelector('.ph-label2').textContent = titlePrimary;
      imgBtn.appendChild(fallback);

      attachResilientImage(img, imgBtn, {
        sku: item.sku,
        titleEn: item.nameEn || titlePrimary,
        titleBn: item.nameBn || titlePrimary,
        theme: 'light',
        cleanSrc: item.image
      });

      var body = document.createElement('div');
      body.className = 'card-body';

      // SKU Badge + Shelf-life chip
      var metaRow = document.createElement('div');
      metaRow.className = 'pantry-card-meta';

      var skuBadge = document.createElement('span');
      skuBadge.className = 'menu-sku-badge';
      skuBadge.textContent = item.sku;

      var shelfChip = document.createElement('span');
      shelfChip.className = 'pantry-shelf-chip';
      shelfChip.textContent = shelfLabel;

      metaRow.appendChild(skuBadge);
      metaRow.appendChild(shelfChip);

      // EN + BN Titles
      var titleBlock = document.createElement('div');
      titleBlock.className = 'menu-title-block';
      var h3 = document.createElement('h3');
      h3.textContent = titlePrimary;
      titleBlock.appendChild(h3);

      if (titleSecondary && titleSecondary !== titlePrimary) {
        var secondaryEl = document.createElement('p');
        secondaryEl.className = 'menu-title-secondary';
        secondaryEl.textContent = titleSecondary;
        titleBlock.appendChild(secondaryEl);
      }

      // Short 1-line note
      var noteEl = document.createElement('p');
      noteEl.className = 'pantry-note-oneline';
      noteEl.textContent = noteText;

      // Size toggle pill (30ml Cup / Jar or Bottle)
      var toggleGroup = document.createElement('div');
      toggleGroup.className = 'pantry-variant-toggle';
      toggleGroup.setAttribute('role', 'group');
      toggleGroup.setAttribute('aria-label', (l === 'bn' ? 'সাইজ বাছুন: ' : 'Select size for ') + titlePrimary);

      ['cup', 'jar'].forEach(function (vKey) {
        var v = item.variants[vKey];
        var isActive = activeKey === vKey;
        var toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'pantry-variant-btn' + (isActive ? ' is-active' : '');
        toggleBtn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        toggleBtn.textContent = l === 'bn' ? v.toggleLabelBn : v.toggleLabelEn;
        toggleBtn.addEventListener('click', function () {
          if (pantrySelectedVariant[item.sku] === vKey) return;
          pantrySelectedVariant[item.sku] = vKey;
          renderPantrySection(currentLang());
        });
        toggleGroup.appendChild(toggleBtn);
      });

      // Price + Add to Cart / Quantity Stepper
      var footer = document.createElement('div');
      footer.className = 'menu-card-footer';

      var priceEl = document.createElement('span');
      priceEl.className = 'menu-price';
      priceEl.textContent = formatBdt(activeVariant.price, l);
      footer.appendChild(priceEl);

      if (qtyInCart > 0) {
        var stepper = document.createElement('div');
        stepper.className = 'menu-qty-stepper';

        var minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'stepper-btn';
        minusBtn.setAttribute('aria-label', 'Decrease ' + titlePrimary);
        minusBtn.textContent = '−';
        minusBtn.addEventListener('click', function () {
          adjustCartQty(activeVariant.cartCode, -1);
        });

        var qtyVal = document.createElement('span');
        qtyVal.className = 'stepper-val';
        qtyVal.textContent = formatNum(qtyInCart, l);

        var plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'stepper-btn';
        plusBtn.setAttribute('aria-label', 'Increase ' + titlePrimary);
        plusBtn.textContent = '+';
        plusBtn.disabled = remainingNow <= 0;
        plusBtn.addEventListener('click', function () {
          adjustCartQty(activeVariant.cartCode, 1);
        });

        stepper.appendChild(minusBtn);
        stepper.appendChild(qtyVal);
        stepper.appendChild(plusBtn);
        footer.appendChild(stepper);
      } else if (remainingNow > 0) {
        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn-primary btn-sm menu-add-btn';
        addBtn.textContent = ui.addToBag || 'Add to Cart';
        addBtn.addEventListener('click', function () {
          adjustCartQty(activeVariant.cartCode, 1, true);
        });
        footer.appendChild(addBtn);
      } else {
        var soldLabel = document.createElement('span');
        soldLabel.className = 'menu-sold-out-label';
        soldLabel.textContent = ui.soldOut || 'Batch Full';
        footer.appendChild(soldLabel);
      }

      body.appendChild(metaRow);
      body.appendChild(titleBlock);
      body.appendChild(noteEl);
      body.appendChild(toggleGroup);
      body.appendChild(footer);

      card.appendChild(imgBtn);
      card.appendChild(body);
      gridEl.appendChild(card);
    });

    applyTiltToElements(gridEl.querySelectorAll('.pantry-card'));
  }

  function renderScaleB2BSection(lang) {
    var gridEl = document.getElementById('scale-b2b-grid');
    if (!gridEl || !SCALE_B2B_CARDS.length) return;

    var l = lang || currentLang();
    gridEl.innerHTML = '';

    SCALE_B2B_CARDS.forEach(function (cardData, idx) {
      var titlePrimary = l === 'bn' ? cardData.titleBn : cardData.titleEn;
      var titleSecondary = l === 'bn' ? cardData.titleEn : cardData.titleBn;
      var tagText = l === 'bn' ? cardData.tagBn : cardData.tagEn;
      var descText = l === 'bn' ? cardData.descBn : cardData.descEn;
      var ctaText = l === 'bn' ? cardData.ctaBn : cardData.ctaEn;

      var card = document.createElement('article');
      card.className = 'card scale-card';
      card.setAttribute('data-scale-id', cardData.id);

      // Clickable image opening Lightbox Zoom
      var imgBtn = document.createElement('div');
      imgBtn.className = 'scale-img-trigger img-ph';
      imgBtn.setAttribute('aria-label', (l === 'bn' ? 'জুম করে দেখুন: ' : 'Lightbox zoom: ') + titlePrimary);
      imgBtn.addEventListener('click', function () {
        openPantryLightbox('scale', idx);
      });
      bindInteractiveCardRole(imgBtn, function () { openPantryLightbox('scale', idx); });

      var tagPill = document.createElement('span');
      tagPill.className = 'scale-tag-pill';
      tagPill.textContent = tagText;
      imgBtn.appendChild(tagPill);

      var img = document.createElement('img');
      img.src = cardData.image;
      img.alt = cardData.alt || titlePrimary;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      imgBtn.appendChild(img);

      var zoomHint = document.createElement('span');
      zoomHint.className = 'melt-zoom-hint';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';
      imgBtn.appendChild(zoomHint);

      var fallback = document.createElement('div');
      fallback.className = 'ph-fallback';
      fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1"></span><span class="ph-label2"></span></div>';
      fallback.querySelector('.ph-label1').textContent = tagText;
      fallback.querySelector('.ph-label2').textContent = titlePrimary;
      imgBtn.appendChild(fallback);

      attachResilientImage(img, imgBtn, {
        sku: tagText || 'B2B',
        titleEn: cardData.titleEn || titlePrimary,
        titleBn: cardData.titleBn || titlePrimary,
        theme: 'light',
        cleanSrc: cardData.image
      });

      var body = document.createElement('div');
      body.className = 'scale-card-body';

      var titlesWrap = document.createElement('div');
      titlesWrap.className = 'scale-card-titles';
      var h3 = document.createElement('h3');
      h3.textContent = titlePrimary;
      titlesWrap.appendChild(h3);

      if (titleSecondary && titleSecondary !== titlePrimary) {
        var subTitle = document.createElement('p');
        subTitle.className = 'scale-card-subtitle';
        subTitle.textContent = titleSecondary;
        titlesWrap.appendChild(subTitle);
      }

      var descEl = document.createElement('p');
      descEl.className = 'scale-card-desc';
      descEl.textContent = descText;

      var hlList = document.createElement('ul');
      hlList.className = 'scale-highlights';
      cardData.highlights.forEach(function (hl) {
        var li = document.createElement('li');
        li.className = 'scale-highlight-row';
        var lbl = document.createElement('span');
        lbl.className = 'scale-hl-label';
        lbl.textContent = l === 'bn' ? hl.labelBn : hl.labelEn;
        var val = document.createElement('span');
        val.className = 'scale-hl-value';
        val.textContent = l === 'bn' ? hl.valueBn : hl.valueEn;
        li.appendChild(lbl);
        li.appendChild(val);
        hlList.appendChild(li);
      });

      var ctaBtn = document.createElement('a');
      ctaBtn.className = 'btn btn-primary btn-sm scale-wa-btn';
      ctaBtn.href = buildScaleWhatsappUrl(cardData, l);
      ctaBtn.target = '_blank';
      ctaBtn.rel = 'noopener noreferrer';
      ctaBtn.textContent = ctaText;

      body.appendChild(titlesWrap);
      body.appendChild(descEl);
      body.appendChild(hlList);
      body.appendChild(ctaBtn);

      card.appendChild(imgBtn);
      card.appendChild(body);
      gridEl.appendChild(card);
    });

    applyTiltToElements(gridEl.querySelectorAll('.scale-card'));
  }

  // ---------------------------------------------------------
  // Editorial Lifestyle & Story Lightbox (#story-lightbox)
  // ---------------------------------------------------------
  function setStoryZoomState(zoomed) {
    storyLightboxZoomed = !!zoomed;
    var mediaEl = document.getElementById('story-lightbox-media');
    var viewportEl = document.getElementById('story-lightbox-viewport');
    var zoomBtn = document.getElementById('story-lightbox-zoom');
    var l = currentLang();
    if (mediaEl) mediaEl.classList.toggle('is-zoomed', storyLightboxZoomed);
    if (viewportEl && !storyLightboxZoomed) {
      viewportEl.scrollTop = 0;
      viewportEl.scrollLeft = 0;
    }
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', storyLightboxZoomed ? 'true' : 'false');
      zoomBtn.textContent = storyLightboxZoomed
        ? (l === 'bn' ? 'রিসেট জুম' : 'Reset Zoom')
        : (l === 'bn' ? 'জুম' : 'Zoom');
    }
  }

  function renderStoryLightbox(lang) {
    var entry = EDITORIAL_STORY_ITEMS[currentStoryLightboxIndex];
    if (!entry) return;
    var l = lang || currentLang();

    var imgEl = document.getElementById('story-lightbox-img');
    var fbTagEl = document.getElementById('story-lightbox-fb-tag');
    var fbTitleEl = document.getElementById('story-lightbox-fb-title');
    var tagEl = document.getElementById('story-lightbox-tag');
    var titleEl = document.getElementById('story-lightbox-title');
    var subEl = document.getElementById('story-lightbox-subtitle');
    var descEl = document.getElementById('story-lightbox-desc');
    var counterEl = document.getElementById('story-lightbox-counter');

    var primaryTitle = l === 'bn' ? entry.titleBn : entry.titleEn;
    var secondaryTitle = l === 'bn' ? entry.titleEn : entry.titleBn;
    var tagText = l === 'bn' ? entry.tagBn : entry.tagEn;
    var descText = l === 'bn' ? entry.descBn : entry.descEn;

    if (imgEl) {
      imgEl.style.display = '';
      imgEl.src = entry.image;
      imgEl.alt = entry.alt;
    }
    if (fbTagEl) fbTagEl.textContent = tagText;
    if (fbTitleEl) fbTitleEl.textContent = primaryTitle;
    if (tagEl) tagEl.textContent = tagText;
    if (titleEl) titleEl.textContent = primaryTitle;
    if (subEl) subEl.textContent = secondaryTitle;
    if (descEl) descEl.textContent = descText;
    if (counterEl) {
      counterEl.textContent = formatNum(currentStoryLightboxIndex + 1, l) + ' / ' + formatNum(EDITORIAL_STORY_ITEMS.length, l);
    }

    setStoryZoomState(storyLightboxZoomed);
  }

  function openStoryLightbox(index) {
    var lightbox = document.getElementById('story-lightbox');
    if (!lightbox || !EDITORIAL_STORY_ITEMS.length) return;
    var safeIdx = Math.max(0, Math.min(EDITORIAL_STORY_ITEMS.length - 1, index));
    currentStoryLightboxIndex = safeIdx;
    storyLightboxZoomed = false;
    renderStoryLightbox(currentLang());
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = document.getElementById('story-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeStoryLightbox() {
    var lightbox = document.getElementById('story-lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentStoryLightboxIndex = -1;
    setStoryZoomState(false);
  }

  function initStoryLightbox() {
    var lightbox = document.getElementById('story-lightbox');
    var closeBtn = document.getElementById('story-lightbox-close');
    var prevBtn = document.getElementById('story-lightbox-prev');
    var nextBtn = document.getElementById('story-lightbox-next');
    var zoomBtn = document.getElementById('story-lightbox-zoom');
    var imgEl = document.getElementById('story-lightbox-img');

    var triggers = document.querySelectorAll('[data-story-idx]');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-story-idx'), 10);
        if (!isNaN(idx)) openStoryLightbox(idx);
      });
    });

    function showPrev() {
      if (!EDITORIAL_STORY_ITEMS.length) return;
      currentStoryLightboxIndex = (currentStoryLightboxIndex - 1 + EDITORIAL_STORY_ITEMS.length) % EDITORIAL_STORY_ITEMS.length;
      storyLightboxZoomed = false;
      renderStoryLightbox(currentLang());
    }

    function showNext() {
      if (!EDITORIAL_STORY_ITEMS.length) return;
      currentStoryLightboxIndex = (currentStoryLightboxIndex + 1) % EDITORIAL_STORY_ITEMS.length;
      storyLightboxZoomed = false;
      renderStoryLightbox(currentLang());
    }

    if (closeBtn) closeBtn.addEventListener('click', closeStoryLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        setStoryZoomState(!storyLightboxZoomed);
      });
    }
    if (imgEl) {
      imgEl.addEventListener('click', function () {
        setStoryZoomState(!storyLightboxZoomed);
      });
    }
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeStoryLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeStoryLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });
  }

  // ---------------------------------------------------------
  // Regional Heritage Drops Spotlight (#regional-drops)
  // ---------------------------------------------------------
  function renderRegionalDropsSpotlight(lang) {
    var container = document.getElementById('regional-drops-spotlight');
    if (!container) return;
    var l = lang || currentLang();
    var ui = getUi(l);

    var drops = MENU_ITEMS.filter(function (item) {
      return item.category === 'regional-drops';
    });
    if (!drops.length) {
      container.innerHTML = '';
      return;
    }

    var featured = drops[0];
    for (var i = 0; i < drops.length; i++) {
      if (drops[i].code === activeDropId) {
        featured = drops[i];
        break;
      }
    }

    var remainingNow = getRemainingForItem(featured);
    var featuredName = l === 'bn' ? featured.nameBn : featured.nameEn;
    var featuredDesc = l === 'bn' ? featured.descBn : featured.descEn;
    var featuredPortion = l === 'bn' ? featured.portionBn : featured.portionEn;

    container.innerHTML = '';

    var panel = document.createElement('div');
    panel.className = 'drop-spotlight-panel';

    // Media side
    var mediaWrap = document.createElement('div');
    mediaWrap.className = 'drop-media';
    var imgPh = document.createElement('div');
    imgPh.className = 'img-ph aspect-45';

    var img = document.createElement('img');
    img.src = featured.image;
    img.alt = featured.alt || featuredName;
    img.loading = 'lazy';
    img.setAttribute('referrerpolicy', 'no-referrer');

    var fallback = document.createElement('div');
    fallback.className = 'ph-fallback';
    fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1">' + featured.code + '</span><span class="ph-label2"></span></div>';
    fallback.querySelector('.ph-label2').textContent = featuredName;

    imgPh.appendChild(img);
    imgPh.appendChild(fallback);
    attachResilientImage(img, imgPh, {
      sku: featured.code,
      titleEn: featured.nameEn || featuredName,
      titleBn: featured.nameBn || featuredName,
      theme: 'light',
      cleanSrc: featured.image
    });
    mediaWrap.appendChild(imgPh);

    // Copy side
    var copyWrap = document.createElement('div');
    copyWrap.className = 'drop-copy';

    var badgesRow = document.createElement('div');
    badgesRow.className = 'drop-badges-row';

    var eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = l === 'bn'
      ? 'রিজিওনাল হেরিটেজ ড্রপস · প্রি-অর্ডার'
      : 'Regional Heritage Drops · Pre-Order';

    var livePill = document.createElement('span');
    livePill.className = 'drop-live-pill';
    var dot = document.createElement('span');
    dot.className = 'stock-live-dot';
    dot.setAttribute('aria-hidden', 'true');
    var stockLabel = document.createElement('span');
    stockLabel.textContent = remainingNow > 0
      ? (ui.leftInBatch || '{n} left').replace('{n}', formatNum(remainingNow, l))
      : (ui.soldOut || 'Batch Full');
    livePill.appendChild(dot);
    livePill.appendChild(stockLabel);

    badgesRow.appendChild(eyebrow);
    badgesRow.appendChild(livePill);

    var h2 = document.createElement('h2');
    h2.className = 'balance';
    h2.textContent = featuredName;

    var desc = document.createElement('p');
    desc.className = 'desc';
    desc.textContent = featuredDesc;

    var priceMeta = document.createElement('div');
    priceMeta.className = 'drop-price-meta';
    var priceEl = document.createElement('span');
    priceEl.className = 'drop-price';
    priceEl.textContent = formatBdt(featured.price, l);
    var portionEl = document.createElement('span');
    portionEl.className = 'drop-portion';
    portionEl.textContent = featuredPortion + ' · ' + featured.code;
    priceMeta.appendChild(priceEl);
    priceMeta.appendChild(portionEl);

    var actions = document.createElement('div');
    actions.className = 'drop-actions';

    var reserveBtn = document.createElement('button');
    reserveBtn.type = 'button';
    reserveBtn.className = 'btn btn-primary';
    if (remainingNow > 0) {
      reserveBtn.textContent = (ui.reserveSlot || 'Reserve Slot') + ' — ' + formatBdt(featured.price, l);
      reserveBtn.addEventListener('click', function () {
        if (getTotalCartCount() === 0) {
          orderState.slotId = 'next-drop';
          saveOrderState();
        }
        adjustCartQty(featured.code, 1, true);
        openCartDrawer();
      });
    } else {
      reserveBtn.disabled = true;
      reserveBtn.textContent = ui.soldOut || 'Batch Full';
    }

    var allDropsBtn = document.createElement('button');
    allDropsBtn.type = 'button';
    allDropsBtn.className = 'btn btn-secondary';
    allDropsBtn.textContent = l === 'bn' ? 'সব ৪টি ড্রপ দেখুন' : 'View All 4 Drops';
    allDropsBtn.addEventListener('click', function () {
      selectMenuCategory('regional-drops', currentLang());
      scrollToTargetId('menu');
    });

    actions.appendChild(reserveBtn);
    actions.appendChild(allDropsBtn);

    // Quick switch tiles for all Regional Drops
    var miniSection = document.createElement('div');
    miniSection.className = 'drop-mini-section';
    var miniLabel = document.createElement('p');
    miniLabel.className = 'drop-mini-label';
    miniLabel.textContent = l === 'bn'
      ? 'অন্যান্য আঞ্চলিক ড্রপ দেখুন বা সিলেক্ট করুন'
      : 'Inspect or Switch District Drops';

    var miniGrid = document.createElement('div');
    miniGrid.className = 'drop-mini-grid';

    drops.forEach(function (drop) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'drop-mini-chip' + (drop.code === featured.code ? ' is-selected' : '');

      var nameSpan = document.createElement('span');
      nameSpan.className = 'drop-mini-name';
      nameSpan.textContent = l === 'bn' ? drop.nameBn : drop.nameEn;

      var metaSpan = document.createElement('span');
      metaSpan.className = 'drop-mini-meta';
      metaSpan.textContent = formatBdt(drop.price, l);

      chip.appendChild(nameSpan);
      chip.appendChild(metaSpan);
      chip.addEventListener('click', function () {
        activeDropId = drop.code;
        renderRegionalDropsSpotlight(currentLang());
      });
      miniGrid.appendChild(chip);
    });

    miniSection.appendChild(miniLabel);
    miniSection.appendChild(miniGrid);

    copyWrap.appendChild(badgesRow);
    copyWrap.appendChild(h2);
    copyWrap.appendChild(desc);
    copyWrap.appendChild(priceMeta);
    copyWrap.appendChild(actions);
    copyWrap.appendChild(miniSection);

    panel.appendChild(mediaWrap);
    panel.appendChild(copyWrap);
    container.appendChild(panel);
  }

  function setReturnedJars(count, showToastFeedback) {
    var clamped = Math.max(0, Math.min(20, parseInt(count, 10) || 0));
    orderState.returnedJars = clamped;
    saveOrderState();
    var l = currentLang();
    syncJarReturnControls(l);
    renderCartDrawer(l);

    if (showToastFeedback && clamped > 0) {
      var ui = getUi(l);
      var totalOff = clamped * (STORE.jarReturnDiscount || 25);
      showToast((ui.jarUpdatedToast || 'Jar return discount updated (-৳{total})').replace('{total}', formatNum(totalOff, l)), '♻');
    }
  }

  function syncJarReturnControls(lang) {
    var l = lang || currentLang();
    var count = orderState.returnedJars || 0;
    var formattedCount = formatNum(count, l);
    var checked = count > 0;

    var doiToggle = document.getElementById('doi-jar-return-toggle');
    var doiCount = document.getElementById('doi-jar-count');
    var doiMinus = document.getElementById('doi-jar-minus');
    var cartToggle = document.getElementById('cart-jar-return-toggle');
    var cartCount = document.getElementById('cart-jar-count');
    var cartMinus = document.getElementById('cart-jar-minus');

    if (doiToggle) doiToggle.checked = checked;
    if (doiCount) doiCount.textContent = formattedCount;
    if (doiMinus) doiMinus.disabled = count <= 0;

    if (cartToggle) cartToggle.checked = checked;
    if (cartCount) cartCount.textContent = formattedCount;
    if (cartMinus) cartMinus.disabled = count <= 0;
  }

  function initDoiShowcaseControls() {
    var doiToggle = document.getElementById('doi-jar-return-toggle');
    var doiMinus = document.getElementById('doi-jar-minus');
    var doiPlus = document.getElementById('doi-jar-plus');
    var quickAddBtn = document.getElementById('doi-quick-add-btn');
    var filterLink = document.getElementById('doi-filter-link');

    if (doiToggle) {
      doiToggle.addEventListener('change', function () {
        setReturnedJars(doiToggle.checked ? Math.max(1, orderState.returnedJars || 1) : 0, true);
      });
    }
    if (doiMinus) {
      doiMinus.addEventListener('click', function () {
        setReturnedJars((orderState.returnedJars || 0) - 1, false);
      });
    }
    if (doiPlus) {
      doiPlus.addEventListener('click', function () {
        setReturnedJars((orderState.returnedJars || 0) + 1, true);
      });
    }

    if (quickAddBtn) {
      quickAddBtn.addEventListener('click', function () {
        adjustCartQty('DJ-01', 1, true);
      });
    }

    if (filterLink) {
      filterLink.addEventListener('click', function () {
        selectMenuCategory('doi-jars', currentLang());
        scrollToTargetId('menu');
      });
    }
  }

  function bumpCartBadge() {
    var badge = document.getElementById('nav-cart-count');
    if (!badge) return;
    badge.classList.remove('is-bumped');
    void badge.offsetWidth;
    badge.classList.add('is-bumped');
    setTimeout(function () {
      badge.classList.remove('is-bumped');
    }, 240);
  }

  function openCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    var backdrop = document.getElementById('cart-backdrop');
    var openBtn = document.getElementById('cart-open-btn');
    if (!drawer || !backdrop) return;

    renderCartDrawer(currentLang());
    drawer.classList.add('active');
    backdrop.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    var closeBtn = document.getElementById('cart-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    var backdrop = document.getElementById('cart-backdrop');
    var openBtn = document.getElementById('cart-open-btn');
    if (!drawer || !backdrop) return;

    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function initMenuAndCart() {
    var openBtn = document.getElementById('cart-open-btn');
    var orderSectionBtn = document.getElementById('order-section-cart-btn');
    var closeBtn = document.getElementById('cart-close-btn');
    var backdrop = document.getElementById('cart-backdrop');

    if (openBtn) openBtn.addEventListener('click', openCartDrawer);
    if (orderSectionBtn) orderSectionBtn.addEventListener('click', openCartDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', function (e) {
      var drawer = document.getElementById('cart-drawer');
      if (e.key === 'Escape' && drawer && drawer.classList.contains('active')) {
        closeCartDrawer();
      }
    });

    // Cart Drawer Jar Return Stepper
    var cartToggle = document.getElementById('cart-jar-return-toggle');
    var cartMinus = document.getElementById('cart-jar-minus');
    var cartPlus = document.getElementById('cart-jar-plus');

    if (cartToggle) {
      cartToggle.addEventListener('change', function () {
        setReturnedJars(cartToggle.checked ? Math.max(1, orderState.returnedJars || 1) : 0, false);
      });
    }
    if (cartMinus) {
      cartMinus.addEventListener('click', function () {
        setReturnedJars((orderState.returnedJars || 0) - 1, false);
      });
    }
    if (cartPlus) {
      cartPlus.addEventListener('click', function () {
        setReturnedJars((orderState.returnedJars || 0) + 1, false);
      });
    }

    // Zone & Slot selectors
    var zoneSelect = document.getElementById('cart-zone-select');
    var slotSelect = document.getElementById('cart-slot-select');

    if (zoneSelect) {
      zoneSelect.addEventListener('change', function () {
        orderState.zoneId = zoneSelect.value;
        saveOrderState();
        renderCartDrawer(currentLang());
      });
    }
    if (slotSelect) {
      slotSelect.addEventListener('change', function () {
        orderState.slotId = slotSelect.value;
        saveOrderState();
      });
    }

    // Customer inputs persistence
    var inputMap = [
      ['cart-cust-name', 'name'],
      ['cart-cust-phone', 'phone'],
      ['cart-cust-address', 'address'],
      ['cart-cust-note', 'note'],
      ['cart-trx-id', 'trxId']
    ];
    inputMap.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.value = orderState.customer[pair[1]] || '';
      el.addEventListener('input', function () {
        orderState.customer[pair[1]] = el.value;
        saveOrderState();
        var msgEl = document.getElementById('cart-validation-msg');
        if (msgEl) msgEl.hidden = true;
      });
    });

    // WhatsApp Checkout CTA
    var confirmBtn = document.getElementById('confirm-whatsapp-btn');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', handleWhatsAppCheckout);
    }
  }

  function renderCartDrawer(lang) {
    var l = lang || currentLang();
    var ui = getUi(l);
    var totals = computeCartTotals();

    // Update Navbar Badge
    var navBadge = document.getElementById('nav-cart-count');
    if (navBadge) {
      navBadge.textContent = formatNum(totals.totalQty, l);
    }

    // Close button ARIA
    var closeBtn = document.getElementById('cart-close-btn');
    if (closeBtn) closeBtn.setAttribute('aria-label', ui.closeCartAria || 'Close cart drawer');

    // Render items or empty state
    var itemsContainer = document.getElementById('cart-items-container');
    var checkoutFields = document.getElementById('cart-checkout-fields');
    var drawerFooter = document.getElementById('cart-drawer-footer');
    var validationMsg = document.getElementById('cart-validation-msg');
    if (validationMsg) validationMsg.hidden = true;

    if (itemsContainer) {
      itemsContainer.innerHTML = '';
      if (totals.items.length === 0) {
        var emptyBox = document.createElement('div');
        emptyBox.className = 'cart-empty-state';

        var emptyTitle = document.createElement('h3');
        emptyTitle.textContent = ui.cartEmptyTitle || 'Your bag is empty.';
        var emptyDesc = document.createElement('p');
        emptyDesc.textContent = ui.cartEmptyDesc || 'Pick a batch from our menu to start.';
        var browseBtn = document.createElement('button');
        browseBtn.type = 'button';
        browseBtn.className = 'btn btn-primary btn-sm';
        browseBtn.textContent = ui.browseMenu || 'Browse Menu';
        browseBtn.addEventListener('click', function () {
          closeCartDrawer();
          scrollToTargetId('menu');
        });

        emptyBox.appendChild(emptyTitle);
        emptyBox.appendChild(emptyDesc);
        emptyBox.appendChild(browseBtn);
        itemsContainer.appendChild(emptyBox);
      } else {
        totals.items.forEach(function (entry) {
          var item = entry.item;
          var itemName = l === 'bn' ? item.nameBn : item.nameEn;
          var remainingNow = getRemainingForItem(item);

          var row = document.createElement('div');
          row.className = 'cart-item-row';

          var thumb = document.createElement('img');
          thumb.className = 'cart-item-thumb';
          thumb.src = item.image;
          thumb.alt = itemName;
          thumb.setAttribute('referrerpolicy', 'no-referrer');
          thumb.onerror = function () { this.style.visibility = 'hidden'; };

          var meta = document.createElement('div');
          meta.className = 'cart-item-meta';
          var titleEl = document.createElement('div');
          titleEl.className = 'cart-item-title';
          titleEl.textContent = itemName;
          var subEl = document.createElement('div');
          subEl.className = 'cart-item-sub';
          subEl.textContent = (item.displaySku || item.code) + ' · ' + formatBdt(item.price, l);
          meta.appendChild(titleEl);
          meta.appendChild(subEl);

          var controls = document.createElement('div');
          controls.className = 'cart-item-controls';

          var stepper = document.createElement('div');
          stepper.className = 'menu-qty-stepper';

          var minus = document.createElement('button');
          minus.type = 'button';
          minus.className = 'stepper-btn';
          minus.setAttribute('aria-label', 'Decrease ' + itemName);
          minus.textContent = '−';
          minus.addEventListener('click', function () {
            adjustCartQty(item.code, -1);
          });

          var val = document.createElement('span');
          val.className = 'stepper-val';
          val.textContent = formatNum(entry.qty, l);

          var plus = document.createElement('button');
          plus.type = 'button';
          plus.className = 'stepper-btn';
          plus.setAttribute('aria-label', 'Increase ' + itemName);
          plus.textContent = '+';
          plus.disabled = remainingNow <= 0;
          plus.addEventListener('click', function () {
            adjustCartQty(item.code, 1);
          });

          stepper.appendChild(minus);
          stepper.appendChild(val);
          stepper.appendChild(plus);

          var lineTotal = document.createElement('span');
          lineTotal.className = 'cart-item-line-total';
          lineTotal.textContent = formatBdt(entry.lineTotal, l);

          controls.appendChild(stepper);
          controls.appendChild(lineTotal);

          row.appendChild(thumb);
          row.appendChild(meta);
          row.appendChild(controls);
          itemsContainer.appendChild(row);
        });
      }
    }

    var hasItems = totals.items.length > 0;
    if (checkoutFields) checkoutFields.hidden = !hasItems;
    if (drawerFooter) drawerFooter.hidden = !hasItems;

    // Quick 1-Tap Upsell Add-On Chips
    renderCartUpsells(l, hasItems);

    // Jar labels inside cart
    var jarLabel = document.getElementById('cart-jar-label');
    var jarHint = document.getElementById('cart-jar-hint');
    if (jarLabel) jarLabel.textContent = ui.returningJarsLabel || 'Returning empty 400g glass jar(s)?';
    if (jarHint) jarHint.textContent = (ui.returningJarsHint || 'Hand clean jars to rider · -৳{amt} per jar').replace('{amt}', formatNum(totals.jarUnit, l));

    // Populate Mirpur Zone select
    var zoneSelect = document.getElementById('cart-zone-select');
    if (zoneSelect) {
      zoneSelect.innerHTML = '';
      MIRPUR_ZONES.forEach(function (z) {
        var opt = document.createElement('option');
        opt.value = z.id;
        opt.textContent = (l === 'bn' ? z.nameBn : z.nameEn) + ' (' + formatBdt(z.fee, l) + ')';
        if (z.id === totals.zone.id) opt.selected = true;
        zoneSelect.appendChild(opt);
      });
    }

    // Populate Slot select
    var slotSelect = document.getElementById('cart-slot-select');
    var activeSlot = getSelectedSlot();
    if (slotSelect) {
      slotSelect.innerHTML = '';
      DELIVERY_SLOTS.forEach(function (slot) {
        var opt = document.createElement('option');
        opt.value = slot.id;
        opt.textContent = l === 'bn' ? slot.labelBn : slot.labelEn;
        if (slot.id === activeSlot.id) opt.selected = true;
        slotSelect.appendChild(opt);
      });
    }

    // Localize labels & placeholders
    var labelUpdates = [
      ['cart-zone-label', ui.zoneLabel],
      ['cart-slot-label', ui.slotLabel],
      ['cart-customer-heading', ui.customerHeading],
      ['cart-payment-heading', ui.paymentHeading],
      ['cart-subtotal-label', ui.subtotalLabel],
      ['cart-grand-label', ui.grandTotalLabel],
      ['confirm-whatsapp-label', ui.confirmWhatsapp]
    ];
    labelUpdates.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && pair[1]) el.textContent = pair[1];
    });

    var payInst = document.getElementById('cart-payment-instruction');
    if (payInst && ui.paymentInstruction) {
      var payLabel = l === 'bn' ? STORE.paymentLabelBn : STORE.paymentLabelEn;
      payInst.textContent = ui.paymentInstruction
        .replace('{label}', payLabel)
        .replace('{number}', STORE.bkashNumber);
    }

    var placeholderMap = [
      ['cart-cust-name', ui.namePlaceholder],
      ['cart-cust-phone', ui.phonePlaceholder],
      ['cart-cust-address', ui.addressPlaceholder],
      ['cart-cust-note', ui.notePlaceholder],
      ['cart-trx-id', ui.trxPlaceholder]
    ];
    placeholderMap.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && pair[1]) el.placeholder = pair[1];
    });

    // Totals display
    var subVal = document.getElementById('cart-subtotal-val');
    var discRow = document.getElementById('cart-discount-row');
    var discLabel = document.getElementById('cart-discount-label');
    var discVal = document.getElementById('cart-discount-val');
    var delLabel = document.getElementById('cart-delivery-label');
    var delVal = document.getElementById('cart-delivery-val');
    var grandVal = document.getElementById('cart-grand-val');

    if (subVal) subVal.textContent = formatBdt(totals.subtotal, l);
    if (discRow) {
      discRow.hidden = !(totals.returnedJars > 0 && totals.jarDiscount > 0);
    }
    if (discLabel && ui.jarDiscountLabel) {
      discLabel.textContent = ui.jarDiscountLabel
        .replace('{n}', formatNum(totals.returnedJars, l))
        .replace('{amt}', formatNum(totals.jarUnit, l));
    }
    if (discVal) discVal.textContent = '-' + formatBdt(totals.jarDiscount, l);

    var zoneName = l === 'bn' ? totals.zone.nameBn : totals.zone.nameEn;
    if (delLabel && ui.deliveryFeeLabel) {
      delLabel.textContent = ui.deliveryFeeLabel.replace('{zone}', zoneName);
    }
    if (delVal) delVal.textContent = formatBdt(totals.deliveryFee, l);
    if (grandVal) grandVal.textContent = formatBdt(totals.grandTotal, l);
  }

  function renderCartUpsells(lang, hasItems) {
    var upsellEl = document.getElementById('cart-upsells');
    if (!upsellEl) return;
    var l = lang || currentLang();
    var ui = getUi(l);

    if (!hasItems || !CART_UPSELLS.length) {
      upsellEl.hidden = true;
      upsellEl.innerHTML = '';
      return;
    }

    var available = CART_UPSELLS.filter(function (up) {
      var item = getMenuItem(up.code);
      return item && getRemainingForItem(item) > 0;
    });

    if (!available.length) {
      upsellEl.hidden = true;
      upsellEl.innerHTML = '';
      return;
    }

    upsellEl.hidden = false;
    upsellEl.innerHTML = '';

    var title = document.createElement('p');
    title.className = 'cart-upsells-title';
    title.textContent = ui.upsellHeading || 'Quick Add-Ons & Sides';

    var chipsWrap = document.createElement('div');
    chipsWrap.className = 'upsell-chips';

    available.forEach(function (up) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'upsell-chip';
      chip.textContent = l === 'bn' ? up.labelBn : up.labelEn;
      chip.addEventListener('click', function () {
        adjustCartQty(up.code, 1, true);
      });
      chipsWrap.appendChild(chip);
    });

    upsellEl.appendChild(title);
    upsellEl.appendChild(chipsWrap);
  }

  function handleWhatsAppCheckout() {
    var l = currentLang();
    var ui = getUi(l);
    var totals = computeCartTotals();
    var msgEl = document.getElementById('cart-validation-msg');

    if (totals.items.length === 0) {
      if (msgEl) {
        msgEl.textContent = ui.validationMissingItems || 'Please add items to your bag first.';
        msgEl.hidden = false;
      }
      return;
    }

    var nameEl = document.getElementById('cart-cust-name');
    var phoneEl = document.getElementById('cart-cust-phone');
    var addrEl = document.getElementById('cart-cust-address');
    var noteEl = document.getElementById('cart-cust-note');
    var trxEl = document.getElementById('cart-trx-id');

    var name = nameEl ? nameEl.value.trim() : '';
    var phone = phoneEl ? phoneEl.value.trim() : '';
    var address = addrEl ? addrEl.value.trim() : '';
    var note = noteEl ? noteEl.value.trim() : '';
    var trx = trxEl ? trxEl.value.trim() : '';

    if (!name || !phone || !address) {
      if (msgEl) {
        msgEl.textContent = ui.validationMissingFields || 'Please fill in your name, phone, and Mirpur address.';
        msgEl.hidden = false;
      }
      if (!name && nameEl) nameEl.focus();
      else if (!phone && phoneEl) phoneEl.focus();
      else if (!address && addrEl) addrEl.focus();
      return;
    }

    if (msgEl) msgEl.hidden = true;

    var slot = getSelectedSlot();
    var slotLabel = l === 'bn' ? slot.labelBn : slot.labelEn;
    var zoneName = l === 'bn' ? totals.zone.nameBn : totals.zone.nameEn;

    var lines = [];
    lines.push('*MOROK / মোড়ক (HANDS & HEAD FOOD) — Direct Order (Mirpur)*');
    lines.push('');
    lines.push('*Items:*');
    totals.items.forEach(function (entry) {
      var itemTitle = l === 'bn' ? entry.item.nameBn : entry.item.nameEn;
      var itemSku = entry.item.displaySku || entry.item.code;
      lines.push('• ' + entry.qty + '× ' + itemTitle + ' [' + itemSku + '] — ৳' + entry.lineTotal);
    });
    lines.push('');
    lines.push('Subtotal: ৳' + totals.subtotal);
    if (totals.returnedJars > 0 && totals.jarDiscount > 0) {
      lines.push('Empty 400g Jar Return (' + totals.returnedJars + '×): -৳' + totals.jarDiscount);
    }
    lines.push('Delivery (' + zoneName + '): ৳' + totals.deliveryFee);
    lines.push('*Grand Total: ৳' + totals.grandTotal + '*');
    lines.push('');
    lines.push('*Slot:* ' + slotLabel);
    lines.push('*Name:* ' + name);
    lines.push('*Phone:* ' + phone);
    lines.push('*Address:* ' + address);
    if (note) lines.push('*Note:* ' + note);
    lines.push('*bKash/Nagad TrxID:* ' + (trx || 'Will confirm on chat'));

    var waPhone = (STORE.whatsappNumber || '8801700000000').replace(/[^0-9]/g, '');
    var waUrl = 'https://wa.me/' + waPhone + '?text=' + encodeURIComponent(lines.join('\n'));

    var anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  // ---------------------------------------------------------
  // Mirpur Delivery Zones, FAQ Accordion & Store Links
  // ---------------------------------------------------------
  function renderDeliveryZones(lang) {
    var listEl = document.getElementById('delivery-zone-list');
    var hoursEl = document.getElementById('delivery-hours-display');
    var l = lang || currentLang();

    if (listEl) {
      listEl.innerHTML = '';
      MIRPUR_ZONES.forEach(function (z) {
        var chip = document.createElement('span');
        chip.className = 'zone-chip';
        var nameSpan = document.createElement('span');
        nameSpan.textContent = l === 'bn' ? z.nameBn : z.nameEn;
        var feeSpan = document.createElement('span');
        feeSpan.className = 'zone-chip-fee';
        feeSpan.textContent = formatBdt(z.fee, l);
        chip.appendChild(nameSpan);
        chip.appendChild(feeSpan);
        listEl.appendChild(chip);
      });
    }

    if (hoursEl) {
      hoursEl.textContent = l === 'bn' ? STORE.deliveryHoursBn : STORE.deliveryHoursEn;
    }
  }

  function renderFaqList(lang) {
    var faqEl = document.getElementById('faq-list');
    if (!faqEl || !FAQ_ITEMS.length) return;
    var l = lang || currentLang();

    faqEl.innerHTML = '';
    FAQ_ITEMS.forEach(function (item, idx) {
      var isOpen = idx === openFaqIndex;
      var card = document.createElement('div');
      card.className = 'faq-item';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-question';
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      var answerId = 'faq-answer-' + idx;
      btn.setAttribute('aria-controls', answerId);

      var qText = document.createElement('span');
      qText.textContent = l === 'bn' ? item.qBn : item.qEn;

      var iconWrap = document.createElement('span');
      iconWrap.className = 'faq-chevron';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

      btn.appendChild(qText);
      btn.appendChild(iconWrap);

      var ans = document.createElement('div');
      ans.id = answerId;
      ans.className = 'faq-answer';
      ans.hidden = !isOpen;
      ans.textContent = l === 'bn' ? item.aBn : item.aEn;

      btn.addEventListener('click', function () {
        openFaqIndex = (openFaqIndex === idx) ? -1 : idx;
        renderFaqList(currentLang());
      });

      card.appendChild(btn);
      card.appendChild(ans);
      faqEl.appendChild(card);
    });
  }

  function syncStoreLinks(lang) {
    var l = lang || currentLang();
    var waPhone = (STORE.whatsappNumber || '8801700000000').replace(/[^0-9]/g, '');
    var quickMsg = l === 'bn'
      ? 'হ্যালো Hands & Head Food! মিরপুর ব্যাচ অর্ডার সম্পর্কে জানতে চাই।'
      : 'Hello Hands & Head Food! I would like to place a direct Mirpur batch order.';
    var waHref = 'https://wa.me/' + waPhone + '?text=' + encodeURIComponent(quickMsg);

    var directWa = document.getElementById('direct-wa-link');
    var footerWa = document.getElementById('footer-wa-link');
    var footerReview = document.getElementById('footer-review-link');

    if (directWa) directWa.href = waHref;
    if (footerWa) footerWa.href = waHref;
    if (footerReview && STORE.googleReviewUrl) {
      footerReview.href = STORE.googleReviewUrl;
      if (STORE.googleReviewUrl.indexOf('http') === 0) {
        footerReview.target = '_blank';
        footerReview.rel = 'noopener noreferrer';
      }
    }
  }

  function initDeliveryAndFaq() {
    var l = currentLang();
    renderDeliveryZones(l);
    renderFaqList(l);
    syncStoreLinks(l);
  }

  // ---------------------------------------------------------
  // Intersection Observer for scroll-triggered fade-in animation
  // ---------------------------------------------------------
  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      var observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.12
      };

      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, observerOptions);

      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('fade-in');
        el.classList.add('is-visible');
      });
    }
  }

  // ---------------------------------------------------------
  // Smooth navigation anchor links
  // ---------------------------------------------------------
  function getHeaderOffset() {
    var header = document.querySelector('header');
    if (!header) return 80;
    var rect = header.getBoundingClientRect();
    return Math.max(76, rect.bottom + 12);
  }

  function scrollToTargetId(targetId) {
    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (targetId === 'top') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
      return;
    }

    var targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    var headerOffset = getHeaderOffset();
    var elementPosition = targetEl.getBoundingClientRect().top;
    var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  function initSmoothScroll() {
    var navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (e.defaultPrevented) return;
        var href = link.getAttribute('href');
        if (!href || href === '#') return;

        var targetId = href.substring(1);
        var targetEl = targetId === 'top' ? document.body : (document.getElementById(targetId) || document.querySelector(href));
        if (!targetEl) return;

        e.preventDefault();
        scrollToTargetId(targetId);

        if (history.pushState) {
          history.pushState(null, null, href);
        }
      });
    });
  }

  // ---------------------------------------------------------
  // Subtle pointer-reactive 3D tilt + colour sheen
  // ---------------------------------------------------------
  function applyTiltToElements(targets) {
    if (!targets || !targets.length) return;

    var prefersReducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canHover = window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    var MAX_TILT_X = 6;
    var MAX_TILT_Y = 8;

    Array.prototype.forEach.call(targets, function (el) {
      if (el.dataset.tiltBound === '1') return;
      el.dataset.tiltBound = '1';
      el.classList.add('tilt-3d', 'ambient');

      if (prefersReducedMotion || !canHover) return;

      var raf = null;
      function onMove(e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        x = Math.min(1, Math.max(0, x));
        y = Math.min(1, Math.max(0, y));

        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
          el.style.setProperty('--rx', ((0.5 - y) * MAX_TILT_X).toFixed(2) + 'deg');
          el.style.setProperty('--ry', ((x - 0.5) * MAX_TILT_Y).toFixed(2) + 'deg');
          el.classList.add('is-tilting');
        });
      }

      function onLeave() {
        if (raf) cancelAnimationFrame(raf);
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--mx', '50%');
        el.style.setProperty('--my', '50%');
      }

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      el.addEventListener('pointercancel', onLeave);
    });
  }

  function initTilt() {
    var targets = document.querySelectorAll('.card, .fish-story, .chingri-card, .order-card, .gallery-card');
    applyTiltToElements(targets);
  }

  // ---------------------------------------------------------
  // Batch Photo Gallery & High-Res Masonry Lightbox
  // ---------------------------------------------------------
  function renderLightboxCard(cardEl, lang) {
    if (!cardEl) return;
    lang = lang || currentLang();

    var imgSrc = cardEl.getAttribute('data-img') || '';
    var badge = lang === 'bn' ? cardEl.getAttribute('data-badge-bn') : cardEl.getAttribute('data-badge-en');
    var title = lang === 'bn' ? cardEl.getAttribute('data-title-bn') : cardEl.getAttribute('data-title-en');
    var desc = lang === 'bn' ? cardEl.getAttribute('data-desc-bn') : cardEl.getAttribute('data-desc-en');

    var s1k = lang === 'bn' ? cardEl.getAttribute('data-spec1-k-bn') : cardEl.getAttribute('data-spec1-k-en');
    var s1v = lang === 'bn' ? cardEl.getAttribute('data-spec1-v-bn') : cardEl.getAttribute('data-spec1-v-en');
    var s2k = lang === 'bn' ? cardEl.getAttribute('data-spec2-k-bn') : cardEl.getAttribute('data-spec2-k-en');
    var s2v = lang === 'bn' ? cardEl.getAttribute('data-spec2-v-bn') : cardEl.getAttribute('data-spec2-v-en');
    var s3k = lang === 'bn' ? cardEl.getAttribute('data-spec3-k-bn') : cardEl.getAttribute('data-spec3-k-en');
    var s3v = lang === 'bn' ? cardEl.getAttribute('data-spec3-v-bn') : cardEl.getAttribute('data-spec3-v-en');

    var imgEl = document.getElementById('lightbox-img');
    var badgeEl = document.getElementById('lightbox-badge');
    var titleEl = document.getElementById('lightbox-title');
    var descEl = document.getElementById('lightbox-desc');
    var counterEl = document.getElementById('lightbox-counter');

    var s1kEl = document.getElementById('spec1-label');
    var s1vEl = document.getElementById('spec1-val');
    var s2kEl = document.getElementById('spec2-label');
    var s2vEl = document.getElementById('spec2-val');
    var s3kEl = document.getElementById('spec3-label');
    var s3vEl = document.getElementById('spec3-val');

    if (imgEl && imgSrc) {
      imgEl.src = imgSrc;
      imgEl.alt = title || 'Batch visual';
    }
    if (badgeEl) badgeEl.textContent = badge || '';
    if (titleEl) titleEl.textContent = title || '';
    if (descEl) descEl.textContent = desc || '';

    if (s1kEl && s1vEl) { s1kEl.textContent = s1k || ''; s1vEl.textContent = s1v || ''; }
    if (s2kEl && s2vEl) { s2kEl.textContent = s2k || ''; s2vEl.textContent = s2v || ''; }
    if (s3kEl && s3vEl) { s3kEl.textContent = s3k || ''; s3vEl.textContent = s3v || ''; }

    if (counterEl && visibleGalleryCards.length > 0) {
      var currentNum = currentLightboxIndex + 1;
      var totalNum = visibleGalleryCards.length;
      if (lang === 'bn') {
        counterEl.textContent = toBengaliDigits(currentNum) + ' / ' + toBengaliDigits(totalNum);
      } else {
        counterEl.textContent = currentNum + ' / ' + totalNum;
      }
    }
  }

  function initGallery() {
    var gallerySection = document.getElementById('gallery');
    if (!gallerySection) return;

    var filterBtns = gallerySection.querySelectorAll('.filter-btn');
    var allCards = Array.prototype.slice.call(gallerySection.querySelectorAll('.gallery-card'));
    var lightbox = document.getElementById('gallery-lightbox');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    function updateVisibleCards(filterValue) {
      visibleGalleryCards = [];
      allCards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var match = (filterValue === 'all' || cat === filterValue);
        if (match) {
          card.style.display = '';
          visibleGalleryCards.push(card);
        } else {
          card.style.display = 'none';
        }
      });
    }

    updateVisibleCards('all');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filterVal = btn.getAttribute('data-filter') || 'all';
        updateVisibleCards(filterVal);
      });
    });

    function openLightbox(index) {
      if (!lightbox || !visibleGalleryCards.length) return;
      if (index < 0) index = 0;
      if (index >= visibleGalleryCards.length) index = visibleGalleryCards.length - 1;

      currentLightboxIndex = index;
      renderLightboxCard(visibleGalleryCards[currentLightboxIndex], currentLang());

      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      currentLightboxIndex = -1;
    }

    function showPrev() {
      if (!visibleGalleryCards.length) return;
      var newIndex = currentLightboxIndex - 1;
      if (newIndex < 0) newIndex = visibleGalleryCards.length - 1;
      openLightbox(newIndex);
    }

    function showNext() {
      if (!visibleGalleryCards.length) return;
      var newIndex = currentLightboxIndex + 1;
      if (newIndex >= visibleGalleryCards.length) newIndex = 0;
      openLightbox(newIndex);
    }

    allCards.forEach(function (card) {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'View high quality batch photograph');

      card.addEventListener('click', function () {
        var idx = visibleGalleryCards.indexOf(card);
        if (idx !== -1) openLightbox(idx);
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var idx = visibleGalleryCards.indexOf(card);
          if (idx !== -1) openLightbox(idx);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lightbox || !lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    });
  }

  // ---------------------------------------------------------
  // Social Media Sharing for Food Story Sections
  // ---------------------------------------------------------
  function initStorySharing() {
    var shareBars = document.querySelectorAll('.story-share-bar');
    if (!shareBars.length) return;

    function getStoryDetails(bar) {
      var lang = currentLang();
      var storyId = bar.getAttribute('data-story-id') || '';
      var title = (lang === 'bn' ? bar.getAttribute('data-story-title-bn') : bar.getAttribute('data-story-title-en')) || 'Hands & Head Food Story';
      var desc = (lang === 'bn' ? bar.getAttribute('data-story-desc-bn') : bar.getAttribute('data-story-desc-en')) || '';

      var baseUrl = window.location.origin + window.location.pathname;
      var deepUrl = baseUrl.replace(/\/$/, '') + '#' + storyId;

      return { id: storyId, title: title, desc: desc, url: deepUrl, lang: lang };
    }

    shareBars.forEach(function (bar) {
      var waBtn = bar.querySelector('.share-wa');
      if (waBtn) {
        waBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var story = getStoryDetails(bar);
          var shareText = story.title + '\n' + story.desc + '\n' + story.url;
          var waUrl = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(shareText);
          var a = document.createElement('a');
          a.href = waUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      }

      var fbBtn = bar.querySelector('.share-fb');
      if (fbBtn) {
        fbBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var story = getStoryDetails(bar);
          var fbUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(story.url) + '&quote=' + encodeURIComponent(story.title + ' — ' + story.desc);
          var a = document.createElement('a');
          a.href = fbUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      }

      var xBtn = bar.querySelector('.share-x');
      if (xBtn) {
        xBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var story = getStoryDetails(bar);
          var tweetText = story.title + ' — ' + story.desc;
          var xUrl = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(tweetText) + '&url=' + encodeURIComponent(story.url);
          var a = document.createElement('a');
          a.href = xUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      }

      var copyBtn = bar.querySelector('.share-copy');
      if (copyBtn) {
        copyBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var story = getStoryDetails(bar);
          var textSpan = copyBtn.querySelector('.copy-text');
          var originalEn = textSpan ? textSpan.getAttribute('data-en') : 'Copy Link';
          var originalBn = textSpan ? textSpan.getAttribute('data-bn') : 'লিংক কপি';

          function handleSuccess() {
            copyBtn.classList.add('copied');
            if (textSpan) {
              textSpan.textContent = story.lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!';
            }
            var toastMsg = story.lang === 'bn'
              ? 'গল্পের লিংক ক্লিপবোর্ডে কপি করা হয়েছে'
              : 'Story link copied to clipboard!';
            showToast(toastMsg, '✓');

            setTimeout(function () {
              copyBtn.classList.remove('copied');
              if (textSpan) {
                textSpan.textContent = story.lang === 'bn' ? originalBn : originalEn;
              }
            }, 2200);
          }

          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(story.url).then(handleSuccess).catch(function () {
              fallbackCopy(story.url, handleSuccess);
            });
          } else {
            fallbackCopy(story.url, handleSuccess);
          }
        });
      }
    });

    function fallbackCopy(text, callback) {
      var tempInput = document.createElement('input');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      tempInput.style.pointerEvents = 'none';
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.focus();
      tempInput.select();
      try {
        var successful = document.execCommand('copy');
        if (successful && typeof callback === 'function') callback();
      } catch (err) {
        console.warn('Unable to copy', err);
      }
      document.body.removeChild(tempInput);
    }
  }

  // ---------------------------------------------------------
  // Recipe Profile & Kitchen Transparency + PIN-Locked Staff SOP
  // ---------------------------------------------------------
  function loadSopUnlocked() {
    try {
      return sessionStorage.getItem(SOP_SESSION_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function saveSopUnlocked(val) {
    sopUnlocked = !!val;
    try {
      if (sopUnlocked) {
        sessionStorage.setItem(SOP_SESSION_KEY, '1');
      } else {
        sessionStorage.removeItem(SOP_SESSION_KEY);
      }
    } catch (e) {
      /* ignore */
    }
  }

  function loadSopChecklistState() {
    try {
      var raw = localStorage.getItem(SOP_CHECKLIST_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSopChecklistState() {
    try {
      localStorage.setItem(SOP_CHECKLIST_KEY, JSON.stringify(sopChecklistState));
    } catch (e) {
      /* ignore */
    }
  }

  function getActiveRecipe() {
    for (var i = 0; i < RECIPES.length; i++) {
      if (RECIPES[i].code === activeRecipeCode) return RECIPES[i];
    }
    return RECIPES[0] || null;
  }

  function syncSopModeButtons(lang) {
    var l = lang || currentLang();
    var publicBtn = document.getElementById('mode-public-btn');
    var staffBtn = document.getElementById('mode-staff-btn');
    var staffLabel = document.getElementById('mode-staff-label');
    var lockIcon = document.getElementById('sop-lock-icon');
    var relockBtn = document.getElementById('sop-relock-btn');
    var pinPanel = document.getElementById('sop-pin-panel');
    var pinInput = document.getElementById('sop-pin-input');

    var isStaffActive = recipeViewMode === 'staff' && sopUnlocked;
    if (publicBtn) publicBtn.classList.toggle('is-active', !isStaffActive);
    if (staffBtn) {
      staffBtn.classList.toggle('is-active', isStaffActive);
      staffBtn.classList.toggle('is-staff-active', true);
    }
    if (staffLabel) {
      staffLabel.textContent = l === 'bn'
        ? (sopUnlocked ? 'স্টাফ SOP' : 'স্টাফ SOP')
        : 'Staff SOP';
    }
    if (lockIcon) {
      lockIcon.innerHTML = sopUnlocked
        ? '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path>'
        : '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>';
    }
    if (relockBtn) {
      relockBtn.hidden = !sopUnlocked;
    }
    if (pinPanel && sopUnlocked) {
      pinPanel.hidden = true;
    }
    if (pinInput) {
      pinInput.placeholder = l === 'bn' ? '৪ সংখ্যার পিন' : '4-digit PIN';
    }
  }

  function initRecipesTransparency() {
    var publicBtn = document.getElementById('mode-public-btn');
    var staffBtn = document.getElementById('mode-staff-btn');
    var relockBtn = document.getElementById('sop-relock-btn');
    var pinPanel = document.getElementById('sop-pin-panel');
    var pinInput = document.getElementById('sop-pin-input');
    var pinCancel = document.getElementById('sop-pin-cancel');
    var pinError = document.getElementById('sop-pin-error');

    if (publicBtn) {
      publicBtn.addEventListener('click', function () {
        recipeViewMode = 'public';
        if (pinPanel) pinPanel.hidden = true;
        renderRecipesSection(currentLang());
      });
    }

    if (staffBtn) {
      staffBtn.addEventListener('click', function () {
        if (sopUnlocked) {
          recipeViewMode = 'staff';
          renderRecipesSection(currentLang());
        } else if (pinPanel) {
          pinPanel.hidden = false;
          if (pinError) pinError.hidden = true;
          if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
          }
        }
      });
    }

    if (pinCancel && pinPanel) {
      pinCancel.addEventListener('click', function () {
        pinPanel.hidden = true;
        if (pinError) pinError.hidden = true;
      });
    }

    if (relockBtn) {
      relockBtn.addEventListener('click', function () {
        saveSopUnlocked(false);
        recipeViewMode = 'public';
        if (pinPanel) pinPanel.hidden = true;
        var l = currentLang();
        renderRecipesSection(l);
        showToast(l === 'bn' ? 'স্টাফ SOP লক করা হয়েছে' : 'Staff SOP locked', '🔒');
      });
    }

    if (pinPanel) {
      pinPanel.addEventListener('submit', function (e) {
        e.preventDefault();
        var l = currentLang();
        var entered = pinInput ? pinInput.value.trim() : '';
        var expectedPin = String(STORE.staffSopPin || '2026').trim();

        if (entered === expectedPin) {
          saveSopUnlocked(true);
          recipeViewMode = 'staff';
          pinPanel.hidden = true;
          if (pinError) pinError.hidden = true;
          if (pinInput) pinInput.value = '';
          renderRecipesSection(l);
          showToast(l === 'bn' ? 'স্টাফ SOP আনলক হয়েছে' : 'Staff SOP unlocked', '✓');
        } else {
          if (pinError) {
            pinError.textContent = l === 'bn'
              ? 'সঠিক ৪ সংখ্যার কিচেন পিন দিন।'
              : 'Incorrect 4-digit kitchen PIN.';
            pinError.hidden = false;
          }
          if (pinInput) {
            pinInput.focus();
            pinInput.select();
          }
        }
      });
    }
  }

  function renderRecipesSection(lang) {
    var tabsEl = document.getElementById('recipe-selector-tabs');
    var stageEl = document.getElementById('recipe-profile-stage');
    if (!tabsEl || !stageEl || !RECIPES.length) return;
    var l = lang || currentLang();

    syncSopModeButtons(l);

    // Render selector tabs
    tabsEl.innerHTML = '';
    RECIPES.forEach(function (recipe) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (activeRecipeCode === recipe.code ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', activeRecipeCode === recipe.code ? 'true' : 'false');
      btn.textContent = recipe.code + ' · ' + (l === 'bn' ? recipe.nameBn : recipe.nameEn);
      btn.addEventListener('click', function () {
        if (activeRecipeCode === recipe.code) return;
        activeRecipeCode = recipe.code;
        renderRecipesSection(currentLang());
      });
      tabsEl.appendChild(btn);
    });

    var recipe = getActiveRecipe();
    if (!recipe) return;

    stageEl.innerHTML = '';
    var panel = document.createElement('div');
    panel.className = 'recipe-card-panel';

    // Left column: Media & Order CTA
    var mediaCol = document.createElement('div');
    mediaCol.className = 'recipe-media-col';

    var imgPh = document.createElement('div');
    imgPh.className = 'img-ph aspect-43';
    var img = document.createElement('img');
    img.src = recipe.image;
    img.alt = l === 'bn' ? recipe.nameBn : recipe.nameEn;
    img.loading = 'lazy';
    img.setAttribute('referrerpolicy', 'no-referrer');

    var fallback = document.createElement('div');
    fallback.className = 'ph-fallback';
    fallback.innerHTML = '<div><div class="dot"></div><span class="ph-label1">' + recipe.code + '</span><span class="ph-label2"></span></div>';
    fallback.querySelector('.ph-label2').textContent = l === 'bn' ? recipe.nameBn : recipe.nameEn;

    imgPh.appendChild(img);
    imgPh.appendChild(fallback);
    attachResilientImage(img, imgPh, {
      sku: recipe.code,
      titleEn: recipe.nameEn,
      titleBn: recipe.nameBn,
      theme: 'light',
      cleanSrc: recipe.image
    });

    var metaLine = document.createElement('div');
    metaLine.className = 'recipe-media-meta';
    metaLine.textContent = recipe.code + ' · ' + (l === 'bn' ? recipe.batchSizeBn : recipe.batchSizeEn);

    var orderActions = document.createElement('div');
    orderActions.className = 'recipe-order-actions';

    var mappedMenuItem = recipe.menuCode ? getMenuItem(recipe.menuCode) : null;
    var orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-primary btn-sm';
    orderBtn.textContent = l === 'bn' ? 'এই ব্যাচ অর্ডার করুন' : 'Order This Batch';
    orderBtn.addEventListener('click', function () {
      var curL = currentLang();
      if (mappedMenuItem && getRemainingForItem(mappedMenuItem) > 0) {
        adjustCartQty(mappedMenuItem.code, 1, true);
        openCartDrawer();
      } else {
        selectMenuCategory(mappedMenuItem ? mappedMenuItem.category : 'all', curL);
        scrollToTargetId('menu');
      }
    });

    var menuLinkBtn = document.createElement('button');
    menuLinkBtn.type = 'button';
    menuLinkBtn.className = 'btn btn-secondary btn-sm';
    menuLinkBtn.textContent = l === 'bn' ? 'মেনুতে দেখুন' : 'View in Menu';
    menuLinkBtn.addEventListener('click', function () {
      var curL = currentLang();
      selectMenuCategory(mappedMenuItem ? mappedMenuItem.category : 'all', curL);
      scrollToTargetId('menu');
    });

    orderActions.appendChild(orderBtn);
    orderActions.appendChild(menuLinkBtn);

    mediaCol.appendChild(imgPh);
    mediaCol.appendChild(metaLine);
    mediaCol.appendChild(orderActions);

    // Right column: Public View OR Staff SOP View
    var detailCol = document.createElement('div');
    detailCol.className = 'recipe-detail-col';

    var printHeader = document.createElement('div');
    printHeader.className = 'sop-print-header';
    printHeader.textContent = 'HANDS & HEAD FOOD (MIRPUR) — INTERNAL BATCH SHEET · ' + recipe.code;
    detailCol.appendChild(printHeader);

    var h3 = document.createElement('h3');
    h3.className = 'balance';
    h3.textContent = recipe.code + ': ' + (l === 'bn' ? recipe.nameBn : recipe.nameEn);

    var sub = document.createElement('p');
    sub.className = 'recipe-subtitle';
    sub.textContent = l === 'bn' ? recipe.subtitleBn : recipe.subtitleEn;

    detailCol.appendChild(h3);
    detailCol.appendChild(sub);

    var showStaffSop = recipeViewMode === 'staff' && sopUnlocked && recipe.sopView && Array.isArray(recipe.sopView.batches) && recipe.sopView.batches.length;

    if (!showStaffSop) {
      // 1. PUBLIC CUSTOMER TRANSPARENCY VIEW (NO SECRET QUANTITIES)
      var pub = recipe.publicView;

      var story = document.createElement('p');
      story.className = 'recipe-story';
      story.textContent = l === 'bn' ? pub.storyBn : pub.storyEn;
      detailCol.appendChild(story);

      // Fresh Key Ingredients
      var ingGroup = document.createElement('div');
      ingGroup.className = 'recipe-spec-group';
      var ingTitle = document.createElement('p');
      ingTitle.className = 'recipe-spec-label';
      ingTitle.textContent = l === 'bn' ? 'তাজা মূল উপকরণ (কোনো গোপন অনুপাত নয়)' : 'Fresh Key Ingredients (Transparent Listing)';
      var ingList = document.createElement('div');
      ingList.className = 'recipe-pill-list';
      (l === 'bn' ? pub.keyIngredientsBn : pub.keyIngredientsEn).forEach(function (ing) {
        var pill = document.createElement('span');
        pill.className = 'recipe-ing-pill';
        pill.textContent = ing;
        ingList.appendChild(pill);
      });
      ingGroup.appendChild(ingTitle);
      ingGroup.appendChild(ingList);
      detailCol.appendChild(ingGroup);

      // Allergens
      var allGroup = document.createElement('div');
      allGroup.className = 'recipe-spec-group';
      var allTitle = document.createElement('p');
      allTitle.className = 'recipe-spec-label';
      allTitle.textContent = l === 'bn' ? 'অ্যালার্জেন সতর্কতা' : 'Allergens Present';
      var allList = document.createElement('div');
      allList.className = 'recipe-pill-list';
      (l === 'bn' ? pub.allergensBn : pub.allergensEn).forEach(function (al) {
        var pill = document.createElement('span');
        pill.className = 'recipe-allergen-pill';
        pill.textContent = al;
        allList.appendChild(pill);
      });
      allGroup.appendChild(allTitle);
      allGroup.appendChild(allList);
      detailCol.appendChild(allGroup);

      // Hygiene / Quality Badges
      var hygGroup = document.createElement('div');
      hygGroup.className = 'recipe-spec-group';
      var hygTitle = document.createElement('p');
      hygTitle.className = 'recipe-spec-label';
      hygTitle.textContent = l === 'bn' ? 'কিচেন ও প্যাকেজিং মান' : 'Kitchen Hygiene & Handling';
      var hygList = document.createElement('div');
      hygList.className = 'recipe-pill-list';
      (l === 'bn' ? pub.hygieneBadgesBn : pub.hygieneBadgesEn).forEach(function (hb) {
        var pill = document.createElement('span');
        pill.className = 'recipe-quality-pill';
        pill.textContent = '✓ ' + hb;
        hygList.appendChild(pill);
      });
      hygGroup.appendChild(hygTitle);
      hygGroup.appendChild(hygList);
      detailCol.appendChild(hygGroup);
    } else {
      // 2. PIN-LOCKED INTERNAL STAFF SOP VIEW
      var batches = recipe.sopView.batches;
      var selectedBatchId = activeSopBatchByRecipe[recipe.code] || batches[0].id;
      var activeBatch = batches[0];
      for (var bi = 0; bi < batches.length; bi++) {
        if (batches[bi].id === selectedBatchId) {
          activeBatch = batches[bi];
          break;
        }
      }

      var toolbar = document.createElement('div');
      toolbar.className = 'sop-toolbar';

      var batchTabsWrap = document.createElement('div');
      batchTabsWrap.className = 'sop-batch-tabs';
      batches.forEach(function (batch) {
        var bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = 'filter-btn' + (batch.id === activeBatch.id ? ' active' : '');
        bBtn.textContent = l === 'bn' ? batch.tabLabelBn : batch.tabLabelEn;
        bBtn.addEventListener('click', function () {
          activeSopBatchByRecipe[recipe.code] = batch.id;
          renderRecipesSection(currentLang());
        });
        batchTabsWrap.appendChild(bBtn);
      });

      var toolbarActions = document.createElement('div');
      toolbarActions.className = 'sop-toolbar-actions';

      var printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.className = 'btn btn-secondary btn-sm';
      printBtn.textContent = l === 'bn' ? 'প্রিন্ট ব্যাচ শিট' : 'Print Batch Sheet';
      printBtn.addEventListener('click', function () {
        document.body.classList.add('printing-sop');
        window.print();
        setTimeout(function () {
          document.body.classList.remove('printing-sop');
        }, 400);
      });

      toolbarActions.appendChild(printBtn);
      toolbar.appendChild(batchTabsWrap);
      toolbar.appendChild(toolbarActions);
      detailCol.appendChild(toolbar);

      var yieldBanner = document.createElement('p');
      yieldBanner.className = 'sop-yield-banner';
      yieldBanner.textContent = l === 'bn' ? activeBatch.yieldBn : activeBatch.yieldEn;
      detailCol.appendChild(yieldBanner);

      // Measured Ingredient Tables
      var tablesStack = document.createElement('div');
      tablesStack.className = 'sop-tables-stack';
      activeBatch.tables.forEach(function (tbl) {
        var box = document.createElement('div');
        box.className = 'sop-table-box';

        var tblTitle = document.createElement('h4');
        tblTitle.className = 'sop-table-title';
        tblTitle.textContent = l === 'bn' ? tbl.titleBn : tbl.titleEn;

        var table = document.createElement('table');
        table.className = 'sop-table';

        var thead = document.createElement('thead');
        thead.innerHTML = '<tr>' +
          '<th>' + (l === 'bn' ? 'উপকরণ' : 'Ingredient') + '</th>' +
          '<th>' + (l === 'bn' ? 'সঠিক পরিমাণ' : 'Measured Qty') + '</th>' +
          '<th>' + (l === 'bn' ? 'নোট' : 'Prep Note') + '</th>' +
        '</tr>';

        var tbody = document.createElement('tbody');
        tbl.rows.forEach(function (row) {
          var tr = document.createElement('tr');
          var tdItem = document.createElement('td');
          tdItem.textContent = l === 'bn' ? row.itemBn : row.itemEn;
          var tdQty = document.createElement('td');
          tdQty.className = 'sop-qty-cell';
          tdQty.textContent = l === 'bn' ? row.qtyBn : row.qtyEn;
          var tdNote = document.createElement('td');
          tdNote.className = 'sop-note-cell';
          tdNote.textContent = l === 'bn' ? row.noteBn : row.noteEn;
          tr.appendChild(tdItem);
          tr.appendChild(tdQty);
          tr.appendChild(tdNote);
          tbody.appendChild(tr);
        });

        table.appendChild(thead);
        table.appendChild(tbody);
        box.appendChild(tblTitle);
        box.appendChild(table);
        tablesStack.appendChild(box);
      });
      detailCol.appendChild(tablesStack);

      // 3-Station Interactive Checklists
      var stationsWrap = document.createElement('div');
      stationsWrap.className = 'sop-stations-wrap';

      var stationsHead = document.createElement('div');
      stationsHead.className = 'sop-stations-head';
      var stationsLabel = document.createElement('p');
      stationsLabel.className = 'recipe-spec-label';
      stationsLabel.style.marginBottom = '0';
      stationsLabel.textContent = l === 'bn' ? 'স্টেশন-ভিত্তিক কাজের চেকলিস্ট' : 'Station-by-Station Execution Checklist';

      var resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'sop-reset-btn';
      resetBtn.textContent = l === 'bn' ? 'চেকলিস্ট রিসেট' : 'Reset Checklist';
      resetBtn.addEventListener('click', function () {
        activeBatch.stations.forEach(function (st) {
          st.steps.forEach(function (step) {
            delete sopChecklistState[activeBatch.id + ':' + step.id];
          });
        });
        delete sopChecklistState[activeBatch.id + ':qc'];
        saveSopChecklistState();
        renderRecipesSection(currentLang());
      });

      stationsHead.appendChild(stationsLabel);
      stationsHead.appendChild(resetBtn);
      stationsWrap.appendChild(stationsHead);

      activeBatch.stations.forEach(function (station) {
        var card = document.createElement('div');
        card.className = 'sop-station-card';

        var stTitle = document.createElement('h4');
        stTitle.className = 'sop-station-title';
        stTitle.textContent = l === 'bn' ? station.titleBn : station.titleEn;

        var list = document.createElement('div');
        list.className = 'sop-checklist';

        station.steps.forEach(function (step) {
          var key = activeBatch.id + ':' + step.id;
          var checked = !!sopChecklistState[key];

          var label = document.createElement('label');
          label.className = 'sop-step-label' + (checked ? ' is-checked' : '');

          var cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = checked;
          cb.addEventListener('change', function () {
            sopChecklistState[key] = cb.checked;
            saveSopChecklistState();
            label.classList.toggle('is-checked', cb.checked);
          });

          var txt = document.createElement('span');
          txt.textContent = l === 'bn' ? step.bn : step.en;

          label.appendChild(cb);
          label.appendChild(txt);
          list.appendChild(label);
        });

        card.appendChild(stTitle);
        card.appendChild(list);
        stationsWrap.appendChild(card);
      });
      detailCol.appendChild(stationsWrap);

      // QC Sign-off Box
      var qcKey = activeBatch.id + ':qc';
      var qcChecked = !!sopChecklistState[qcKey];
      var qcBox = document.createElement('div');
      qcBox.className = 'sop-qc-box';

      var qcLabel = document.createElement('label');
      qcLabel.className = 'sop-qc-label';
      var qcCb = document.createElement('input');
      qcCb.type = 'checkbox';
      qcCb.checked = qcChecked;
      qcCb.addEventListener('change', function () {
        sopChecklistState[qcKey] = qcCb.checked;
        saveSopChecklistState();
      });
      var qcTxt = document.createElement('span');
      qcTxt.textContent = (l === 'bn' ? 'QC সাইন-অফ: ' : 'QC Sign-off: ') + (l === 'bn' ? activeBatch.qcNoteBn : activeBatch.qcNoteEn);

      qcLabel.appendChild(qcCb);
      qcLabel.appendChild(qcTxt);
      qcBox.appendChild(qcLabel);
      detailCol.appendChild(qcBox);
    }

    panel.appendChild(mediaCol);
    panel.appendChild(detailCol);
    stageEl.appendChild(panel);
  }

  // ---------------------------------------------------------
  // SECTION 2 — "Shot From Every Angle" Extreme Macro Slider (Set B)
  // ---------------------------------------------------------
  function renderEveryAngleSlider(lang) {
    var track = document.getElementById('angle-track');
    if (!track) return;
    var l = lang || currentLang();

    track.innerHTML = '';
    CAMPAIGN_ANGLE_CARDS.forEach(function (card, idx) {
      var price = getCampaignPrice(card.sku, card.fallbackPrice);
      var el = document.createElement('article');
      el.className = 'morok-angle-card';
      el.setAttribute('aria-label', (l === 'bn' ? card.titleBn : card.titleEn) + ' — ' + (l === 'bn' ? card.productBn : card.productEn));

      var media = document.createElement('div');
      media.className = 'morok-angle-media';

      var img = document.createElement('img');
      img.className = 'morok-angle-img';
      img.src = card.image;
      img.alt = card.titleEn + ' — ' + card.productEn;
      img.loading = 'lazy';
      img.style.objectPosition = card.objectPosition || '50% 50%';
      img.setAttribute('referrerpolicy', 'no-referrer');

      var scrim = document.createElement('div');
      scrim.className = 'morok-angle-scrim';
      scrim.setAttribute('aria-hidden', 'true');

      var badge = document.createElement('span');
      badge.className = 'morok-angle-badge';
      badge.textContent = l === 'bn' ? card.badgeBn : card.badgeEn;

      var zoom = document.createElement('span');
      zoom.className = 'morok-angle-zoom';
      zoom.setAttribute('aria-hidden', 'true');
      zoom.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';

      media.appendChild(img);
      media.appendChild(scrim);
      media.appendChild(badge);
      media.appendChild(zoom);
      attachResilientImage(img, media, {
        sku: card.sku,
        titleEn: card.titleEn + ' — ' + card.productEn,
        titleBn: card.titleBn + ' — ' + card.productBn,
        theme: 'dark',
        cleanSrc: card.image
      });

      var info = document.createElement('div');
      info.className = 'morok-angle-info';

      var titleRow = document.createElement('div');
      titleRow.className = 'morok-angle-title-row';

      var title = document.createElement('h3');
      title.className = 'morok-angle-card-title';
      title.textContent = l === 'bn' ? card.titleBn : card.titleEn;

      var sku = document.createElement('span');
      sku.className = 'morok-angle-sku';
      sku.textContent = card.sku;

      titleRow.appendChild(title);
      titleRow.appendChild(sku);

      var metaRow = document.createElement('div');
      metaRow.className = 'morok-angle-meta-row';

      var prod = document.createElement('span');
      prod.className = 'morok-angle-product';
      prod.textContent = l === 'bn' ? card.productBn : card.productEn;

      var priceEl = document.createElement('span');
      priceEl.className = 'morok-angle-price';
      priceEl.textContent = formatBdt(price, l);

      metaRow.appendChild(prod);
      metaRow.appendChild(priceEl);

      info.appendChild(titleRow);
      info.appendChild(metaRow);

      el.appendChild(media);
      el.appendChild(info);

      function openAngleItem() {
        if (track.dataset.justDragged === '1') {
          track.dataset.justDragged = '0';
          return;
        }
        openCampaignLightbox(buildAngleLightboxItems(), idx);
      }
      el.addEventListener('click', openAngleItem);
      bindInteractiveCardRole(el, openAngleItem);

      track.appendChild(el);
    });
  }

  function buildAngleLightboxItems() {
    return CAMPAIGN_ANGLE_CARDS.map(function (card) {
      return {
        sku: card.sku,
        image: card.image,
        objectPosition: card.objectPosition,
        badgeEn: card.badgeEn,
        badgeBn: card.badgeBn,
        titleEn: card.titleEn,
        titleBn: card.titleBn,
        productEn: card.productEn,
        productBn: card.productBn,
        descEn: card.descEn,
        descBn: card.descBn,
        fallbackPrice: card.fallbackPrice
      };
    });
  }

  function initEveryAngleSlider() {
    var track = document.getElementById('angle-track');
    var prevBtn = document.getElementById('angle-prev-btn');
    var nextBtn = document.getElementById('angle-next-btn');
    if (!track) return;

    function scrollByCard(dir) {
      var card = track.querySelector('.morok-angle-card');
      var step = card ? card.offsetWidth + 20 : Math.max(260, track.clientWidth * 0.75);
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { scrollByCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { scrollByCard(1); });

    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollByCard(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollByCard(1);
      }
    });

    // Desktop drag-to-scroll
    var isDown = false;
    var startX = 0;
    var scrollStart = 0;
    var moved = false;

    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      scrollStart = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', function (e) {
      if (!isDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      track.scrollLeft = scrollStart - dx;
    });

    window.addEventListener('pointerup', function () {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      if (moved) {
        track.dataset.justDragged = '1';
        setTimeout(function () { track.dataset.justDragged = '0'; }, 80);
      }
    });

    renderEveryAngleSlider(currentLang());
  }

  // ---------------------------------------------------------
  // SECTION 3 — Dynamic Responsive Shop Catalog Grid (Set C)
  // ---------------------------------------------------------
  function buildCatalogLightboxItems(list) {
    return list.map(function (item) {
      return {
        sku: item.sku,
        image: item.image,
        objectPosition: item.objectPosition,
        badgeEn: item.categoryLabelEn,
        badgeBn: item.categoryLabelBn,
        titleEn: item.nameEn,
        titleBn: item.nameBn,
        productEn: item.nameBn,
        productBn: item.nameEn,
        descEn: item.descEn,
        descBn: item.descBn,
        fallbackPrice: item.fallbackPrice
      };
    });
  }

  function buildCartControlEl(sku, lang, variant) {
    var l = lang || currentLang();
    var qty = getCartQty(sku);
    var item = getMenuItem(sku);
    var remaining = item ? getRemainingForItem(item) : 99;

    if (qty <= 0) {
      var addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'morok-add-btn' + (variant === 'lightbox' ? ' is-lightbox' : '');
      addBtn.textContent = l === 'bn' ? 'ব্যাগে যোগ করুন' : 'Add to Bag';
      addBtn.disabled = item && remaining <= 0;
      addBtn.addEventListener('click', function () {
        if (item && getRemainingForItem(item) <= 0) {
          showToast(l === 'bn' ? 'ব্যাচ পূর্ণ' : 'Batch Full', '!');
          return;
        }
        adjustCartQty(sku, 1, true);
      });
      return addBtn;
    }

    var stepper = document.createElement('div');
    stepper.className = 'morok-qty-stepper' + (variant === 'lightbox' ? ' is-lightbox' : '');
    stepper.setAttribute('role', 'group');
    stepper.setAttribute('aria-label', l === 'bn' ? 'পরিমাণ পরিবর্তন করুন' : 'Adjust quantity');

    var minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'morok-qty-btn';
    minus.textContent = '−';
    minus.setAttribute('aria-label', l === 'bn' ? 'একটি কমান' : 'Decrease quantity');
    minus.addEventListener('click', function () { adjustCartQty(sku, -1, false); });

    var count = document.createElement('span');
    count.className = 'morok-qty-val';
    count.textContent = formatNum(qty, l);

    var plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'morok-qty-btn';
    plus.textContent = '+';
    plus.setAttribute('aria-label', l === 'bn' ? 'একটি বাড়ান' : 'Increase quantity');
    plus.disabled = item && remaining <= 0;
    plus.addEventListener('click', function () { adjustCartQty(sku, 1, false); });

    stepper.appendChild(minus);
    stepper.appendChild(count);
    stepper.appendChild(plus);
    return stepper;
  }

  function renderQuickOrderCatalog(lang) {
    var filterBar = document.getElementById('catalog-filter-bar');
    var sortBtn = document.getElementById('catalog-sort-btn');
    var sortLabel = document.getElementById('catalog-sort-label');
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;
    var l = lang || currentLang();

    if (filterBar) {
      filterBar.innerHTML = '';
      CAMPAIGN_CATALOG_FILTERS.forEach(function (f) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'morok-filter-chip' + (activeCatalogFilter === f.id ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', activeCatalogFilter === f.id ? 'true' : 'false');
        btn.textContent = l === 'bn' ? f.labelBn : f.labelEn;
        btn.addEventListener('click', function () {
          if (activeCatalogFilter === f.id) return;
          activeCatalogFilter = f.id;
          renderQuickOrderCatalog(currentLang());
        });
        filterBar.appendChild(btn);
      });
    }

    if (sortBtn && sortLabel) {
      var isPriceSort = catalogSortMode === 'price-asc';
      sortBtn.setAttribute('aria-pressed', isPriceSort ? 'true' : 'false');
      sortBtn.classList.toggle('is-active', isPriceSort);
      sortLabel.textContent = isPriceSort
        ? (l === 'bn' ? 'দাম: কম–বেশি' : 'Price: Low–High')
        : (l === 'bn' ? 'জনপ্রিয়' : 'Featured');
    }

    var filtered = CAMPAIGN_CATALOG_ITEMS.filter(function (item) {
      return activeCatalogFilter === 'all' || item.filter === activeCatalogFilter;
    });

    if (catalogSortMode === 'price-asc') {
      filtered = filtered.slice().sort(function (a, b) {
        return getCampaignPrice(a.sku, a.fallbackPrice) - getCampaignPrice(b.sku, b.fallbackPrice);
      });
    }

    var lightboxList = buildCatalogLightboxItems(filtered);
    grid.innerHTML = '';

    filtered.forEach(function (item, idx) {
      var price = getCampaignPrice(item.sku, item.fallbackPrice);
      var card = document.createElement('article');
      card.className = 'morok-shop-card';

      var mediaBtn = document.createElement('div');
      mediaBtn.className = 'morok-shop-media';
      mediaBtn.setAttribute('aria-label', (l === 'bn' ? 'বড় করে দেখুন: ' : 'Quick view: ') + (l === 'bn' ? item.nameBn : item.nameEn));

      var img = document.createElement('img');
      img.className = 'morok-shop-img';
      img.src = item.image;
      img.alt = item.nameEn + ' — ' + item.nameBn;
      img.loading = 'lazy';
      img.style.objectPosition = item.objectPosition || '50% 25%';
      img.setAttribute('referrerpolicy', 'no-referrer');

      var qvHint = document.createElement('span');
      qvHint.className = 'morok-shop-qv';
      qvHint.setAttribute('aria-hidden', 'true');
      qvHint.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';

      mediaBtn.appendChild(img);
      mediaBtn.appendChild(qvHint);
      attachResilientImage(img, mediaBtn, {
        sku: item.sku,
        titleEn: item.nameEn,
        titleBn: item.nameBn,
        theme: 'light',
        cleanSrc: item.image
      });
      mediaBtn.addEventListener('click', function () {
        openCampaignLightbox(lightboxList, idx);
      });
      bindInteractiveCardRole(mediaBtn, function () {
        openCampaignLightbox(lightboxList, idx);
      });

      var body = document.createElement('div');
      body.className = 'morok-shop-body';

      var meta = document.createElement('div');
      meta.className = 'morok-shop-meta';

      var sku = document.createElement('span');
      sku.className = 'morok-sku-chip';
      sku.textContent = item.sku;

      var cat = document.createElement('span');
      cat.className = 'morok-shop-cat';
      cat.textContent = l === 'bn' ? item.categoryLabelBn : item.categoryLabelEn;

      meta.appendChild(sku);
      meta.appendChild(cat);

      var title = document.createElement('h3');
      title.className = 'morok-shop-title';
      title.textContent = l === 'bn' ? item.nameBn : item.nameEn;

      var titleAlt = document.createElement('p');
      titleAlt.className = 'morok-shop-title-alt';
      titleAlt.textContent = l === 'bn' ? item.nameEn : item.nameBn;

      var desc = document.createElement('p');
      desc.className = 'morok-shop-desc';
      desc.textContent = l === 'bn' ? item.descBn : item.descEn;

      var footer = document.createElement('div');
      footer.className = 'morok-shop-footer';

      var priceEl = document.createElement('span');
      priceEl.className = 'morok-shop-price';
      priceEl.textContent = formatBdt(price, l);

      var control = buildCartControlEl(item.sku, l, 'card');

      footer.appendChild(priceEl);
      footer.appendChild(control);

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(titleAlt);
      body.appendChild(desc);
      body.appendChild(footer);

      card.appendChild(mediaBtn);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function initQuickOrderCatalog() {
    var sortBtn = document.getElementById('catalog-sort-btn');
    if (sortBtn) {
      sortBtn.addEventListener('click', function () {
        catalogSortMode = catalogSortMode === 'featured' ? 'price-asc' : 'featured';
        renderQuickOrderCatalog(currentLang());
      });
    }
    renderQuickOrderCatalog(currentLang());
  }

  // ---------------------------------------------------------
  // Shared Campaign Lightbox Modal (Set B & Set C Quick-View)
  // ---------------------------------------------------------
  function renderCampaignLightbox(lang) {
    var modal = document.getElementById('campaign-lightbox');
    if (!modal || !campaignLightboxState.items.length) return;
    var l = lang || currentLang();
    var item = campaignLightboxState.items[campaignLightboxState.index];
    if (!item) return;

    var img = document.getElementById('campaign-lightbox-img');
    var skuEl = document.getElementById('campaign-lightbox-sku');
    var badgeEl = document.getElementById('campaign-lightbox-badge');
    var titleEl = document.getElementById('campaign-lightbox-title');
    var productEl = document.getElementById('campaign-lightbox-product');
    var descEl = document.getElementById('campaign-lightbox-desc');
    var priceEl = document.getElementById('campaign-lightbox-price');
    var cartWrap = document.getElementById('campaign-lightbox-cart-control');
    var prevBtn = document.getElementById('campaign-lightbox-prev');
    var nextBtn = document.getElementById('campaign-lightbox-next');

    if (img) {
      var lbMedia = img.parentElement;
      if (lbMedia) {
        lbMedia.classList.remove('is-img-broken');
        img.style.display = '';
      }
      img.src = item.image;
      img.alt = (l === 'bn' ? item.titleBn : item.titleEn) + ' — ' + (l === 'bn' ? item.productBn : item.productEn);
      img.style.objectPosition = item.objectPosition || '50% 50%';
      if (lbMedia) {
        attachResilientImage(img, lbMedia, {
          sku: item.sku,
          titleEn: item.titleEn,
          titleBn: item.titleBn,
          theme: 'dark',
          cleanSrc: item.image
        });
      }
    }
    if (skuEl) skuEl.textContent = item.sku;
    if (badgeEl) badgeEl.textContent = l === 'bn' ? item.badgeBn : item.badgeEn;
    if (titleEl) titleEl.textContent = l === 'bn' ? item.titleBn : item.titleEn;
    if (productEl) productEl.textContent = l === 'bn' ? item.productBn : item.productEn;
    if (descEl) descEl.textContent = l === 'bn' ? (item.descBn || '') : (item.descEn || '');
    if (priceEl) priceEl.textContent = formatBdt(getCampaignPrice(item.sku, item.fallbackPrice), l);

    if (cartWrap) {
      cartWrap.innerHTML = '';
      cartWrap.appendChild(buildCartControlEl(item.sku, l, 'lightbox'));
    }

    var multi = campaignLightboxState.items.length > 1;
    if (prevBtn) prevBtn.hidden = !multi;
    if (nextBtn) nextBtn.hidden = !multi;
  }

  function openCampaignLightbox(items, index) {
    var modal = document.getElementById('campaign-lightbox');
    if (!modal || !items || !items.length) return;
    campaignLightboxState.open = true;
    campaignLightboxState.items = items;
    campaignLightboxState.index = ((index % items.length) + items.length) % items.length;
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    renderCampaignLightbox(currentLang());
    var closeBtn = document.getElementById('campaign-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeCampaignLightbox() {
    var modal = document.getElementById('campaign-lightbox');
    if (!modal) return;
    campaignLightboxState.open = false;
    modal.classList.remove('is-open');
    modal.hidden = true;
    document.body.style.overflow = '';
    var img = document.getElementById('campaign-lightbox-img');
    if (img) {
      img.removeAttribute('src');
      img.style.display = '';
      if (img.parentElement) {
        img.parentElement.classList.remove('is-img-broken');
      }
    }
  }

  function initCampaignLightbox() {
    var modal = document.getElementById('campaign-lightbox');
    if (!modal) return;
    var backdrop = document.getElementById('campaign-lightbox-backdrop');
    var closeBtn = document.getElementById('campaign-lightbox-close');
    var prevBtn = document.getElementById('campaign-lightbox-prev');
    var nextBtn = document.getElementById('campaign-lightbox-next');

    function step(delta) {
      var len = campaignLightboxState.items.length;
      if (len <= 1) return;
      campaignLightboxState.index = ((campaignLightboxState.index + delta) % len + len) % len;
      renderCampaignLightbox(currentLang());
    }

    if (backdrop) backdrop.addEventListener('click', closeCampaignLightbox);
    if (closeBtn) closeBtn.addEventListener('click', closeCampaignLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

    document.addEventListener('keydown', function (e) {
      if (!campaignLightboxState.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCampaignLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
    });
  }
  function initNavMoreDropdown() {
    var btn = document.getElementById('nav-more-btn');
    var menu = document.getElementById('nav-more-menu');
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
      btn.classList.toggle('is-open', open);
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(menu.hidden);
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }
})();

