// Every page under the catch-all route app/[...path]: posts at /<slug>/ and the paginated listings.
// Listing page 1 lives at the listing URL; later pages at <listing>/page/<n>/.
import type { Post } from './content/load';
import { activeCategories, activeSubcategories, inCategory, inSubcategory, pageCount } from './content/query';
import { PAGE_SIZE } from './site';
import { type Category, getCategory, getSubcategory, type Subcategory } from './taxonomy';

export type Route =
  | { readonly kind: 'post'; readonly post: Post }
  | { readonly kind: 'home'; readonly page: number }
  | { readonly kind: 'category'; readonly category: Category; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: Category;
      readonly sub: Subcategory;
      readonly page: number;
    };

export function listingPath(base: string, page: number): string {
  return page <= 1 ? base : `${base}page/${page}/`;
}

function pages(total: number): number[] {
  const count = pageCount(total, PAGE_SIZE);
  return Array.from({ length: Math.max(0, count - 1) }, (_, index) => index + 2);
}

/** All catch-all paths, for generateStaticParams. */
export function routePaths(posts: readonly Post[]): string[][] {
  const out: string[][] = posts.map((post) => [post.slug]);
  for (const n of pages(posts.length)) out.push(['page', String(n)]);
  for (const { category, count } of activeCategories(posts)) {
    out.push([category.id]);
    for (const n of pages(count)) out.push([category.id, 'page', String(n)]);
    for (const { sub, count: subCount } of activeSubcategories(posts, category)) {
      out.push([category.id, sub.id]);
      for (const n of pages(subCount)) out.push([category.id, sub.id, 'page', String(n)]);
    }
  }
  return out;
}

function pageNumber(value: string | undefined, total: number): number | undefined {
  if (!value || !/^[1-9]\d*$/.test(value)) return undefined;
  const page = Number(value);
  return page >= 2 && page <= pageCount(total, PAGE_SIZE) ? page : undefined;
}

export function resolveRoute(path: readonly string[], posts: readonly Post[]): Route | undefined {
  const [a, b, c, d, ...extra] = path;
  if (!a || extra.length > 0) return undefined;

  if (a === 'page') {
    if (c) return undefined;
    const page = pageNumber(b, posts.length);
    return page ? { kind: 'home', page } : undefined;
  }

  const category = getCategory(a);
  if (!category) {
    if (b) return undefined;
    const post = posts.find((item) => item.slug === a);
    return post ? { kind: 'post', post } : undefined;
  }

  const categoryCount = inCategory(posts, a).length;
  if (categoryCount === 0) return undefined;
  if (!b) return { kind: 'category', category, page: 1 };
  if (b === 'page') {
    if (d) return undefined;
    const page = pageNumber(c, categoryCount);
    return page ? { kind: 'category', category, page } : undefined;
  }

  const sub = getSubcategory(a, b);
  if (!sub) return undefined;
  const subCount = inSubcategory(posts, a, b).length;
  if (subCount === 0) return undefined;
  if (!c) return { kind: 'subcategory', category, sub, page: 1 };
  if (c !== 'page') return undefined;
  const page = pageNumber(d, subCount);
  return page ? { kind: 'subcategory', category, sub, page } : undefined;
}
