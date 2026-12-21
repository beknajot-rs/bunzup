import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { BRAND_CONFIG, formatPrice, Lang, UI_COPY } from '../data/siteData';
import { CartEntry } from './CartDrawer';

interface OrderModalProps {
  isOpen: boolean;
  lang: Lang;
  cartItems: CartEntry[];
  totalAmount: number;
  onClose: () => void;
}

export function OrderModal({
  isOpen,
  lang,
  cartItems,
  totalAmount,
  onClose,
}: OrderModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = UI_COPY[lang].orderModal;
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

  const buildTelegramMessage = () => {
    const lines: string[] = [
      `🌭 Bunz Up — ${lang === 'uz' ? 'Yangi buyurtma' : 'Новый заказ'}`,
      `${lang === 'uz' ? 'Ism' : 'Имя'}: ${name.trim()}`,
      `${lang === 'uz' ? 'Telefon' : 'Телефон'}: ${phone.trim()}`,
    ];

    if (address.trim()) {
      lines.push(`${lang === 'uz' ? 'Manzil' : 'Адрес'}: ${address.trim()}`);
    }
    if (note.trim()) {
      lines.push(`${lang === 'uz' ? 'Izoh' : 'Комментарий'}: ${note.trim()}`);
    }

    if (cartItems.length > 0) {
      lines.push('');
      lines.push(`${lang === 'uz' ? 'Buyurtma tarkibi' : 'Состав заказа'}:`);
      cartItems.forEach(({ item, quantity }) => {
        lines.push(
          `• ${item.name[lang]} x${quantity} = ${formatPrice(item.price * quantity)} ${currency}`
        );
      });
      lines.push(
        `${lang === 'uz' ? 'Jami' : 'Итого'}: ${formatPrice(totalAmount)} ${currency}`
      );
    }

    return lines.join('\n');
  };

  const telegramHref = `https://t.me/${BRAND_CONFIG.telegramUsername}?text=${encodeURIComponent(
    buildTelegramMessage()
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (name.trim().length < 2 || cleanedPhone.length < 7) {
      setErrorMsg(t.validationError);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1D1D1D]/60 backdrop-blur-[2px]"
        onClick={handleResetAndClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg bg-[#FFF8E7] rounded-3xl sticker-card overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#FFC72C] border-b-2 border-[#1D1D1D] flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-[#1D1D1D]">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={t.close}
            className="p-1.5 rounded-xl bg-[#FFF8E7] border-2 border-[#1D1D1D] text-[#1D1D1D] hover:bg-[#E63946] hover:text-[#FFF8E7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <p className="text-sm font-medium text-[#1D1D1D]/80">{t.subtitle}</p>

              {/* Cart Summary Box if items exist */}
              {cartItems.length > 0 ? (
                <div className="bg-white rounded-2xl p-4 border-2 border-[#1D1D1D] space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D1D1D]/60">
                    {t.cartSummaryTitle}
                  </div>
                  <ul className="space-y-1 text-sm">
                    {cartItems.map(({ item, quantity }) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 font-semibold"
                      >
                        <span className="truncate">
                          {item.name[lang]} × {quantity}
                        </span>
                        <span className="tabular-nums shrink-0 font-bold">
                          {formatPrice(item.price * quantity)} {currency}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[#1D1D1D]/15 flex items-center justify-between font-extrabold text-base">
                    <span>{UI_COPY[lang].cart.total}</span>
                    <span className="tabular-nums text-[#E63946]">
                      {formatPrice(totalAmount)} {currency}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-semibold text-[#1D1D1D]/65 bg-white px-3.5 py-2.5 rounded-xl border border-[#1D1D1D]/20">
                  {t.noItemsNote}
                </p>
              )}

              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="order-name" className="block text-sm font-extrabold text-[#1D1D1D]">
                  {t.nameLabel} *
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#1D1D1D] rounded-xl text-sm font-semibold text-[#1D1D1D] placeholder:text-[#1D1D1D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label htmlFor="order-phone" className="block text-sm font-extrabold text-[#1D1D1D]">
                  {t.phoneLabel} *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#1D1D1D] rounded-xl text-sm font-semibold text-[#1D1D1D] tabular-nums placeholder:text-[#1D1D1D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                />
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label htmlFor="order-address" className="block text-sm font-extrabold text-[#1D1D1D]">
                  {t.addressLabel}
                </label>
                <input
                  id="order-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.addressPlaceholder}
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#1D1D1D] rounded-xl text-sm font-semibold text-[#1D1D1D] placeholder:text-[#1D1D1D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C]"
                />
              </div>

              {/* Note */}
              <div className="space-y-1.5">
                <label htmlFor="order-note" className="block text-sm font-extrabold text-[#1D1D1D]">
                  {t.noteLabel}
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className="w-full px-4 py-2.5 bg-white border-2 border-[#1D1D1D] rounded-xl text-sm font-semibold text-[#1D1D1D] placeholder:text-[#1D1D1D]/40 focus:outline-none focus:ring-2 focus:ring-[#FFC72C] resize-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-extrabold text-[#E63946] bg-[#E63946]/10 px-3.5 py-2.5 rounded-xl border border-[#E63946]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] font-extrabold text-base rounded-2xl sticker-btn cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitBtn}</span>
              </button>
            </form>
          ) : (
            <div className="py-4 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFC72C] border-2 border-[#1D1D1D] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#1D1D1D]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl text-[#1D1D1D]">{t.readyTitle}</h3>
                <p className="text-sm font-medium text-[#1D1D1D]/80 max-w-sm mx-auto">
                  {t.readyDesc}
                </p>
              </div>

              <pre className="text-left text-xs bg-white border-2 border-[#1D1D1D] rounded-2xl p-4 whitespace-pre-wrap font-sans font-semibold text-[#1D1D1D] overflow-x-auto">
                {buildTelegramMessage()}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="flex-1 py-3 bg-white text-[#1D1D1D] font-bold text-sm rounded-xl border-2 border-[#1D1D1D] hover:bg-[#FFC72C]/30 transition-colors cursor-pointer"
                >
                  {t.editOrder}
                </button>
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 bg-[#E63946] hover:bg-[#d32f3d] text-[#FFF8E7] font-extrabold text-sm rounded-xl sticker-btn"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.openTelegramBtn}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
