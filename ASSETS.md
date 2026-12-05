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
