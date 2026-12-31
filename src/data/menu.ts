import heroTableImg from '../assets/images/hero_saffron_table_1798705672321.jpg';
import burrataImg from '../assets/images/dish_burrata_heirloom_1798705672145.jpg';
import seabassImg from '../assets/images/dish_saffron_seabass_1798705672895.jpg';
import lambImg from '../assets/images/dish_woodfired_lamb_1798705673327.jpg';
import pistachioTartImg from '../assets/images/dish_pistachio_tart_1798705675266.jpg';
import citrusSpritzImg from '../assets/images/dish_citrus_spritz_1798705676685.jpg';
import type {
  DietaryTag,
  GuestReview,
  MenuCategory,
  MenuDish,
  SpiceLevel,
} from '../types/store';

export const HERO_TABLE_MEDIA = {
  image: heroTableImg,
  alt: 'Wood-fired rosemary sourdough flatbread, golden saffron seafood risotto, and marinated Castelvetrano olives on a warm linen restaurant table',
  caption: 'Evening table · Wood-fired flatbread & saffron seafood risotto',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Starters',
  'Main Course',
  'Wood-Fired & Grill',
  'Artisanal Desserts',
  'Beverages',
];

export const DIETARY_FILTERS: DietaryTag[] = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  "Chef's Signature",
  'Spicy',
];

