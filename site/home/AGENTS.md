# Oriz Home blog: agent instructions

Static Astro 7 blog hub for `oriz.in/blog/home/` (Home, land and planet: property, renting, land
records, home improvement, interiors, gardening, farming and environment).

Read `okf/index.md` first. It links the architecture, commands and content decisions.

## Location

- Repository `chirag127/oriz-blog-home`, checked out as the submodule `hubs/oriz-blog-home` inside the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps` and `kit/` = `oriz-kit`).
- Shared blog work (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules, new-hub template) lives in `oriz-guides`, not here.
- This repo builds on its own. It reads no sibling folders; the `@chirag127/*` packages come from `vendor/` tarballs.
- Commit and push here first, then bump the pointer in `oriz-guides`.

## Stack

- Astro 7 static output, `trailingSlash: 'always'`, `base: '/blog/home'`, build output in `out/`.
- Look copied from oriz-finance: `@chirag127/oriz-shell` (Header, Footer, BaseLayout) and `@chirag127/oriz-design` from oriz-kit via `file:../../../../../../../oriz-misc/subs/oriz-kit/packages/*`. Full width, left topics sidebar, 18px text.
- MDX through `@astrojs/mdx` and a content collection (`src/content.config.ts`, glob over `content/`). Remark plugins in `lib/remark.ts`.
- Chart (Recharts) and Mermaid are React islands with `client:visible`. Glossary popovers use the native HTML Popover API.
- Build with npm, not pnpm, on Windows: `npm install --legacy-peer-deps`.
- TypeScript strict, Biome, Vitest, Wrangler 4 (assets-only Worker, no `main` script).

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | no output, exit 0 |
| Lint and format check | `npm run lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `npm run test` | `Test Files  N passed (N)` |
| Build | `npm run build` | `File count OK: N files in out/ (limit 19000).` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, N pages, max ... KB)` |
| Local preview | `npm run preview` | `Serving ... at http://127.0.0.1:4323/blog/home/` |
| Deploy | `npm run deploy` | workers.dev URL |

## Rules

- Keep every page at or under 300 KB of gzipped first-load JS (`npm run check:budget`).
- Keep total files in `out/` under 19,000 (`npm run check:files`, Cloudflare Free cap is 20,000).
- Keep `BASE_PATH` in `lib/site.ts`, `astro.config.mjs` and `assets.base_path` in `wrangler.jsonc` identical.
- Never add a `main` script or `run_worker_first: true` to `wrangler.jsonc`: static asset hits stay free.
- Posts with `sensitive: true` never render `AdsProvider` or any ad slot.
- Never add runtime AI calls to blog pages: TL;DR, related posts, glossary and FAQ JSON-LD are build-time.
- OKF v0.3 bundle in `okf/`. Update notes in place; never create `log.md` or mark notes deprecated.
