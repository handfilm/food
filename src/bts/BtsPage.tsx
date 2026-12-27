import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu as MenuIcon, MessageCircle, X } from 'lucide-react';
import { HeroSlider, type HeroSlideItem } from './components/HeroSlider';
import { BrandManifesto } from './components/BrandManifesto';
import { StudioTourSection, type StudioZone } from './components/StudioTourSection';
import { OrderToBoxTimeline, type TimelineStep } from './components/OrderToBoxTimeline';
import { PackagingGallerySection, type GalleryPhoto } from './components/PackagingGallerySection';
import { RollCraftSection, type RollCraftCard } from './components/RollCraftSection';
import { PastaNoodlesLabSection } from './components/PastaNoodlesLabSection';

/**
 * =========================================================================
 * BTS_ASSETS — CENTRALIZED IMAGE CONFIGURATION
 * Swap studio concept renders with real renovation / kitchen photos anytime.
 * All paths resolve directly from /public/assets/aistudio/*
 * =========================================================================
 */
export const BTS_ASSETS = {
  // Studio Zones (Concept Renders -> Swappable with live renovation photos)
  dispatchHubOverview: '/assets/aistudio/1798313151488_6fcb2f7c.jpg', // 77630.jpg — Dispatch Hub // 00
  dispatchPackingBench: '/assets/aistudio/1798309616048_50a51cb6.jpg', // 77624.jpg — Mirpur Lab • 01 Packing Bench
  thermalLabAngleA: '/assets/aistudio/1798317546703_19f27284.jpg', // 77654.jpg — 100 sq ft Thermal & Bake Lab (Angle A)
  thermalLabAngleB: '/assets/aistudio/1798313086515_3b19ca9d.jpg', // im_03aa8af034fb675a_50b3b330.jpg — Thermal Lab (Angle B)
  fireKitchen: '/assets/aistudio/1798313060390_68215b24.jpg', // 77628.jpg — Fire Kitchen 03
  commandAndBrandPress: '/assets/aistudio/1798317512427_818d70d2.jpg', // 77652.jpg — Brand Press 05 (DTF) + Command & Film Lab 04
  commandFilmLabLegacy: '/assets/aistudio/1798309624327_ff442ada.jpg', // 77626.jpg — Command & Film Lab // 04 close angle

  // Hero Food & Kraft Packaging Batch Captures
  rollBoxFront: '/assets/aistudio/1798307116412_5590ad1c.jpg', // 78710a6b.jpeg — Egg + Keema + Roll & Kraft Stamp Box
  rollBoxFlatlay: '/assets/aistudio/1798307102523_f4d0ade7.jpg', // 5c38b42e.jpeg — Overhead Flatlay & Dual Chutney Cups
  singaraChaatBox: '/assets/aistudio/1798243634589_58d01e75.jpg', // 77615.jpg — Singara Chaat & Gable Kraft Box
  kraftBoxStampMacro: '/assets/aistudio/1798306320893_66af52b0.jpg', // Perforated Postage-Stamp Photo Seal close-up

  // Roll Craft & Packaging Lab (Texture, Cross-section, Sauce Trio & Collector Concepts)
  rollTextureStudy: '/assets/aistudio/kathi-roll-7637a9abae1a_311a9d93.webp', // 77531.webp — Layered Paratha & Chicken Crust
  rollCrossSection: '/assets/aistudio/images__35__e7f8c0f9.jpeg', // 77532.jpg — Cross-Section & Green Chutney Pairing
  sauceTrioStudy: '/assets/aistudio/morok-slide-03_aa3bc5c1.jpg', // 77533.avif — Dip, Chutney & Dhaka Rolls Pairing
  rickshawCollectorBox: '/assets/aistudio/morok-slide-01_5ff4a401.jpg', // 77529.jpg — Rickshaw-Art Collector Box Concept
  khichuriCollectorConcept: '/assets/aistudio/morok-slide-04_6ddae0cf.jpg', // Heritage Khichuri Collector Concept

  // WhatsApp Order Link (matches kitchenData.js store config)
  whatsappOrderUrl:
    'https://wa.me/8801700000000?text=' +
    encodeURIComponent(
      'আসসালামু আলাইকুম, মোড়ক (MOROK)-এর পরের ব্যাচ থেকে অর্ডার করতে চাই।'
    ),
} as const;

