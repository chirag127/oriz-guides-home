// Small JSON-LD builders for pages (schema.org).
import { AUTHOR_NAME, absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from './site';

export type Ld = Record<string, unknown>;

export function webSiteLd(): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
  };
}

export function breadcrumbLd(items: readonly { name: string; url: string }[]): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleLd(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName?: string;
}): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    image: absoluteUrl('/og-default.png'),
    author: { '@type': 'Person', name: input.authorName ?? AUTHOR_NAME },
    publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
  };
}

export function faqLd(items: readonly { question: string; answer: string }[]): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
