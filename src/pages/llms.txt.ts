import { activeTaxonomy, getPosts, postsIn } from '../../lib/posts';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from '../../lib/site';

export function GET(): Response {
  const posts = getPosts();
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_TAGLINE}`,
    '',
    'General information for India, written and checked by a named author. Not legal, tax or financial advice.',
  ];
  for (const c of activeTaxonomy(posts)) {
    lines.push('', `## ${c.title}`, '');
    for (const p of postsIn(posts, c.slug))
      lines.push(`- [${p.title}](${SITE_URL}${p.slug}/): ${p.description}`);
  }
  return new Response(`${lines.join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
