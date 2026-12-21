import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice, Lang, MenuItem, UI_COPY } from '../data/siteData';
import { MenuCardArtwork } from './MenuArtwork';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  lang: Lang;
  items: CartEntry[];
  totalAmount: number;
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedToOrder: () => void;
}

export function CartDrawer({
  isOpen,
  lang,
  items,
  totalAmount,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedToOrder,
}: CartDrawerProps) {
  const t = UI_COPY[lang].cart;
  const currency = UI_COPY[lang].menu.currency;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1D1D1D]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FFF8E7] border-l-2 border-[#1D1D1D] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b-2 border-[#1D1D1D] bg-[#FFC72C] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1D1D1D]" />
            <h2 className="font-display text-2xl uppercase tracking-wide text-[#1D1D1D]">
              {t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-xl bg-[#FFF8E7] border-2 border-[#1D1D1D] text-[#1D1D1D] hover:bg-[#E63946] hover:text-[#FFF8E7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FFC72C]/40 border-2 border-[#1D1D1D] flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-[#1D1D1D]" />
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="font-display text-2xl text-[#1D1D1D]">{t.emptyTitle}</h3>
                <p className="text-sm text-[#1D1D1D]/70">{t.emptyText}</p>
              </div>
              <a
                href="#menu"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#FFC72C] text-[#1D1D1D] font-extrabold text-sm rounded-xl sticker-btn"
              >
                {t.browseMenu}
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3.5 border-2 border-[#1D1D1D] shadow-[3px_3px_0px_#1D1D1D] flex gap-3.5 items-center"
                >
                  <div className="w-20 h-16 rounded-xl overflow-hidden border-2 border-[#1D1D1D] bg-[#FFF8E7] shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <MenuCardArtwork type={item.artworkType || 'double-sausage'} />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-[#1D1D1D] truncate">
                      {item.name[lang]}
                    </h3>
                    <div className="text-xs font-extrabold text-[#E63946] tabular-nums mt-0.5">
                      {formatPrice(item.price * quantity)} {currency}
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center border-2 border-[#1D1D1D] rounded-lg bg-[#FFF8E7]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#1D1D1D] hover:bg-[#FFC72C] rounded-l-md transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-extrabold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#1D1D1D] hover:bg-[#FFC72C] rounded-r-md transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={t.remove}
                        className="p-1.5 text-[#1D1D1D]/55 hover:text-[#E63946] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t-2 border-[#1D1D1D] bg-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-[#1D1D1D]/75">{t.total}</span>
              <span className="font-display text-2xl text-[#1D1D1D] tabular-nums">
                {formatPrice(totalAmount)} {currency}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCart}
                className="px-4 py-3 text-sm font-bold text-[#1D1D1D] bg-[#FFF8E7] border-2 border-[#1D1D1D] rounded-xl hover:bg-[#1D1D1D]/10 transition-colors cursor-pointer"
              >
                {t.clear}
              </button>
              <button
                type="button"
                onClick={onProceedToOrder}
                className="flex-1 py-3 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] font-extrabold text-base rounded-xl sticker-btn cursor-pointer"
              >
                {t.checkout}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
