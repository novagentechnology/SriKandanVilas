/**
 * Production Validation Suite for Sri Kandan Villas
 * Validates the separated client/ and admin/ folders before deployment.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const CLIENT_DIR = path.join(ROOT, 'client');
const ADMIN_DIR = path.join(ROOT, 'admin');

let errorCount = 0;

function logPass(msg) {
  console.log(`\x1b[32m✔ PASS:\x1b[0m ${msg}`);
}

function logFail(msg) {
  console.error(`\x1b[31m✖ FAIL:\x1b[0m ${msg}`);
  errorCount++;
}

console.log('\n=============================================');
console.log(' Sri Kandan Villas - Production Integrity Suite');
console.log('=============================================\n');

// 1. Validate JSON Files
console.log('--- 1. Validating JSON Files ---');
['vercel.json', 'client/vercel.json', 'client/manifest.json', 'admin/vercel.json', 'admin/manifest.json'].forEach((rel) => {
  const full = path.join(ROOT, rel);
  try {
    JSON.parse(fs.readFileSync(full, 'utf8'));
    logPass(`${rel} is valid JSON`);
  } catch (err) {
    logFail(`${rel} syntax error: ${err.message}`);
  }
});

// 2. Validate JavaScript Syntax
console.log('\n--- 2. Validating JavaScript Files Syntax ---');
const jsFiles = [
  'client/sw.js',
  'client/menu.js',
  'client/app.js',
  'client/js/menu-source.js',
  'client/js/app.js',
  'client/js/pwa.js',
  'client/js/booking.js',
  'client/js/data.js',
  'client/js/foodStory.js',
  'client/js/gallery.js',
  'client/js/language.js',
  'client/js/main.js',
  'admin/menu.js',
  'admin/sw.js',
  'admin/pos-server.mjs',
  'admin/js/menu-source.js',
  'admin/js/sms/api.js',
  'admin/js/sms/dashboard.js',
  'scripts/sync-shared.js'
];
jsFiles.forEach((rel) => {
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full)) {
    try {
      execSync(`node -c "${full}"`, { stdio: 'pipe' });
      logPass(`${rel} passed syntax validation`);
    } catch (err) {
      logFail(`${rel} syntax error: ${err.message}`);
    }
  } else {
    logFail(`Missing JavaScript file: ${rel}`);
  }
});

// 3. Validate Core HTML Pages & Folder Isolation
console.log('\n--- 3. Validating Client & Admin Isolation ---');
const htmlTargets = [
  { base: CLIENT_DIR, folder: 'client', file: 'index.html' },
  { base: CLIENT_DIR, folder: 'client', file: 'menu.html' },
  { base: CLIENT_DIR, folder: 'client', file: 'gallery.html' },
  { base: ADMIN_DIR, folder: 'admin', file: 'admin.html' }
];
htmlTargets.forEach(({ base, folder, file }) => {
  const full = path.join(base, file);
  if (fs.existsSync(full)) {
    const stat = fs.statSync(full);
    if (stat.size > 500) {
      logPass(`${folder}/${file} exists (${(stat.size / 1024).toFixed(1)} KB)`);
    } else {
      logFail(`${folder}/${file} is suspiciously small (${stat.size} bytes)`);
    }
  } else {
    logFail(`Missing required page: ${folder}/${file}`);
  }
});

['admin.html', 'js/sms', 'css/sms'].forEach((forbidden) => {
  if (fs.existsSync(path.join(CLIENT_DIR, forbidden))) {
    logFail(`client/${forbidden} must NOT exist in public client folder`);
  } else {
    logPass(`client/ cleanly excludes ${forbidden}`);
  }
});

// 4. Validate Critical PWA Assets & Icons
console.log('\n--- 4. Validating PWA Assets & Icons ---');
[
  'client/sw.js',
  'client/manifest.json',
  'client/favicon.ico',
  'client/images/icon-192.png',
  'client/images/icon-512.png',
  'client/images/icon-maskable-512.png',
  'client/images/apple-touch-icon.png',
  'client/images/logo.png',
  'client/css/styles.css',
  'admin/START-ADMIN.bat',
  'admin/INSTALL-DESKTOP-SHORTCUT.bat',
  'admin/server.ps1',
  'admin/pos-server.mjs',
  'admin/start-pos.sh',
  'admin/manifest.json',
  'admin/sw.js'
].forEach((rel) => {
  if (fs.existsSync(path.join(ROOT, rel))) {
    logPass(`Asset found: ${rel}`);
  } else {
    logFail(`Missing critical asset: ${rel}`);
  }
});

// 5. Validate Referenced Scripts & Links in HTML
console.log('\n--- 5. Validating Local References in HTML ---');
htmlTargets.forEach(({ base, folder, file }) => {
  const full = path.join(base, file);
  if (!fs.existsSync(full)) return;
  const content = fs.readFileSync(full, 'utf8');

  const srcRegex = /src=["'](?!https?:|\/\/|data:)([^"']+)["']/g;
  let match;
  while ((match = srcRegex.exec(content)) !== null) {
    const rawSrc = match[1];
    if (rawSrc.includes('${')) continue;
    const cleanPath = rawSrc.split('?')[0].split('#')[0];
    if (fs.existsSync(path.join(base, cleanPath))) {
      logPass(`[${folder}/${file}] Found local script/asset: ${cleanPath}`);
    } else {
      logFail(`[${folder}/${file}] Broken local reference: ${cleanPath}`);
    }
  }

  const linkRegex = /<link[^>]+href=["'](?!https?:|\/\/|data:)([^"']+)["'][^>]*>/g;
  while ((match = linkRegex.exec(content)) !== null) {
    const href = match[1].split('?')[0].split('#')[0];
    if (fs.existsSync(path.join(base, href))) {
      logPass(`[${folder}/${file}] Found local link: ${href}`);
    } else {
      logFail(`[${folder}/${file}] Broken local link: ${href}`);
    }
  }
});

// 6. Verify Shared Sync & Live SheetDB Endpoint
console.log('\n--- 6. Checking Shared Sync & Live API Endpoint ---');
try {
  execSync(`node "${path.join(ROOT, 'scripts', 'sync-shared.js')}" --check`, { stdio: 'pipe' });
  logPass('client/ and admin/ shared files are in sync');
} catch (err) {
  logFail(`Shared files out of sync: ${err.stdout?.toString() || err.message}`);
}

const testSheetDb = () => {
  return new Promise((resolve) => {
    const rawUrl = require('../client/menu.js').RESTAURANT_CONFIG.sheetDbApiUrl;
    const testEndpoint = (url, isFallback = false) => {
      https.get(url, { timeout: 8000 }, (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          logPass(`SheetDB Menu API reachable (HTTP ${res.statusCode}${isFallback ? ' via base endpoint' : ''})`);
          resolve();
        } else if (res.statusCode === 429) {
          console.warn(`\x1b[33m⚠ WARN:\x1b[0m SheetDB Menu API is rate limited (HTTP ${res.statusCode}); skipping availability failure`);
          resolve();
        } else if (!isFallback && res.statusCode === 404 && url.includes('?sheet=')) {
          testEndpoint(url.split('?')[0], true);
        } else {
          logFail(`SheetDB Menu API returned unexpected status HTTP ${res.statusCode}`);
          resolve();
        }
      }).on('error', (err) => {
        logFail(`SheetDB connection check failed: ${err.message}`);
        resolve();
      }).on('timeout', function () {
        this.destroy();
        logFail('SheetDB connection timed out (>8s)');
        resolve();
      });
    };
    testEndpoint(rawUrl);
  });
};

testSheetDb().then(() => {
  console.log('\n=============================================');
  if (errorCount === 0) {
    console.log('\x1b[32m All checks passed! Configured validation checks passed. \x1b[0m');
    console.log('=============================================\n');
    process.exit(0);
  } else {
    console.error(`\x1b[31m Validation failed with ${errorCount} error(s)! \x1b[0m`);
    console.log('=============================================\n');
    process.exit(1);
  }
});
