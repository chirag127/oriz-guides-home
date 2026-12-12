# Oriz Style: agent instructions

Static blog hub for fashion, beauty and smart shopping in India, served at `oriz.in/blog/style/`.

Read `okf/index.md` first. It links the architecture, commands and editorial decisions.

## Location

- Repository `chirag127/oriz-blog-style`, checked out as a Git submodule at `hubs/oriz-blog-style/` inside the blog umbrella `chirag127/oriz-guides`.
- `chirag127/oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps`, `guides/` = `oriz-guides`, `kit/` = `oriz-kit`).
- Shared blog items (`/blog/` index, `/blog/rss.xml`, redirect list, cross-hub checks, taxonomy and blog rules, new-hub template) live in `oriz-guides`, not here.
- The hub builds on its own: no script or config reads a sibling folder. Kit packages come only from `vendor/`.
- Commit and push here first, then bump the `hubs/oriz-blog-style` pointer in `oriz-guides`.

## Stack

- Astro 7 static output with `trailingSlash: "always"` and `base: "/blog/style"`.
- Build runs `astro build`, followed by `scripts/postbuild.ts` (checks asset URLs and builds the Pagefind search index into `out/pagefind/`).
- Shell, SEO, consent and ads come from vendored `oriz-kit` tarballs in `vendor/`: `@chirag127/layout`, `@chirag127/seo`, `@chirag127/consent`, `@chirag127/ads`.
- MDX compiles at build time with `@mdx-js/mdx` and `fumadocs-core` plugins (`remark-heading`, `remark-mdx-mermaid`) plus `lib/mdx/remark-glossary.ts`. Right-sidebar TOC uses `fumadocs-core/toc`.
- Heavy visualizers (`recharts` for `<Chart>`, `mermaid` for diagrams) load lazily only when they scroll near the viewport.
- Hosted as an assets-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path: '/blog/style'`, no `main` script, `not_found_handling: '404-page'`, `run_worker_first: false`).

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | no output, exit 0 |
| Lint and format | `npm run lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `npm run test` | `Test Files  1 passed (1)` |
| Build | `npm run build` | `postbuild: N HTML pages, no unprefixed /_astro/ URLs; Pagefind indexed M posts.` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, ...)` |
| File limit | `npm run check:files` | `File count OK: N files in out/ (limit 19000).` |
| Local preview | `npm run preview` | `Serving .../out at http://127.0.0.1:4323/blog/style/` |

Run `npm run build` before `npm run check:budget`, `npm run check:files` and `npm run preview`.

## Rules

- First-load JS must stay at or under 300 KB gzip per page (`scripts/check-budget.ts`).
- Output file count must stay under 19,000 (`scripts/check-files.ts`, headroom under the 20,000 Workers Free cap).
- Posts with `sensitive: true` must never load AdSense (`components/ads/PageAds.tsx`).
- No runtime AI calls on blog pages; TL;DR, related posts and glossary popovers are computed at build time.
- Keep `base` in `astro.config.mjs` equal to `assets.base_path` in `wrangler.jsonc`.
- Never add `oriz.in` routes in `wrangler.jsonc` until the Finalize stage attaches them.
- Knowledge lives in `okf/` (OKF v0.3). Update notes in place; never create `log.md` or mark notes deprecated.
