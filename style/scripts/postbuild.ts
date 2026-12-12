// Runs after `astro build`:
// 1. Checks that every HTML page points at /blog/style/_astro/ and never at an unprefixed /_astro/.
// 2. Builds the Pagefind index into out/pagefind/ with result URLs under /blog/style/.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import * as pagefind from 'pagefind';

const BASE_PATH = '/blog/style';
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run astro build first.');
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory())
      return entry.name === 'pagefind' || entry.name === '_astro' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const pages = htmlFiles(out);
const bad = pages.filter((file) => /(?:src|href)="\/_astro\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_astro/ URLs in: ${bad.map((file) => relative(out, file)).join(', ')}`);
  process.exit(1);
}

rmSync(join(out, 'pagefind'), { recursive: true, force: true });
const { index, errors } = await pagefind.createIndex({ forceLanguage: 'en' });
if (!index) throw new Error(`Pagefind failed: ${errors.join('; ')}`);
let indexed = 0;
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('data-pagefind-body')) continue;
  const rel = relative(out, file).replaceAll('\\', '/');
  const path = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
  const added = await index.addHTMLFile({ url: `${BASE_PATH}${path}`, content: html });
  if (added.errors.length > 0) throw new Error(`Pagefind ${rel}: ${added.errors.join('; ')}`);
  indexed += 1;
}
const written = await index.writeFiles({ outputPath: join(out, 'pagefind') });
if (written.errors.length > 0) throw new Error(`Pagefind write: ${written.errors.join('; ')}`);
await pagefind.close();

console.log(
  `postbuild: ${pages.length} HTML pages, no unprefixed /_astro/ URLs; Pagefind indexed ${indexed} posts.`,
);
