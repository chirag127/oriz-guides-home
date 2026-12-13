// Build-time glossary. remark-glossary wraps the first use of each term in a post with a popover,
// and /glossary/ lists every entry. Definitions are short and general; posts carry the sourced detail.

export interface GlossaryEntry {
  readonly id: string;
  readonly term: string;
  /** Whole-word, case-sensitive patterns that count as a use of the term in post text. */
  readonly match: readonly string[];
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'spf',
    term: 'SPF (sun protection factor)',
    match: ['SPF'],
    definition:
      'How much more UVB light it takes to redden skin wearing the sunscreen than bare skin, measured in a lab at 2 mg of sunscreen per square centimetre.',
  },
  {
    id: 'pa',
    term: 'PA rating',
    match: ['PA'],
    definition:
      'A grade for UVA protection used on Japanese, Korean and many Indian labels, shown as PA+ to PA++++. More plus signs mean more UVA protection.',
  },
  {
    id: 'uva',
    term: 'UVA',
    match: ['UVA'],
    definition:
      'Longer-wave ultraviolet light (320 to 400 nm). It drives tanning, pigment and skin ageing, and passes through glass.',
  },
  {
    id: 'uvb',
    term: 'UVB',
    match: ['UVB'],
    definition:
      'Shorter-wave ultraviolet light (290 to 320 nm) that causes sunburn. SPF measures protection against it.',
  },
  {
    id: 'bis',
    term: 'BIS (Bureau of Indian Standards)',
    match: ['BIS'],
    definition:
      "India's national standards body. It writes Indian Standards and runs certification schemes such as gold hallmarking and the ISI and Standard Marks.",
  },
  {
    id: 'huid',
    term: 'HUID (Hallmark Unique Identification)',
    match: ['HUID'],
    definition:
      'A six-character code marked on each hallmarked gold article. You can check it in the BIS Care app to see the item type, purity and jeweller.',
  },
  {
    id: 'qco',
    term: 'QCO (Quality Control Order)',
    match: ['QCO'],
    definition:
      'A government order that makes a BIS standard compulsory for a product, so it cannot be sold without the BIS mark.',
  },
  {
    id: 'gst',
    term: 'GST (Goods and Services Tax)',
    match: ['GST'],
    definition:
      "India's tax on the supply of goods and services. Bills show it as CGST plus SGST, or as IGST.",
  },
  {
    id: 'mrp',
    term: 'MRP (maximum retail price)',
    match: ['MRP'],
    definition:
      'The highest price, including all taxes, at which a packaged product may be sold in India. It is printed on the pack under the Legal Metrology rules.',
  },
  {
    id: 'ccpa',
    term: 'CCPA (Central Consumer Protection Authority)',
    match: ['CCPA'],
    definition:
      'The regulator set up under the Consumer Protection Act, 2019. It acts against unfair trade practices and issued the 2023 guidelines on dark patterns.',
  },
  {
    id: 'nch',
    term: 'NCH (National Consumer Helpline)',
    match: ['NCH'],
    definition:
      'The government helpline for consumer complaints, on 1915 and online. It forwards complaints to companies before any case in a consumer commission.',
  },
  {
    id: 'asci',
    term: 'ASCI (Advertising Standards Council of India)',
    match: ['ASCI'],
    definition:
      'The advertising industry body that sets the code for ads in India, including the rules that influencers must label paid posts.',
  },
  {
    id: 'cdsco',
    term: 'CDSCO (Central Drugs Standard Control Organisation)',
    match: ['CDSCO'],
    definition:
      'The national regulator for medicines and cosmetics. It registers imported cosmetics under the Cosmetics Rules, 2020.',
  },
  {
    id: 'inci',
    term: 'INCI name',
    match: ['INCI'],
    definition:
      'International Nomenclature of Cosmetic Ingredients: the standard names used in ingredient lists, such as Aqua for water.',
  },
  {
    id: 'pao',
    term: 'PAO (period after opening)',
    match: ['PAO'],
    definition:
      'The open-jar symbol with a number of months, such as 12M. It tells you how long a cosmetic stays good after you first open it.',
  },
  {
    id: 'gsm',
    term: 'GSM (grams per square metre)',
    match: ['GSM'],
    definition: 'The weight of a fabric. A higher GSM usually means a thicker, heavier cloth.',
  },
  {
    id: 'aha',
    term: 'AHA (alpha hydroxy acid)',
    match: ['AHA', 'AHAs'],
    definition:
      'Water-soluble exfoliating acids such as glycolic and lactic acid. They loosen dead skin cells on the surface.',
  },
  {
    id: 'bha',
    term: 'BHA (beta hydroxy acid)',
    match: ['BHA'],
    definition: 'An oil-soluble exfoliating acid, usually salicylic acid. It can work inside oily pores.',
  },
  {
    id: 'edp',
    term: 'EDP (eau de parfum)',
    match: ['EDP'],
    definition:
      'A perfume with more fragrance oil than an eau de toilette, so it usually lasts longer. Exact strengths vary by brand.',
  },
  {
    id: 'edt',
    term: 'EDT (eau de toilette)',
    match: ['EDT'],
    definition: 'A lighter perfume concentration than eau de parfum. Exact strengths vary by brand.',
  },
  {
    id: 'gi-tag',
    term: 'GI tag (geographical indication)',
    match: ['GI tag', 'GI tags'],
    definition:
      'A registered name for a product tied to a place, such as Banarasi sarees or Kannauj attar. Only registered producers may use it.',
  },
];

const BY_ID = new Map(GLOSSARY.map((entry) => [entry.id, entry]));

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return BY_ID.get(id);
}

export function glossaryAnchor(id: string): string {
  return `term-${id}`;
}
