import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Phone, Send, Instagram } from 'lucide-react';
import { BRAND_CONFIG, Lang, UI_COPY } from '../data/siteData';
import { HotDogLogoIcon } from './MenuArtwork';

interface LocationAndFooterProps {
  lang: Lang;
  onOpenOrder: () => void;
}

export function LocationAndFooter({ lang, onOpenOrder }: LocationAndFooterProps) {
  const tLoc = UI_COPY[lang].location;
  const tNav = UI_COPY[lang].nav;
  const tFoot = UI_COPY[lang].footer;

  return (
    <>
      {/* Section 7: Location & Working Hours */}
      <section id="location" className="py-14 sm:py-20 bg-[#FFF8E7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10 space-y-2"
          >
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#1D1D1D] text-balance">
              {tLoc.heading}
            </h2>
            <p className="text-base text-[#1D1D1D]/75 font-medium">{tLoc.subheading}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 sticker-card flex flex-col justify-between gap-6"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FFC72C] border-2 border-[#1D1D1D] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1D1D1D]" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D1D1D]/60">
                      {tLoc.addressLabel}
                    </div>
                    <p className="font-bold text-base text-[#1D1D1D] mt-0.5">
                      {BRAND_CONFIG.address[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#E63946] border-2 border-[#1D1D1D] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#FFF8E7]" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D1D1D]/60">
                      {tLoc.hoursLabel}
                    </div>
                    <p className="font-bold text-base text-[#1D1D1D] mt-0.5 tabular-nums">
                      {BRAND_CONFIG.hours[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FFC72C] border-2 border-[#1D1D1D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1D1D1D]" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D1D1D]/60">
                      {tLoc.phoneLabel}
                    </div>
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="inline-block font-extrabold text-lg text-[#1D1D1D] hover:text-[#E63946] transition-colors mt-0.5 tabular-nums"
                    >
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1D1D1D]/10 flex flex-wrap gap-3">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex-1 text-center px-4 py-3 bg-[#FFF8E7] hover:bg-[#FFC72C] text-[#1D1D1D] font-extrabold text-sm rounded-xl sticker-btn whitespace-nowrap"
                >
                  {tLoc.callNow}
                </a>
                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="flex-1 px-4 py-3 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] font-extrabold text-sm rounded-xl sticker-btn whitespace-nowrap cursor-pointer"
                >
                  {tLoc.orderDelivery}
                </button>
              </div>
            </motion.div>

            {/* Google Maps Iframe Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 bg-[#FFC72C]/30 rounded-3xl overflow-hidden sticker-card min-h-[320px] lg:min-h-[380px]"
            >
              <iframe
                title={tLoc.mapTitle}
                src={BRAND_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] lg:min-h-[380px] border-0"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 8: Footer */}
      <footer className="bg-[#1D1D1D] text-[#FFF8E7] border-t-2 border-[#1D1D1D] pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[#FFF8E7]/15">
            {/* Brand & Tagline */}
            <div className="lg:col-span-5 space-y-3">
              <a href="#top" className="inline-flex items-center gap-2.5">
                <HotDogLogoIcon className="w-8 h-8" />
                <span className="font-display text-3xl uppercase tracking-wide text-[#FFC72C]">
                  {BRAND_CONFIG.brandName}
                </span>
              </a>
              <p className="text-sm text-[#FFF8E7]/75 max-w-sm leading-relaxed">
                {tFoot.tagline}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-3 space-y-3">
              <div className="font-display text-lg uppercase tracking-wide text-[#FFC72C]">
                {tFoot.navTitle}
              </div>
              <ul className="space-y-2 text-sm font-semibold text-[#FFF8E7]/80">
                <li>
                  <a href="#menu" className="hover:text-[#FFC72C] transition-colors">
                    {tNav.menu}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#FFC72C] transition-colors">
                    {tNav.about}
                  </a>
                </li>
                <li>
                  <a href="#promo" className="hover:text-[#FFC72C] transition-colors">
                    {tNav.promos}
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-[#FFC72C] transition-colors">
                    {tNav.location}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Phone */}
            <div className="lg:col-span-4 space-y-3">
              <div className="font-display text-lg uppercase tracking-wide text-[#FFC72C]">
                {tFoot.contactTitle}
              </div>
              <p className="text-sm font-bold text-[#FFF8E7] tabular-nums">
                <a href={BRAND_CONFIG.phoneHref} className="hover:text-[#FFC72C] transition-colors">
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFC72C] hover:text-[#1D1D1D] text-sm font-bold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFC72C] hover:text-[#1D1D1D] text-sm font-bold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-[#FFF8E7]/60 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>{tFoot.copyright}</span>
            <span>{BRAND_CONFIG.hours[lang]}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
