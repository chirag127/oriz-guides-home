---
type: Architecture
description: How oriz-blog-style builds MDX posts into a static Next.js export and serves them at /blog/style/ on Cloudflare Workers.
tags: [architecture, nextjs, mdx, fumadocs, pagefind, cloudflare]
generated:
  by: claude
  at: 2026-12-11
---

# Architecture

## Repository location

- This repo (`chirag127/oriz-blog-style`) is a Git submodule at `hubs/oriz-blog-style/` in the blog umbrella `chirag127/oriz-guides`.
- `chirag127/oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site plus `apps/` = `oriz-apps`, `guides/` = `oriz-guides`, `kit/` = `oriz-kit`).
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirect list builder, cross-hub checks, taxonomy and blog rules, new-hub template) live in `oriz-guides`.
- The build is self-contained: no script, config, test or workflow uses a path outside this repo. Kit packages are vendored tarballs in `vendor/`.

## URLs and base path

- Next.js `basePath` and Wrangler `assets.base_path` are both `/blog/style`.
- `out/` stays flat (`out/index.html` is served at `/blog/style/`, `out/<slug>/index.html` at `/blog/style/<slug>/`).
- `app/[...path]/page.tsx` owns posts (`/<slug>/`), paginated home pages (`/page/<n>/`), category listings (`/<category>/`, `/<category>/page/<n>/`) and subcategory listings (`/<category>/<subcategory>/`, `/<category>/<subcategory>/page/<n>/`).
- Static routes: `/` (`app/page.tsx`), `/glossary/` (`app/glossary/page.tsx`), `/sitemap.xml` (`app/sitemap.ts`), `/feed.xml` (`app/feed.xml/route.ts`) and `/404.html` (`app/not-found.tsx`).
- Posts write internal links as `/blog/<slug>/` or `/blog/<hub>/`. `lib/links.ts` routes posts in this hub to `/blog/style/<slug>/` and sibling hubs to `https://oriz.in/blog/<hub>/`, failing the build on broken `/blog/` links.

## Layout and navigation

- `components/shell/SiteShell.tsx` wraps every page in `@chirag127/layout`: non-sticky header with global `oriz.in` sections, search palette, settings gear (links to `https://oriz.in/settings/`) and theme toggle; left sidebar with collapsible category and subcategory groups (drawer on phones).
- Since `@chirag127/layout` 0.2.0 the desktop sidebar collapses to a 56 px icon rail (kit default `collapsible: true`, state kept in `localStorage`). Hovering or tabbing into the rail peeks the 256 px panel as an overlay, so the main column does not move. Tooltips use Base UI and load in their own chunk; the site adds no `TooltipProvider` and no header CSS workaround.
- Post pages (`components/blog/PostView.tsx`) add a right-hand table of contents (`components/blog/TocNav.tsx` using `fumadocs-core/toc`) and an in-content `<details>` table of contents.

## MDX pipeline and lazy components

- `lib/content/load.ts` reads `content/<category>/<subcategory>/<slug>.mdx`, checks frontmatter with Valibot (`lib/content/schema.ts`), checks folder-to-frontmatter match and rejects slug collisions.
- `lib/mdx/render.tsx` compiles each post at build time with `@mdx-js/mdx`, `remark-gfm`, `fumadocs-core/mdx-plugins/remark-heading`, `fumadocs-core/mdx-plugins/remark-mdx-mermaid` and `lib/mdx/remark-glossary.ts`.
- `<Term>` uses the native Popover API (no JS). `<Callout>`, `<ToolLink>` and `<table>` are server components.
- `<Chart>` (`recharts`) and `<Mermaid>` (`mermaid`) stay out of first-load JS and load dynamically only when scrolled near the viewport.

## Search, SEO, consent and ads

- `scripts/postbuild.ts` flattens Next.js 16 RSC segment files, checks that no HTML references an unprefixed `/_next/` URL, and indexes posts with Pagefind into `out/pagefind/` using `/blog/style/<slug>/` result URLs.
- `@chirag127/seo` supplies Metadata, `WebSite`, `Article`, `BreadcrumbList`, `FAQPage` JSON-LD and `sitemap.xml`. `robots.txt` is owned by the root `oriz.in` Worker.
- `@chirag127/consent` renders the consent banner and gates GA4, Clarity and PostHog while allowing cookieless Cloudflare Web Analytics.
- `@chirag127/ads` is mounted per page by `components/ads/PageAds.tsx`. When a post sets `sensitive: true`, `AdsProvider` receives `enabled={false}` and `InlineAd` renders nothing, so AdSense never loads on that page.
