---
type: Reference
description: Everyday commands for developing, checking, building and deploying oriz-blog-style.
tags: [commands, ci, deploy, budget]
generated:
  by: claude
  at: 2026-12-11
---

# Commands

Run these from the repo root (`hubs/oriz-blog-style/` inside the `chirag127/oriz-guides` umbrella).

| Job | Command | Notes |
| --- | --- | --- |
| Install | `npm run install` | `npm install --legacy-peer-deps`; kit packages link from `../../../../../../../oriz-misc/subs/oriz-kit` via `file:` |
| Dev server | `npm run dev` | `http://localhost:4321/blog/style/` |
| Type-check | `npm run typecheck` | `tsc --noEmit` |
| Lint and format check | `npm run lint` | `biome check .` |
| Format in place | `npm run format` | `biome check --write .` |
| Unit tests | `npm run test` | Validates every post, link, chart, FAQ and MDX compile |
| Static build | `npm run build` | `astro build && node scripts/postbuild.ts` |
| JS budget check | `npm run check:budget` | Fails if any page exceeds 300 KB gzip first-load JS |
| File count check | `npm run check:files` | Fails if `out/` has more than 19,000 files |
| Local preview | `npm run preview` | Serves `out/` at `http://127.0.0.1:4323/blog/style/` |
| Deploy preview | `npm run deploy:preview` | `wrangler deploy` to `workers.dev` (CI runs it on push to main) |

## Updating vendored kit packages

Pack the changed package in `oriz-kit`, copy the tarball into `vendor/`, then run `npm run install`.
