import {useCallback, useEffect, useMemo, useState} from 'react';
import {RESTAURANT_CONFIG} from '../config/brand';
import {MENU_DISHES} from '../data/menu';
import type {
  FulfillmentMode,
  MenuDish,
  OrderLineItem,
  SpiceLevel,
  TableReservation,
} from '../types/store';

const BAG_STORAGE_KEY = 'saffron_olive_bag_v1';
const FAVORITES_STORAGE_KEY = 'saffron_olive_favorites_v1';
const MODE_STORAGE_KEY = 'saffron_olive_fulfillment_v1';
const PROMO_STORAGE_KEY = 'saffron_olive_promo_v1';
const RESERVATION_STORAGE_KEY = 'saffron_olive_reservation_v1';

function readStorage<T>(
  key: string,
  fallback: T,
  validator?: (value: unknown) => value is T
): T {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    if (validator && !validator(parsed)) {
      return fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

const isOrderLineArray = (value: unknown): value is OrderLineItem[] =>
  Array.isArray(value) &&
  value.every(
    (entry) =>
      entry &&
      typeof entry === 'object' &&
      typeof (entry as OrderLineItem).lineId === 'string' &&
      typeof (entry as OrderLineItem).dishId === 'string' &&
      typeof (entry as OrderLineItem).unitPrice === 'number' &&
      typeof (entry as OrderLineItem).quantity === 'number'
  );

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((entry) => typeof entry === 'string');

const isFulfillmentMode = (value: unknown): value is FulfillmentMode =>
  value === 'delivery' || value === 'pickup';

const isNullableString = (value: unknown): value is string | null =>
  value === null || typeof value === 'string';

const isNullableReservation = (value: unknown): value is TableReservation | null =>
  value === null ||
  (typeof value === 'object' &&
    value !== null &&
    typeof (value as TableReservation).confirmationCode === 'string' &&
    typeof (value as TableReservation).guestName === 'string');

export interface HydratedOrderItem extends OrderLineItem {
  dish: MenuDish;
  lineTotal: number;
}

export interface AddDishPayload {
  dish: MenuDish;
  portionLabel?: string;
  portionDelta?: number;
  spiceLevel?: SpiceLevel;
  addOnLabels?: string[];
  addOnTotal?: number;
  instructions?: string;
  quantity?: number;
}

export function useStore() {
  const [bagItems, setBagItems] = useState<OrderLineItem[]>(() =>
    readStorage<OrderLineItem[]>(BAG_STORAGE_KEY, [], isOrderLineArray)
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStorage<string[]>(FAVORITES_STORAGE_KEY, [], isStringArray)
  );
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>(() =>
    readStorage<FulfillmentMode>(MODE_STORAGE_KEY, 'delivery', isFulfillmentMode)
  );
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(() =>
    readStorage<string | null>(PROMO_STORAGE_KEY, null, isNullableString)
  );
  const [lastReservation, setLastReservation] = useState<TableReservation | null>(() =>
    readStorage<TableReservation | null>(
      RESERVATION_STORAGE_KEY,
      null,
      isNullableReservation
    )
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore quota issues in restricted browsing environments.
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore quota issues.
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, JSON.stringify(fulfillmentMode));
    } catch {
      // Ignore quota issues.
    }
  }, [fulfillmentMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromoCode));
    } catch {
      // Ignore quota issues.
    }
  }, [appliedPromoCode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        RESERVATION_STORAGE_KEY,
        JSON.stringify(lastReservation)
      );
    } catch {
      // Ignore quota issues.
    }
  }, [lastReservation]);

  const addDishToBag = useCallback((payload: AddDishPayload) => {
    const {
      dish,
      portionLabel = dish.portions[0]?.label ?? 'Standard',
      portionDelta = dish.portions[0]?.priceDelta ?? 0,
      spiceLevel = dish.spiceLevelDefault,
      addOnLabels = [],
      addOnTotal = 0,
      instructions = '',
      quantity = 1,
    } = payload;

    const cleanInstructions = instructions.trim();
    const sortedAddOns = [...addOnLabels].sort();
    const lineId = [
      dish.id,
      portionLabel,
      spiceLevel,
      sortedAddOns.join('|'),
      cleanInstructions.toLowerCase(),
    ].join('::');

    const unitPrice = Math.round((dish.price + portionDelta + addOnTotal) * 100) / 100;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.lineId === lineId);
      if (existing) {
        return prev.map((item) =>
          item.lineId === lineId
            ? {...item, quantity: Math.min(item.quantity + quantity, 20)}
            : item
        );
      }
      return [
        ...prev,
        {
          lineId,
          dishId: dish.id,
          portionLabel,
          spiceLevel,
          addOnLabels: sortedAddOns,
          addOnTotal,
          unitPrice,
          instructions: cleanInstructions,
          quantity,
        },
      ];
    });
  }, []);

  const updateItemQuantity = useCallback((lineId: string, nextQuantity: number) => {
    setBagItems((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((item) => item.lineId !== lineId);
      }
      return prev.map((item) =>
        item.lineId === lineId
          ? {...item, quantity: Math.min(nextQuantity, 20)}
          : item
      );
    });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setBagItems((prev) => prev.filter((item) => item.lineId !== lineId));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
    setAppliedPromoCode(null);
  }, []);

  const toggleFavorite = useCallback((dishId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  }, []);

  const applyPromoCode = useCallback((rawCode: string): {ok: boolean; message: string} => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return {ok: false, message: 'Enter a promo code to apply.'};
    }
    const matched = RESTAURANT_CONFIG.promoCodes.find((p) => p.code === normalized);
    if (!matched) {
      return {ok: false, message: 'Code not recognized. Try FEAST15.'};
    }
    setAppliedPromoCode(matched.code);
    return {ok: true, message: `${matched.code} applied (${matched.label}).`};
  }, []);

  const removePromoCode = useCallback(() => {
    setAppliedPromoCode(null);
  }, []);

  const hydratedItems = useMemo<HydratedOrderItem[]>(() => {
    return bagItems
      .map((entry) => {
        const dish = MENU_DISHES.find((d) => d.id === entry.dishId);
        if (!dish) {
          return null;
        }
        return {
          ...entry,
          dish,
          lineTotal: Math.round(entry.unitPrice * entry.quantity * 100) / 100,
        };
      })
      .filter((item): item is HydratedOrderItem => item !== null);
  }, [bagItems]);

  const bagCount = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.quantity, 0),
    [hydratedItems]
  );

  const subtotal = useMemo(
    () =>
      Math.round(hydratedItems.reduce((sum, item) => sum + item.lineTotal, 0) * 100) /
      100,
    [hydratedItems]
  );

  const activePromo = useMemo(
    () =>
      appliedPromoCode
        ? RESTAURANT_CONFIG.promoCodes.find((p) => p.code === appliedPromoCode) ?? null
        : null,
    [appliedPromoCode]
  );

  const discount = useMemo(() => {
    if (!activePromo || subtotal === 0) {
      return 0;
    }
    return Math.round(subtotal * (activePromo.discountPercent / 100) * 100) / 100;
  }, [activePromo, subtotal]);

  const discountedSubtotal = Math.max(0, subtotal - discount);

  const freeDeliveryRemaining = Math.max(
    0,
    Math.round((RESTAURANT_CONFIG.freeDeliveryThreshold - discountedSubtotal) * 100) / 100
  );
  const freeDeliveryUnlocked =
    fulfillmentMode === 'delivery' &&
    discountedSubtotal >= RESTAURANT_CONFIG.freeDeliveryThreshold &&
    hydratedItems.length > 0;
  const freeDeliveryProgress = Math.min(
    100,
    (discountedSubtotal / RESTAURANT_CONFIG.freeDeliveryThreshold) * 100
  );

  const packagingFee = hydratedItems.length === 0 ? 0 : RESTAURANT_CONFIG.packagingFee;
  const deliveryFee =
    hydratedItems.length === 0 || fulfillmentMode === 'pickup' || freeDeliveryUnlocked
      ? 0
      : RESTAURANT_CONFIG.deliveryFee;
  const tax =
    hydratedItems.length === 0
      ? 0
      : Math.round(discountedSubtotal * RESTAURANT_CONFIG.taxRate * 100) / 100;
  const total =
    Math.round((discountedSubtotal + packagingFee + deliveryFee + tax) * 100) / 100;

  const favoriteDishes = useMemo(
    () => MENU_DISHES.filter((dish) => favoriteIds.includes(dish.id)),
    [favoriteIds]
  );

  return {
    items: hydratedItems,
    bagCount,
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
    fulfillmentMode,
    setFulfillmentMode,
    favoriteIds,
    favoriteDishes,
    lastReservation,
    setLastReservation,
    addDishToBag,
    updateItemQuantity,
    removeItem,
    clearBag,
    toggleFavorite,
    applyPromoCode,
    removePromoCode,
  };
}
