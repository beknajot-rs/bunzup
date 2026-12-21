import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { BRAND_CONFIG, Lang, UI_COPY } from '../data/siteData';
import { HotDogLogoIcon } from './MenuArtwork';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrder: () => void;
}

export function Header({ lang, onToggleLang, cartCount, onOpenCart, onOpenOrder }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const navLinks = [
    { href: '#menu', label: t.menu },
    { href: '#about', label: t.about },
    { href: '#promo', label: t.promos },
    { href: '#location', label: t.location },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8E7]/95 backdrop-blur-sm border-b-2 border-[#1D1D1D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark + small hot dog icon */}
        <a
          href="#top"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946] rounded-md"
        >
          <HotDogLogoIcon className="w-8 h-8 shrink-0" />
          <span className="font-display text-2xl sm:text-[26px] tracking-wide uppercase text-[#1D1D1D] leading-none">
            {BRAND_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-[#1D1D1D] hover:text-[#E63946] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63946] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle, Cart counter, Primary Order CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* UZ / RU Switcher */}
          <div
            className="flex items-center bg-[#FFF8E7] border-2 border-[#1D1D1D] rounded-lg p-0.5 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('uz')}
              className={`px-2 py-1 text-xs font-extrabold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'uz'
                  ? 'bg-[#FFC72C] text-[#1D1D1D]'
                  : 'text-[#1D1D1D]/70 hover:text-[#1D1D1D]'
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ru')}
              className={`px-2 py-1 text-xs font-extrabold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#FFC72C] text-[#1D1D1D]'
                  : 'text-[#1D1D1D]/70 hover:text-[#1D1D1D]'
              }`}
            >
              RU
            </button>
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.cartLabel}
            className="relative flex items-center gap-1.5 px-3 py-2 bg-[#FFF8E7] hover:bg-[#FFC72C]/30 text-[#1D1D1D] font-bold text-sm rounded-xl sticker-btn whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="tabular-nums font-extrabold">{cartCount}</span>
          </button>

          {/* Primary CTA (desktop & tablet) */}
          <button
            type="button"
            onClick={onOpenOrder}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] text-sm font-extrabold rounded-xl sticker-btn whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.orderBtn}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 bg-[#FFC72C] text-[#1D1D1D] rounded-xl border-2 border-[#1D1D1D] shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[#1D1D1D] bg-[#FFF8E7] px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-base font-bold text-[#1D1D1D] hover:bg-[#FFC72C]/40 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenOrder();
            }}
            className="w-full py-3 bg-[#E63946] text-[#FFF8E7] font-extrabold text-base rounded-xl sticker-btn cursor-pointer"
          >
            {t.orderBtn}
          </button>
        </div>
      )}
    </header>
  );
}
