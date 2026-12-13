// Pure helpers over the post list: listings, pagination and build-time related posts.
import { CATEGORIES, type Category, type Subcategory } from '../taxonomy';

export interface PostLike {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly updated: string;
}

/** Pillar guides first, then newest. */
export function sortForListing<T extends PostLike>(posts: readonly T[]): T[] {
  return [...posts].sort(
    (a, b) =>
      Number(b.type === 'pillar') - Number(a.type === 'pillar') ||
      b.updated.localeCompare(a.updated) ||
      a.title.localeCompare(b.title),
  );
}

export function inCategory<T extends PostLike>(posts: readonly T[], categoryId: string): T[] {
  return sortForListing(posts.filter((post) => post.category === categoryId));
}

export function inSubcategory<T extends PostLike>(
  posts: readonly T[],
  categoryId: string,
  subId: string,
): T[] {
  return sortForListing(posts.filter((post) => post.category === categoryId && post.subcategory === subId));
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size));
}

export function paginate<T>(items: readonly T[], page: number, size: number): T[] {
  if (!Number.isInteger(page) || page < 1) throw new Error(`Invalid page ${page}`);
  return items.slice((page - 1) * size, page * size);
}

/** Subcategories that have at least one post, in taxonomy order, with their post counts. */
export function activeSubcategories(
  posts: readonly PostLike[],
  category: Category,
): { sub: Subcategory; count: number }[] {
  return category.subcategories
    .map((sub) => ({
      sub,
      count: posts.filter((post) => post.category === category.id && post.subcategory === sub.id).length,
    }))
    .filter((entry) => entry.count > 0);
}

export function activeCategories(posts: readonly PostLike[]): { category: Category; count: number }[] {
  return CATEGORIES.map((category) => ({
    category,
    count: posts.filter((post) => post.category === category.id).length,
  })).filter((entry) => entry.count > 0);
}

/**
 * Related posts, computed at build time: same subcategory scores 3, same category 1, each shared tag 2,
 * and the category's pillar guide gets 2 more. Ties go to the newer post.
 */
export function relatedPosts<T extends PostLike>(post: PostLike, posts: readonly T[], limit = 4): T[] {
  const tags = new Set(post.tags);
  return posts
    .filter((other) => other.slug !== post.slug)
    .map((other) => {
      let score = 0;
      if (other.category === post.category) score += 1;
      if (other.category === post.category && other.subcategory === post.subcategory) score += 3;
      if (other.category === post.category && other.type === 'pillar') score += 2;
      for (const tag of other.tags) if (tags.has(tag)) score += 2;
      return { other, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.other.updated.localeCompare(a.other.updated))
    .slice(0, limit)
    .map((entry) => entry.other);
}