const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-studio',
    image: BTS_ASSETS.dispatchHubOverview,
    tag: 'STUDIO // 00–01',
    title: 'একটা বাসা। চারটা জোন। কোনো লুকোচুরি নেই।',
    subtitle: 'মিরপুরের ফ্ল্যাটে আমাদের প্যাকিং, কোল্ড স্টোরেজ ও ডিসপ্যাচ হাব।',
    alt: 'MOROK Dispatch Hub Zone 00 and spice shelf packing station in Mirpur',
  },
  {
    id: 'slide-fire',
    image: BTS_ASSETS.fireKitchen,
    tag: 'FIRE KITCHEN // 03',
    title: 'আগুনের আঁচে তৈরি প্রতিটি টাটকা ব্যাচ',
    subtitle: '১০০% প্রি-পেইড অর্ডার—বাসি খাবারের কোনো সুযোগ নেই।',
    alt: 'MOROK Fire Kitchen Zone 03 cooking counter and prep line',
  },
  {
    id: 'slide-thermal',
    image: BTS_ASSETS.thermalLabAngleA,
    tag: 'THERMAL LAB // 02',
    title: 'ওভেন থেকে কোল্ড স্টোরেজ—মাপমতো তাপমাত্রা',
    subtitle: '১০০ স্কয়ার ফুটের কম্প্যাক্ট ও ক্লিন ওয়ার্কফ্লো।',
    alt: 'MOROK Thermal Lab Zone 02 bake oven, reheat line, and cold storage',
  },
  {
    id: 'slide-craft',
    image: BTS_ASSETS.rollBoxFront,
    tag: 'REAL CRAFT // HH-R01',
    title: 'খাবার আর ফুড ফিল্মমেকিংয়ের মিলন',
    subtitle: 'প্রতিটি বক্সের পেছনে যত্ন, ওজন এবং আসল উপাদান।',
    alt: 'MOROK Egg Keema Roll wrapped beside custom stamped kraft box and chutney cups',
  },
];

