export type ProductCard = {
  name: string;
  bestFor: string;
  lookFor: string[];
  /** Amazon search query. Never an invented ASIN. */
  amazonQuery: string;
};

export type Subsection = {
  h3: string;
  body: string[];
  list?: string[];
};

export type Section = {
  h2: string;
  body: string[];
  list?: string[];
  subsections?: Subsection[];
  products?: ProductCard[];
};

export type Faq = { q: string; a: string };

export type Article = {
  slug: string;
  /** Author slug from lib/content/authors.ts */
  author: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string;
  sections: Section[];
  faqs: Faq[];
  /** When true, the post shows the Amazon Associate disclosure and product cards. */
  affiliate?: boolean;
};

export type PriceRow = {
  option: string;
  typicalRange: string;
  bestFor: string;
};

export type CostGuide = Article & {
  priceRows: PriceRow[];
  quickAnswer: string;
};
