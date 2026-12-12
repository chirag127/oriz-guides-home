---
type: Reference
description: Content taxonomy, YMYL and sensitive-ad policy, migration record and editorial rules for oriz-blog-style.
tags: [style, blog, taxonomy, ymyl, migration, mdx]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Hub scope and taxonomy (2026-12-11)

- Hub slug: `style` (`/blog/style/`). Post URLs stay flat at `/blog/<slug>/` via frontmatter `slug`.
- Eight categories and 46 subcategories from the 16-hub taxonomy:
  - Fashion and shopping: `clothing-and-fit`, `accessories`, `jewellery-and-gold`, `smart-shopping`.
  - Beauty and grooming: `skincare`, `hair-and-makeup`, `grooming-and-fragrance`, `beauty-labels-and-safety`.
- Content files live at `content/<category>/<subcategory>/<slug>.mdx`.
- The Astro site shell was added in the next workflow stage on this same repo; this stage owns `content/`, `migration.json` and `okf/` only.

## Boundaries with sibling hubs (2026-12-11)

- **Health (`/blog/health/`):** medical skin and hair conditions (acne treatment, hair loss drugs, prescriptions, rashes). Beauty posts here are cosmetic-only and carry a "not medical advice" callout.
- **Invest (`/blog/invest/`):** gold ETFs, SGBs, digital gold and portfolio allocation. This hub covers jewellery buying, hallmarking and bills.
- **Government and law (`/blog/gov/`):** filing cases in consumer commissions (e-Jagriti procedure and jurisdiction). This hub covers buyer habits, dark patterns and evidence packs.
- **Banking (`/blog/banking/`) and Tax (`/blog/tax/`):** card chargebacks, UPI e-mandate rules and general GST rules.

## YMYL and sensitive-page rules (2026-12-11)

- The hub as a whole is not YMYL, with two targeted safeguards:
  - `jewellery-and-gold` posts use YMYL-style primary sourcing (BIS, PIB, GST Council, CBIC) and a "not financial advice" callout (`ymyl: true`).
  - Skincare posts that touch prescription medicines or hazardous lightening products (such as the rewritten skin-brightening pillar) set `ymyl: true` and `sensitive: true` so ads stay off on those pages.
- No affiliate picks or unsourced brand scores out of ten. Comparisons use public labels, price per ml and official rules.
- Every post carries `author: "Chirag Singhal"`, `published`, `updated`, `lastChecked`, `tldr`, `sources` (primary URLs verified before writing), `ymyl` and `sensitive`.

## Migration of legacy content (2026-12-11)

- All 18 files in `oriz-site/content/blog/blog-skin-brightening/` were rewritten and merged into `content/skincare/actives-explained/even-skin-tone-guide-india.mdx` (`status: "merged"`, `sensitive: true`). Unsourced ingredient efficacy rankings, Jan Aushadhi prescription-price shopping lists and arbitrary brand scores were removed; primary medical and regulatory sources (PubMed, WHO, AAD, FDA, CDSCO, EU, ASCI) replaced them.
- `oriz-site/content/blog/navigating-physical-relationships/part-12-grooming-and-style.mdx` was rewritten and migrated into `content/grooming-and-fragrance/mens-skin-and-hair/mens-grooming-basics-india.mdx` (`status: "migrated"`).
- No files from `oriz-site/src/content/library/` or `personal-finance-encyclopedia/legacy/` belong to `style` (gold investment posts belong to `invest`).
- Every migrated and merged path is recorded in `migration.json` with an `old_url_guess` for future 301 redirects.

## Launch content inventory (2026-12-11)

- Pillar (1): `even-skin-tone-guide-india` (skincare / actives-explained).
- Supporting (5): `sunscreen-labels-spf-pa-india`, `mens-grooming-basics-india`, `gold-hallmark-huid-check-india`, `dark-patterns-online-shopping-india`, `clothing-shoe-sizes-india-uk-us-eu`.