const STUDIO_ZONES: StudioZone[] = [
  {
    id: 'zone-00',
    tabLabel: '00 Dispatch & Packing',
    zoneCode: 'DISPATCH HUB // 00–01',
    titleBn: 'প্যাকিং, ওজন ও ডিসপ্যাচ হাব',
    roleBn:
      'মসলার জার থেকে শুরু করে স্টেইনলেস স্টিল টেবিলে ফাইনাল ক্রাফট বক্স সিলিং—রাইডারের হাতে তুলে দেওয়ার আগে প্রতিটি অর্ডারের ওজন ও সিল এখানেই যাচাই হয়।',
    image: BTS_ASSETS.dispatchHubOverview,
    alt: 'MOROK Dispatch Hub 00 with steel packing table, scale, and kraft boxes',
    alternateImage: BTS_ASSETS.dispatchPackingBench,
    alternateAlt: 'MOROK Mirpur Lab 01 close-up packing bench and spice jars',
    mainLabel: 'Hub Overview',
    alternateLabel: 'Packing Bench',
    togglePromptBn: 'অতিরিক্ত ভিউ: এই জোনের প্যাকিং বেঞ্চ ও স্টোরেজ র‍্যাক',
    facts: [
      {
        labelEn: 'Digital Scale QC',
        detailBn: 'প্রতিটি বক্স ও চাটনি কাপের নিখুঁত গ্রাম-হিসাব যাচাই',
      },
      {
        labelEn: '3-Layer Kraft & Stamp Seal',
        detailBn: 'পোস্টেজ-স্ট্যাম্প সিল ও গরম-নিরাপদ বক্স প্যাকেজিং',
      },
      {
        labelEn: 'Direct Rider Handoff',
        detailBn: 'মিরপুর ৩–৫ কিমি জোনে সরাসরি দরজা থেকে ডিসপ্যাচ',
      },
    ],
  },
  {
    id: 'zone-02',
    tabLabel: '02 Thermal & Bake Lab',
    zoneCode: 'THERMAL LAB // 02',
    titleBn: 'বেকিং, টেম্পারেচার ও কোল্ড স্টোরেজ',
    roleBn:
      '১০০ স্কয়ার ফুটের কম্প্যাক্ট কর্নারে কোল্ড স্টোরেজ, ওভেন র‍্যাক ও বেকিংয়ের পুরো চেইন।',
    image: BTS_ASSETS.thermalLabAngleA,
    alt: 'MOROK 100 sq ft Thermal and Bake Lab Angle A with oven rack left and Walton cold storage right',
    alternateImage: BTS_ASSETS.thermalLabAngleB,
    alternateAlt: 'MOROK Thermal Lab Angle B showing compact bake and chill station layout',
    mainLabel: 'Angle A',
    alternateLabel: 'Angle B',
    togglePromptBn: '১০০ স্কয়ার ফুটের ডুয়াল ভিউ টগল করুন',
    facts: [
      {
        labelEn: 'Dedicated 16A Oven Line',
        detailBn: 'চিজকেক ও বেকড ব্যাচের জন্য আলাদা স্থিতিশীল পাওয়ার লাইন',
      },
      {
        labelEn: '4°C Glass Jar Chilling',
        detailBn: '৪০০ গ্রাম গ্লাস জার দইয়ের জন্য নির্দিষ্ট তাপমাত্রার ফ্রিজিং',
      },
      {
        labelEn: 'Zero Cross-Contamination',
        detailBn: 'কাঁচা উপাদান ও তৈরি ডেজার্টের সম্পূর্ণ আলাদা স্টোরেজ',
      },
    ],
  },
  {
    id: 'zone-03',
    tabLabel: '03 Fire Kitchen',
    zoneCode: 'FIRE KITCHEN // 03',
    titleBn: 'হাই-ফ্লেম কষানো ও ফ্রেশ প্রিপারেশন',
    roleBn:
      'এখানে কোনো প্রি-কুকড গ্রেভি জমিয়ে রাখা হয় না। অর্ডার ব্যাচ অনুযায়ী তাজা মশলা, ঘি এবং আঞ্চলিক চুইঝাল-সাতকড়া দিয়ে সরাসরি আগুনের আঁচে রান্না হয়।',
    image: BTS_ASSETS.fireKitchen,
    alt: 'MOROK Fire Kitchen 03 with granite counter, double burner, and steel prep racks',
    facts: [
      {
        labelEn: '3-Station Cooking Line',
        detailBn: 'প্রিপারেশন, হাই-হিট রান্না ও ফাইনাল টেম্পারিং আলাদা স্টেশনে',
      },
      {
        labelEn: 'Zero Stale Stock Policy',
        detailBn: 'ব্যাচ শেষ হলেই চুলা বন্ধ—পরের দিন নতুন বাজার থেকে শুরু',
      },
      {
        labelEn: 'Cast Iron & Steel Grade',
        detailBn: 'খাঁটি স্বাদ ধরে রাখতে ফুড-গ্রেড স্টিল ও লোহার কড়াই ব্যবহার',
      },
    ],
  },
  {
    id: 'zone-04-05',
    tabLabel: '04–05 Command & Brand Press',
    zoneCode: 'COMMAND & BRAND PRESS // 04–05',
    titleBn: 'DTF প্যাকেজিং প্রেস, অর্ডার ডেস্ক ও ফিল্ম ল্যাব',
    roleBn:
      'এক রুমেই হাতে-বসানো DTF প্যাকেজিং প্রেস, ডাইরেক্ট অর্ডার ডেস্ক ও ফুড ফিল্ম এডিটিং।',
    image: BTS_ASSETS.commandAndBrandPress,
    alt: 'MOROK combined room with Brand Press 05 DTF heat press left and Command & Film Lab 04 desk right',
    facts: [
      {
        labelEn: 'In-House DTF Heat Press 05',
        detailBn: 'ক্রাফট স্লিভ ও কাস্টম প্যাকেজিংয়ের ব্যাজ সরাসরি স্টুডিওতেই প্রিন্ট ও প্রেস',
      },
      {
        labelEn: 'Direct bKash / Nagad Order Desk',
        detailBn: 'অ্যাগ্রিগেটর ছাড়াই সরাসরি WhatsApp ও TrxID ভেরিফিকেশন',
      },
      {
        labelEn: 'Command & Film Editing Suite 04',
        detailBn: 'নিজের কিচেনের আসল ব্যাচের ফুড ফিল্ম ও কালার গ্রেডিং স্টেশন',
      },
    ],
  },
];

