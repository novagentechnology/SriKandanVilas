/**
 * KANDAN HERITAGE VILLAS & SANCTUARY - PWA SERVICE WORKER
 * Version: 2.0.0
 * Provides offline navigation, asset caching, stale-while-revalidate, and network resilience.
 */

const CACHE_NAME = 'kandan-villas-cache-v10';
const STATIC_ASSETS = [
  './',
  './index.html',
  './menu.html',
  './gallery.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './menu.js',
  './js/menu-source.js',
  './images/menu-placeholder.svg',
  './js/booking.js',
  './js/data.js',
  './js/pwa.js',
  './favicon.ico',
  './images/logo.png',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/icon-maskable-512.png',
  './images/apple-touch-icon.png'
];

// 1. INSTALL: Pre-cache core shell & assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(STATIC_ASSETS).catch((err) => {
          console.warn('PWA ServiceWorker: Non-critical pre-cache miss:', err);
        });
      })
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVATE: Purge older cache versions immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('PWA ServiceWorker: Purging deprecated cache', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. FETCH: Strategy
// Network-First for HTML documents, scripts, and stylesheets so live updates reflect immediately.
// Falls back to offline cache if network is unavailable.
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Ignore non-GET or chrome-extension requests
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  // Menu and public API reads must not be stale-cached across SheetDB/Worker updates by the SW.
  const reqUrl = new URL(request.url);
  if (reqUrl.hostname === 'sheetdb.io' || reqUrl.pathname.startsWith('/api/')) return;

  // Network-First strategy: fetch live from server first, fallback to cache
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return null;
        });
      })
  );
});
