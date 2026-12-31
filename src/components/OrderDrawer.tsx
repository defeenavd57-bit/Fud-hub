import {type FormEvent, useEffect, useState} from 'react';
import {ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X} from 'lucide-react';
import {RESTAURANT_CONFIG, type PromoCodeConfig} from '../config/brand';
import {formatCurrency} from '../data/menu';
import type {HydratedOrderItem} from '../hooks/useStore';
import type {FulfillmentMode} from '../types/store';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: HydratedOrderItem[];
  fulfillmentMode: FulfillmentMode;
  onFulfillmentChange: (mode: FulfillmentMode) => void;
  subtotal: number;
  discount: number;
  activePromo: PromoCodeConfig | null;
  packagingFee: number;
  deliveryFee: number;
  tax: number;
  total: number;
  freeDeliveryRemaining: number;
  freeDeliveryUnlocked: boolean;
  freeDeliveryProgress: number;
  onUpdateQuantity: (lineId: string, qty: number) => void;
  onRemoveItem: (lineId: string) => void;
  onApplyPromo: (code: string) => {ok: boolean; message: string};
  onRemovePromo: () => void;
  onCheckout: () => void;
}

export function OrderDrawer({
  isOpen,
  onClose,
  items,
  fulfillmentMode,
  onFulfillmentChange,
  subtotal,
  discount,
  activePromo,
  packagingFee,
  deliveryFee,
  tax,
  total,
  freeDeliveryRemaining,
  freeDeliveryUnlocked,
  freeDeliveryProgress,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}: OrderDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ok: boolean; message: string} | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handlePromoSubmit = (event: FormEvent) => {
    event.preventDefault();
    const res = onApplyPromo(promoInput);
    setPromoFeedback(res);
    if (res.ok) {
      setPromoInput('');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your order bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/45 backdrop-blur-[2px]"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[450px] flex-col border-l border-[#E7E5E4] bg-[#FBF9F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E7E5E4] px-6 py-4">
          <div>
            <h2 className="font-serif text-[26px] font-medium leading-none text-[#1C1917]">
              Order Bag
            </h2>
            <p className="mt-1 tabular-nums text-[12px] text-[#6B6560]">
              {items.reduce((s, i) => s + i.quantity, 0)}{' '}
              {items.reduce((s, i) => s + i.quantity, 0) === 1 ? 'dish' : 'dishes'} ·{' '}
              {fulfillmentMode === 'delivery'
                ? `Est. ${RESTAURANT_CONFIG.deliveryEstimate}`
                : `Pickup in ${RESTAURANT_CONFIG.pickupEstimate}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#57534E] hover:bg-[#1C1917]/5 hover:text-[#1C1917] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="border-b border-[#E7E5E4] bg-[#F4EFE6]/85 px-6 py-3.5 space-y-3">
          <div className="grid grid-cols-2 rounded-md border border-[#E7E5E4] bg-[#FBF9F5] p-0.5 text-[12.5px] font-medium">
            {(['delivery', 'pickup'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={fulfillmentMode === mode}
                onClick={() => onFulfillmentChange(mode)}
                className={`h-8 rounded-[5px] capitalize transition-colors cursor-pointer ${
                  fulfillmentMode === mode
                    ? 'bg-[#3F6212] text-[#FBF9F5]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {fulfillmentMode === 'delivery' ? (
            <div>
              <p className="tabular-nums text-[12px] font-medium text-[#1C1917]">
                {freeDeliveryUnlocked
                  ? 'Complimentary delivery unlocked.'
                  : items.length === 0
                  ? `Free delivery on orders over ${formatCurrency(RESTAURANT_CONFIG.freeDeliveryThreshold)}`
                  : `Add ${formatCurrency(freeDeliveryRemaining)} more for free delivery.`}
              </p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E7E5E4]">
                <div
                  className="h-full rounded-full bg-[#3F6212] transition-all duration-300"
                  style={{width: `${freeDeliveryProgress}%`}}
                />
              </div>
            </div>
          ) : (
            <p className="text-[12px] text-[#57534E]">
              Pickup at {RESTAURANT_CONFIG.address.street} · Zero delivery fee.
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="w-10 h-10 text-[#A8A29E] stroke-[1.25]" />
              <p className="mt-4 font-serif text-[24px] text-[#1C1917]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-[30ch] text-[13px] text-[#6B6560]">
                Browse wood-fired plates, customize spice and add-ons, and build your feast.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 h-10 rounded-md bg-[#3F6212] px-5 text-[13px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E7E5E4]">
              {items.map((item) => (
                <li key={item.lineId} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[19px] font-medium leading-tight text-[#1C1917]">
                        {item.dish.name}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#6B6560]">
                        {item.portionLabel}
                        {item.dish.hasSpiceSelector ? ` · ${item.spiceLevel}` : ''}
                      </p>
                      {item.addOnLabels.length > 0 && (
                        <p className="mt-0.5 text-[11.5px] text-[#3F6212]">
                          + {item.addOnLabels.join(', ')}
                        </p>
                      )}
                      {item.instructions && (
                        <p className="mt-1 text-[11.5px] italic text-[#78716C]">
                          “{item.instructions}”
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.lineId)}
                      aria-label={`Remove ${item.dish.name}`}
                      className="p-1 text-[#A8A29E] hover:text-[#C2410C] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-8 items-center rounded border border-[#E7E5E4] bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.lineId, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.dish.name}`}
                        className="flex h-full w-7 items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="tabular-nums w-6 text-center text-[12px] font-medium text-[#1C1917]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.lineId, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.dish.name}`}
                        className="flex h-full w-7 items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="tabular-nums text-[14px] font-semibold text-[#1C1917]">
                      {formatCurrency(item.lineTotal)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E7E5E4] bg-white px-6 py-5 space-y-4">
            <form onSubmit={handlePromoSubmit} className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#78716C]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(event) => {
                      setPromoInput(event.target.value);
                      if (promoFeedback) {
                        setPromoFeedback(null);
                      }
                    }}
                    placeholder="Promo code (e.g. FEAST15)"
                    aria-label="Promo code"
                    className="h-9 w-full rounded-md border border-[#E7E5E4] bg-[#FBF9F5] pl-8 pr-3 text-[12.5px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3F6212] focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-9 rounded-md border border-[#1C1917] px-3.5 text-[12px] font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`text-[12px] ${
                    promoFeedback.ok ? 'text-[#3F6212]' : 'text-[#C2410C]'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
              {activePromo && (
                <div className="flex items-center justify-between text-[12px] text-[#3F6212]">
                  <span>
                    Applied: <strong>{activePromo.code}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemovePromo();
                      setPromoFeedback(null);
                    }}
                    className="underline hover:text-[#1C1917] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 border-t border-[#E7E5E4] pt-3 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#3F6212]">
                  <span>Promo ({activePromo?.code})</span>
                  <span>−{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57534E]">
                <span>Eco packaging</span>
                <span>{formatCurrency(packagingFee)}</span>
              </div>
              {fulfillmentMode === 'delivery' && (
                <div className="flex justify-between text-[#57534E]">
                  <span>Delivery fee</span>
                  <span>{deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57534E]">
                <span>Estimated tax</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E7E5E4] pt-2 text-[15.5px] font-semibold text-[#1C1917]">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#3F6212] px-5 text-[14px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer"
            >
              <span>Checkout · {formatCurrency(total)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