const TIMELINE_STEPS: TimelineStep[] = [
  {
    stepNumber: '01',
    code: 'PRE-PAID BOOKING',
    titleBn: 'প্রি-পেইড অর্ডার (bKash / Nagad)',
    detailBn: 'WhatsApp-এ স্লট বুকিং ও অগ্রিম পেমেন্টের মাধ্যমে ব্যাচ নিশ্চিত করা হয়।',
  },
  {
    stepNumber: '02',
    code: 'FRESH SOURCING',
    titleBn: 'টাটকা বাজার ও সোর্সিং',
    detailBn: 'নিশ্চিত অর্ডারের হিসাব অনুযায়ী প্রতিদিন সকালে তাজা মাংস ও সবজি সংগ্রহ।',
  },
  {
    stepNumber: '03',
    code: '3-STATION COOK',
    titleBn: '৩-স্টেশন রান্না (প্রিপারেশন → রান্না → ফিনিশিং)',
    detailBn: 'মাপমতো মশলা তৈরি, ফায়ার কিচেনে কষানো এবং অর্ডার অনুযায়ী ফিনিশিং।',
  },
  {
    stepNumber: '04',
    code: 'FILM & SCALE QC',
    titleBn: 'ফুড ফিল্ম ও QC চেক',
    detailBn: 'ডিজিটাল স্কেলে ওজন যাচাই, তাপমাত্রা পরীক্ষা এবং আসল ব্যাচের ডকুমেন্টেশন।',
  },
  {
    stepNumber: '05',
    code: 'MIRPUR DISPATCH',
    titleBn: 'ক্রাফট বক্সে ডিসপ্যাচ (মিরপুর ৩–৫ কিমি)',
    detailBn: 'পোস্টেজ-স্ট্যাম্প সিলসহ গরম ক্রাফট বক্সে সরাসরি মিরপুরে ডেলিভারি।',
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-roll-front',
    sku: 'HH-R01 // ROLL BOX',
    titleBn: 'এগ-কিমা রোল ও স্ট্যাম্পড ক্রাফট বক্স',
    captionBn: 'ঘিয়ে ভাজা লাচ্ছা পরোটা রোল, ডুয়াল চাটনি কাপ এবং পারফোরেটেড স্ট্যাম্প সিল বক্স।',
    image: BTS_ASSETS.rollBoxFront,
    alt: 'MOROK Egg Keema Roll served beside stamped kraft box and two chutney cups',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'photo-stamp-macro',
    sku: 'PACKAGING // SEAL',
    titleBn: 'মিনিমালিস্ট ক্রাফট বক্স ও পোস্টেজ সিল',
    captionBn: 'লোগো-সাইজড MOROK ব্যাজ, স্পষ্ট টাইপোগ্রাফি এবং HH-R01 হট স্ট্যাম্প ফটো সিল।',
    image: BTS_ASSETS.kraftBoxStampMacro,
    alt: 'Close-up of MOROK kraft box featuring postage stamp photo seal and clean typography',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'photo-roll-flatlay',
    sku: 'HH-R01 // FLATLAY',
    titleBn: 'রোল ব্যাচ ও ডুয়াল চাটনি অ্যাসেম্বলি',
    captionBn: 'বাটার পেপার ও অ্যালুমিনিয়াম ফয়েলে মোড়ানো রোল—আলাদা লেবু ও চাটনি কাপে ডিসপ্যাচ।',
    image: BTS_ASSETS.rollBoxFlatlay,
    alt: 'Overhead flatlay of MOROK Egg Keema Rolls, kraft box, lemon wedges, and chutney cups',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'photo-singara-chaat',
    sku: 'HH-C01 // SINGARA CHAAT',
    titleBn: 'সিঙ্গারা চাট ও গেবল ক্রাফট বক্স',
    captionBn: 'মচমচে সিঙ্গারা, গরম ছোলা-দইয়ের বেস এবং আলাদা দুটি ডিসপোজেবল চাটনি কাপ।',
    image: BTS_ASSETS.singaraChaatBox,
    alt: 'MOROK Singara Chaat bowl with gable kraft carry box and two chutney cups',
    spanClass: 'md:col-span-6',
  },
];

