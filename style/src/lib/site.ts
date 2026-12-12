// Site constants shared by pages, the shell, SEO and the build scripts.
// The hub is served at oriz.in/blog/style/ by its own static Worker (assets.base_path = BASE_PATH).

export const HUB = 'style';
export const BASE_PATH = '/blog/style';
export const SITE_ORIGIN = 'https://oriz.in';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const SITE_NAME = 'Oriz Style';
export const SITE_TAGLINE = 'Fashion, beauty and smart shopping guides for India';
export const SITE_DESCRIPTION =
  'Sourced, plain-language guides on clothes and fit, accessories, jewellery and gold, skincare, hair, grooming, beauty labels and buyer protection in India.';
export const AUTHOR_NAME = 'Chirag Singhal';
export const REPO_URL = 'https://github.com/chirag127/oriz-blog-style';
export const PRIVACY_URL = 'https://oriz.in/legal/privacy/';

/** Posts per listing page. Page 1 lives at the listing URL, later pages at `<listing>/page/<n>/`. */
export const PAGE_SIZE = 12;

/** All 16 blog hubs on oriz.in. Links to another hub leave this Worker, so they become absolute URLs. */
export const BLOG_HUBS: readonly string[] = [
  'invest',
  'tax',
  'banking',
  'careers',
  'business',
  'tech',
  'ai',
  'gov',
  'learn',
  'health',
  'family',
  'home',
  'food',
  'travel',
  'style',
  'leisure',
];

/** Path inside this site (without the base path) to the full public path, for plain `<a>` tags. */
export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Path inside this site to the canonical absolute URL on oriz.in. */
export function absoluteUrl(path: string): string {
  return new URL(path.replace(/^\//, ''), SITE_URL).href;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
