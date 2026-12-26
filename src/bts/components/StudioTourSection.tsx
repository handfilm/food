import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ResilientImage } from './ResilientImage';

export interface StudioZone {
  id: string;
  tabLabel: string;
  zoneCode: string;
  titleBn: string;
  roleBn: string;
  image: string;
  alt: string;
  alternateImage?: string;
  alternateAlt?: string;
  mainLabel?: string;
  alternateLabel?: string;
  togglePromptBn?: string;
  facts: {
    labelEn: string;
    detailBn: string;
  }[];
}

interface StudioTourSectionProps {
  zones: StudioZone[];
}

export const StudioTourSection: React.FC<StudioTourSectionProps> = ({ zones }) => {
  const [activeId, setActiveId] = useState(zones[0]?.id ?? 'zone-00');
  const [showAltView, setShowAltView] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeZone = zones.find((z) => z.id === activeId) ?? zones[0];
  const currentImage =
    showAltView && activeZone.alternateImage ? activeZone.alternateImage : activeZone.image;
  const currentAlt =
    showAltView && activeZone.alternateAlt ? activeZone.alternateAlt : activeZone.alt;

  const handleSelectZone = (id: string) => {
    setActiveId(id);
    setShowAltView(false);
  };

  return (
    <section
      id="studio-tour"
      aria-labelledby="studio-tour-heading"
      className="bg-[#F4F0E8] text-[#1E1A18] py-16 sm:py-24 border-b border-[#C6AA88]/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Continuous Terracotta Rule */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#B54A30]">
            <div>
              <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30]">
                STUDIO FLOORPLAN // 00–05 ZONES
              </p>
              <h2
                id="studio-tour-heading"
                className="mt-2 font-bengali text-2xl sm:text-4xl font-bold text-[#1E1A18] [text-wrap:balance]"
              >
                চারটি জোন, একটি স্বচ্ছ ওয়ার্কফ্লো
              </h2>
            </div>
            <p className="font-bengali text-sm sm:text-base text-[#1E1A18]/75 max-w-md">
              প্রতিটি জোন আলাদা কাজের জন্য নির্ধারিত—যাতে রান্না, থার্মাল কন্ট্রোল ও ডিরেক্ট ডিসপ্যাচের মাঝে কোনো ক্রস-কন্টামিনেশন না হয়।
            </p>
          </div>
        </motion.div>

        {/* Interactive Zone Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Studio Zones"
          className="flex flex-wrap gap-2 sm:gap-3 mb-8"
        >
          {zones.map((zone) => {
            const isSelected = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectZone(zone.id)}
                className={`min-h-[44px] px-4 py-2.5 font-condensed text-sm sm:text-base font-semibold tracking-[0.08em] uppercase border transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54A30] ${
                  isSelected
                    ? 'bg-[#1E1A18] text-[#F4F0E8] border-[#1E1A18]'
                    : 'bg-transparent text-[#1E1A18] border-[#C6AA88] hover:border-[#B54A30] hover:text-[#B54A30]'
                }`}
              >
                {zone.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Zone Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Zone Visual Stage Card */}
          <div className="lg:col-span-7 flex flex-col border border-[#C6AA88] bg-[#F4F0E8]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE5D8]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeZone.id}-${showAltView ? 'alt' : 'main'}`}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.15 : 0.38,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={currentImage}
                    alt={currentAlt}
                    loading="lazy"
                    fallbackTag={activeZone.zoneCode}
                    fallbackTitle={activeZone.titleBn}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle Corner Badge: Studio Blueprint Concept */}
              <div className="pointer-events-none absolute bottom-3 left-3 bg-[#F4F0E8]/94 backdrop-blur-sm border border-[#C6AA88] px-2.5 py-1">
                <span className="font-condensed text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1E1A18]/85">
                  Studio Blueprint Concept
                </span>
              </div>

              {/* Zone Number Stamp */}
              <div className="pointer-events-none absolute top-3 right-3 bg-[#B54A30] text-[#F4F0E8] px-2.5 py-1">
                <span className="font-condensed text-xs font-bold tracking-[0.14em] uppercase">
                  {activeZone.zoneCode}
                </span>
              </div>
            </div>

            {/* Dual-Angle Toggle Inside Card (Zone 00 & Zone 02) */}
            {activeZone.alternateImage && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C6AA88] px-4 py-3 bg-[#F4F0E8]">
                <span className="font-bengali text-xs sm:text-sm text-[#1E1A18]/75">
                  {activeZone.togglePromptBn ?? 'এই জোনের বিকল্প অ্যাঙ্গেল দেখুন'}
                </span>
                <div
                  className="inline-flex items-center border border-[#C6AA88] p-0.5 bg-[#EBE5D8]/60 shrink-0"
                  role="group"
                  aria-label="Camera angle switcher"
                >
                  <button
                    type="button"
                    aria-pressed={!showAltView}
                    onClick={() => setShowAltView(false)}
                    className={`min-h-[36px] px-3 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                      !showAltView
                        ? 'bg-[#B54A30] text-[#F4F0E8]'
                        : 'text-[#1E1A18] hover:text-[#B54A30]'
                    }`}
                  >
                    {activeZone.mainLabel ?? 'Angle A'}
                  </button>
                  <button
                    type="button"
                    aria-pressed={showAltView}
                    onClick={() => setShowAltView(true)}
                    className={`min-h-[36px] px-3 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                      showAltView
                        ? 'bg-[#B54A30] text-[#F4F0E8]'
                        : 'text-[#1E1A18] hover:text-[#B54A30]'
                    }`}
                  >
                    {activeZone.alternateLabel ?? 'Angle B'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Zone Details + 3 Compact Key Facts */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#C6AA88] p-6 sm:p-8 bg-[#F4F0E8]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                transition={{ duration: shouldReduceMotion ? 0.12 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-condensed text-xs font-bold tracking-[0.18em] uppercase text-[#B54A30]">
                    {activeZone.zoneCode}
                  </span>
                  <span className="h-[1px] flex-1 bg-[#C6AA88]" aria-hidden="true" />
                </div>

                <h3 className="font-bengali text-2xl sm:text-3xl font-bold text-[#1E1A18] leading-snug">
                  {activeZone.titleBn}
                </h3>

                <p className="mt-4 font-bengali text-base text-[#1E1A18]/80 leading-relaxed">
                  {activeZone.roleBn}
                </p>

                {/* 3 Compact Key Facts */}
                <div className="mt-7 pt-6 border-t border-[#C6AA88] space-y-3">
                  <p className="font-condensed text-xs font-semibold tracking-[0.18em] uppercase text-[#1E1A18]/60">
                    ZONE SPECIFICATIONS // 03 KEY FACTS
                  </p>
                  <ul className="space-y-3">
                    {activeZone.facts.map((fact) => (
                      <li
                        key={fact.labelEn}
                        className="border border-[#C6AA88]/75 px-4 py-3 flex flex-col gap-0.5"
                      >
                        <span className="font-condensed text-sm font-bold tracking-[0.08em] uppercase text-[#B54A30]">
                          {fact.labelEn}
                        </span>
                        <span className="font-bengali text-sm text-[#1E1A18]/85">
                          {fact.detailBn}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
