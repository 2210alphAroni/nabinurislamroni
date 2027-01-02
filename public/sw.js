/* Portfolio service worker — full offline.
   After one online visit the whole site (shell, JS/CSS, font, profile photo,
   all project covers, icons) is cached and opens identically offline. */
const CACHE_NAME = 'nabinur-roni-portfolio-v6';

const FIXED_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/profile.webp',
  '/pwa-192.png',
  '/pwa-512.png',
  '/pwa-512-maskable.png',
  '/apple-touch-icon.png',
  '/fonts/manrope-var.woff2',
  '/projects/agamistack.webp',
  '/projects/resume-cv-maker.webp',
  '/projects/wifi-scanner.webp',
  '/projects/ai-hisab-nikash.webp',
  '/projects/nns.webp',
  '/projects/barati-cable-network.webp',
  '/projects/supporting-manager.webp',
  '/projects/fruits-shop.webp',
  '/projects/movbd.webp',
  '/projects/photography-booking.webp',
  '/projects/device-zone.webp',
  '/projects/ramadan-tracker.webp',
  '/projects/ticketkati.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // Discover hashed JS/CSS bundles from index.html so precache always
      // matches the deployed build.
      let bundleAssets = [];
      try {
        const res = await fetch('/index.html', { cache: 'no-cache' });
        const html = await res.text();
        bundleAssets = Array.from(
          html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),
          (m) => m[1]
        );
      } catch (err) {
        /* fixed assets below still cached; runtime caching covers the rest */
      }
      // Cache each asset individually so one failure cannot sink the rest.
      await Promise.allSettled(
        [...FIXED_ASSETS, ...bundleAssets].map((url) => cache.add(url))
      );
    })()
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((cache) => cache !== CACHE_NAME)
            .map((cache) => caches.delete(cache))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // third-party: network only

  // Page navigation: network-first (fresh online), cache fallback (offline).
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match('/index.html')) ||
            (await cache.match('/')) ||
            Response.error()
          );
        })
    );
    return;
  }

  // Same-origin static assets: cache-first, background update, runtime-cache new.
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((res) => {
          if (res.ok) cache.put(request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
