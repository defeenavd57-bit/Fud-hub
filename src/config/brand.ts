export interface PromoCodeConfig {
  code: string;
  discountPercent: number;
  label: string;
}

export const RESTAURANT_CONFIG = {
  name: 'Saffron & Olive',
  legalName: 'Saffron & Olive Kitchen LLC',
  tagline: 'Wood-fired Mediterranean plates shaped by orchard olive oil and wild saffron.',
  kitchenStatus: 'Open Now · Delivering in 30–40 mins',
  pickupEstimate: '18–25 mins',
  deliveryEstimate: '30–40 mins',
  address: {
    street: '418 Valencia Terrace',
    cityLine: 'San Francisco, CA 94103',
    neighborhood: 'Mission Corridor',
  },
  phone: '(415) 555-0194',
  email: 'tables@saffronandolive.kitchen',
  copyrightYear: 2026,
  currencySymbol: '$',
  freeDeliveryThreshold: 60,
  deliveryFee: 5.5,
  packagingFee: 2.0,
  taxRate: 0.085,
  hours: [
    {days: 'Tue – Thu', time: '5:00 PM – 10:00 PM'},
    {days: 'Fri – Sat', time: '12:00 PM – 11:00 PM'},
    {days: 'Sunday', time: '12:00 PM – 9:30 PM'},
    {days: 'Monday', time: 'Closed for prep'},
  ],
  promoCodes: [
    {
      code: 'FEAST15',
      discountPercent: 15,
      label: '15% off your online feast',
    },
    {
      code: 'WELCOME10',
      discountPercent: 10,
      label: '10% off your first order',
    },
  ] as PromoCodeConfig[],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://x.com',
  },
} as const;
