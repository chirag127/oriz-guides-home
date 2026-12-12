// The style hub taxonomy (16-hub plan, 2026-12-10): 8 categories, each with its subcategories.
// Content lives at content/<category>/<subcategory>/<slug>.mdx. URLs: /blog/style/<category>/<subcategory>/.

export interface Subcategory {
  readonly id: string;
  readonly title: string;
}

export interface Category {
  readonly id: string;
  readonly title: string;
  /** Short label for the sidebar and chips. */
  readonly short: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

function sub(id: string, title: string): Subcategory {
  return { id, title };
}

export const CATEGORIES: readonly Category[] = [
  {
    id: 'clothing-and-fit',
    title: 'Clothing, fit and fabrics',
    short: 'Clothing and fit',
    description:
      'Size charts, fabric labels, care symbols, ethnic wear, handloom marks, wardrobe planning and second-hand fashion.',
    subcategories: [
      sub('sizes-and-fit', 'Sizes and fit'),
      sub('fabrics-and-labels', 'Fabrics and labels'),
      sub('care-and-laundry', 'Care and laundry'),
      sub('ethnic-wear', 'Ethnic wear'),
      sub('handloom-and-gi', 'Handloom and GI'),
      sub('wardrobe-planning', 'Wardrobe planning'),
      sub('sustainable-and-secondhand', 'Sustainable and second-hand'),
    ],
  },
  {
    id: 'accessories',
    title: 'Shoes, bags, watches and accessories',
    short: 'Accessories',
    description:
      'Footwear sizes and BIS marks, watches, luggage rules, eyewear, small leather goods and spotting fakes.',
    subcategories: [
      sub('footwear', 'Footwear'),
      sub('watches', 'Watches'),
      sub('bags-and-luggage', 'Bags and luggage'),
      sub('eyewear-style', 'Eyewear style'),
      sub('belts-wallets-and-small-leather', 'Belts, wallets and small leather'),
      sub('authentication-and-resale', 'Authentication and resale'),
    ],
  },
  {
    id: 'jewellery-and-gold',
    title: 'Jewellery, gold and silver',
    short: 'Jewellery and gold',
    description:
      'Hallmarks and HUID checks, making charges and bills, old gold exchange, silver, diamonds and buying gold abroad.',
    subcategories: [
      sub('hallmarking-and-huid', 'Hallmarking and HUID'),
      sub('making-charges-and-bills', 'Making charges and bills'),
      sub('old-gold-exchange', 'Old gold exchange'),
      sub('silver-and-platinum', 'Silver and platinum'),
      sub('diamonds-and-gemstones', 'Diamonds and gemstones'),
      sub('fashion-and-imitation-jewellery', 'Fashion and imitation jewellery'),
      sub('buying-gold-abroad', 'Buying gold abroad'),
    ],
  },
  {
    id: 'smart-shopping',
    title: 'Smart shopping, sales and buyer protection',
    short: 'Smart shopping',
    description:
      'Sale tricks, offer stacking, returns and refunds, dark patterns, dispute evidence, quick commerce, imports and subscriptions.',
    subcategories: [
      sub('sales-and-festive-deals', 'Sales and festive deals'),
      sub('cards-and-offer-stacking', 'Cards and offer stacking'),
      sub('returns-and-refunds', 'Returns and refunds'),
      sub('dark-patterns-and-fake-reviews', 'Dark patterns and fake reviews'),
      sub('disputes-and-evidence', 'Disputes and evidence'),
      sub('quick-commerce-and-delivery', 'Quick commerce and delivery'),
      sub('cross-border-shopping', 'Cross-border shopping'),
      sub('subscriptions-and-mandates', 'Subscriptions and mandates'),
    ],
  },
  {
    id: 'skincare',
    title: 'Skincare',
    short: 'Skincare',
    description:
      'Routines for Indian weather, sunscreen labels, cosmetic actives, body care, global trends and dupes.',
    subcategories: [
      sub('routines-by-skin-type', 'Routines by skin type'),
      sub('sunscreen', 'Sunscreen'),
      sub('actives-explained', 'Actives explained'),
      sub('body-care', 'Body care'),
      sub('k-beauty-and-global-trends', 'K-beauty and global trends'),
      sub('dupes-and-budget', 'Dupes and budget'),
    ],
  },
  {
    id: 'hair-and-makeup',
    title: 'Hair, makeup and nails',
    short: 'Hair and makeup',
    description:
      'Hair care for hard water, dyes and henna safety, styling tools, makeup basics, bridal beauty and nails.',
    subcategories: [
      sub('hair-care', 'Hair care'),
      sub('hair-colour-and-treatments', 'Hair colour and treatments'),
      sub('hair-styling-and-tools', 'Hair styling and tools'),
      sub('makeup-basics', 'Makeup basics'),
      sub('bridal-and-festive-beauty', 'Bridal and festive beauty'),
      sub('nails', 'Nails'),
    ],
  },
  {
    id: 'grooming-and-fragrance',
    title: "Men's grooming and fragrance",
    short: 'Grooming and fragrance',
    description:
      'Beard and shaving, simple routines for men, perfume basics, attar, fragrance clones and deodorants.',
    subcategories: [
      sub('beard-and-shaving', 'Beard and shaving'),
      sub('mens-skin-and-hair', "Men's skin and hair"),
      sub('fragrance-basics', 'Fragrance basics'),
      sub('attar-and-indian-perfumery', 'Attar and Indian perfumery'),
      sub('fragrance-dupes-and-buying', 'Fragrance dupes and buying'),
      sub('deodorants-and-hygiene', 'Deodorants and hygiene'),
    ],
  },
  {
    id: 'beauty-labels-and-safety',
    title: 'Beauty labels, ingredients and claims',
    short: 'Beauty labels and safety',
    description:
      'Ingredient lists, cosmetic rules in India and abroad, green claims, influencer ads, expiry symbols and fake imports.',
    subcategories: [
      sub('reading-ingredient-lists', 'Reading ingredient lists'),
      sub('cosmetic-rules-india-vs-world', 'Cosmetic rules: India vs the world'),
      sub('claims-and-greenwashing', 'Claims and greenwashing'),
      sub('influencers-and-ads', 'Influencers and ads'),
      sub('expiry-storage-and-patch-tests', 'Expiry, storage and patch tests'),
      sub('fakes-and-imports', 'Fakes and imports'),
    ],
  },
];

const BY_ID = new Map(CATEGORIES.map((category) => [category.id, category]));

export function getCategory(id: string): Category | undefined {
  return BY_ID.get(id);
}

export function getSubcategory(categoryId: string, subId: string): Subcategory | undefined {
  return BY_ID.get(categoryId)?.subcategories.find((item) => item.id === subId);
}

export function categoryHref(categoryId: string): string {
  return `/${categoryId}/`;
}

export function subcategoryHref(categoryId: string, subId: string): string {
  return `/${categoryId}/${subId}/`;
}
