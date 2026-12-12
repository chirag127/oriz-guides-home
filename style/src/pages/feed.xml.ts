import { getPosts } from '~/lib/content/load';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '~/lib/site';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** RSS 2.0 feed of the 50 newest posts, at /blog/style/feed.xml. */
export function GET(): Response {
  const posts = [...getPosts()].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 50);
  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/${post.slug}/`);
      return [
        '<item>',
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        `<pubDate>${new Date(`${post.published}T00:00:00Z`).toUTCString()}</pubDate>`,
        `<description>${escapeXml(post.tldr)}</description>`,
        '</item>',
      ].join('');
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(SITE_NAME)}</title>
<link>${SITE_URL}</link>
<atom:link href="${SITE_URL}feed.xml" rel="self" type="application/rss+xml"/>
<description>${escapeXml(SITE_DESCRIPTION)}</description>
<language>en-IN</language>
${items}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
