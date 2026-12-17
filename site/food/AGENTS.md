# Oriz Food & Cooking: agent instructions

Static blog hub for Indian cooking science, FSSAI food labels, cookware safety, fermentation,
regional dishes and dining rights, served at `oriz.in/blog/food/`.

Read `okf/index.md` first for architecture, commands and editorial decisions.

## Location

- Repository: `chirag127/oriz-blog-food`.
- It is a Git submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-food/`.
- `oriz-guides` is itself a submodule of the top umbrella `chirag127/oriz-root` at `guides/`.
- Shared blog assets (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy
  and blog rules, the new-hub template) live in `oriz-guides`, not here.
- The hub is self-contained: nothing here uses a relative path outside the repo. The shared kit
  comes from `vendor/*.tgz`.

## Stack

- Astro 7 static output (`base: /blog/food`, `trailingSlash: always`), MDX via `@astrojs/mdx`, React islands via `@astrojs/react`.
- Shell and tokens from `@chirag127/oriz-shell` and `@chirag127/oriz-design` (file: links to ../../../../../../../oriz-misc/subs/oriz-kit/packages). Look copies oriz-finance: full width, left category sidebar, auto-fit card grid.
- Build with npm on Windows: `npm install --legacy-peer-deps`, `npm run build` (output in dist/).
- Charts use lazy-loaded Recharts (`components/mdx/Chart.tsx` + `ChartView.tsx`) with an accessible data table toggle.
- Diagrams use lazy-loaded Mermaid (`components/mdx/Mermaid.tsx`).
- Static-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path: "/blog/food"`, `not_found_handling: "404-page"`, no `main` script).

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | exit 0, no errors |
| Lint and format | `npm run lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `npm run test` | `Test Files  1 passed (1)` |
| Build | `npm run build` | Pagefind `Finished in ... seconds` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| File count | `npm run check:files` | `File count OK: N files in out/ (limit 19000).` |
| Local preview | `npm run preview` | `Serving ... at http://127.0.0.1:4322/blog/food/` |
| Deploy | `npm run deploy` | workers.dev URL |

## Rules

- Keep first-load JS at or under 300 KB gzip per page (`npm run check:budget`). Heavy visual libraries (Recharts, Mermaid, cmdk/Pagefind) must stay dynamically imported.
- Keep `out/` under 19,000 files (`npm run check:files`).
- No runtime AI calls on blog pages. TL;DR, related posts and glossary popovers are build-time only.
- Frontmatter `sensitive: true` disables ads on that page.
- Nothing in the layout is sticky.
- Posts live in `content/<category>/<subcategory>/<slug>.mdx` and render at flat `/blog/food/<slug>/`.
- Keep `okf/` in OKF v0.3 format. Never create `CLAUDE.md` or `log.md`.
