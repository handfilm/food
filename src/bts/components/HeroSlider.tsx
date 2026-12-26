import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface HeroSlideItem {
  id: string;
  image: string;
  tag: string;
  title: string;
  subtitle: string;
  alt: string;
}

interface HeroSliderProps {
  slides: HeroSlideItem[];
  disableKeyboard?: boolean;
}

const SLIDE_INTERVAL_MS = 5500;

export const HeroSlider: React.FC<HeroSliderProps> = ({
  slides,
  disableKeyboard = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const total = slides.length;

  const goTo = useCallback(
    (index: number) => {
      const normalized = ((index % total) + total) % total;
      setActiveIndex(normalized);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  // Auto-advance every 5.5s unless paused
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setProgressKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  // Keyboard arrow navigation
  useEffect(() => {
    if (disableKeyboard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disableKeyboard, goNext, goPrev]);

  // Mobile swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="MOROK Behind The Scenes Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[75vh] min-h-[500px] lg:h-screen overflow-hidden bg-[#1E1A18] select-none"
    >
      {/* Crossfade + Ken Burns Stage */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 1 }}
            animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.06 }}
            transition={{
              duration: shouldReduceMotion ? 0 : SLIDE_INTERVAL_MS / 1000,
              ease: 'linear',
            }}
            className="w-full h-full will-change-transform"
          >
            <ResilientImage
              src={currentSlide.image}
              alt={currentSlide.alt}
              loading="eager"
              fallbackTag={currentSlide.tag}
              fallbackTitle={currentSlide.title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Measured Contrast Scrim for Readable Copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1A18]/88 via-[#1E1A18]/38 to-[#1E1A18]/25"
      />

      {/* Content Overlay */}
      <div className="relative z-10 h-full max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-8 sm:pb-12 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Slide Copy */}
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-3 mb-3 sm:mb-4">
                  <span className="inline-block bg-[#B54A30] text-[#F4F0E8] font-condensed font-bold uppercase tracking-[0.16em] text-xs sm:text-sm px-2.5 py-1">
                    {currentSlide.tag}
                  </span>
                  <span className="font-condensed text-xs sm:text-sm tracking-[0.18em] text-[#F4F0E8]/75 uppercase tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>

                <h1 className="font-bengali text-[clamp(1.75rem,4.2vw,3.4rem)] font-bold leading-[1.18] text-[#F4F0E8] [text-wrap:balance]">
                  {currentSlide.title}
                </h1>

                <p className="mt-3 sm:mt-4 font-bengali text-sm sm:text-lg text-[#F4F0E8]/90 leading-relaxed max-w-xl">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-11 h-11 flex items-center justify-center border border-[#F4F0E8]/35 bg-[#1E1A18]/45 text-[#F4F0E8] hover:bg-[#B54A30] hover:border-[#B54A30] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F0E8]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-11 h-11 flex items-center justify-center border border-[#F4F0E8]/35 bg-[#1E1A18]/45 text-[#F4F0E8] hover:bg-[#B54A30] hover:border-[#B54A30] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F0E8]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Terracotta Progress-Bar Indicators */}
        <div
          className="mt-6 sm:mt-8 grid grid-cols-4 gap-2 sm:gap-3"
          role="tablist"
          aria-label="Hero slide indicators"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${slide.tag}`}
                onClick={() => goTo(idx)}
                className="group py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F0E8]"
              >
                <div className="relative h-[3px] w-full bg-[#F4F0E8]/25 overflow-hidden">
                  {isActive && (
                    <motion.div
                      key={`bar-${progressKey}-${isPaused ? 'paused' : 'run'}`}
                      initial={{ scaleX: isPaused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPaused || shouldReduceMotion ? 0 : SLIDE_INTERVAL_MS / 1000,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute inset-0 bg-[#B54A30]"
                    />
                  )}
                  {!isActive && idx < activeIndex && (
                    <div className="absolute inset-0 bg-[#F4F0E8]/55" />
                  )}
                </div>
                <span
                  className={`mt-1.5 hidden sm:block font-condensed text-[11px] tracking-[0.14em] uppercase truncate transition-colors ${
                    isActive ? 'text-[#F4F0E8] font-semibold' : 'text-[#F4F0E8]/55 group-hover:text-[#F4F0E8]/85'
                  }`}
                >
                  {slide.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
