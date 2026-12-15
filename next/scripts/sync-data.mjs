/**
 * One source of truth for catalogue data and imagery.
 *
 * The parent repo already owns catalog-source/products.json, public/data/*.json
 * and public/assets. This module mirrors them into the Next app so it can read
 * everything from disk at build time.
 *
 * It runs in two places:
 *  - automatically when next.config.mjs is loaded (so the Vercel Next.js preset,
 *    which calls `next build` directly, still syncs);
 *  - from `npm run sync` / the predev and prebuild lifecycle hooks.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, '..');
const repoRoot = path.resolve(appRoot, '..');

export function syncData({ quiet = false } = {}) {
  const log = (msg) => {
    if (!quiet) console.log(msg);
  };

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
  log('[sync-data] ' + synced + '/' + copies.length + ' files synced into catalog-data/');

  // Product photography is mirrored rather than duplicated in git, so a new
  // image added to the parent repo ships on the next deployment.
  const assetsFrom = path.join(repoRoot, 'public', 'assets');
  const assetsTo = path.join(appRoot, 'public', 'assets');
  if (fs.existsSync(assetsFrom)) {
    fs.mkdirSync(assetsTo, { recursive: true });
    fs.cpSync(assetsFrom, assetsTo, { recursive: true, force: true });
    log('[sync-data] assets mirrored into public/assets/');
  } else {
    console.warn('[sync-data] missing source: ' + assetsFrom);
  }
}

// Allow `node scripts/sync-data.mjs`
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('scripts/sync-data.mjs')) {
  syncData();
}
