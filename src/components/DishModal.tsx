import {useEffect, useState} from 'react';
import {Check, Clock, Flame, Heart, Minus, Plus, X} from 'lucide-react';
import {SPICE_LEVELS, formatCurrency} from '../data/menu';
import type {AddDishPayload} from '../hooks/useStore';
import type {MenuDish, SpiceLevel} from '../types/store';
import {DishImage} from './DishImage';

interface DishModalProps {
  dish: MenuDish | null;
  isFavorite: boolean;
  onClose: () => void;
  onAddCustomized: (payload: AddDishPayload) => void;
  onToggleFavorite: (dishId: string) => void;
}

export function DishModal({
  dish,
  isFavorite,
  onClose,
  onAddCustomized,
  onToggleFavorite,
}: DishModalProps) {
  const [portionId, setPortionId] = useState('');
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('Mild');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (dish) {
      setPortionId(dish.portions[0]?.id ?? 'std');
      setSpiceLevel(dish.spiceLevelDefault);
      setSelectedAddOnIds([]);
      setInstructions('');
      setQuantity(1);
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) {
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
  }, [dish, onClose]);

  if (!dish) {
    return null;
  }

  const activePortion =
    dish.portions.find((option) => option.id === portionId) ?? dish.portions[0];
  const activeAddOns = dish.addOns.filter((item) => selectedAddOnIds.includes(item.id));
  const addOnTotal = activeAddOns.reduce((sum, item) => sum + item.price, 0);
  const unitPrice = dish.price + (activePortion?.priceDelta ?? 0) + addOnTotal;
  const lineTotal = unitPrice * quantity;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    onAddCustomized({
      dish,
      portionLabel: activePortion?.label ?? 'Standard',
      portionDelta: activePortion?.priceDelta ?? 0,
      spiceLevel,
      addOnLabels: activeAddOns.map((item) => item.label),
      addOnTotal,
      instructions,
      quantity,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex w-full max-w-[680px] max-h-[90vh] flex-col overflow-hidden rounded-lg border border-[#E7E5E4] bg-[#FBF9F5] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish customization"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FBF9F5]/95 text-[#1C1917] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex-1 overflow-y-auto">
          {dish.image && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F4EFE6]">
              <DishImage
                src={dish.image}
                alt={dish.imageAlt ?? dish.name}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#6B6560] pr-8">
                <span className="uppercase tracking-[0.1em]">{dish.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {dish.prepMinutes} min
                </span>
                {dish.dietaryTags.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#3F6212] font-medium">
                      {dish.dietaryTags.join(' · ')}
                    </span>
                  </>
                )}
              </div>

              <div className="mt-2 flex items-start justify-between gap-4">
                <h2
                  id="dish-modal-title"
                  className="font-serif text-[30px] sm:text-[34px] font-medium tracking-[-0.015em] leading-[1.1] text-[#1C1917]"
                >
                  {dish.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(dish.id)}
                  aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
                  className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E7E5E4] bg-white text-[#1C1917] hover:border-[#C2410C] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${isFavorite ? 'fill-[#C2410C] text-[#C2410C]' : ''}`}
                  />
                </button>
              </div>

              <p className="mt-2.5 text-[14px] leading-[1.62] text-[#57534E]">
                {dish.description}
              </p>
              <p className="mt-2 text-[12px] text-[#78716C]">
                <span className="font-medium text-[#57534E]">Key ingredients:</span>{' '}
                {dish.ingredients}
              </p>
            </div>

            <div className="border-t border-[#E7E5E4] pt-5">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-[13px] font-semibold text-[#1C1917]">
                  Portion Size
                </h3>
                <span className="text-[11.5px] text-[#6B6560]">Required</span>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {dish.portions.map((option) => {
                  const selected = option.id === activePortion?.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPortionId(option.id)}
                      className={`flex items-center justify-between gap-3 rounded-md border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#3F6212] bg-[#3F6212]/8'
                          : 'border-[#E7E5E4] bg-white hover:border-[#A8A29E]'
                      }`}
                    >
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#1C1917]">
                          {option.label}
                        </p>
                        <p className="text-[12px] text-[#6B6560]">{option.detail}</p>
                      </div>
                      <span className="tabular-nums text-[13px] font-medium text-[#1C1917] shrink-0">
                        {option.priceDelta === 0
                          ? formatCurrency(dish.price)
                          : `+${formatCurrency(option.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {dish.hasSpiceSelector && (
              <div className="border-t border-[#E7E5E4] pt-5">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                  <h3 className="font-sans text-[13px] font-semibold text-[#1C1917]">
                    Spice Level
                  </h3>
                </div>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SPICE_LEVELS.map((level) => {
                    const active = spiceLevel === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSpiceLevel(level)}
                        className={`h-9 rounded-md border text-[12.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C2410C] bg-[#C2410C] text-white'
                            : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#A8A29E]'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {dish.addOns.length > 0 && (
              <div className="border-t border-[#E7E5E4] pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-[13px] font-semibold text-[#1C1917]">
                    Optional Add-Ons
                  </h3>
                  <span className="text-[11.5px] text-[#6B6560]">Choose any</span>
                </div>
                <div className="mt-3 divide-y divide-[#E7E5E4] rounded-md border border-[#E7E5E4] bg-white">
                  {dish.addOns.map((addOn) => {
                    const checked = selectedAddOnIds.includes(addOn.id);
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleAddOn(addOn.id)}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded border transition-colors shrink-0 ${
                              checked
                                ? 'border-[#3F6212] bg-[#3F6212] text-white'
                                : 'border-[#D6D3D1] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[2.5]" />}
                          </span>
                          <span className="text-[13.5px] text-[#1C1917]">
                            {addOn.label}
                          </span>
                        </div>
                        <span className="tabular-nums text-[13px] font-medium text-[#57534E]">
                          +{formatCurrency(addOn.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="border-t border-[#E7E5E4] pt-5">
              <label className="block">
                <span className="font-sans text-[13px] font-semibold text-[#1C1917]">
                  Special Kitchen Instructions
                </span>
                <textarea
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                  rows={2}
                  maxLength={180}
                  placeholder="Allergy notes, sauce on the side, extra lemon..."
                  className="mt-2 w-full resize-none rounded-md border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#3F6212] focus:outline-none"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-[#E7E5E4] bg-white px-6 py-4">
          <div className="inline-flex h-11 items-center rounded-md border border-[#E7E5E4] bg-[#FBF9F5]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-full w-10 items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="tabular-nums w-8 text-center text-[13.5px] font-semibold text-[#1C1917]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="flex h-full w-10 items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 inline-flex h-11 items-center justify-center rounded-md bg-[#3F6212] px-5 text-[14px] font-medium text-[#FBF9F5] hover:bg-[#365314] transition-colors cursor-pointer tabular-nums"
          >
            Add to Order · {formatCurrency(lineTotal)}
          </button>
        </div>
      </div>
    </div>
  );
}
