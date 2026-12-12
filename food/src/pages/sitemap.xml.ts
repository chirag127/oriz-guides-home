import { getAllPostSummaries, getPostsByCategory, getPostsBySubcategory } from '@/lib/content';
import { PAGE_SIZE, SITE_URL } from '@/lib/routes';
import { CATEGORIES } from '@/lib/taxonomy';

export function GET() {
  const posts = getAllPostSummaries();
  const urls: { loc: string; lastmod?: string }[] = [{ loc: SITE_URL }];
  for (let p = 2; p <= Math.ceil(posts.length / PAGE_SIZE); p += 1)
    urls.push({ loc: `${SITE_URL}page/${p}/` });
  for (const c of CATEGORIES) {
    urls.push({ loc: `${SITE_URL}category/${c.slug}/` });
    for (const s of c.subcategories) {
      if (getPostsBySubcategory(c.slug, s.slug).length > 0)
        urls.push({ loc: `${SITE_URL}category/${c.slug}/${s.slug}/` });
    }
    void getPostsByCategory;
  }
  for (const p of posts) urls.push({ loc: `${SITE_URL}${p.slug}/`, lastmod: p.updated });
  urls.push({ loc: `${SITE_URL}privacy/` });
  const body = urls
    .map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    {
      headers: { 'content-type': 'application/xml' },
    },
  );
}
