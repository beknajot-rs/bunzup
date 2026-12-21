import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import {
  formatPrice,
  Lang,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
  UI_COPY,
} from '../data/siteData';
import { MenuCardArtwork } from './MenuArtwork';

interface MenuSectionProps {
  lang: Lang;
  cartQuantities: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuSection({ lang, cartQuantities, onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const t = UI_COPY[lang].menu;

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  return (
    <section id="menu" className="py-14 sm:py-20 bg-[#FFF8E7] border-t-2 border-[#1D1D1D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading + Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#1D1D1D] text-balance">
              {t.heading}
            </h2>
            <p className="text-base text-[#1D1D1D]/75 font-medium">{t.subheading}</p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={t.heading}
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-sm font-extrabold rounded-xl border-2 border-[#1D1D1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1D1D1D] text-[#FFC72C] shadow-[3px_3px_0px_#E63946]'
                      : 'bg-white text-[#1D1D1D] hover:bg-[#FFC72C]/40'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => {
            const qty = cartQuantities[item.id] || 0;
            const isJustAdded = justAddedId === item.id;
            const categoryObj = MENU_CATEGORIES.find((c) => c.id === item.category);
            const showFallback = !item.image || brokenImages[item.id];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col bg-white rounded-2xl overflow-hidden sticker-card sticker-card-hover"
              >
                {/* 4:3 Image / Custom Artwork */}
                <div className="aspect-[4/3] w-full bg-[#FFF8E7] border-b-2 border-[#1D1D1D] overflow-hidden">
                  {!showFallback && item.image ? (
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <MenuCardArtwork type={item.artworkType || 'double-sausage'} />
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-5 gap-3">
                  {/* Unboxed Metadata */}
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1D1D1D]/60">
                    <span>{categoryObj?.label[lang]}</span>
                    {item.tag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#E63946]">{item.tag[lang]}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl leading-tight text-[#1D1D1D] tracking-tight">
                    {item.name[lang]}
                  </h3>

                  <p className="text-sm text-[#1D1D1D]/75 leading-relaxed flex-1">
                    {item.description[lang]}
                  </p>

                  {/* Price + Add to Cart Row */}
                  <div className="pt-3 border-t border-[#1D1D1D]/10 flex items-center justify-between gap-3">
                    <div className="tabular-nums font-extrabold text-lg text-[#1D1D1D] whitespace-nowrap">
                      {formatPrice(item.price)}{' '}
                      <span className="text-sm font-bold text-[#1D1D1D]/70">{t.currency}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-extrabold sticker-btn whitespace-nowrap shrink-0 cursor-pointer ${
                        isJustAdded
                          ? 'bg-[#1D1D1D] text-[#FFC72C]'
                          : 'bg-[#FFC72C] hover:bg-[#f4ba18] text-[#1D1D1D]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{t.added}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>
                            {t.addToCart}
                            {qty > 0 ? ` (${qty})` : ''}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
