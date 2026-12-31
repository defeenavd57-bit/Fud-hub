import {useState} from 'react';
import {Check, Clock, Flame, Heart, Plus, SlidersHorizontal} from 'lucide-react';
import {formatCurrency} from '../data/menu';
import type {MenuDish} from '../types/store';
import {DishImage} from './DishImage';

interface DishCardProps {
  dish: MenuDish;
  isFavorite: boolean;
  onCustomize: (dish: MenuDish) => void;
  onQuickAdd: (dish: MenuDish) => void;
  onToggleFavorite: (dishId: string) => void;
}

export function DishCard({
  dish,
  isFavorite,
  onCustomize,
  onQuickAdd,
  onToggleFavorite,
}: DishCardProps) {
  const [added, setAdded] = useState(false);

  const handleQuickAdd = () => {
    onQuickAdd(dish);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const isSpicy = dish.dietaryTags.includes('Spicy');
  const dietaryLine = dish.dietaryTags.slice(0, 3).join(' · ');

  return (
    <article className="group flex h-full flex-col">
      {dish.image && (
        <div className="relative overflow-hidden rounded-md bg-[#F4EFE6] aspect-[4/3]">
          <button
            type="button"
            onClick={() => onCustomize(dish)}
            aria-label={`Customize ${dish.name}`}
            className="block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
          >
            <DishImage
              src={dish.image}
              alt={dish.imageAlt ?? dish.name}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(dish.id)}
            aria-label={
              isFavorite ? `Remove ${dish.name} from favorites` : `Save ${dish.name}`
            }
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F5]/92 text-[#1C1917] backdrop-blur-sm hover:bg-white transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 stroke-[1.75] ${
                isFavorite ? 'fill-[#C2410C] text-[#C2410C]' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onCustomize(dish)}
            className="absolute bottom-3 left-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-[#FBF9F5]/92 px-3 text-[12px] font-medium text-[#1C1917] opacity-0 translate-y-1 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 hover:bg-white cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#3F6212]" aria-hidden="true" />
            <span>Customize</span>
          </button>
        </div>
      )}

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6B6560]">
          <span className="uppercase tracking-[0.09em] truncate">{dish.category}</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {dish.prepMinutes} min
          </span>
        </div>

        <button
          type="button"
          onClick={() => onCustomize(dish)}
          className="mt-1.5 text-left font-serif text-[23px] font-medium tracking-[-0.01em] leading-[1.18] text-[#1C1917] hover:text-[#3F6212] transition-colors cursor-pointer"
        >
          {dish.name}
        </button>

        <p className="mt-2 text-[13.5px] leading-[1.58] text-[#57534E] line-clamp-2">
          {dish.description}
        </p>

        {dietaryLine && (
          <p className="mt-2.5 flex items-center gap-1.5 text-[12px] font-medium text-[#3F6212]">
            {isSpicy && (
              <Flame className="w-3.5 h-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{dietaryLine}</span>
          </p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#E7E5E4]">
          <span className="tabular-nums text-[16px] font-semibold text-[#1C1917]">
            {formatCurrency(dish.price)}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onCustomize(dish)}
              className="h-9 rounded-md border border-[#E7E5E4] bg-white px-2.5 text-[12.5px] font-medium text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
            >
              Options
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex h-9 items-center gap-1 rounded-md px-3 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                added
                  ? 'bg-[#3F6212] text-[#FBF9F5]'
                  : 'bg-[#1C1917] text-[#FBF9F5] hover:bg-[#3F6212]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
