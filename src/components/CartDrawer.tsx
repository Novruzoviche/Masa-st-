import { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BRAND_CONTACT, type PaintedOverlayId } from '../data/lamps';
import { PaintedMotifSvg } from './LampArtwork';

export interface CartItem {
  id: string;
  name: string;
  priceAzn: number;
  quantity: number;
  image: string;
  subtitle?: string;
  paintedOverlayId?: PaintedOverlayId;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceAzn * item.quantity, 0);
  const deliveryFee = subtotal >= 250 || subtotal === 0 ? 0 : 8;
  const total = subtotal + deliveryFee;

  const whatsappSummary = encodeURIComponent(
    `Salam MasaÜstü! Səbətimdən sifariş vermək istəyirəm:\n${items
      .map((i) => `- ${i.name} × ${i.quantity} (${i.priceAzn * i.quantity} ₼)`)
      .join('\n')}\nCəmi: ${total} ₼`
  );

  const handleConfirmSampleOrder = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Səbət"
      className="fixed inset-0 z-50 flex justify-end bg-black/72 backdrop-blur-xs"
      onClick={handleClose}
    >
      <aside
        className="relative w-full max-w-[420px] h-full bg-[#1C140F] border-l border-[#F3E9DC]/12 flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#F3E9DC]/12 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-[22px] font-medium text-[#F3E9DC]">
              Səbətiniz
            </h2>
            <p className="text-[12px] text-[#B9A896] tabular-nums">
              {items.reduce((sum, i) => sum + i.quantity, 0)} məhsul
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Səbəti bağla"
            className="w-[40px] h-[40px] rounded-full hover:bg-[#F3E9DC]/10 flex items-center justify-center text-[#F3E9DC] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderConfirmed ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#C4663A]/20 border border-[#FFC46B]/50 flex items-center justify-center text-[#FFC46B] mb-5">
                <Check className="w-7 h-7" strokeWidth={1.8} />
              </div>
              <h3 className="font-serif text-[24px] text-[#F3E9DC] mb-2">
                Sifarişiniz qəbul olundu
              </h3>
              <p className="text-[14px] leading-relaxed text-[#B9A896] max-w-[30ch]">
                Bu, nümunə təsdiq ekranıdır. Real satış üçün sifarişlər WhatsApp və ya ödəniş sistemi ilə birləşdiriləcək.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 px-6 py-3 border border-[#F3E9DC]/24 hover:border-[#FFC46B] rounded-[4px] text-[14px] text-[#F3E9DC] cursor-pointer transition-colors"
              >
                Kolleksiyaya qayıt
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 text-[#B9A896]">
              <p className="font-serif text-[20px] text-[#F3E9DC]/85 mb-2">
                Səbətiniz hələ boşdur
              </p>
              <p className="text-[14px] max-w-[26ch]">
                Kolleksiyadan bir lampa seçin və ya öz rəsminizi yükləyib fərdi sifariş hazırlayın.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#F3E9DC]/10">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4 items-start">
                  <div className="relative w-[68px] h-[90px] rounded-[4px] overflow-hidden bg-[#120D09] shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {item.paintedOverlayId && (
                      <div
                        className="pointer-events-none absolute overflow-hidden mix-blend-multiply opacity-90"
                        style={{
                          left: '32.2%',
                          top: '25.5%',
                          width: '35.6%',
                          height: '46.3%',
                          borderRadius: '2.5% / 1.4%',
                        }}
                      >
                        <PaintedMotifSvg motifId={item.paintedOverlayId} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[16px] text-[#F3E9DC] truncate">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`${item.name} sil`}
                        className="text-[#B9A896] hover:text-[#FF9B71] p-1 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {item.subtitle && (
                      <p className="text-[12px] text-[#B9A896] truncate mb-3">
                        {item.subtitle}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#F3E9DC]/18 rounded-[4px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Sayı azalt"
                          className="w-8 h-8 flex items-center justify-center text-[#F3E9DC] hover:bg-[#F3E9DC]/8 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] tabular-nums text-[#F3E9DC]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Sayı artır"
                          className="w-8 h-8 flex items-center justify-center text-[#F3E9DC] hover:bg-[#F3E9DC]/8 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[15px] font-medium tabular-nums text-[#FFC46B]">
                        {item.priceAzn * item.quantity} ₼
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {!orderConfirmed && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#F3E9DC]/12 bg-[#17110D]/90 space-y-4">
            <dl className="space-y-2 text-[14px]">
              <div className="flex justify-between text-[#B9A896]">
                <dt>Ara cəm</dt>
                <dd className="tabular-nums text-[#F3E9DC]">{subtotal} ₼</dd>
              </div>
              <div className="flex justify-between text-[#B9A896]">
                <dt>Bakı daxili çatdırılma</dt>
                <dd className="tabular-nums text-[#F3E9DC]">
                  {deliveryFee === 0 ? 'Pulsuz' : `${deliveryFee} ₼`}
                </dd>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#F3E9DC]/12 text-[16px] font-medium">
                <dt className="text-[#F3E9DC]">Yekun</dt>
                <dd className="tabular-nums text-[#FFC46B]">{total} ₼</dd>
              </div>
            </dl>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleConfirmSampleOrder}
                className="w-full py-3.5 bg-[#C4663A] hover:bg-[#D47548] text-[#F3E9DC] text-[14px] font-medium rounded-[4px] transition-colors cursor-pointer min-h-[46px]"
              >
                Sifarişi tamamla (nümunə)
              </button>
              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 border border-[#F3E9DC]/20 hover:border-[#FFC46B]/70 text-[#F3E9DC] text-[13.5px] font-medium rounded-[4px] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ilə göndər</span>
              </a>
            </div>
            <p className="text-[11.5px] text-center text-[#B9A896]">
              250 ₼ və üzəri sifarişlərdə çatdırılma pulsuzdur. Qiymətlər nümunədir.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
