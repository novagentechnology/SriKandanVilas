/**
 * KANDAN HERITAGE VILLAS & SANCTUARY - PWA SERVICE WORKER
 * Version: 2.0.0
 * Provides offline navigation, asset caching, stale-while-revalidate, and network resilience.
 */

const CACHE_NAME = 'kandan-villas-cache-v5';
const STATIC_ASSETS = [
  './',
  './index.html',
  './menu.html',
  './gallery.html',
  './admin.html',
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
  './images/logo_emblem.png',
  './images/brand_logo.png',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/icon-maskable-512.png',
  './images/apple-touch-icon.png',
  './images/hero.jpg',
  './images/hero_idli.jpg',
  './images/ghee_dosa.jpg',
  './images/chicken_keema_dosa.jpg',
  './images/idli_vada.jpg',
  './images/gallery_dosa.jpg',
  './images/gallery_koththu.jpg',
  './images/filter_coffee.jpg'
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

// 2. ACTIVATE: Purge older cache versions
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
// - HTML Documents: Network-first, fallback to cache, fallback to index.html
// - Static Assets (images, css, js, fonts): Cache-first with stale-while-revalidate
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Ignore non-GET or chrome-extension requests
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  // Menu reads must always reach the network, including after a sheet edit.
  if (new URL(request.url).hostname === 'sheetdb.io') return;

  // Handle HTML navigation requests
  if (request.mode === 'navigate') {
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
            return cachedResponse || caches.match('./index.html');
          });
        })
    );
    return;
  }

  // Handle Static Assets & Images (Stale-While-Revalidate)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          // Silent fallback for asset fetch error
          return null;
        });

      return cachedResponse || fetchPromise;
    })
  );
});
