import { getPosts } from '~/lib/content/load';
import { routePaths } from '~/lib/routes';
import { absoluteUrl } from '~/lib/site';

/** sitemap.xml at /blog/style/sitemap.xml: home, glossary, search, posts and listings. */
export function GET(): Response {
  const posts = getPosts();
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const entries: { loc: string; lastmod?: string }[] = [
    { loc: absoluteUrl('/') },
    { loc: absoluteUrl('/glossary/') },
    { loc: absoluteUrl('/search/') },
  ];
  for (const path of routePaths(posts)) {
    const post = path.length === 1 ? bySlug.get(path[0] ?? '') : undefined;
    entries.push({ loc: absoluteUrl(`/${path.join('/')}/`), lastmod: post?.updated });
  }
  const body = entries
    .map((e) => `<url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
