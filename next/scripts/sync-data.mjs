/**
 * One source of truth for catalogue data.
 *
 * The parent repo already owns catalog-source/products.json and
 * public/data/*.json. This script mirrors them into ./catalog-data so the
 * Next app can read them from disk at build time. Run automatically by
 * `npm run dev` and `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, '..');
const repoRoot = path.resolve(appRoot, '..');

const out = path.join(appRoot, 'catalog-data');
fs.mkdirSync(out, { recursive: true });

const copies = [
  [path.join(repoRoot, 'catalog-source', 'products.json'), 'products.json'],
  [path.join(repoRoot, 'public', 'data', 'categories.json'), 'categories.json'],
  [path.join(repoRoot, 'public', 'data', 'sitemaps.json'), 'sitemaps.json'],
  [path.join(repoRoot, 'public', 'data', 'aliases.json'), 'aliases.json'],
  [path.join(repoRoot, 'public', 'data', 'series.json'), 'series.json'],
];

let synced = 0;
for (const [from, name] of copies) {
  if (!fs.existsSync(from)) {
    console.warn('[sync-data] missing source: ' + from);
    continue;
  }
  fs.copyFileSync(from, path.join(out, name));
  synced += 1;
}

console.log('[sync-data] ' + synced + '/' + copies.length + ' files synced into catalog-data/');

// Product photography lives in the parent repo's public/assets and is mirrored
// here at build time, so images stay single-sourced and never inflate git.
const assetsFrom = path.join(repoRoot, 'public', 'assets');
const assetsTo = path.join(appRoot, 'public', 'assets');
if (fs.existsSync(assetsFrom)) {
  fs.mkdirSync(assetsTo, { recursive: true });
  fs.cpSync(assetsFrom, assetsTo, { recursive: true, force: true });
  console.log('[sync-data] assets mirrored into public/assets/');
} else {
  console.warn('[sync-data] missing source: ' + assetsFrom);
}
