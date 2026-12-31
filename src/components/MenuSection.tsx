import {useState} from 'react';
import {Check, Clock, Flame, Heart, Plus, SearchX, X} from 'lucide-react';
import {DIETARY_FILTERS, MENU_CATEGORIES, formatCurrency} from '../data/menu';
import type {DietaryTag, MenuCategory, MenuDish} from '../types/store';
import {DishCard} from './DishCard';

interface MenuSectionProps {
  dishes: MenuDish[];
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  activeDietary: DietaryTag[];
  onToggleDietary: (tag: DietaryTag) => void;
  onClearDietary: () => void;
  searchQuery: string;
  onClearSearch: () => void;
  favoriteIds: string[];
  onCustomize: (dish: MenuDish) => void;
  onQuickAdd: (dish: MenuDish) => void;
  onToggleFavorite: (dishId: string) => void;
}

function BistroLedgerRow({
  dish,
  isFavorite,
  onCustomize,
  onQuickAdd,
  onToggleFavorite,
}: {
  dish: MenuDish;
  isFavorite: boolean;
  onCustomize: (dish: MenuDish) => void;
  onQuickAdd: (dish: MenuDish) => void;
  onToggleFavorite: (dishId: string) => void;
}) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onQuickAdd(dish);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const isSpicy = dish.dietaryTags.includes('Spicy');

  return (
    <div className="flex flex-col justify-between gap-3 border-b border-[#E7E5E4] py-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[#6B6560]">
            <span className="uppercase tracking-[0.09em]">{dish.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {dish.prepMinutes} min
            </span>
          </div>
          <button
            type="button"
            onClick={() => onCustomize(dish)}
            className="mt-1 text-left font-serif text-[22px] font-medium text-[#1C1917] hover:text-[#3F6212] transition-colors cursor-pointer"
          >
            {dish.name}
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0 pt-1">
          <span className="tabular-nums text-[15px] font-semibold text-[#1C1917]">
            {formatCurrency(dish.price)}
          </span>
          <button
            type="button"
            onClick={() => onToggleFavorite(dish.id)}
            aria-label={isFavorite ? `Remove ${dish.name} from favorites` : `Save ${dish.name}`}
            className="p-1.5 text-[#78716C] hover:text-[#C2410C] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-[#C2410C] text-[#C2410C]' : ''}`}
            />
          </button>
        </div>
      </div>

      <p className="text-[13.5px] leading-[1.58] text-[#57534E]">{dish.description}</p>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#3F6212]">
          {isSpicy && <Flame className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />}
          <span>{dish.dietaryTags.join(' · ') || 'House Preparation'}</span>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onCustomize(dish)}
            className="h-8 rounded-md border border-[#E7E5E4] bg-white px-2.5 text-[12px] font-medium text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            Customize
          </button>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex h-8 items-center gap-1 rounded-md px-2.5 text-[12px] font-medium transition-colors cursor-pointer ${
              added
                ? 'bg-[#3F6212] text-[#FBF9F5]'
                : 'bg-[#1C1917] text-[#FBF9F5] hover:bg-[#3F6212]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" aria-hidden="true" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MenuSection({
  dishes,
  selectedCategory,
  onSelectCategory,
  activeDietary,
  onToggleDietary,
  onClearDietary,
  searchQuery,
  onClearSearch,
  favoriteIds,
  onCustomize,
  onQuickAdd,
  onToggleFavorite,
}: MenuSectionProps) {
  const featuredWithPhotos = dishes.filter((dish) => Boolean(dish.image));
  const bistroLedgerDishes = dishes.filter((dish) => !dish.image);

  const hasFilters =
    selectedCategory !== 'All' || activeDietary.length > 0 || searchQuery.trim().length > 0;

  return (
    <section id="menu" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2410C]">
              Digital Menu
            </p>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] font-medium tracking-[-0.02em] leading-[1.08] text-[#1C1917]">
              From the Hearth &amp; Orchard
            </h2>
          </div>

          <p className="tabular-nums text-[13px] text-[#6B6560]">
            {dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'} available
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
          </p>
        </div>

        <div className="mt-8 space-y-4 border-y border-[#E7E5E4] py-4">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`h-9 rounded-md px-3.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3F6212] text-[#FBF9F5]'
                      : 'text-[#57534E] hover:bg-[#F4EFE6] hover:text-[#1C1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" aria-label="Dietary filters">
              <span className="text-[11.5px] font-medium uppercase tracking-[0.09em] text-[#78716C] mr-1">
                Filter
              </span>
              {DIETARY_FILTERS.map((tag) => {
                const active = activeDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleDietary(tag)}
                    className={`h-8 rounded-full border px-3 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#C2410C]'
                        : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#A8A29E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All');
                  onClearDietary();
                  onClearSearch();
                }}
                className="inline-flex h-8 items-center gap-1 text-[12px] font-medium text-[#C2410C] hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>

        {dishes.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3D1] bg-[#F4EFE6]/60 px-6 py-16 text-center">
            <SearchX className="w-8 h-8 text-[#78716C] stroke-[1.5]" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-[26px] text-[#1C1917]">
              No dishes match those filters
            </h3>
            <p className="mt-1.5 max-w-[40ch] text-[14px] text-[#57534E]">
              Try removing a dietary filter or broadening your ingredient search.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onClearDietary();
                onClearSearch();
              }}
              className="mt-6 h-10 rounded-md bg-[#3F6212] px-5 text-[13px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <>
            {featuredWithPhotos.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {featuredWithPhotos.map((dish) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    isFavorite={favoriteIds.includes(dish.id)}
                    onCustomize={onCustomize}
                    onQuickAdd={onQuickAdd}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}

            {bistroLedgerDishes.length > 0 && (
              <div className="mt-16 rounded-lg border border-[#E7E5E4] bg-[#F4EFE6]/55 p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D6D3D1] pb-5">
                  <div>
                    <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#3F6212]">
                      Kitchen Table &amp; Cellar
                    </p>
                    <h3 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917]">
                      Additional Seasonal Plates
                    </h3>
                  </div>
                  <p className="text-[12.5px] text-[#6B6560]">
                    Tap any dish to customize portion, spice, or add-ons
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
                  {bistroLedgerDishes.map((dish) => (
                    <BistroLedgerRow
                      key={dish.id}
                      dish={dish}
                      isFavorite={favoriteIds.includes(dish.id)}
                      onCustomize={onCustomize}
                      onQuickAdd={onQuickAdd}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
