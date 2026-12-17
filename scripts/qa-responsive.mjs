import { chromium } from '../worker/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const VIEWPORTS = [
  [320, 568], [360, 800], [390, 844], [412, 915],
  [768, 1024], [820, 1180], [1024, 768], [1280, 720],
  [1366, 768], [1440, 900], [1920, 1080], [2560, 1440]
];

const PAGES = ['client/index.html', 'client/menu.html', 'client/gallery.html', 'admin/admin.html'];
const SHOT_WIDTHS = new Set([320, 390, 768, 1366, 1920]);
const OUT_DIR = path.resolve('qa-screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true
});

const issues = [];

for (const pageName of PAGES) {
  const page = await browser.newPage();
  for (const [width, height] of VIEWPORTS) {
    await page.setViewportSize({ width, height });
    await page.goto(`http://127.0.0.1:8080/${pageName}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      return { docW, winW, hasOverflow: docW > winW };
    });

    if (overflow.hasOverflow) {
      issues.push(`${pageName} @ ${width}x${height}: scrollWidth=${overflow.docW} > innerWidth=${overflow.winW}`);
    }

    if (SHOT_WIDTHS.has(width)) {
      await page.screenshot({ path: path.join(OUT_DIR, `${pageName.replace('.html', '')}-${width}x${height}.png`) });
    }
  }
  await page.close();
}

await browser.close();

console.log(`Tested ${PAGES.length} pages across ${VIEWPORTS.length} viewports (${PAGES.length * VIEWPORTS.length} checks).`);
if (issues.length === 0) {
  console.log('ZERO horizontal overflow issues detected!');
} else {
  console.log('Overflow issues:');
  issues.forEach((i) => console.log(' - ' + i));
  process.exitCode = 1;
}
