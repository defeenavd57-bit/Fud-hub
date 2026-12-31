import {Link} from 'react-router-dom';
import {ArrowLeft, Heart} from 'lucide-react';
import type {MenuDish} from '../types/store';
import {DishCard} from './DishCard';

interface FavoritesViewProps {
  dishes: MenuDish[];
  favoriteIds: string[];
  onCustomize: (dish: MenuDish) => void;
  onQuickAdd: (dish: MenuDish) => void;
  onToggleFavorite: (dishId: string) => void;
}

export function FavoritesView({
  dishes,
  favoriteIds,
  onCustomize,
  onQuickAdd,
  onToggleFavorite,
}: FavoritesViewProps) {
  return (
    <section className="mx-auto max-w-[1320px] min-h-[62vh] px-5 sm:px-8 py-14 sm:py-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#57534E] hover:text-[#1C1917] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Menu</span>
      </Link>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E7E5E4] pb-6">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#C2410C]">
            Saved Locally
          </p>
          <h1 className="mt-2 font-serif text-[36px] sm:text-[44px] font-medium tracking-[-0.02em] text-[#1C1917]">
            Favorite Dishes
          </h1>
        </div>
        <p className="tabular-nums text-[13px] text-[#6B6560]">
          {dishes.length} {dishes.length === 1 ? 'dish saved' : 'dishes saved'}
        </p>
      </div>

      {dishes.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((dish) => (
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
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D6D3D1] bg-[#F4EFE6]/60 px-6 py-20 text-center">
          <Heart className="w-9 h-9 text-[#A8A29E] stroke-[1.25]" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-[26px] text-[#1C1917]">
            No favorite dishes yet
          </h2>
          <p className="mt-2 max-w-[38ch] text-[14px] text-[#57534E]">
            Tap the heart icon on any plate to keep your go-to order saved in your browser.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-11 items-center rounded-md bg-[#3F6212] px-6 text-[13.5px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors"
          >
            Browse the Menu
          </Link>
        </div>
      )}
    </section>
  );
}
