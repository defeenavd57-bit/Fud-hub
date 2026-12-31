import {Star} from 'lucide-react';
import {GUEST_REVIEWS} from '../data/menu';

export function OurStorySection() {
  return (
    <section
      id="story"
      className="scroll-mt-20 border-t border-[#E7E5E4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#3F6212]">
              Our Story
            </p>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.08] text-[#1C1917] text-balance">
              Cooked slowly over pruned olive wood.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15.5px] leading-[1.72] text-[#57534E]">
            <p>
              Opened in 2021 along Valencia Terrace, Saffron &amp; Olive brings together
              coastal pantry staples harvested from family growers: single-estate
              Arbequina oil, hand-picked Mancha saffron threads, and naturally leavened
              sourdough rested for forty-eight hours before meeting the stone hearth.
            </p>
            <p>
              Every dish on our dining menu is built to travel cleanly without losing
              texture. Bread is wrapped in breathable unbleached linen, broths ride
              separately, and garnishes arrive crisp so a weeknight delivery feels as
              considered as Friday dinner on the patio.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E7E5E4] pt-12 md:grid-cols-3">
          {GUEST_REVIEWS.map((review) => (
            <figure key={review.id} className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-1 text-[#C2410C]" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({length: review.rating}).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-3 font-serif text-[20px] italic leading-[1.42] text-[#1C1917]">
                  “{review.comment}”
                </blockquote>
              </div>
              <figcaption className="text-[12.5px] text-[#6B6560]">
                <strong className="font-semibold text-[#1C1917]">{review.author}</strong>
                <span aria-hidden="true"> · </span>
                <span>{review.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
