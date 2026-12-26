import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface RollCraftCard {
  id: string;
  tag: string;
  titleBn: string;
  subtitleBn: string;
  badgeText?: string;
  image: string;
  alt: string;
}

interface RollCraftSectionProps {
  cards: RollCraftCard[];
  onLightboxChange?: (isOpen: boolean) => void;
}

export const RollCraftSection: React.FC<RollCraftSectionProps> = ({
  cards,
  onLightboxChange,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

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
    setSelectedIndex((selectedIndex + 1) % cards.length);
    setIsZoomed(false);
  }, [selectedIndex, cards.length]);

  const showPrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + cards.length) % cards.length);
    setIsZoomed(false);
  }, [selectedIndex, cards.length]);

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

  const activeCard = selectedIndex !== null ? cards[selectedIndex] : null;

  return (
    <section
      id="roll-craft-lab"
      aria-labelledby="roll-craft-heading"
      className="bg-[#F4F0E8] text-[#1E1A18] py-16 sm:py-24 border-b border-[#C6AA88]/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 pb-5 border-b border-[#B54A30] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30]">
              ROLL CRAFT &amp; PACKAGING LAB
            </p>
            <h2
              id="roll-craft-heading"
              className="mt-2 font-bengali text-2xl sm:text-4xl font-bold text-[#1E1A18] [text-wrap:balance]"
            >
              রোলের কারিগরি ও প্যাকেজিং ভাবনা
            </h2>
            <p className="mt-2 font-bengali text-sm sm:text-base text-[#1E1A18]/75 max-w-xl">
              ফ্লেভার ব্যালেন্স, সস পেয়ারিং এবং ঢাকার গল্পে গড়া বক্স ডিজাইন।
            </p>
          </div>

          {/* Mobile / Tablet Carousel Scroll Controls */}
          <div className="flex items-center gap-2 lg:hidden shrink-0 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollRail('prev')}
              aria-label="Scroll Roll Craft cards left"
              className="w-11 h-11 flex items-center justify-center border border-[#C6AA88] text-[#1E1A18] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('next')}
              aria-label="Scroll Roll Craft cards right"
              className="w-11 h-11 flex items-center justify-center border border-[#C6AA88] text-[#1E1A18] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Touch-Swipeable Horizontal Carousel (Mobile/Tablet) + 4-Column Grid (Desktop) */}
        <div
          ref={scrollRef}
          className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-pl-5 pb-3 lg:pb-0 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card, index) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => openLightbox(index)}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Open ${card.titleBn} in lightbox`}
              className="group snap-start shrink-0 w-[80vw] sm:w-[47%] lg:w-auto text-left border border-[#C6AA88] bg-[#F4F0E8] overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#B54A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54A30]"
            >
              {/* Image Container with Crisp Hover Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBE5D8]">
                <ResilientImage
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  fallbackTag={card.tag}
                  fallbackTitle={card.titleBn}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Top-Left Tag */}
                <div className="absolute top-3 left-3 bg-[#1E1A18]/88 text-[#F4F0E8] px-2.5 py-1">
                  <span className="font-condensed text-[11px] font-bold tracking-[0.14em] uppercase">
                    {card.tag}
                  </span>
                </div>

                {/* Zoom Icon Affordance */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 flex items-center justify-center bg-[#F4F0E8]/92 text-[#1E1A18] border border-[#C6AA88] group-hover:bg-[#B54A30] group-hover:text-[#F4F0E8] group-hover:border-[#B54A30] transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 border-t border-[#C6AA88]/70 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-bengali text-lg font-bold text-[#1E1A18] leading-snug group-hover:text-[#B54A30] transition-colors">
                    {card.titleBn}
                  </h3>
                  <p className="mt-1.5 font-bengali text-sm text-[#1E1A18]/75 leading-relaxed">
                    {card.subtitleBn}
                  </p>
                </div>

                {card.badgeText && (
                  <div className="pt-2 border-t border-[#C6AA88]/50">
                    <span className="font-condensed text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B54A30]">
                      {card.badgeText}
                    </span>
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox Modal */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            key="roll-craft-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.titleBn}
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
              {/* Header */}
              <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#C6AA88]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="bg-[#B54A30] text-[#F4F0E8] font-condensed text-xs font-bold tracking-[0.14em] uppercase px-2 py-0.5 shrink-0">
                    {activeCard.tag}
                  </span>
                  <span className="font-bengali text-sm sm:text-base font-bold truncate">
                    {activeCard.titleBn}
                  </span>
                  {activeCard.badgeText && (
                    <span className="hidden sm:inline font-condensed text-xs font-semibold tracking-[0.12em] uppercase text-[#B54A30] shrink-0">
                      · {activeCard.badgeText}
                    </span>
                  )}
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

              {/* Image Viewport */}
              <div className="relative bg-[#1E1A18] overflow-auto max-h-[68vh] flex items-center justify-center">
                <motion.div
                  animate={{ scale: isZoomed ? 1.65 : 1 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIsZoomed((z) => !z)}
                  className={`w-full origin-center ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                >
                  <ResilientImage
                    src={activeCard.image}
                    alt={activeCard.alt}
                    loading="eager"
                    fallbackTag={activeCard.tag}
                    fallbackTitle={activeCard.titleBn}
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                </motion.div>
              </div>

              {/* Footer */}
              <div className="px-4 sm:px-6 py-4 border-t border-[#C6AA88] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-bengali text-sm text-[#1E1A18]/80">
                  {activeCard.subtitleBn}
                </p>
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous Roll Craft card"
                    className="min-h-[44px] px-3 flex items-center gap-1 border border-[#C6AA88] font-condensed text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B54A30] hover:text-[#B54A30] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </button>
                  <span className="font-condensed text-xs tracking-[0.14em] text-[#1E1A18]/65 px-2 tabular-nums">
                    {(selectedIndex ?? 0) + 1} / {cards.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next Roll Craft card"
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