export const SPICE_LEVELS: SpiceLevel[] = ['Mild', 'Medium', 'Warm Heat', 'Fiery'];

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'heirloom-burrata-tartine',
    name: 'Charred Tomato & Burrata',
    category: 'Starters',
    description:
      'Creamy artisan burrata torn over blistered heirloom cherry tomatoes, basil oil, toasted pine nuts, and wood-grilled country sourdough.',
    ingredients: 'Burrata, heirloom cherry tomatoes, extra-virgin olive oil, basil, pine nuts, sourdough',
    price: 18,
    prepMinutes: 10,
    dietaryTags: ['Vegetarian', "Chef's Signature"],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: false,
    isFeaturedSpecial: true,
    image: burrataImg,
    imageAlt: 'Torn creamy burrata with charred heirloom cherry tomatoes, basil oil, pine nuts, and grilled sourdough on stoneware',
    portions: [
      {id: 'std', label: 'Table Share', detail: 'Serves 1–2', priceDelta: 0},
      {id: 'lg', label: 'Generous Plate', detail: 'Double burrata + 2 slices', priceDelta: 8},
    ],
    addOns: [
      {id: 'sourdough', label: 'Extra grilled sourdough', price: 3.5},
      {id: 'prosciutto', label: 'Aged Parma prosciutto', price: 6},
      {id: 'chili-oil', label: 'Calabrian chili oil drizzle', price: 1.5},
    ],
  },
  {
    id: 'saffron-seabass-risotto',
    name: 'Saffron Fennel Sea Bass',
    category: 'Main Course',
    description:
      'Crispy-skin Mediterranean sea bass set over velvety carnaroli risotto steeped in Spanish saffron threads, sweet braised fennel, and charred lemon.',
    ingredients: 'Line-caught sea bass, carnaroli rice, saffron, fennel, herb oil, lemon',
    price: 36,
    prepMinutes: 22,
    dietaryTags: ['Gluten-Free', "Chef's Signature"],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: true,
    isFeaturedSpecial: true,
    image: seabassImg,
    imageAlt: 'Crispy-skin pan-seared Mediterranean sea bass fillet over golden saffron risotto with charred lemon',
    portions: [
      {id: 'std', label: 'Single Fillet', detail: '190 g fillet & risotto', priceDelta: 0},
      {id: 'lg', label: "Chef's Feast", detail: '280 g fillet & saffron broth', priceDelta: 12},
    ],
    addOns: [
      {id: 'prawns', label: 'Charred wild tiger prawns (3)', price: 11},
      {id: 'greens', label: 'Lemon-garlic broccolini', price: 7},
      {id: 'olive-oil', label: 'Side of cold-pressed harvest oil', price: 2},
    ],
  },
  {
    id: 'harissa-lamb-chops',
    name: 'Wood-Fired Harissa Lamb',
    category: 'Wood-Fired & Grill',
    description:
      'Prime pasture-raised lamb chops seared over olive wood coals with saffron harissa glaze, smoky whipped labneh, heirloom carrots, and sesame dukkah.',
    ingredients: 'Lamb rack chops, saffron harissa, pomegranate molasses, labneh, baby carrots, dukkah',
    price: 42,
    prepMinutes: 24,
    dietaryTags: ['Gluten-Free', "Chef's Signature", 'Spicy'],
    spiceLevelDefault: 'Warm Heat',
    hasSpiceSelector: true,
    isFeaturedSpecial: true,
    image: lambImg,
    imageAlt: 'Wood-fired charred lamb chops glazed with saffron harissa beside whipped labneh and roasted carrots',
    portions: [
      {id: 'std', label: 'Three Chops', detail: 'Classic dinner portion', priceDelta: 0},
      {id: 'lg', label: 'Five Chops', detail: 'Sharing platter for two', priceDelta: 18},
    ],
    addOns: [
      {id: 'flatbread', label: 'Wood-fired rosemary flatbread', price: 6},
      {id: 'labneh', label: 'Extra smoky whipped labneh', price: 4},
      {id: 'harissa', label: 'House rose harissa jar (4 oz)', price: 5},
    ],
  },
  {
    id: 'saffron-pistachio-cheesecake',
    name: 'Saffron Pistachio Basque',
    category: 'Artisanal Desserts',
    description:
      'Caramelized custard cheesecake infused with golden saffron, crowned with honey-roasted black figs, crushed Bronte pistachios, and blossom honey.',
    ingredients: 'Farmhouse cream cheese, saffron, eggs, black figs, Bronte pistachios, wildflower honey',
    price: 14,
    prepMinutes: 6,
    dietaryTags: ['Vegetarian', 'Gluten-Free', "Chef's Signature"],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: false,
    isFeaturedSpecial: true,
    image: pistachioTartImg,
    imageAlt: 'Caramelized saffron Basque cheesecake slice topped with honeyed black figs and crushed green pistachios',
    portions: [
      {id: 'std', label: 'Single Slice', detail: 'Individual plating', priceDelta: 0},
      {id: 'lg', label: 'Duo Tasting', detail: 'Two slices for sharing', priceDelta: 11},
    ],
    addOns: [
      {id: 'creme', label: 'Orange-blossom crème fraîche', price: 2.5},
      {id: 'espresso', label: 'Paired single-origin espresso', price: 4.5},
    ],
  },
  {
    id: 'blood-orange-rosemary-spritz',
    name: 'Blood Orange & Rosemary Spritz',
    category: 'Beverages',
    description:
      'Pressed Sicilian blood orange, bitter citrus botanical aperitivo, charred garden rosemary, and crisp mineral fizz served over hand-cut ice.',
    ingredients: 'Blood orange juice, botanical aperitivo, rosemary sprig, sparkling mineral water',
    price: 13,
    prepMinutes: 4,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: false,
    isFeaturedSpecial: true,
    image: citrusSpritzImg,
    imageAlt: 'Sparkling blood orange rosemary aperitivo spritz with dehydrated orange wheel on travertine stone',
    portions: [
      {id: 'std', label: 'Single Glass', detail: 'Zero-proof botanical', priceDelta: 0},
      {id: 'carafe', label: 'Table Carafe', detail: 'Pours 4 chilled glasses', priceDelta: 29},
    ],
    addOns: [
      {id: 'rosemary', label: 'Extra dehydrated blood orange', price: 1},
      {id: 'olives', label: 'Marinated Castelvetrano olives', price: 6},
    ],
  },
  {
    id: 'olive-oil-flatbread-meze',
    name: 'Saffron Risotto & Flatbread Board',
    category: 'Main Course',
    description:
      'Our house signature table spread pairing golden seafood-saffron risotto with blistered rosemary flatbread, lemon zest, and citrus-marinated olives.',
    ingredients: 'Carnaroli rice, saffron, mussels, prawns, sourdough flatbread, Castelvetrano olives',
    price: 38,
    prepMinutes: 25,
    dietaryTags: ["Chef's Signature"],
    spiceLevelDefault: 'Medium',
    hasSpiceSelector: true,
    isFeaturedSpecial: true,
    image: heroTableImg,
    imageAlt: 'Blistered rosemary flatbread, golden saffron seafood risotto bowl, and marinated green olives on linen table',
    portions: [
      {id: 'std', label: 'For Two', detail: 'Board + risotto bowl', priceDelta: 0},
      {id: 'lg', label: 'For Four', detail: 'Double flatbread & risotto', priceDelta: 28},
    ],
    addOns: [
      {id: 'hummus', label: 'Smoked garlic hummus', price: 5.5},
      {id: 'chili', label: 'Chili-orange marinated olives', price: 4.5},
    ],
  },
  {
    id: 'castelvetrano-olives-flatbread',
    name: 'Warm Olives & Rosemary Flatbread',
    category: 'Starters',
    description:
      'Castelvetrano and Gaeta olives warmed with orange peel, fennel seed, and crushed chili alongside blistered wood-oven flatbread.',
    ingredients: 'Green & black olives, orange zest, fennel seed, rosemary sourdough, olive oil',
    price: 13,
    prepMinutes: 8,
    dietaryTags: ['Vegan', 'Spicy'],
    spiceLevelDefault: 'Medium',
    hasSpiceSelector: true,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Regular Bowl', detail: 'Served warm', priceDelta: 0},
      {id: 'lg', label: 'Table Platter', detail: 'Double olives + 2 breads', priceDelta: 9},
    ],
    addOns: [
      {id: 'zaatar', label: 'Whipped lemon-za’atar butter', price: 3},
      {id: 'gluten-free', label: 'Seeded chickpea flatbread', price: 2.5},
    ],
  },
  {
    id: 'charred-cauliflower-tahini',
    name: 'Roasted Cauliflower & Saffron Tahini',
    category: 'Starters',
    description:
      'Whole-roasted cauliflower florets brushed with turmeric olive oil over silky saffron tahini, crispy chickpeas, pomegranate jewels, and mint.',
    ingredients: 'Cauliflower, tahini, saffron, lemon, chickpeas, pomegranate, dill, mint',
    price: 16,
    prepMinutes: 14,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: true,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Starter Plate', detail: 'Serves 1–2', priceDelta: 0},
      {id: 'lg', label: 'Main Bowl', detail: 'Added herbed farro & greens', priceDelta: 8},
    ],
    addOns: [
      {id: 'zhug', label: 'Emerald jalapeño zhug sauce', price: 2},
      {id: 'almonds', label: 'Toasted Marcona almonds', price: 3.5},
    ],
  },
  {
    id: 'sumac-grilled-octopus',
    name: 'Ember-Charred Sumac Octopus',
    category: 'Wood-Fired & Grill',
    description:
      'Slow-braised Spanish octopus finished over glowing olive wood embers with crispy fingerling potatoes, caper-lemon dressing, and smoky paprika.',
    ingredients: 'Octopus, fingerling potatoes, sumac, capers, Aleppo pepper, parsley oil',
    price: 29,
    prepMinutes: 18,
    dietaryTags: ['Gluten-Free', 'Spicy'],
    spiceLevelDefault: 'Warm Heat',
    hasSpiceSelector: true,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Dinner Portion', detail: 'With warm potatoes', priceDelta: 0},
      {id: 'lg', label: 'Double Char', detail: 'Extra tentacle + salsa verde', priceDelta: 14},
    ],
    addOns: [
      {id: 'aioli', label: 'Saffron garlic aioli', price: 2.5},
      {id: 'bread', label: 'Charred lemon sourdough', price: 3.5},
    ],
  },
  {
    id: 'truffle-lemon-orzo',
    name: 'Lemon Herb Orzo & Wild Mushrooms',
    category: 'Main Course',
    description:
      'Creamy cast-iron toasted orzo tossed with roasted chanterelle and maitake mushrooms, preserved lemon rind, thyme, and aged sheep pecorino.',
    ingredients: 'Orzo pasta, wild mushrooms, preserved lemon, thyme, olive oil, aged pecorino',
    price: 26,
    prepMinutes: 18,
    dietaryTags: ['Vegetarian'],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: true,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Classic Bowl', detail: 'Single entrée', priceDelta: 0},
      {id: 'lg', label: 'Family Skillet', detail: 'Serves 2–3 guests', priceDelta: 16},
    ],
    addOns: [
      {id: 'egg', label: 'Poached pasture egg', price: 3},
      {id: 'truffle', label: 'Shaved black truffle oil', price: 4},
    ],
  },
  {
    id: 'cardamom-olive-oil-cake',
    name: 'Cardamom & Citrus Olive Oil Cake',
    category: 'Artisanal Desserts',
    description:
      'Tender late-harvest olive oil sponge steeped in green cardamom and orange zest, served slightly warm with whipped mascarpone and toasted sesame brittle.',
    ingredients: 'Olive oil, almond flour, green cardamom, orange zest, mascarpone, sesame',
    price: 12,
    prepMinutes: 5,
    dietaryTags: ['Vegetarian'],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: false,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Warm Slice', detail: 'Individual serving', priceDelta: 0},
      {id: 'lg', label: 'With Gelato', detail: 'Add pistachio gelato scoop', priceDelta: 4.5},
    ],
    addOns: [
      {id: 'honey', label: 'Extra thyme blossom honey', price: 1.5},
      {id: 'tea', label: 'Fresh Moroccan mint tea', price: 5},
    ],
  },
  {
    id: 'mint-cucumber-tonic',
    name: 'Garden Mint & Meyer Lemon Tonic',
    category: 'Beverages',
    description:
      'Muddled orchard mint, pressed Meyer lemon, dry botanical tonic, and a ribbon of crisp Persian cucumber finished with flaky sea salt.',
    ingredients: 'Meyer lemon, Persian cucumber, fresh mint, quinine tonic, sea salt',
    price: 9,
    prepMinutes: 3,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    spiceLevelDefault: 'Mild',
    hasSpiceSelector: false,
    isFeaturedSpecial: false,
    portions: [
      {id: 'std', label: 'Tall Highball', detail: 'Chilled over pebble ice', priceDelta: 0},
      {id: 'pitcher', label: 'Table Pitcher', detail: 'Serves 4 glasses', priceDelta: 19},
    ],
    addOns: [
      {id: 'ginger', label: 'Spicy ginger infusion', price: 1.5},
      {id: 'citrus', label: 'Extra charred lemon wheel', price: 0.75},
    ],
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    author: 'Sofia Morales',
    context: 'Friday Patio Dinner',
    rating: 5,
    comment:
      'The wood-fired harissa lamb arrived over glowing rosemary smoke with the silkiest labneh we have ever tasted. Ordering online for pickup a week later was just as crisp.',
  },
  {
    id: 'r2',
    author: 'Daniel Lindholm',
    context: "Chef's Counter Tasting",
    rating: 5,
    comment:
      'Sitting opposite the olive-wood hearth while saffron sea bass came straight off the cast iron felt effortless and unhurried. The pistachio Basque cake is mandatory.',
  },
  {
    id: 'r3',
    author: 'Priya Nair',
    context: 'Online Family Order',
    rating: 5,
    comment:
      'Everything stayed hot and thoughtfully packed—even the sourdough stayed blistered on arrival. Customization made balancing vegan and spicy plates simple.',
  },
];

export const RESERVATION_TIME_SLOTS = [
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:45 PM',
  '7:15 PM',
  '7:45 PM',
  '8:15 PM',
  '8:45 PM',
  '9:15 PM',
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
