/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Phone, Send } from 'lucide-react';
import { BRAND_CONFIG, Lang, MENU_ITEMS, MenuItem } from './data/siteData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { PromoAndFeatures } from './components/PromoAndFeatures';
import { LocationAndFooter } from './components/LocationAndFooter';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [lang, setLang] = useState<Lang>('uz');
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const handleToggleLang = (nextLang: Lang) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
  };

  const handleAddToCart = (item: MenuItem) => {
    setCartQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[itemId] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartQuantities((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const cartEntries: CartEntry[] = useMemo(() => {
    return Object.entries(cartQuantities)
      .map(([id, quantity]) => {
        const found = MENU_ITEMS.find((m) => m.id === id);
        return found ? { item: found, quantity } : null;
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [cartQuantities]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const totalAmount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cartEntries]
  );

  const handleProceedToOrder = () => {
    setIsCartOpen(false);
    setIsOrderOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF8E7] text-[#1D1D1D]">
        <Header
          lang={lang}
          onToggleLang={handleToggleLang}
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenOrder={() => setIsOrderOpen(true)}
        />

        <main className="flex-1">
          <HeroSection lang={lang} onOpenOrder={() => setIsOrderOpen(true)} />

          <MenuSection
            lang={lang}
            cartQuantities={cartQuantities}
            onAddToCart={handleAddToCart}
          />

          <PromoAndFeatures
            lang={lang}
            onOpenOrder={() => setIsOrderOpen(true)}
          />

          <LocationAndFooter
            lang={lang}
            onOpenOrder={() => setIsOrderOpen(true)}
          />
        </main>

        {/* Mobile Floating Telegram / Phone Action */}
        <div className="md:hidden fixed bottom-4 right-4 z-30 flex items-center gap-2">
          <a
            href={BRAND_CONFIG.phoneHref}
            aria-label={lang === 'uz' ? "Qo'ng'iroq qilish" : 'Позвонить'}
            className="w-12 h-12 rounded-full bg-[#FFC72C] text-[#1D1D1D] flex items-center justify-center sticker-btn"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href={BRAND_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="w-12 h-12 rounded-full bg-[#E63946] text-[#FFF8E7] flex items-center justify-center sticker-btn"
          >
            <Send className="w-5 h-5" />
          </a>
        </div>

        <CartDrawer
          isOpen={isCartOpen}
          lang={lang}
          items={cartEntries}
          totalAmount={totalAmount}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onProceedToOrder={handleProceedToOrder}
        />

        <OrderModal
          isOpen={isOrderOpen}
          lang={lang}
          cartItems={cartEntries}
          totalAmount={totalAmount}
          onClose={() => setIsOrderOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
