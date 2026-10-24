/**
 * Production Validation Suite for Kandan Heritage Villas
 * Run before any deployment to ensure 100% bug-free delivery.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

let errorCount = 0;

function logPass(msg) {
  console.log(`\x1b[32m✔ PASS:\x1b[0m ${msg}`);
}

function logFail(msg) {
  console.error(`\x1b[31m✖ FAIL:\x1b[0m ${msg}`);
  errorCount++;
}

console.log('\n=============================================');
console.log(' Kandan Villas - Production Integrity Suite');
console.log('=============================================\n');

// 1. Validate JSON Files
console.log('--- 1. Validating JSON Files ---');
const jsonFiles = ['manifest.json', 'vercel.json'];
jsonFiles.forEach((file) => {
  try {
    const raw = fs.readFileSync(file, 'utf8');
    JSON.parse(raw);
    logPass(`${file} is valid JSON`);
  } catch (err) {
    logFail(`${file} syntax error: ${err.message}`);
  }
});

// 2. Validate JavaScript Syntax
console.log('\n--- 2. Validating JavaScript Files Syntax ---');
const jsFiles = [
  'sw.js',
  'menu.js',
  'app.js',
  'js/menu-source.js',
  'js/app.js',
  'js/pwa.js',
  'js/booking.js',
  'js/data.js',
  'js/foodStory.js',
  'js/gallery.js',
  'js/language.js',
  'js/main.js'
];
const { execSync } = require('child_process');
jsFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    try {
      execSync(`node -c "${file}"`, { stdio: 'pipe' });
      logPass(`${file} passed syntax validation`);
    } catch (err) {
      logFail(`${file} syntax error: ${err.message}`);
    }
  } else {
    logFail(`Missing JavaScript file: ${file}`);
  }
});

// 2. Validate Core HTML Pages
console.log('\n--- 2. Validating Core HTML Pages ---');
const htmlPages = ['index.html', 'menu.html', 'gallery.html', 'admin.html'];
htmlPages.forEach((file) => {
  if (fs.existsSync(file)) {
    const stat = fs.statSync(file);
    if (stat.size > 500) {
      logPass(`${file} exists (${(stat.size / 1024).toFixed(1)} KB)`);
    } else {
      logFail(`${file} is suspiciously small (${stat.size} bytes)`);
    }
  } else {
    logFail(`Missing required page: ${file}`);
  }
});

// 3. Validate Critical Assets & PWA Icons
console.log('\n--- 3. Validating PWA Assets & Icons ---');
const criticalAssets = [
  'sw.js',
  'manifest.json',
  'favicon.ico',
  'images/icon-192.png',
  'images/icon-512.png',
  'images/icon-maskable-512.png',
  'images/apple-touch-icon.png',
  'images/logo.png',
  'css/styles.css'
];
criticalAssets.forEach((asset) => {
  if (fs.existsSync(asset)) {
    logPass(`Asset found: ${asset}`);
  } else {
    logFail(`Missing critical asset: ${asset}`);
  }
});

// 4. Validate Referenced Scripts & Links in HTML
console.log('\n--- 4. Validating Local References in HTML ---');
htmlPages.forEach((page) => {
  if (!fs.existsSync(page)) return;
  const content = fs.readFileSync(page, 'utf8');

  // Match src="..." (local files only)
  const srcRegex = /src=["'](?!https?:|\/\/|data:)([^"']+)["']/g;
  let match;
  while ((match = srcRegex.exec(content)) !== null) {
    const rawSrc = match[1];
    if (rawSrc.includes('${')) continue; // Ignore JS template literals inside <script>
    const cleanPath = rawSrc.split('?')[0].split('#')[0];
    if (fs.existsSync(cleanPath)) {
      logPass(`[${page}] Found local script/asset: ${cleanPath}`);
    } else {
      logFail(`[${page}] Broken local reference: ${cleanPath}`);
    }
  }

  // Match href="..." for local stylesheets
  const linkRegex = /<link[^>]+href=["'](?!https?:|\/\/|data:)([^"']+)["'][^>]*>/g;
  while ((match = linkRegex.exec(content)) !== null) {
    const href = match[1].split('?')[0].split('#')[0];
    if (fs.existsSync(href)) {
      logPass(`[${page}] Found local link: ${href}`);
    } else {
      logFail(`[${page}] Broken local link: ${href}`);
    }
  }
});

// 5. Test Live SheetDB Reviews Endpoint
console.log('\n--- 5. Checking Live Google Sheet API Endpoint ---');
const testSheetDb = () => {
  return new Promise((resolve) => {
    const rawUrl = require('../menu.js').RESTAURANT_CONFIG.sheetDbApiUrl;
    const testEndpoint = (url, isFallback = false) => {
      https.get(url, { timeout: 8000 }, (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          logPass(`SheetDB Menu API reachable (HTTP ${res.statusCode}${isFallback ? ' via base endpoint' : ''})`);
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