const ROLL_CRAFT_CARDS: RollCraftCard[] = [
  {
    id: 'craft-texture',
    tag: 'TEXTURE STUDY',
    titleBn: 'লেয়ার্ড পরোটা ও চিকেন ক্রাস্ট',
    subtitleBn: 'ঘিয়ে ভাজা ফ্লেকি পরোটার ভেতরে গ্রিল্ড চিকেন, পেঁয়াজ আর মিন্ট লেয়ারের ব্যালেন্স।',
    image: BTS_ASSETS.rollTextureStudy,
    alt: 'Close-up texture study of layered paratha roll and seared chicken crust in parchment cone',
  },
  {
    id: 'craft-cross-section',
    tag: 'CROSS-SECTION',
    titleBn: 'কাট ভিউ ও গ্রিন চাটনি পেয়ারিং',
    subtitleBn: 'প্রতিটি কাটে সমান পুর আর ধনেপাতা-কাঁচামরিচের ফ্রেশ চাটনির জোড়।',
    image: BTS_ASSETS.rollCrossSection,
    alt: 'Cross-section of sliced Dhaka paratha rolls served with green chutney and lemon',
  },
  {
    id: 'craft-sauce-trio',
    tag: 'SAUCE TRIO',
    titleBn: 'রেড চিলি, মিন্ট ডিপ ও গ্রিন চাটনি',
    subtitleBn: 'ফয়েল-সিলড রোল আর হাতে বাঁধা ক্রাফট ব্যান্ডের সাথে তীব্র ঝাল ও টক ডিপ পেয়ারিং।',
    image: BTS_ASSETS.sauceTrioStudy,
    alt: 'MOROK Dhaka Rolls paired with signature dipping sauce bowl and collector box',
  },
  {
    id: 'craft-collector-box',
    tag: 'PACKAGING CONCEPT',
    titleBn: 'রিকশা-আর্ট কালেক্টর বক্স আইডিয়া',
    subtitleBn: 'ঢাকার ঐতিহ্যবাহী রিকশা পেইন্টিং ও ক্রাফট র‍্যাপারের সমন্বয়ে তৈরি স্পেশাল এডিশন বক্স কনসেপ্ট।',
    badgeText: 'Future Concept Edition',
    image: BTS_ASSETS.rickshawCollectorBox,
    alt: 'MOROK Dhaka Rickshaw-Art Collector Box packaging concept with foil-wrapped roll',
  },
];

