export type MenuCategory =
  | 'All'
  | 'Starters'
  | 'Main Course'
  | 'Wood-Fired & Grill'
  | 'Artisanal Desserts'
  | 'Beverages';

export type DietaryTag =
  | 'Vegetarian'
  | 'Vegan'
  | 'Gluten-Free'
  | "Chef's Signature"
  | 'Spicy';

export type FulfillmentMode = 'delivery' | 'pickup';

export type SpiceLevel = 'Mild' | 'Medium' | 'Warm Heat' | 'Fiery';

export type SeatingPreference = 'Indoor' | 'Patio' | "Chef's Counter";

export interface PortionOption {
  id: string;
  label: string;
  detail: string;
  priceDelta: number;
}

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
}

export interface GuestReview {
  id: string;
  author: string;
  context: string;
  rating: number;
  comment: string;
}

export interface MenuDish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  ingredients: string;
  price: number;
  prepMinutes: number;
  dietaryTags: DietaryTag[];
  spiceLevelDefault: SpiceLevel;
  hasSpiceSelector: boolean;
  isFeaturedSpecial: boolean;
  image?: string;
  imageAlt?: string;
  portions: PortionOption[];
  addOns: AddOnOption[];
}

export interface OrderLineItem {
  lineId: string;
  dishId: string;
  portionLabel: string;
  spiceLevel: SpiceLevel;
  addOnLabels: string[];
  addOnTotal: number;
  unitPrice: number;
  instructions: string;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  fulfillmentMode: FulfillmentMode;
  estimateMinutes: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  addressOrNote: string;
  items: Array<{
    name: string;
    portionLabel: string;
    spiceLevel: SpiceLevel;
    addOnLabels: string[];
    instructions: string;
    quantity: number;
    lineTotal: number;
  }>;
  subtotal: number;
  discount: number;
  promoCode: string | null;
  packagingFee: number;
  deliveryFee: number;
  tax: number;
  total: number;
}

export interface TableReservation {
  confirmationCode: string;
  partySize: number;
  date: string;
  timeSlot: string;
  seating: SeatingPreference;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialNotes: string;
  createdAt: string;
}
