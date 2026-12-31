import {type FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, Clock, Lock, X} from 'lucide-react';
import {RESTAURANT_CONFIG, type PromoCodeConfig} from '../config/brand';
import {formatCurrency} from '../data/menu';
import type {HydratedOrderItem} from '../hooks/useStore';
import type {FulfillmentMode, OrderReceipt} from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: HydratedOrderItem[];
  fulfillmentMode: FulfillmentMode;
  subtotal: number;
  discount: number;
  activePromo: PromoCodeConfig | null;
  packagingFee: number;
  deliveryFee: number;
  tax: number;
  total: number;
  onOrderConfirmed: (receipt: OrderReceipt) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  fulfillmentMode,
  subtotal,
  discount,
  activePromo,
  packagingFee,
  deliveryFee,
  tax,
  total,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressOrNote, setAddressOrNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setReceipt(null);
      setError(null);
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

  useEffect(() => {
    if (!receipt) {
      return;
    }
    setRemainingSeconds(receipt.estimateMinutes * 60);
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [receipt]);

  if (!isOpen) {
    return null;
  }

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, phone number, and email.');
      return;
    }
    if (fulfillmentMode === 'delivery' && !addressOrNote.trim()) {
      setError('Please provide a street address for delivery.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    const estimateMinutes = fulfillmentMode === 'delivery' ? 35 : 22;
    const orderNumber = `SO-${Math.floor(1000 + Math.random() * 9000)}`;
    const nextReceipt: OrderReceipt = {
      orderNumber,
      placedAt: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
      fulfillmentMode,
      estimateMinutes,
      customerName: name.trim(),
      customerPhone: phone.trim(),
      customerEmail: email.trim(),
      addressOrNote:
        fulfillmentMode === 'delivery'
          ? addressOrNote.trim()
          : addressOrNote.trim() || `Pickup at ${RESTAURANT_CONFIG.address.street}`,
      items: items.map((item) => ({
        name: item.dish.name,
        portionLabel: item.portionLabel,
        spiceLevel: item.spiceLevel,
        addOnLabels: item.addOnLabels,
        instructions: item.instructions,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      })),
      subtotal,
      discount,
      promoCode: activePromo?.code ?? null,
      packagingFee,
      deliveryFee,
      tax,
      total,
    };

    setError(null);
    setReceipt(nextReceipt);
    onOrderConfirmed(nextReceipt);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order checkout"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-[820px] max-h-[92vh] overflow-y-auto rounded-lg border border-[#E7E5E4] bg-[#FBF9F5] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md text-[#57534E] hover:bg-[#1C1917]/5 hover:text-[#1C1917] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {receipt ? (
          <div className="p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E5E4] pb-6">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-8 h-8 text-[#3F6212] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#3F6212]">
                    Kitchen Ticket Received
                  </p>
                  <h2 className="mt-0.5 font-serif text-[32px] font-medium text-[#1C1917] leading-tight">
                    Thank you, {receipt.customerName.split(' ')[0]}
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#57534E]">
                    Order <strong className="tabular-nums text-[#1C1917]">{receipt.orderNumber}</strong> ·{' '}
                    {receipt.fulfillmentMode === 'delivery' ? 'Courier Delivery' : 'Kitchen Pickup'}
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-[#3F6212]/25 bg-[#3F6212]/8 px-4 py-3 text-center shrink-0">
                <p className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.09em] text-[#3F6212]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{receipt.fulfillmentMode === 'delivery' ? 'Est. Arrival' : 'Ready In'}</span>
                </p>
                <p className="mt-0.5 font-serif text-[30px] font-semibold tabular-nums text-[#1C1917] leading-none">
                  {formatTimer(remainingSeconds)}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-md border border-[#E7E5E4] bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between text-[12px] text-[#6B6560] pb-3 border-b border-[#E7E5E4]">
                <span>Itemized Receipt</span>
                <span className="tabular-nums">Placed at {receipt.placedAt}</span>
              </div>

              <ul className="divide-y divide-[#E7E5E4] py-1">
                {receipt.items.map((item, index) => (
                  <li
                    key={`${item.name}-${index}`}
                    className="flex items-start justify-between gap-4 py-3 text-[13px]"
                  >
                    <div>
                      <p className="font-medium text-[#1C1917]">
                        {item.quantity} × {item.name}
                      </p>
                      <p className="text-[12px] text-[#6B6560]">
                        {item.portionLabel} · {item.spiceLevel}
                        {item.addOnLabels.length > 0 ? ` · + ${item.addOnLabels.join(', ')}` : ''}
                      </p>
                      {item.instructions && (
                        <p className="text-[11.5px] italic text-[#78716C]">
                          “{item.instructions}”
                        </p>
                      )}
                    </div>
                    <span className="tabular-nums font-medium text-[#1C1917] shrink-0">
                      {formatCurrency(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1.5 border-t border-[#E7E5E4] pt-3 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(receipt.subtotal)}</span>
                </div>
                {receipt.discount > 0 && (
                  <div className="flex justify-between text-[#3F6212]">
                    <span>Discount ({receipt.promoCode})</span>
                    <span>−{formatCurrency(receipt.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Packaging</span>
                  <span>{formatCurrency(receipt.packagingFee)}</span>
                </div>
                {receipt.fulfillmentMode === 'delivery' && (
                  <div className="flex justify-between text-[#57534E]">
                    <span>Delivery</span>
                    <span>{receipt.deliveryFee === 0 ? 'Free' : formatCurrency(receipt.deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Tax</span>
                  <span>{formatCurrency(receipt.tax)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E7E5E4] pt-2 text-[15.5px] font-semibold text-[#1C1917]">
                  <span>Total Paid (Demo)</span>
                  <span>{formatCurrency(receipt.total)}</span>
                </div>
              </div>

              <p className="mt-4 border-t border-[#E7E5E4] pt-3 text-[12px] text-[#6B6560]">
                <strong className="text-[#1C1917]">
                  {receipt.fulfillmentMode === 'delivery' ? 'Delivering to:' : 'Pickup details:'}
                </strong>{' '}
                {receipt.addressOrNote} · {receipt.customerPhone}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="h-11 rounded-md bg-[#3F6212] px-6 text-[14px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#C2410C]">
                  {fulfillmentMode === 'delivery' ? 'Delivery Checkout' : 'Pickup Checkout'}
                </p>
                <h2 className="mt-1 font-serif text-[32px] font-medium text-[#1C1917]">
                  Finalize Your Order
                </h2>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-md border border-[#C2410C]/30 bg-[#C2410C]/8 px-3.5 py-2.5 text-[13px] text-[#9A3412]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block sm:col-span-2">
                  <span className="text-[12px] font-medium text-[#1C1917]">Full Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Maya Patel"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[12px] font-medium text-[#1C1917]">Phone Number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="(415) 555-0128"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none tabular-nums"
                  />
                </label>

                <label className="block">
                  <span className="text-[12px] font-medium text-[#1C1917]">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="maya@example.com"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E7E5E4] bg-white px-3 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-[12px] font-medium text-[#1C1917]">
                    {fulfillmentMode === 'delivery'
                      ? 'Delivery Address & Gate Note'
                      : 'Pickup Time / Vehicle Note (Optional)'}
                  </span>
                  <textarea
                    value={addressOrNote}
                    onChange={(event) => setAddressOrNote(event.target.value)}
                    rows={2}
                    placeholder={
                      fulfillmentMode === 'delivery'
                        ? '742 Sanchez St, Apt 3 — Ring buzzer 3'
                        : 'Arriving around 6:45 PM, side entrance'
                    }
                    className="mt-1.5 w-full resize-none rounded-md border border-[#E7E5E4] bg-white px-3 py-2 text-[14px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
                  />
                </label>
              </div>

              <p className="flex items-center gap-1.5 text-[12px] text-[#6B6560]">
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Static demonstration checkout — no real charges are processed.</span>
              </p>
            </div>

            <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#E7E5E4] bg-[#F4EFE6] p-6 sm:p-8 flex flex-col">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B6560]">
                Order Summary
              </h3>

              <ul className="mt-4 divide-y divide-[#D6D3D1] flex-1">
                {items.map((item) => (
                  <li
                    key={item.lineId}
                    className="flex items-start justify-between gap-3 py-2.5 text-[13px]"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#1C1917]">
                        {item.quantity} × {item.dish.name}
                      </p>
                      <p className="text-[11.5px] text-[#6B6560]">{item.portionLabel}</p>
                    </div>
                    <span className="tabular-nums font-medium text-[#1C1917] shrink-0">
                      {formatCurrency(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-1.5 border-t border-[#D6D3D1] pt-3 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#3F6212]">
                    <span>Discount ({activePromo?.code})</span>
                    <span>−{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Packaging</span>
                  <span>{formatCurrency(packagingFee)}</span>
                </div>
                {fulfillmentMode === 'delivery' && (
                  <div className="flex justify-between text-[#57534E]">
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Tax</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between border-t border-[#D6D3D1] pt-2 text-[16px] font-semibold text-[#1C1917]">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 h-11 w-full rounded-md bg-[#3F6212] px-5 text-[14px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer"
              >
                Place Order · {formatCurrency(total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
