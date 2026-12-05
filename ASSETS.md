# ASSETS.md — ZHENGBA Image Manifest

Mode: user-provided (reuse permitted). The user confirmed on 2026-12-05 that firmer.com.cn is their own / affiliated company's website, and explicitly instructed migrating its product imagery to this build. All images were downloaded from `https://www.firmer.com.cn/uploads/...` (user-owned originals) into this project. No stock search or arbitrary hotlinks are used.

## Inventory

| Slot | Source | Local runtime path | Status |
| --- | --- | --- | --- |
| Product photos (799 models, one or more per model) | user-provided (own site) | `/assets/images/products/<original-filename>` | downloaded |
| Home hero / About / One-container / Showroom visuals | user-provided (own site) | `/assets/images/site/<role>-<original-filename>` | downloaded |
| Products overview hero | user-provided (own site) | `/assets/images/site/hero-products-*.jpg` | downloaded |
| 6 top-category listing banners + home tiles | user-provided (own site) | `/assets/images/site/banner-*.jpg`, `/assets/images/site/tile-*.jpg` | downloaded |
| Role → file map | generated | `/data/sitemaps.json` | ready |
| Fallback placeholder | local placeholder | `/assets/images/placeholder.svg` | ready |

## Notes

- Generated count: 0 AI images (user-supplied originals cover all slots). Extra allocation used: 0.
- 1 remote product photo (lift-shower-set `.../CqoACmrti5yAMVDQAAA9LTQ_1x8080.jpg`) returns an error on the origin; that reference is remapped to `placeholder.svg` in `/data/products.json`.
- FIRMER wordmark logo asset is intentionally NOT copied; the ZHENGBA wordmark is rendered in code. QR codes from the reference footer are omitted.
- Catalog data: `/data/products.json` (799 models, YLN→ZB applied to model codes and slugs) and `/data/categories.json` (25 categories: 6 top + 19 published subcategories).

## V3 — Quote-sheet import (2026-12-05)

92 products added from the user's own 产品报价表.xlsx (user-confirmed ownership): 92 WEBP main images extracted row-anchored from the workbook into /assets/images/products/zb*.webp; data source /_quote/excel-data.json. 4 extension-pipe option rows skipped (not SKUs). Model rule: ZB + original number; collisions ZB4312/ZB4303 -> ZB4312B/ZB4303B. New subcategory kitchen-faucets added. Mapping report: /上架对照表.csv.

## V3 — catalogue-derived brand skin (2026-12-05)

Palette sampled programmatically from the user's own 2026 catalogue PDF (graphite #1A1815 / ivory #F7F6F3 / champagne #B49A6E derived from the #1A1A1A+#AB9975 luxury spreads). 9 photographs extracted from the catalogue (user-owned) -> /assets/images/site/*-v3.webp: hero-home (amber interior lifestyle), about/factory (HQ campus x2), one (space-aluminium brand still), showroom (process strip), lab (honours wall), team (Zhengba College), news-feature. Company facts on About/Quality/Contact/Footer replaced with catalogue-verified data (2012, Wenzhou, 20,000+30,000 m2, 500+ employees, 20 offices, 200+ patents, national standards, real address Longwan District).
