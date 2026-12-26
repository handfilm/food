import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const BrandManifesto: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative bg-[#F4F0E8] text-[#1E1A18] border-b border-[#B54A30]/35"
    >
      {/* Continuous horizontal terracotta accent line */}
      <div className="h-[2px] w-full bg-[#B54A30]" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Giant Minimalist Badge with Word-Width Terracotta Underline */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-condensed text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#B54A30] mb-3">
              MIRPUR CLOUD KITCHEN · MANIFESTO
            </p>
            <div className="inline-block">
              <h2
                id="manifesto-heading"
                className="font-condensed text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1E1A18] leading-none"
              >
                MOROK // BTS
              </h2>
              <div className="mt-3 h-[4px] w-full bg-[#B54A30]" aria-hidden="true" />
            </div>

            <p className="mt-6 font-condensed text-sm tracking-[0.14em] uppercase text-[#1E1A18]/65">
              FOOD.HANDSANDHEAD.COM · MIRPUR, DHAKA
            </p>
          </motion.div>

          {/* Right: Concise Bengali Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="font-bengali text-xl sm:text-2xl font-semibold text-[#1E1A18] leading-snug">
              আমরা কোনো লুকানো কমার্শিয়াল কারখানায় খাবার বানাই না। মিরপুরের একটি সাজানো-গোছানো ফ্ল্যাটই আমাদের চার জোনের স্টুডিও কিচেন।
            </p>

            <p className="font-bengali text-base sm:text-lg text-[#1E1A18]/80 leading-relaxed">
              ফুড ডেলিভারি অ্যাপগুলোর বাড়তি কমিশন এড়িয়ে সরাসরি কাস্টমারের কাছে পৌঁছানোর জন্যই <span className="font-condensed font-bold tracking-wide text-[#1E1A18]">MOROK</span>-এর জন্ম। আমাদের প্রতিটি ব্যাচ চলে ১০০% প্রি-পেইড অ্যাডভান্স মডেলের ওপর—মানে অর্ডার কনফার্ম হওয়ার পরই ঠিক মাপমতো বাজার ও তাজা রান্না শুরু হয়। আগের দিনের বাসি খাবার বা ফ্রিজের স্টক গরম করে দেওয়ার কোনো সুযোগ এখানে নেই।
            </p>

            <p className="font-bengali text-base sm:text-lg text-[#1E1A18]/80 leading-relaxed">
              মিরপুরের ৩ থেকে ৫ কিলোমিটার রেডিয়াসের ভেতরে নিজেদের রাইডার দিয়ে দ্রুত গরম ডেলিভারি নিশ্চিত করা হয়, যাতে ঘিয়ে ভাজা পরোটা বা গরম খিচুড়ির আসল স্বাদ আর ঘ্রাণ বক্স খোলার মুহূর্ত পর্যন্ত অটুট থাকে।
            </p>

            {/* 3 Unboxed Architectural Metrics */}
            <div className="pt-6 mt-6 border-t border-[#C6AA88] grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#B54A30] tabular-nums">
                  0%
                </div>
                <div className="mt-1 font-bengali text-xs sm:text-sm text-[#1E1A18]/75">
                  অ্যাগ্রিগেটর কমিশন
                </div>
              </div>
              <div className="border-l border-[#C6AA88]/70 pl-4 sm:pl-6">
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#1E1A18] tabular-nums">
                  100%
                </div>
                <div className="mt-1 font-bengali text-xs sm:text-sm text-[#1E1A18]/75">
                  প্রি-পেইড তাজা ব্যাচ
                </div>
              </div>
              <div className="border-l border-[#C6AA88]/70 pl-4 sm:pl-6">
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#1E1A18] tabular-nums">
                  3–5 KM
                </div>
                <div className="mt-1 font-bengali text-xs sm:text-sm text-[#1E1A18]/75">
                  মিরপুর ডেলিভারি জোন
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
