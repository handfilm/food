import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface PastaNoodlesLabSectionProps {
  onLightboxChange?: (isOpen: boolean) => void;
}

interface LightboxItem {
  id: string;
  tag: string;
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn?: string;
  priceBdt?: string;
  image: string;
  alt: string;
}

const PACKAGING_MOCKUPS: (LightboxItem & { skuRange: string })[] = [
  {
    id: 'mockup-foil-bellyband',
    skuRange: 'NP-01 – NP-04',
    tag: 'UNIVERSAL SLEEVE',
    titleEn: 'Baked Pasta Foil Tray',
    titleBn: 'বেকড পাস্তা ফয়েল ট্রে',
    subtitleEn:
      'Universal 150–200 GSM kraft belly band wrapping standard aluminum foil trays with a single SKU postage-stamp sticker.',
    subtitleBn:
      'ফয়েল ট্রের জন্য কমন ক্রাফট বেলি ব্যান্ড + কোণায় পোস্টস্ট্যাম্প ফুড স্টিকার।',
    image: '/images/bts/pasta/mockup-foil-bellyband.jpg',
    alt: 'Baked pasta aluminum foil tray wrapped in universal kraft belly band with MOROK postage-stamp sticker',
  },
  {
    id: 'mockup-plastic-vinyl',
    skuRange: 'MP-01 – MP-03',
    tag: 'WATERPROOF VINYL',
    titleEn: 'Plastic Noodle Container',
    titleBn: 'প্লাস্টিক নুডলস কন্টেইনার',
    subtitleEn:
      '3.0-inch matte waterproof vinyl lid sticker (steam & oil resistant) paired with a tamper-evident freshness seal.',
    subtitleBn:
      'ভাপ ও তেল প্রতিরোধী ম্যাট ভিনাইল লিড স্টিকার ও ট্যাম্পার-এভিডেন্ট সিল।',
    image: '/images/bts/pasta/mockup-plastic-vinyl.jpg',
    alt: 'Clear noodle container sealed with 3.0-inch matte waterproof vinyl lid sticker and tamper-evident strip',
  },
  {
    id: 'mockup-kraft-bag',
    skuRange: 'Combo / Delivery',
    tag: 'ZERO-WASTE SYSTEM',
    titleEn: 'Kraft Vented Round Bowl & Carry Bag',
    titleBn: 'ক্রাফট ভেন্টেড বোল ও ক্যারি ব্যাগ',
    subtitleEn:
      'Vented kraft bowl finished with a stamp sticker, logo seal, and single-color charcoal-stamped kraft carry bag.',
    subtitleBn:
      'ক্রাফট ভেন্টেড বোল, পোস্টস্ট্যাম্প স্টিকার ও সিঙ্গেল-কালার চারকোল ক্যারি ব্যাগ।',
    image: '/images/bts/pasta/mockup-kraft-bag.jpg',
    alt: 'Kraft vented round noodle bowl with postage stamp seal next to matte charcoal stamped kraft carry bag',
  },
];

const PRINT_PROOF_ITEM: LightboxItem = {
  id: 'a3-print-proof',
  tag: 'A3 PRINT PRODUCTION PROOF',
  titleEn: 'A3 Print-Ready Sticker & Belly Band Production Proof',
  titleBn: 'A3 প্রিন্ট-রেডি স্টিকার ও বেলি ব্যান্ড প্রুফ',
  subtitleEn:
    'Sheet A: Matte Waterproof Vinyl (14 postage stamps, 3 round lid stickers, 6 tamper seals) · Sheet B: 150–200 GSM Kraft belly bands.',
  subtitleBn:
    'শীট A: ওয়াটারপ্রুফ ভিনাইল স্টিকার ও ট্যাম্পার সিল · শীট B: ১৫০–২০০ GSM ক্রাফট বেলি ব্যান্ড।',
  image: '/images/bts/pasta/a3-print-proof-preview.png',
  alt: 'MOROK Pasta and Noodles A3 print-ready proof showing sticker sheet on the left and universal foil tray belly bands on the right',
};

