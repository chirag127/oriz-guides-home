// Reads every post in content/ at build time. Runs only in Node (pages, sitemap, scripts, tests).
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { CATEGORIES, getCategory, getSubcategory } from '../taxonomy';
import { type Frontmatter, parseFrontmatter } from './schema';

export interface Post extends Frontmatter {
  /** Path relative to the repo, with forward slashes. */
  readonly file: string;
  readonly body: string;
  readonly words: number;
  readonly readingMinutes: number;
}

export const CONTENT_DIR = join(process.cwd(), 'content');

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function splitFrontmatter(source: string, file: string): { data: unknown; body: string } {
  const match = FRONTMATTER.exec(source);
  if (!match) throw new Error(`Missing YAML frontmatter in ${file}`);
  return { data: parseYaml(match[1] ?? ''), body: source.slice(match[0].length) };
}

/** Prose word count: code blocks, JSX tags and link targets are left out. */
export function countWords(body: string): number {
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_|>`[\]-]/g, ' ');
  return prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function parsePost(file: string, source: string): Post {
  const { data, body } = splitFrontmatter(source, file);
  const meta = parseFrontmatter(data, file);
  const parts = file.split('/');
  const folderCategory = parts.at(-3);
  const folderSub = parts.at(-2);
  const fileSlug = parts.at(-1)?.replace(/\.mdx$/, '');
  if (!getCategory(meta.category)) {
    throw new Error(`${file}: unknown category "${meta.category}"`);
  }
  if (!getSubcategory(meta.category, meta.subcategory)) {
    throw new Error(`${file}: unknown subcategory "${meta.subcategory}" in category "${meta.category}"`);
  }
  if (folderCategory !== meta.category || folderSub !== meta.subcategory) {
    throw new Error(
      `${file}: folder does not match category/subcategory ${meta.category}/${meta.subcategory}`,
    );
  }
  if (fileSlug !== meta.slug) {
    throw new Error(`${file}: file name does not match slug "${meta.slug}"`);
  }
  const words = countWords(body);
  return { ...meta, file, body, words, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

function byNewest(a: Post, b: Post): number {
  return (
    b.updated.localeCompare(a.updated) ||
    b.published.localeCompare(a.published) ||
    a.title.localeCompare(b.title)
  );
}

let cache: readonly Post[] | undefined;

/** Every post, newest first. Throws on duplicate slugs or a slug that collides with a category. */
export function getPosts(): readonly Post[] {
  if (cache) return cache;
  const root = process.cwd();
  const posts = mdxFiles(CONTENT_DIR).map((full) => {
    const file = relative(root, full).replaceAll('\\', '/');
    return parsePost(file, readFileSync(full, 'utf8'));
  });
  const seen = new Map<string, string>();
  // Top-level paths that are not posts: categories, listing pages, the glossary and build output folders.
  const reserved = new Set([
    ...CATEGORIES.map((category) => category.id),
    'page',
    'glossary',
    'pagefind',
    '_next',
  ]);
  for (const post of posts) {
    const other = seen.get(post.slug);
    if (other) throw new Error(`Duplicate slug "${post.slug}" in ${other} and ${post.file}`);
    if (reserved.has(post.slug)) throw new Error(`${post.file}: slug "${post.slug}" is a category name`);
    seen.set(post.slug, post.file);
  }
  cache = [...posts].sort(byNewest);
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}
