import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { mdxComponents } from '~/components/mdx/components';
import { checkChartSpec } from '~/lib/chart';
import { getPost, getPosts } from '~/lib/content/load';
import { inCategory, inSubcategory, pageCount, paginate, relatedPosts } from '~/lib/content/query';
import { extractFaq } from '~/lib/faq';
import { resolveContentHref } from '~/lib/links';
import { compilePost } from '~/lib/mdx/render';
import { listingPath, resolveRoute, routePaths } from '~/lib/routes';
import { PAGE_SIZE } from '~/lib/site';
import { CATEGORIES } from '~/lib/taxonomy';

const posts = getPosts();
const postSlugs = new Set(posts.map((post) => post.slug));

describe('content and taxonomy', () => {
  it('loads every post with valid frontmatter and matching folders', () => {
    expect(posts.length).toBeGreaterThanOrEqual(6);
    for (const post of posts) {
      expect(post.words).toBeGreaterThan(300);
      expect(post.sources.length).toBeGreaterThan(0);
    }
  });

  it('keeps ads off on the sensitive skin-tone pillar guide', () => {
    const pillar = getPost('even-skin-tone-guide-india');
    expect(pillar?.sensitive).toBe(true);
    expect(pillar?.ymyl).toBe(true);
  });

  it('computes related posts at build time without self-links', () => {
    const sample = posts[0];
    expect(sample).toBeDefined();
    if (!sample) return;
    const related = relatedPosts(sample, posts, 4);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((item) => item.slug !== sample.slug)).toBe(true);
  });
});

describe('routing and pagination', () => {
  it('resolves every generated path back to a post or listing', () => {
    for (const path of routePaths(posts)) {
      const resolved = resolveRoute(path, posts);
      expect(resolved, `path /${path.join('/')}/ should resolve`).toBeDefined();
    }
  });

  it('rejects unknown paths and page 1 in /page/1/', () => {
    expect(resolveRoute(['no-such-slug'], posts)).toBeUndefined();
    expect(resolveRoute(['page', '1'], posts)).toBeUndefined();
    expect(resolveRoute(['skincare', 'no-such-sub'], posts)).toBeUndefined();
  });

  it('paginates listings cleanly', () => {
    expect(listingPath('/skincare/', 1)).toBe('/skincare/');
    expect(listingPath('/skincare/', 2)).toBe('/skincare/page/2/');
    expect(pageCount(25, 12)).toBe(3);
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual([3, 4]);
    const first = CATEGORIES[0];
    if (first) {
      const list = inCategory(posts, first.id);
      if (list.length > 0 && list[0]) {
        const sub = inSubcategory(posts, first.id, list[0].subcategory);
        expect(sub.length).toBeGreaterThan(0);
      }
    }
    expect(PAGE_SIZE).toBeGreaterThan(0);
  });
});

describe('links, FAQ and charts', () => {
  it('routes this hub internally and sibling hubs to oriz.in', () => {
    expect(resolveContentHref('/blog/even-skin-tone-guide-india/', postSlugs)).toEqual({
      kind: 'internal',
      path: '/even-skin-tone-guide-india/',
    });
    expect(resolveContentHref('/blog/style/clothing-and-fit/', postSlugs)).toEqual({
      kind: 'internal',
      path: '/clothing-and-fit/',
    });
    expect(resolveContentHref('/blog/health/', postSlugs)).toEqual({
      kind: 'external',
      href: 'https://oriz.in/blog/health/',
    });
    expect(() => resolveContentHref('/blog/missing-post/', postSlugs)).toThrow();
  });

  it('extracts visible FAQ items for FAQPage JSON-LD', () => {
    const pillar = getPost('even-skin-tone-guide-india');
    expect(pillar).toBeDefined();
    if (!pillar) return;
    const faq = extractFaq(pillar.body);
    expect(faq.length).toBeGreaterThanOrEqual(4);
    expect(faq[0]?.question).toContain('tan');
  });

  it('validates chart specs', () => {
    expect(
      checkChartSpec({
        type: 'bar',
        title: 'Example chart',
        x: 'a',
        y: 'b',
        data: [
          { a: 'one', b: 1 },
          { a: 'two', b: 2 },
        ],
      }).data.length,
    ).toBe(2);
    expect(() => checkChartSpec({ type: 'pie', title: 'Bad', x: 'a', y: 'b', data: [] })).toThrow();
  });
});

describe('MDX compilation across every post', () => {
  it('compiles and renders every post with valid links, tools, charts, TOC and glossary terms', async () => {
    const components = mdxComponents();
    let glossaryPopovers = 0;
    for (const post of posts) {
      const { Content, toc } = await compilePost(post.file, post.body);
      expect(toc.length, `${post.file} should have TOC headings`).toBeGreaterThan(0);
      const html = renderToStaticMarkup(Content({ components }));
      expect(html.length).toBeGreaterThan(200);
      if (html.includes('oz-term-pop')) glossaryPopovers += 1;
    }
    expect(glossaryPopovers).toBeGreaterThan(0);
  });
});
