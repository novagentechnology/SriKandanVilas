/**
 * Keeps shared assets & config synchronized between client/ and admin/.
 * Source of truth: client/
 *
 * Usage:
 *   node scripts/sync-shared.js
 *   node scripts/sync-shared.js --check
 *   node scripts/sync-shared.js --site-url=https://yourdomain.com
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CLIENT_DIR = path.join(ROOT, 'client');
const ADMIN_DIR = path.join(ROOT, 'admin');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const siteUrlArg = (args.find((a) => a.startsWith('--site-url=')) || '').split('=')[1] || '';

const SHARED_FILES = ['menu.js', 'js/menu-source.js', 'favicon.ico'];
const SHARED_DIRS = ['images'];

function listFilesRecursive(baseDir, relDir) {
  const dir = path.join(baseDir, relDir);
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(relDir, entry.name).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(baseDir, rel));
    } else {
      results.push(rel);
    }
  }
  return results;
}

if (siteUrlArg) {
  const cleanUrl = siteUrlArg.replace(/\/$/, '');
  const menuJsPath = path.join(CLIENT_DIR, 'menu.js');
  const raw = fs.readFileSync(menuJsPath, 'utf8');
  const updated = raw.replace(
    /(liveSiteUrl:\s*["'])[^"']*(["'])/,
    `$1${cleanUrl}$2`
  );
  if (updated !== raw) {
    fs.writeFileSync(menuJsPath, updated, 'utf8');
    console.log(`Updated liveSiteUrl -> ${cleanUrl}`);
  }
}

const filesToSync = [...SHARED_FILES];
for (const dir of SHARED_DIRS) {
  filesToSync.push(...listFilesRecursive(CLIENT_DIR, dir));
}

let outOfSync = 0;
for (const rel of filesToSync) {
  const src = path.join(CLIENT_DIR, rel);
  const dst = path.join(ADMIN_DIR, rel);
  if (!fs.existsSync(src)) continue;

  const srcBuf = fs.readFileSync(src);
  const dstExists = fs.existsSync(dst);
  const matches = dstExists && Buffer.compare(srcBuf, fs.readFileSync(dst)) === 0;

  if (!matches) {
    if (checkOnly) {
      console.error(`Out of sync: admin/${rel} differs from client/${rel}`);
      outOfSync++;
    } else {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
      console.log(`Synced: ${rel}`);
    }
  }
}

if (checkOnly) {
  if (outOfSync > 0) {
    console.error(`Run "node scripts/sync-shared.js" to sync ${outOfSync} file(s).`);
    process.exit(1);
  }
  console.log(`All ${filesToSync.length} shared files between client/ and admin/ are in sync.`);
}
