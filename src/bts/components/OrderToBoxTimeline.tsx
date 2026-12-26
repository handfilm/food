import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface TimelineStep {
  stepNumber: string;
  code: string;
  titleBn: string;
  detailBn: string;
}

interface OrderToBoxTimelineProps {
  steps: TimelineStep[];
}

export const OrderToBoxTimeline: React.FC<OrderToBoxTimelineProps> = ({ steps }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="order-to-box"
      aria-labelledby="timeline-heading"
      className="bg-[#F4F0E8] text-[#1E1A18] py-16 sm:py-24 border-b border-[#C6AA88]/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 pb-5 border-b border-[#B54A30] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30]">
              BATCH WORKFLOW // FROM ORDER TO BOX
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 font-bengali text-2xl sm:text-4xl font-bold text-[#1E1A18] [text-wrap:balance]"
            >
              অর্ডার থেকে ক্রাফট বক্স পর্যন্ত ৫টি ধাপ
            </h2>
          </div>
          <p className="font-bengali text-sm sm:text-base text-[#1E1A18]/75 max-w-md">
            প্রতিটি ব্যাচ চলে ঘড়ির কাঁটা ও ডিজিটাল স্কেলের মাপ অনুযায়ী—আগে অর্ডার, তারপর তাজা রান্না।
          </p>
        </motion.div>

        {/* Horizontal 5-Step Animated Timeline (Desktop) / Connected Vertical Stack (Mobile) */}
        <div className="relative">
          {/* Desktop Continuous Horizontal Terracotta Connector */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="hidden lg:block absolute top-[22px] left-0 right-0 h-[1px] bg-[#B54A30]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 relative">
            {steps.map((step, index) => (
              <motion.article
                key={step.stepNumber}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col"
              >
                {/* Step Node */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative z-10 w-11 h-11 flex items-center justify-center bg-[#F4F0E8] border border-[#B54A30] text-[#B54A30] font-condensed text-base font-bold tracking-[0.1em] tabular-nums shrink-0">
                    {step.stepNumber}
                  </div>
                  <span className="font-condensed text-xs font-semibold tracking-[0.16em] uppercase text-[#1E1A18]/60 lg:hidden">
                    {step.code}
                  </span>
                </div>

                {/* Step Content Card (Clean 1px Kraft border) */}
                <div className="flex-1 border border-[#C6AA88] p-5 bg-[#F4F0E8]">
                  <span className="hidden lg:block font-condensed text-xs font-semibold tracking-[0.16em] uppercase text-[#B54A30] mb-2">
                    {step.code}
                  </span>
                  <h3 className="font-bengali text-lg font-bold text-[#1E1A18] leading-snug">
                    {step.titleBn}
                  </h3>
                  <p className="mt-2 font-bengali text-sm text-[#1E1A18]/75 leading-relaxed">
                    {step.detailBn}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
