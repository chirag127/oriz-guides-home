import { SITE_URL } from './routes';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly url: string;
}

export type JsonLdObject = Record<string, unknown>;

const CTX = 'https://schema.org';

export const FOOD_SITE = {
  name: 'Oriz Food & Cooking',
  tagline:
    'Indian cooking science, food labels, cookware safety, fermentation, regional dishes and dining rights.',
  description:
    'Evidence-based guides on Indian cooking technique, FSSAI food labels, kitchen gear safety, fermentation science, regional cuisines and diner rights.',
} as const;

export function breadcrumbListJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': CTX,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildHomeJsonLd(): JsonLdObject[] {
  return [
    {
      '@context': CTX,
      '@type': 'WebSite',
      name: FOOD_SITE.name,
      url: SITE_URL,
      description: FOOD_SITE.description,
      inLanguage: 'en-IN',
    },
    breadcrumbListJsonLd([
      { name: 'Oriz', url: 'https://oriz.in/' },
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: 'Food & Cooking', url: SITE_URL },
    ]),
  ];
}

export function buildListingJsonLd(crumbs: readonly BreadcrumbItem[]): JsonLdObject[] {
  return [breadcrumbListJsonLd(crumbs)];
}

export interface PostJsonLdInput {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
  readonly author: string;
  readonly published: string;
  readonly updated: string;
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly faqs: readonly FaqItem[];
}

export function buildPostJsonLd(input: PostJsonLdInput): JsonLdObject[] {
  const url = new URL(`${input.slug}/`, SITE_URL).href;
  const nodes: JsonLdObject[] = [
    {
      '@context': CTX,
      '@type': 'Article',
      headline: input.title,
      description: input.description,
      url,
      mainEntityOfPage: url,
      datePublished: input.published,
      dateModified: input.updated,
      inLanguage: 'en-IN',
      author: { '@type': 'Person', name: input.author, url: 'https://chirag127.com/' },
      publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
    },
    breadcrumbListJsonLd(input.breadcrumbs),
  ];
  if (input.faqs.length > 0) {
    nodes.push({
      '@context': CTX,
      '@type': 'FAQPage',
      mainEntity: input.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }
  return nodes;
}
