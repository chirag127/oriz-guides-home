// A Workers Free deployment holds at most 20,000 asset files. Fail early, at 19,000, so there is headroom.
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const LIMIT = 19_000;
const out = resolve(process.cwd(), process.argv[2] ?? 'out');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run pnpm build first.`);
  process.exit(1);
}

function count(dir: string): number {
  return readdirSync(dir, { withFileTypes: true }).reduce(
    (sum, entry) => sum + (entry.isDirectory() ? count(join(dir, entry.name)) : 1),
    0,
  );
}

const total = count(out);
if (total > LIMIT) {
  console.error(`File count FAILED: ${total} files in out/ (limit ${LIMIT}).`);
  process.exit(1);
}
console.log(`File count OK: ${total} files in out/ (limit ${LIMIT}).`);
