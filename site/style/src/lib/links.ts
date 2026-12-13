// Maps links written in posts to real URLs. Posts link other posts as /blog/<slug>/ and hubs as /blog/<hub>/.
// This Worker serves only /blog/style/, so this hub's posts become /blog/style/<slug>/ (client links) and
// everything else on oriz.in becomes an absolute URL. Unknown /blog/ links fail the build.
import { BLOG_HUBS, HUB, SITE_ORIGIN } from './site';
import { getCategory, getSubcategory } from './taxonomy';

export type ResolvedLink =
  | { readonly kind: 'internal'; readonly path: string }
  | { readonly kind: 'external'; readonly href: string }
  | { readonly kind: 'anchor'; readonly href: string };

const SCHEME = /^[a-z][a-z0-9+.-]*:/i;

export function resolveContentHref(href: string, postSlugs: ReadonlySet<string>): ResolvedLink {
  if (href.startsWith('#')) return { kind: 'anchor', href };
  if (SCHEME.test(href) || href.startsWith('//')) return { kind: 'external', href };
  if (!href.startsWith('/')) throw new Error(`Relative link "${href}" is not allowed; start it with /blog/.`);

  const hashAt = href.indexOf('#');
  const hash = hashAt >= 0 ? href.slice(hashAt) : '';
  const path = (hashAt >= 0 ? href.slice(0, hashAt) : href).split('?')[0] ?? '';
  const parts = path.split('/').filter(Boolean);

  if (parts[0] !== 'blog') return { kind: 'external', href: `${SITE_ORIGIN}${href}` };
  const [, first, ...rest] = parts;
  if (!first) return { kind: 'external', href: `${SITE_ORIGIN}/blog/${hash}` };

  if (first === HUB) {
    const [category, sub, ...extra] = rest;
    if (category && !getCategory(category)) throw new Error(`Link "${href}": unknown category "${category}"`);
    if (category && sub && !getSubcategory(category, sub))
      throw new Error(`Link "${href}": unknown subcategory "${sub}"`);
    if (extra.length > 0) throw new Error(`Link "${href}": too many path segments`);
    const inner = rest.length > 0 ? `/${rest.join('/')}/` : '/';
    return { kind: 'internal', path: `${inner}${hash}` };
  }
  if (BLOG_HUBS.includes(first)) {
    const tail = rest.length > 0 ? `${rest.join('/')}/` : '';
    return { kind: 'external', href: `${SITE_ORIGIN}/blog/${first}/${tail}${hash}` };
  }
  if (rest.length === 0 && postSlugs.has(first)) return { kind: 'internal', path: `/${first}/${hash}` };
  throw new Error(`Link "${href}" points to no post in this hub and no known blog hub.`);
}
