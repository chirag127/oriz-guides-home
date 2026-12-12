// Speed budget: every HTML page in out/ may load at most 300 KB of gzipped JavaScript before user action
// (docs and blog budget, grill round 19 f2). Same method as oriz-documents/scripts/check-budget.ts:
// - First-load JS = every <script src="*.js"> plus every <link rel="preload|modulepreload" href="*.js">,
//   plus the static ES imports they pull in, followed recursively and deduplicated per page.
// - URLs under /blog/style/_astro/ map to files under out/_astro/.
// - Inline <script> bodies count too, except JSON and the Next.js RSC payload (printed, not counted).
// - Dynamic import() chunks (recharts, mermaid, the Pagefind bundle) load later, so they are not counted.
// Usage: node scripts/check-budget.ts [outDir]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const BUDGET_BYTES = 300 * 1024;
const PREFIX = '/blog/style/';
const out = resolve(process.cwd(), process.argv[2] ?? 'out');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run pnpm build first.`);
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'pagefind' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const gzip = (data: Buffer | string): number => gzipSync(data, { level: 9 }).byteLength;

function attr(tag: string, name: string): string | null {
  const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  if (!match) return null;
  return match[1] ?? match[2] ?? match[3] ?? '';
}

function toOutPath(url: string): string | null {
  // Chunk URLs are percent-encoded (app/%5B...path%5D/page.js is app/[...path]/page.js on disk).
  const path = decodeURIComponent(url.split(/[?#]/)[0] ?? '');
  if (!path.endsWith('.js') || !path.startsWith(`${PREFIX}_astro/`)) return null;
  return join(out, path.slice(PREFIX.length));
}

const STATIC_IMPORT = /(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+\.js)["']/g;
const sizes = new Map<string, number>();

function collect(file: string, seen: Set<string>): void {
  if (seen.has(file) || !existsSync(file)) return;
  seen.add(file);
  for (const match of readFileSync(file, 'utf8').matchAll(STATIC_IMPORT)) {
    if (match[1]) collect(resolve(dirname(file), match[1]), seen);
  }
}

function fileGzip(file: string): number {
  let size = sizes.get(file);
  if (size === undefined) {
    size = gzip(readFileSync(file));
    sizes.set(file, size);
  }
  return size;
}

const RSC_PAYLOAD = /^\s*\(?\s*self\.__astro_f\s*=|^\s*self\.__astro_f\.push\(/;
let failed = false;
let worst = 0;
const rows: string[] = [];
const missing = new Set<string>();

for (const page of htmlFiles(out).sort()) {
  const html = readFileSync(page, 'utf8');
  const seen = new Set<string>();
  const add = (url: string | null): void => {
    const path = url ? toOutPath(url) : null;
    if (!path) return;
    if (!existsSync(path)) missing.add(relative(out, path).replaceAll('\\', '/'));
    collect(path, seen);
  };
  for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
    if (!/\snomodule\b/i.test(tag)) add(attr(tag, 'src'));
  }
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const rel = attr(tag, 'rel')?.toLowerCase().split(/\s+/) ?? [];
    if (rel.includes('preload') || rel.includes('modulepreload')) add(attr(tag, 'href'));
  }
  const inline: string[] = [];
  const rsc: string[] = [];
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = match[1] ?? '';
    const body = match[2] ?? '';
    if (/\ssrc\s*=/i.test(` ${attrs}`) || body.trim().length === 0) continue;
    const type = attr(`<script ${attrs}>`, 'type')?.toLowerCase() ?? '';
    if (type.includes('json') || /^\s*[[{]/.test(body)) continue;
    (RSC_PAYLOAD.test(body) ? rsc : inline).push(body);
  }
  const inlineBytes = inline.length > 0 ? gzip(inline.join('\n')) : 0;
  const rscBytes = rsc.length > 0 ? gzip(rsc.join('\n')) : 0;
  const total = [...seen].reduce((sum, file) => sum + fileGzip(file), inlineBytes);
  worst = Math.max(worst, total);
  const ok = total <= BUDGET_BYTES;
  if (!ok) failed = true;
  rows.push(
    `${ok ? 'PASS' : 'FAIL'}  ${(total / 1024).toFixed(1).padStart(6)} KB  ${seen.size} files  ${relative(out, page).replaceAll('\\', '/')}` +
      `  (inline ${(inlineBytes / 1024).toFixed(1)} KB; RSC payload ${(rscBytes / 1024).toFixed(1)} KB, not counted)`,
  );
}

console.log(rows.join('\n'));
if (missing.size > 0) {
  console.error(`Referenced JS files missing from ${out}: ${[...missing].join(', ')}`);
  failed = true;
}
const summary = `limit ${BUDGET_BYTES / 1024} KB gzip per page, ${rows.length} pages, largest ${(worst / 1024).toFixed(1)} KB`;
console.log(failed ? `Budget FAILED (${summary})` : `Budget OK (${summary})`);
process.exit(failed ? 1 : 0);
