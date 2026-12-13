// Build-time JSON-LD for posts and the hub home. Breadcrumb lists come from the oriz-shell BaseLayout.
import type { Post } from './posts';
import { AUTHOR_NAME, AUTHOR_URL, HUB_NAME, hubUrl, ORIGIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export type JsonLd = Record<string, unknown>;

const CONTEXT = 'https://schema.org';

export function hubJsonLd(): JsonLd[] {
  return [
    {
      '@context': CONTEXT,
      '@type': 'WebSite',
      name: `${SITE_NAME} (${HUB_NAME})`,
      url: SITE_URL,
      description: SITE_TAGLINE,
      inLanguage: 'en-IN',
    },
  ];
}

export function postJsonLd(post: Post, faqs: readonly FaqItem[]): JsonLd[] {
  const url = hubUrl(`${post.slug}/`);
  const nodes: JsonLd[] = [
    {
      '@context': CONTEXT,
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: post.published,
      dateModified: post.updated,
      inLanguage: 'en-IN',
      image: hubUrl('og-default.svg'),
      author: { '@type': 'Person', name: post.author || AUTHOR_NAME, url: AUTHOR_URL },
      publisher: { '@type': 'Organization', name: 'Oriz', url: `${ORIGIN}/` },
    },
  ];
  if (faqs.length > 0) {
    nodes.push({
      '@context': CONTEXT,
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }
  return nodes;
}