const CONCEPT_DISHES: LightboxItem[] = [
  {
    id: 'dish-mp-01',
    tag: 'MP-01',
    titleEn: 'Quick Maggi Pro',
    titleBn: 'কুইক ম্যাগি প্রো',
    subtitleEn: '650ml Vented Kraft Bowl · Melted Mozzarella & 7-Minute Jammy Egg',
    subtitleBn: '৬৫০ মি.লি. ভেন্টেড ক্রাফট বোল · মোজারেলা ও ৭ মিনিটের সফট-বয়েলড ডিম',
    priceBdt: '৳220',
    image: '/images/bts/pasta/mp-01-quick-maggi-pro.jpg',
    alt: 'MP-01 Quick Maggi Pro concept hero shot in kraft bowl',
  },
  {
    id: 'dish-mp-02',
    tag: 'MP-02',
    titleEn: 'Creamy Chowmein Fusion',
    titleBn: 'ক্রিমি চাওমিন ফিউশন',
    subtitleEn: '650ml Vented Kraft Bowl · Square Masala Egg, Tawa Chicken & Chili Oil',
    subtitleBn: '৬৫০ মি.লি. ভেন্টেড ক্রাফট বোল · মশলা ডিম, তাওয়া চিকেন ও চিলি অয়েল',
    priceBdt: '৳260',
    image: '/images/bts/pasta/mp-02-creamy-chowmein-fusion.jpg',
    alt: 'MP-02 Creamy Chowmein Fusion concept hero shot in kraft bowl',
  },
  {
    id: 'dish-mp-03',
    tag: 'MP-03',
    titleEn: 'Chili-Garlic Street Noodles',
    titleBn: 'চিলি-গার্লিক স্ট্রিট নুডলস',
    subtitleEn: '750ml Vented Kraft Bowl · Soy-Oyster Glaze, Smoky Chicken & Egg',
    subtitleBn: '৭৫০ মি.লি. ভেন্টেড ক্রাফট বোল · সয়-অয়েস্টার গ্লেজ ও স্মোকি চিকেন',
    priceBdt: '৳270',
    image: '/images/bts/pasta/mp-03-chili-garlic-noodles.jpg',
    alt: 'MP-03 Chili-Garlic Street Noodles concept hero shot in kraft bowl',
  },
  {
    id: 'dish-np-04',
    tag: 'NP-04',
    titleEn: 'Creamy Pink Sauce Pasta',
    titleBn: 'ক্রিমি পিংক সস পাস্তা',
    subtitleEn: 'Heat-Safe Foil Tray · 50/50 White Cream & Tomato Sauce',
    subtitleBn: 'হিট-সেফ ফয়েল ট্রে · হোয়াইট ও রেড সসের ব্যালান্সড মিক্স',
    priceBdt: '৳320',
    image: '/images/bts/pasta/np-04-pink-sauce-pasta.jpg',
    alt: 'NP-04 Creamy Pink Sauce Pasta concept hero shot in aluminum foil tray',
  },
  {
    id: 'dish-np-03',
    tag: 'NP-03',
    titleEn: 'Spicy Garlic Arrabbiata',
    titleBn: 'স্পাইসি গার্লিক অ্যারাবিয়াটা',
    subtitleEn: 'Heat-Safe Foil Tray · Tomato-Garlic-Chili Butter & Charred Chicken',
    subtitleBn: 'হিট-সেফ ফয়েল ট্রে · ঝাল টমেটো-গার্লিক বাটার ও চার্ড চিকেন',
    priceBdt: '৳330',
    image: '/images/bts/pasta/np-03-arrabbiata-pasta.jpg',
    alt: 'NP-03 Spicy Garlic Arrabbiata concept hero shot in foil tray',
  },
  {
    id: 'dish-np-02',
    tag: 'NP-02',
    titleEn: 'Loaded Sausage & Chicken Ball Alfredo',
    titleBn: 'সসেজ ও চিকেন বল আলফ্রেডো',
    subtitleEn: 'Oven-Broiled Foil Tray · Seared Sausage, Chicken Balls & Bubbling Cheese',
    subtitleBn: 'ওভেন-ব্রয়েলড ফয়েল ট্রে · সসেজ, চিকেন বল ও ব্রয়েলড মোজারেলা',
    priceBdt: '৳360',
    image: '/images/bts/pasta/np-02-sausage-ball-alfredo.jpg',
    alt: 'NP-02 Loaded Sausage and Chicken Ball Alfredo concept hero shot in foil tray',
  },
  {
    id: 'dish-np-01',
    tag: 'NP-01',
    titleEn: 'Garlic-Chili Tuna Cream Pasta',
    titleBn: 'গার্লিক-চিলি টুনা ক্রিম পাস্তা',
    subtitleEn: 'Oven-Broiled Foil Tray · Butter & Ghee Seared Tuna under Broiled Crust',
    subtitleBn: 'ওভেন-ব্রয়েলড ফয়েল ট্রে · বাটার-ঘিতে ভাজা রসুন-মরিচ ও টুনা পাস্তা',
    priceBdt: '৳420',
    image: '/images/bts/pasta/np-01-tuna-cream-pasta.jpg',
    alt: 'NP-01 Garlic-Chili Tuna Cream Pasta concept hero shot in foil tray',
  },
];

