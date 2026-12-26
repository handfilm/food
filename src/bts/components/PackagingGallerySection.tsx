import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface GalleryPhoto {
  id: string;
  sku: string;
  titleBn: string;
  captionBn: string;
  image: string;
  alt: string;
  spanClass?: string;
}

interface PackagingGallerySectionProps {
  photos: GalleryPhoto[];
  onLightboxChange?: (isOpen: boolean) => void;
}

const PACKAGING_PILLARS = [
  {
    code: '01 · BADGE',
    titleBn: 'লোগো-সাইজড MOROK ব্যাজ',
    detailBn: 'অতিরিক্ত প্রিন্ট বা রঙের কোলাহল নয়—ছোট, পরিমিত ম্যাট চারকোল ব্যাজে শুধু আসল পরিচয়।',
  },
  {
    code: '02 · TYPOGRAPHY',
    titleBn: 'স্বচ্ছ ও স্পষ্ট টাইপোগ্রাফি',
    detailBn: 'বক্সের গায়েই পদের নাম, ওজন, রান্নার ধরন আর ব্যাচ কোড—কোনো অস্পষ্টতা ছাড়া।',
  },
  {
    code: '03 · STAMP SEAL',
    titleBn: 'পারফোরেটেড পোস্টেজ-স্ট্যাম্প ফটো সিল',
    detailBn: 'ভেতরের খাবারের আসল ছবিসহ পোস্টেজ স্ট্যাম্প স্টাইলের টেম্পার-প্রুফ সিল, যা বক্সের সুরক্ষা নিশ্চিত করে।',
  },
  {
    code: '04 · CHUTNEY DUO',
    titleBn: 'ডুয়াল ডিসপোজেবল চাটনি কাপ',
    detailBn: 'প্রতিটি রোল ও চাট বক্সের সাথে আলাদা দুটি সিল করা চাটনি কাপ—যাতে ক্রিস্পি ভাব নষ্ট না হয়।',
  },
];

export const PackagingGallerySection: React.FC<PackagingGallerySectionProps> = ({
  photos,
  onLightboxChange,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setIsZoomed(false);
    onLightboxChange?.(true);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setIsZoomed(false);
    onLightboxChange?.(false);
  }, [onLightboxChange]);

  const showNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % photos.length);
    setIsZoomed(false);
  }, [selectedIndex, photos.length]);

  const showPrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
    setIsZoomed(false);
  }, [selectedIndex, photos.length]);

  // Body scroll lock & keyboard nav when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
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
  }, [selectedIndex, closeLightbox, showNext, showPrev]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="packaging-gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F4F0E8] text-[#1E1A18] py-16 sm:py-24 border-b border-[#C6AA88]/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 pb-5 border-b border-[#B54A30] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30]">
              PACKAGING &amp; REAL BATCH // GALLERY
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-bengali text-2xl sm:text-4xl font-bold text-[#1E1A18] [text-wrap:balance]"
            >
              ক্রাফট বক্সের দর্শন ও আসল ব্যাচ গ্যালারি
            </h2>
          </div>
          <p className="font-bengali text-sm sm:text-base text-[#1E1A18]/75 max-w-md">
            ছবিতে ক্লিক করে বড় করে দেখুন। আমাদের প্রতিটি বক্স তৈরি হয়েছে বাড়তি প্লাস্টিক ছাড়াই খাবার গরম ও অক্ষত রাখার জন্য।
          </p>
        </motion.div>

        {/* Minimalist Kraft Box Philosophy Strip */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#C6AA88] mb-10 divide-y sm:divide-y-0 sm:divide-x divide-[#C6AA88]"
        >
          {PACKAGING_PILLARS.map((pillar) => (
            <div key={pillar.code} className="p-5 bg-[#F4F0E8]">
              <span className="font-condensed text-xs font-bold tracking-[0.16em] uppercase text-[#B54A30]">
                {pillar.code}
              </span>
              <h3 className="mt-1.5 font-bengali text-base font-bold text-[#1E1A18]">
                {pillar.titleBn}
              </h3>
              <p className="mt-1.5 font-bengali text-sm text-[#1E1A18]/75 leading-relaxed">
                {pillar.detailBn}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Interactive Masonry / Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(index)}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Open ${photo.titleBn} in lightbox`}
              className={`group text-left border border-[#C6AA88] bg-[#F4F0E8] overflow-hidden transition-colors duration-200 hover:border-[#B54A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54A30] ${
                photo.spanClass ?? 'md:col-span-6'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE5D8]">
                <ResilientImage
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  fallbackTag={photo.sku}
                  fallbackTitle={photo.titleBn}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 bg-[#1E1A18]/85 text-[#F4F0E8] px-2.5 py-1">
                  <span className="font-condensed text-xs font-semibold tracking-[0.14em] uppercase">
                    {photo.sku}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-10 h-10 flex items-center justify-center bg-[#F4F0E8]/90 text-[#1E1A18] border border-[#C6AA88] opacity-90 group-hover:bg-[#B54A30] group-hover:text-[#F4F0E8] group-hover:border-[#B54A30] transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <div className="p-4 sm:p-5 border-t border-[#C6AA88]/70">
                <h3 className="font-bengali text-lg font-bold text-[#1E1A18] group-hover:text-[#B54A30] transition-colors">
                  {photo.titleBn}
                </h3>
                <p className="mt-1 font-bengali text-sm text-[#1E1A18]/75">
                  {photo.captionBn}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.titleBn}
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
              className="w-full max-w-4xl bg-[#F4F0E8] text-[#1E1A18] border border-[#C6AA88] overflow-hidden flex flex-col"
            >
              {/* Lightbox Top Bar */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#C6AA88]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="bg-[#B54A30] text-[#F4F0E8] font-condensed text-xs font-bold tracking-[0.14em] uppercase px-2 py-0.5 shrink-0">
                    {activePhoto.sku}
                  </span>
                  <span className="font-bengali text-sm sm:text-base font-bold truncate">
                    {activePhoto.titleBn}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsZoomed((z) => !z)}
                    aria-label={isZoomed ? 'Zoom out image' : 'Zoom in image'}
                    className="w-11 h-11 flex items-center justify-center border border-[#C6AA88] text-[#1E1A18] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
                  >
                    {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="w-11 h-11 flex items-center justify-center border border-[#1E1A18] bg-[#1E1A18] text-[#F4F0E8] hover:bg-[#B54A30] hover:border-[#B54A30] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Viewport */}
              <div className="relative bg-[#1E1A18] overflow-auto max-h-[68vh] flex items-center justify-center">
                <motion.div
                  animate={{ scale: isZoomed ? 1.65 : 1 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIsZoomed((z) => !z)}
                  className={`w-full origin-center ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                >
                  <ResilientImage
                    src={activePhoto.image}
                    alt={activePhoto.alt}
                    loading="eager"
                    fallbackTag={activePhoto.sku}
                    fallbackTitle={activePhoto.titleBn}
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                </motion.div>
              </div>

              {/* Lightbox Bottom Caption & Nav */}
              <div className="px-4 sm:px-6 py-4 border-t border-[#C6AA88] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-bengali text-sm text-[#1E1A18]/80">
                  {activePhoto.captionBn}
                </p>
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery image"
                    className="min-h-[44px] px-3 flex items-center gap-1 border border-[#C6AA88] font-condensed text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </button>
                  <span className="font-condensed text-xs tracking-[0.14em] text-[#1E1A18]/65 px-2 tabular-nums">
                    {(selectedIndex ?? 0) + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery image"
                    className="min-h-[44px] px-3 flex items-center gap-1 border border-[#C6AA88] font-condensed text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
