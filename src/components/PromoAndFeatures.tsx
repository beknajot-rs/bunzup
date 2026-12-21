import React from 'react';
import { motion } from 'motion/react';
import { BadgePercent, Flame, Leaf, Star, Truck } from 'lucide-react';
import { FEATURES, Lang, REVIEWS, UI_COPY } from '../data/siteData';

interface PromoAndFeaturesProps {
  lang: Lang;
  onOpenOrder: () => void;
}

export function PromoAndFeatures({ lang, onOpenOrder }: PromoAndFeaturesProps) {
  const tPromo = UI_COPY[lang].promo;
  const tFeatures = UI_COPY[lang].features;
  const tReviews = UI_COPY[lang].reviews;

  const renderFeatureIcon = (icon: (typeof FEATURES)[number]['icon']) => {
    switch (icon) {
      case 'fresh':
        return <Leaf className="w-6 h-6 text-[#1D1D1D]" />;
      case 'fast':
        return <Flame className="w-6 h-6 text-[#FFF8E7]" />;
      case 'price':
        return <BadgePercent className="w-6 h-6 text-[#1D1D1D]" />;
      case 'delivery':
        return <Truck className="w-6 h-6 text-[#FFF8E7]" />;
    }
  };

  return (
    <>
      {/* Section 4: Promo / Aksiya Banner */}
      <section id="promo" className="bg-[#E63946] border-y-2 border-[#1D1D1D] py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-[#FFC72C] rounded-3xl p-6 sm:p-8 sticker-card"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#E63946]">
                {tPromo.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase leading-none text-[#1D1D1D] text-balance">
                {tPromo.headline}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#1D1D1D]/85">
                {tPromo.subtext}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenOrder}
              className="px-6 py-3.5 bg-[#1D1D1D] hover:bg-[#333333] text-[#FFF8E7] font-extrabold text-base rounded-2xl sticker-btn whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tPromo.cta}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Section 5: "Nega aynan Bunz Up?" */}
      <section id="about" className="py-14 sm:py-20 bg-[#FFF8E7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10 space-y-2"
          >
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#1D1D1D] text-balance">
              {tFeatures.heading}
            </h2>
            <p className="text-base text-[#1D1D1D]/75 font-medium">{tFeatures.subheading}</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white rounded-2xl p-6 sticker-card sticker-card-hover flex flex-col gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-xl border-2 border-[#1D1D1D] flex items-center justify-center shrink-0 ${
                    feat.accent === 'mustard' ? 'bg-[#FFC72C]' : 'bg-[#E63946]'
                  }`}
                >
                  {renderFeatureIcon(feat.icon)}
                </div>
                <h3 className="font-display text-2xl text-[#1D1D1D] leading-tight">
                  {feat.title[lang]}
                </h3>
                <p className="text-sm text-[#1D1D1D]/75 leading-relaxed">
                  {feat.description[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Customer Reviews (clearly marked as sample content) */}
      <section className="py-14 sm:py-20 bg-[#1D1D1D] text-[#FFF8E7] border-y-2 border-[#1D1D1D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#FFC72C] text-balance">
                {tReviews.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#FFF8E7]/75">{tReviews.subheading}</p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FFC72C]/90 shrink-0">
              {tReviews.sampleBadge}
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#FFF8E7] text-[#1D1D1D] rounded-2xl p-6 border-2 border-[#FFC72C] shadow-[4px_4px_0px_#FFC72C] flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} / 5`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#FFC72C] text-[#1D1D1D]"
                      />
                    ))}
                  </div>
                  <p className="text-base font-medium leading-relaxed text-[#1D1D1D]">
                    “{review.text[lang]}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1D1D1D]/15">
                  <div className="font-extrabold text-sm text-[#1D1D1D]">{review.name}</div>
                  <div className="text-xs font-semibold text-[#1D1D1D]/60">
                    {review.role[lang]}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
