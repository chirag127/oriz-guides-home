import { getAllPostSummaries } from '@/lib/content';
import { SITE_URL } from '@/lib/routes';
import { FOOD_SITE } from '@/lib/seo';
import { CATEGORIES } from '@/lib/taxonomy';

export function GET() {
  const lines = [
    `# ${FOOD_SITE.name}`,
    '',
    `> ${FOOD_SITE.tagline}`,
    '',
    '## Categories',
    ...CATEGORIES.map((c) => `- [${c.title}](${SITE_URL}category/${c.slug}/): ${c.description}`),
    '',
    '## Guides',
    ...getAllPostSummaries().map((p) => `- [${p.title}](${SITE_URL}${p.slug}/): ${p.tldr}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
