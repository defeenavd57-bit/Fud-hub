import {ArrowRight, Calendar, Clock} from 'lucide-react';
import {RESTAURANT_CONFIG} from '../config/brand';
import {HERO_TABLE_MEDIA} from '../data/menu';
import type {FulfillmentMode} from '../types/store';
import {DishImage} from './DishImage';

interface HeroProps {
  fulfillmentMode: FulfillmentMode;
  onOrderClick: () => void;
  onReserveClick: () => void;
}

export function Hero({fulfillmentMode, onOrderClick, onReserveClick}: HeroProps) {
  const statusLine =
    fulfillmentMode === 'delivery'
      ? RESTAURANT_CONFIG.kitchenStatus
      : `Open Now · Pickup ready in ${RESTAURANT_CONFIG.pickupEstimate}`;

  return (
    <section className="border-b border-[#E7E5E4]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12 px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#3F6212] mb-5">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{statusLine}</span>
          </div>

          <h1
            className="font-serif text-[#1C1917] font-medium tracking-[-0.02em] leading-[1.03] text-balance"
            style={{fontSize: 'clamp(2.7rem, 4.9vw, 4.35rem)'}}
          >
            Seasonal fire, orchard oil, and unhurried tables.
          </h1>

          <p className="mt-6 max-w-[48ch] text-[16px] leading-[1.68] text-[#57534E]">
            {RESTAURANT_CONFIG.tagline} Order customized wood-fired plates for warm
            delivery or swift pickup, or reserve a seat beside our olive-wood hearth.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOrderClick}
              className="inline-flex h-12 items-center gap-2.5 rounded-md bg-[#3F6212] px-6 text-[14px] font-medium text-[#FBF9F5] transition-colors hover:bg-[#365314] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Order Online</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex h-12 items-center gap-2.5 rounded-md border border-[#1C1917]/25 bg-white px-5 text-[14px] font-medium text-[#1C1917] transition-colors hover:border-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
              <span>Book a Table</span>
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E7E5E4] flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6B6560]">
            <span>{RESTAURANT_CONFIG.address.street}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Free delivery over ${RESTAURANT_CONFIG.freeDeliveryThreshold}
            </span>
            <span aria-hidden="true">·</span>
            <span>Code FEAST15 for 15% off</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div className="relative overflow-hidden rounded-lg bg-[#F4EFE6] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]">
            <DishImage
              src={HERO_TABLE_MEDIA.image}
              alt={HERO_TABLE_MEDIA.alt}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-[12px] text-[#6B6560]">{HERO_TABLE_MEDIA.caption}</p>
        </div>
      </div>
    </section>
  );
}