type LightboxState = {
  items: LightboxItem[];
  index: number;
} | null;

export const PastaNoodlesLabSection: React.FC<PastaNoodlesLabSectionProps> = ({
  onLightboxChange,
}) => {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightbox({ items, index });
    setIsZoomed(false);
    onLightboxChange?.(true);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    setIsZoomed(false);
    onLightboxChange?.(false);
  }, [onLightboxChange]);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      return { ...prev, index: (prev.index + 1) % prev.items.length };
    });
    setIsZoomed(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
    setIsZoomed(false);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, closeLightbox, showNext, showPrev]);

  const activeItem = lightbox ? lightbox.items[lightbox.index] : null;
  const hasMultiple = (lightbox?.items.length ?? 0) > 1;

  return (
    <section
      id="pasta-noodles-lab"
      aria-labelledby="pasta-lab-heading"
      className="bg-[#F4F0E8] text-[#1E1A18] py-16 sm:py-24 border-b border-[#C6AA88]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Honest Label & Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-6 border-b border-[#0F5A42]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-block border border-[#C6AA88] bg-[#EAE2D3]/60 px-3 py-1 font-condensed text-xs font-semibold tracking-[0.12em] uppercase text-[#1E1A18]">
              Packaging &amp; R&amp;D Concept Study — Real batch photos replace concepts at launch.
            </span>
            <span className="font-bengali text-xs sm:text-sm font-semibold text-[#0F5A42]">
              মোড়ক · স্বাদে জড়ানো জীবন
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2
                id="pasta-lab-heading"
                className="font-condensed text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1E1A18] [text-wrap:balance]"
              >
                Pasta &amp; Noodles Lab — Packaging &amp; Branding System
              </h2>
              <p className="mt-1.5 font-bengali text-lg sm:text-xl font-semibold text-[#0F5A42]">
                পাস্তা ও নুডলস ল্যাব — প্যাকেজিং ও ব্র্যান্ডিং সিস্টেম
              </p>
            </div>
            <p className="font-bengali text-sm sm:text-base text-[#1E1A18]/75 max-w-md">
              সাতটি পদের জন্য একটি কমন ও অপচয়-মুক্ত প্রিন্ট সিস্টেম—বড় প্রিন্ট কস্ট ছাড়াই প্রতিটি বাটি ও ফয়েল ট্রেতে মোড়ক ব্র্যান্ডিং।
            </p>
          </div>
        </motion.div>

        {/* Block 1: Packaging Mockup Showcase (3-Column Grid with Lightbox Click) */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-condensed text-xl sm:text-2xl font-bold tracking-[0.04em] uppercase text-[#1E1A18]">
              01. Universal Packaging Mockup Showcase
            </h3>
            <p className="text-xs sm:text-sm text-[#1E1A18]/70">
              One shared print system across 7 SKUs · Click any container to inspect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGING_MOCKUPS.map((mockup, index) => (
              <motion.button
                key={mockup.id}
                type="button"
                onClick={() => openLightbox(PACKAGING_MOCKUPS, index)}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                aria-label={`Inspect ${mockup.titleEn} packaging mockup`}
                className="group text-left border border-[#C6AA88] bg-[#FAF7F1] flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#0F5A42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5A42]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D3]">
                  <ResilientImage
                    src={mockup.image}
                    alt={mockup.alt}
                    loading="lazy"
                    fallbackTag={mockup.skuRange}
                    fallbackTitle={mockup.titleEn}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 bg-[#D62828] text-[#F4F0E8] px-2.5 py-1">
                    <span className="font-condensed text-[11px] font-bold tracking-[0.14em] uppercase">
                      {mockup.tag}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-10 h-10 flex items-center justify-center bg-[#F4F0E8]/92 text-[#1E1A18] border border-[#C6AA88] group-hover:bg-[#0F5A42] group-hover:text-[#F4F0E8] group-hover:border-[#0F5A42] transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col border-t border-[#C6AA88]/70">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#1E1A18]/65 mb-1.5">
                    <span className="font-condensed font-bold tracking-[0.1em] uppercase text-[#0F5A42] tabular-nums">
                      {mockup.skuRange}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bengali truncate">{mockup.titleBn}</span>
                  </div>

                  <h4 className="font-condensed text-xl font-bold text-[#1E1A18] group-hover:text-[#0F5A42] transition-colors">
                    {mockup.titleEn}
                  </h4>

                  <p className="mt-2 text-sm text-[#1E1A18]/80 leading-relaxed">
                    {mockup.subtitleEn}
                  </p>
                  <p className="mt-1.5 font-bengali text-xs sm:text-sm text-[#1E1A18]/65 leading-relaxed">
                    {mockup.subtitleBn}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Block 2: A3 Print-Ready Production Proof (Full-Width Interactive Preview) */}
        <div className="mt-14 pt-12 border-t border-[#C6AA88]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-condensed text-xl sm:text-2xl font-bold tracking-[0.04em] uppercase text-[#1E1A18]">
              02. A3 Print-Ready Production Proof
            </h3>
            <p className="text-xs sm:text-sm text-[#0F5A42] font-semibold">
              Click proof image to open full-screen zoomable grid
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border border-[#C6AA88] bg-[#FAF7F1]">
            <button
              type="button"
              onClick={() => openLightbox([PRINT_PROOF_ITEM], 0)}
              aria-label="Inspect full-screen A3 print-ready production proof"
              className="lg:col-span-8 group relative overflow-hidden bg-[#EAE2D3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5A42]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden">
                <ResilientImage
                  src={PRINT_PROOF_ITEM.image}
                  alt={PRINT_PROOF_ITEM.alt}
                  loading="lazy"
                  fallbackTag="A3 PRINT PROOF"
                  fallbackTitle="MOROK A3 Stickers & Foil Belly Bands"
                  className="w-full h-full object-contain bg-[#EAE2D3] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="absolute bottom-3 right-3 inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 bg-[#1E1A18]/90 text-[#F4F0E8] border border-[#C6AA88]/60 group-hover:bg-[#0F5A42] transition-colors">
                <ZoomIn className="w-4 h-4" />
                <span className="font-condensed text-xs font-bold tracking-[0.12em] uppercase">
                  Inspect A3 Grid
                </span>
              </div>
            </button>

            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#C6AA88]">
              <div>
                <p className="font-condensed text-xs font-bold tracking-[0.16em] uppercase text-[#0F5A42]">
                  PRINT SHOP SPECS · 300 DPI
                </p>
                <h4 className="mt-2 font-condensed text-2xl font-bold text-[#1E1A18]">
                  Two-Sheet Press Breakdown
                </h4>

                <ul className="mt-5 space-y-4 text-sm text-[#1E1A18]/85 leading-relaxed">
                  <li className="border border-[#C6AA88] bg-[#F4F0E8] p-4">
                    <span className="block font-condensed text-xs font-bold tracking-[0.12em] uppercase text-[#0F5A42] mb-1">
                      Sheet A (Matte Waterproof Vinyl)
                    </span>
                    14 perforated postage-stamp stickers (7 SKUs × 2), 3 round lid stickers (3.0&quot; dia), 6 tamper-evident seals.
                  </li>
                  <li className="border border-[#C6AA88] bg-[#F4F0E8] p-4">
                    <span className="block font-condensed text-xs font-bold tracking-[0.12em] uppercase text-[#0F5A42] mb-1">
                      Sheet B (150–200 GSM Kraft / Art Card)
                    </span>
                    4 universal foil-tray belly bands (11.0&quot; × 2.75&quot;) with fold lines &amp; oven reheat warnings.
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-dashed border-[#C6AA88]">
                <p className="text-xs text-[#1E1A18]/75 leading-relaxed">
                  <strong className="text-[#D62828] font-semibold">Note:</strong>{' '}
                  Placeholder QR codes swapped with live scannable URL before mass print.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Block 3: 7-Item Pasta & Noodles Concept Gallery */}
        <div className="mt-14 pt-12 border-t border-[#C6AA88]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <div>
              <h3 className="font-condensed text-xl sm:text-2xl font-bold tracking-[0.04em] uppercase text-[#1E1A18]">
                03. 7-Item Pasta &amp; Noodles Concept Gallery
              </h3>
              <p className="mt-1 font-bengali text-sm text-[#1E1A18]/70">
                কুইক ম্যাগি প্রো থেকে গার্লিক-চিলি টুনা ক্রিম পাস্তা — ৭টি পদের ক্রেভিং ওভারহেড শুট
              </p>
            </div>
            <span className="font-condensed text-xs font-semibold tracking-[0.14em] uppercase text-[#1E1A18]/65 tabular-nums">
              07 SKUs · Click to View
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONCEPT_DISHES.map((dish, index) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => openLightbox(CONCEPT_DISHES, index)}
                aria-label={`Open ${dish.tag} ${dish.titleEn} photo`}
                className="group text-left border border-[#C6AA88] bg-[#FAF7F1] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#0F5A42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5A42]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE2D3]">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.alt}
                    loading="lazy"
                    fallbackTag={dish.tag}
                    fallbackTitle={dish.titleEn}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#1E1A18]/90 text-[#F4F0E8] border border-[#C6AA88]/50 font-condensed text-xs font-bold tracking-[0.12em] rounded-full">
                    {dish.tag}
                  </span>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-[#F4F0E8]/90 text-[#1E1A18] border border-[#C6AA88] group-hover:bg-[#0F5A42] group-hover:text-[#F4F0E8] transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between border-t border-[#C6AA88]/70">
                  <div>
                    <h4 className="font-condensed text-lg font-bold text-[#1E1A18] leading-snug group-hover:text-[#0F5A42] transition-colors">
                      {dish.titleEn}
                    </h4>
                    <p className="mt-0.5 font-bengali text-xs font-semibold text-[#1E1A18]/75">
                      {dish.titleBn}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-dashed border-[#C6AA88]/80 flex items-center justify-between gap-2">
                    <span className="font-condensed text-base font-bold text-[#0F5A42] tabular-nums">
                      {dish.priceBdt}
                    </span>
                    <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1E1A18]/60 group-hover:text-[#0F5A42]">
                      Inspect →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-10 pt-8 border-t border-[#C6AA88]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-bengali text-sm text-[#1E1A18]/75">
            সরাসরি মিরপুর ব্যাচ মেনু থেকে আপনার পছন্দের পাস্তা বা নুডলস অর্ডার করতে পারেন।
          </p>
          <a
            href="/?category=pasta-noodles#menu"
            className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 bg-[#0F5A42] text-[#F4F0E8] font-condensed text-sm font-bold tracking-[0.12em] uppercase hover:bg-[#0B4633] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5A42]"
          >
            <span>Explore Pasta &amp; Noodles Menu →</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Unified Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="pasta-lab-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#1E1A18]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-[#F4F0E8] text-[#1E1A18] border border-[#C6AA88] overflow-hidden flex flex-col"
            >
              {/* Lightbox Top Bar */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#C6AA88]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="bg-[#D62828] text-[#F4F0E8] font-condensed text-xs font-bold tracking-[0.14em] uppercase px-2.5 py-0.5 shrink-0">
                    {activeItem.tag}
                  </span>
                  <span className="font-condensed text-base sm:text-lg font-bold truncate">
                    {activeItem.titleEn}
                  </span>
                  {activeItem.priceBdt && (
                    <span className="font-condensed text-sm sm:text-base font-bold text-[#0F5A42] tabular-nums shrink-0">
                      {activeItem.priceBdt}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsZoomed((z) => !z)}
                    aria-label={isZoomed ? 'Zoom out image' : 'Zoom in image'}
                    className="w-11 h-11 flex items-center justify-center border border-[#C6AA88] text-[#1E1A18] hover:border-[#0F5A42] hover:text-[#0F5A42] transition-colors"
                  >
                    {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="w-11 h-11 flex items-center justify-center border border-[#1E1A18] bg-[#1E1A18] text-[#F4F0E8] hover:bg-[#D62828] hover:border-[#D62828] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Viewport */}
              <div className="relative bg-[#1E1A18] overflow-auto max-h-[72vh] flex items-center justify-center">
                <motion.div
                  animate={{ scale: isZoomed ? 1.8 : 1 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIsZoomed((z) => !z)}
                  className={`w-full origin-center ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                >
                  <ResilientImage
                    src={activeItem.image}
                    alt={activeItem.alt}
                    loading="eager"
                    fallbackTag={activeItem.tag}
                    fallbackTitle={activeItem.titleEn}
                    className="w-full max-h-[72vh] object-contain mx-auto"
                  />
                </motion.div>
              </div>

              {/* Lightbox Footer */}
              <div className="px-4 sm:px-6 py-4 border-t border-[#C6AA88] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-sm text-[#1E1A18]/85">{activeItem.subtitleEn}</p>
                  {activeItem.subtitleBn && (
                    <p className="font-bengali text-xs sm:text-sm text-[#1E1A18]/65">
                      {activeItem.subtitleBn}
                    </p>
                  )}
                </div>

                {hasMultiple && lightbox && (
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="min-h-[44px] px-3 flex items-center gap-1 border border-[#C6AA88] font-condensed text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#0F5A42] hover:text-[#0F5A42] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <span className="font-condensed text-xs tracking-[0.14em] text-[#1E1A18]/65 px-2 tabular-nums">
                      {lightbox.index + 1} / {lightbox.items.length}
                    </span>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="min-h-[44px] px-3 flex items-center gap-1 border border-[#C6AA88] font-condensed text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#0F5A42] hover:text-[#0F5A42] transition-colors"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
