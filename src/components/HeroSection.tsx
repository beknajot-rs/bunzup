import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ShoppingBag } from 'lucide-react';
import { Lang, UI_COPY } from '../data/siteData';
import heroHotdogImg from '../assets/images/hero_bunz_hotdog_1796797614169.jpg';

interface HeroSectionProps {
  lang: Lang;
  onOpenOrder: () => void;
}

export function HeroSection({ lang, onOpenOrder }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;

  return (
    <section id="top" className="relative overflow-hidden bg-[#FFF8E7] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E63946]">
              {t.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.98] tracking-tight uppercase text-[#1D1D1D] text-balance">
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#1D1D1D]/80 max-w-xl leading-relaxed font-medium">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFC72C] hover:bg-[#f4ba18] text-[#1D1D1D] font-extrabold text-base rounded-2xl sticker-btn whitespace-nowrap shrink-0"
              >
                <span>{t.ctaMenu}</span>
                <ArrowDownRight className="w-5 h-5" />
              </a>

              <button
                type="button"
                onClick={onOpenOrder}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] font-extrabold text-base rounded-2xl sticker-btn whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{t.ctaOrder}</span>
              </button>
            </div>

            {/* Clean Unboxed Key Facts */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-[#1D1D1D]/75">
              <span className="tabular-nums">{t.highlightPrice}</span>
              <span aria-hidden="true">·</span>
              <span>{t.highlightPrep}</span>
              <span aria-hidden="true">·</span>
              <span>100% Halol</span>
            </div>
          </motion.div>

          {/* Right Media Column with Floating Ketchup & Mustard Drops */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 relative"
          >
            {/* Background Mustard Accent Frame */}
            <div className="relative rounded-3xl bg-[#FFC72C] p-3 sm:p-4 sticker-card">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[#1D1D1D] bg-[#1D1D1D]">
                <img
                  src={heroHotdogImg}
                  alt={t.heroImageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Animated Floating Mustard Drop (Top-Right) */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-5 -right-3 sm:-right-5 w-14 h-16 sm:w-16 sm:h-20 drop-shadow-[3px_3px_0px_#1D1D1D]"
              >
                <svg viewBox="0 0 64 76" fill="none" className="w-full h-full">
                  <path
                    d="M32 4C32 4 58 32 58 49C58 63.3594 46.3594 72 32 72C17.6406 72 6 63.3594 6 49C6 32 32 4 32 4Z"
                    fill="#FFC72C"
                    stroke="#1D1D1D"
                    strokeWidth="4"
                  />
                  <path
                    d="M22 46C22 52 25 58 31 60"
                    stroke="#FFF8E7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Animated Floating Ketchup Drop (Bottom-Left) */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, 8, 0], rotate: [0, -7, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="pointer-events-none absolute -bottom-5 -left-3 sm:-left-5 w-12 h-14 sm:w-14 sm:h-16 drop-shadow-[3px_3px_0px_#1D1D1D]"
              >
                <svg viewBox="0 0 64 76" fill="none" className="w-full h-full">
                  <path
                    d="M32 4C32 4 58 32 58 49C58 63.3594 46.3594 72 32 72C17.6406 72 6 63.3594 6 49C6 32 32 4 32 4Z"
                    fill="#E63946"
                    stroke="#1D1D1D"
                    strokeWidth="4"
                  />
                  <path
                    d="M22 46C22 52 25 58 31 60"
                    stroke="#FFF8E7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