export const BtsPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryLightboxOpen, setGalleryLightboxOpen] = useState(false);
  const [rollLightboxOpen, setRollLightboxOpen] = useState(false);
  const [pastaLabLightboxOpen, setPastaLabLightboxOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const anyLightboxOpen = galleryLightboxOpen || rollLightboxOpen || pastaLabLightboxOpen;

  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#1E1A18] flex flex-col">
      {/* Minimalist MOROK Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#F4F0E8]/95 backdrop-blur-md border-b border-[#C6AA88]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B54A30]"
          >
            <span className="font-condensed text-2xl font-bold tracking-[0.06em] text-[#1E1A18]">
              MOROK · মোড়ক
            </span>
            <span className="font-condensed text-xs font-semibold tracking-[0.18em] uppercase text-[#0F5A42]">
              HANDS &amp; HEAD FOOD
            </span>
          </a>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 font-condensed text-sm font-semibold tracking-[0.14em] uppercase"
          >
            <a
              href="/"
              className="text-[#1E1A18]/75 hover:text-[#0F5A42] transition-colors whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <a
              href="#pasta-noodles-lab"
              className="text-[#1E1A18]/75 hover:text-[#0F5A42] transition-colors whitespace-nowrap shrink-0"
            >
              Pasta Lab
            </a>
            <a
              href="/#regional-drops"
              className="text-[#1E1A18]/75 hover:text-[#0F5A42] transition-colors whitespace-nowrap shrink-0"
            >
              Regional Drops
            </a>
            <a
              href="/#doi-400g"
              className="text-[#1E1A18]/75 hover:text-[#0F5A42] transition-colors whitespace-nowrap shrink-0"
            >
              Doi 400g
            </a>
            <a
              href="/bts"
              aria-current="page"
              className="text-[#0F5A42] border-b-2 border-[#0F5A42] pb-0.5 whitespace-nowrap shrink-0"
            >
              BTS
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BTS_ASSETS.whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#B54A30] text-[#F4F0E8] font-condensed text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#1E1A18] transition-colors whitespace-nowrap shrink-0"
            >
              Order Batch
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-11 h-11 flex items-center justify-center border border-[#C6AA88] text-[#1E1A18] hover:border-[#B54A30]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#C6AA88] bg-[#F4F0E8] px-5 py-4 flex flex-col gap-3">
            <a
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-condensed text-base font-semibold tracking-[0.14em] uppercase text-[#1E1A18] border-b border-[#C6AA88]/50"
            >
              Menu / Home
            </a>
            <a
              href="#pasta-noodles-lab"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-condensed text-base font-semibold tracking-[0.14em] uppercase text-[#0F5A42] border-b border-[#C6AA88]/50"
            >
              Pasta &amp; Noodles Lab
            </a>
            <a
              href="/#regional-drops"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-condensed text-base font-semibold tracking-[0.14em] uppercase text-[#1E1A18] border-b border-[#C6AA88]/50"
            >
              Regional Drops
            </a>
            <a
              href="/bts"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-condensed text-base font-bold tracking-[0.14em] uppercase text-[#B54A30] border-b border-[#C6AA88]/50"
            >
              BTS // Behind The Scenes
            </a>
            <a
              href={BTS_ASSETS.whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 min-h-[44px] flex items-center justify-center gap-2 bg-[#B54A30] text-[#F4F0E8] font-condensed text-sm font-bold tracking-[0.14em] uppercase"
            >
              WhatsApp-এ অর্ডার করুন
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* 0. Animated Full-Bleed Hero Slider */}
        <HeroSlider slides={HERO_SLIDES} disableKeyboard={anyLightboxOpen} />

        {/* 1. Brand Manifesto (Split Editorial Band) */}
        <BrandManifesto />

        {/* 2. Interactive Studio Tour (with Zone 02 Dual-Angle & Zone 04-05 Brand Press) */}
        <StudioTourSection zones={STUDIO_ZONES} />

        {/* 2B. Pasta & Noodles Lab — Packaging & Branding System */}
        <PastaNoodlesLabSection onLightboxChange={setPastaLabLightboxOpen} />

        {/* 3. From Order to Box (5-Step Horizontal Animated Timeline) */}
        <OrderToBoxTimeline steps={TIMELINE_STEPS} />

        {/* 4. Packaging & Real Batch Gallery + Lightbox */}
        <PackagingGallerySection
          photos={GALLERY_PHOTOS}
          onLightboxChange={setGalleryLightboxOpen}
        />

        {/* 5. Roll Craft & Packaging Lab (Swipeable Carousel + Lightbox) */}
        <RollCraftSection
          cards={ROLL_CRAFT_CARDS}
          onLightboxChange={setRollLightboxOpen}
        />

        {/* Honesty & Transparency Guardrail Note under Galleries */}
        <div className="bg-[#F4F0E8] py-6 px-5 sm:px-8">
          <p className="max-w-6xl mx-auto text-center font-bengali text-xs sm:text-sm text-[#1E1A18]/75 leading-relaxed">
            স্টুডিও রিনোভেশন রেন্ডার ও প্যাকেজিং কনসেপ্ট ছবিগুলো পরিকল্পনার অংশ; লাইভ অর্ডারের খাবার সবসময় রিয়েল ব্যাচের ছবিতেই দেখানো হয়।
          </p>
        </div>

        {/* 6. Closing CTA Band */}
        <section
          aria-labelledby="closing-cta-heading"
          className="bg-[#F4F0E8] text-[#1E1A18] border-t-2 border-[#B54A30] py-16 sm:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
          >
            <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30]">
              NEXT MIRPUR BATCH // DIRECT PRE-ORDER
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-3 font-bengali text-3xl sm:text-5xl font-bold text-[#1E1A18] [text-wrap:balance]"
            >
              পরের ব্যাচের জন্য তৈরি?
            </h2>
            <p className="mt-4 font-bengali text-base sm:text-lg text-[#1E1A18]/75 max-w-xl mx-auto">
              মিরপুরের ভেতর দুপুর ও সন্ধ্যার সীমিত স্লটে তাজা রান্না। কোনো বাড়তি অ্যাপ কমিশন ছাড়াই সরাসরি অর্ডার করুন।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <a
                href="/"
                className="min-h-[48px] px-7 py-3.5 inline-flex items-center justify-center gap-2.5 bg-[#B54A30] text-[#F4F0E8] font-bengali text-base font-semibold hover:bg-[#9D3E27] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54A30]"
              >
                <span>মেনু দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={BTS_ASSETS.whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3.5 inline-flex items-center justify-center gap-2.5 border border-[#1E1A18] text-[#1E1A18] font-bengali text-base font-semibold hover:bg-[#1E1A18] hover:text-[#F4F0E8] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1A18]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp-এ অর্ডার করুন</span>
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#C6AA88] bg-[#F4F0E8] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="font-condensed text-lg font-bold tracking-[0.08em] text-[#1E1A18]">
              MOROK · মোড়ক
            </span>
            <span className="text-[#C6AA88]" aria-hidden="true">
              /
            </span>
            <span className="font-bengali text-sm text-[#1E1A18]/75">
              Hands &amp; Head Food · মিরপুর, ঢাকা
            </span>
          </div>
          <div className="flex items-center gap-6 font-condensed text-xs tracking-[0.14em] uppercase text-[#1E1A18]/70">
            <a href="/" className="hover:text-[#B54A30] transition-colors">
              Home
            </a>
            <a href="/#menu" className="hover:text-[#B54A30] transition-colors">
              Menu
            </a>
            <a href="/bts" className="text-[#B54A30]">
              BTS
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BtsPage;
