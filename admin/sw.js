/**
 * Sri Kandan Villas POS — Cross-Platform Service Worker
 * Caches POS UI shell for instant launch & offline resilience across Windows, macOS, Linux, iPadOS & Android.
 */

const POS_CACHE = 'skv-pos-shell-v1';
const POS_ASSETS = [
  './',
  './admin.html',
  './manifest.json',
  './menu.js',
  './js/menu-source.js',
  './js/sms/api.js',
  './js/sms/dashboard.js',
  './css/sms/sms-dashboard.css',
  './favicon.ico',
  './images/logo.png',
  './images/menu-placeholder.svg',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(POS_CACHE)
      .then((cache) => cache.addAll(POS_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== POS_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;

  const url = new URL(req.url);
  if (url.hostname === 'sheetdb.io' || url.hostname.endsWith('.workers.dev') || url.pathname.startsWith('/api/')) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(POS_CACHE).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || (req.mode === 'navigate' ? caches.match('./admin.html') : null)))
  );
});
