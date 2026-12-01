/* ==========================================================================
   Vaibhav Priyadarshi — PWA Service Worker
   Strategy:
     - Core shell precached on install for reliable offline startup.
     - Network-first for HTML navigations & same-origin code/data (fresh deploys).
     - Stale-while-revalidate for same-origin images & icons.
     - Cross-origin requests & large PDF archives bypass SW cache cleanly.
   ========================================================================== */

const CORE_CACHE = 'vp-core-v2';
const RUNTIME_CACHE = 'vp-runtime-v2';
const ACTIVE_CACHES = [CORE_CACHE, RUNTIME_CACHE];

const CORE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.webmanifest',
  '/css/portfolio.css',
  '/js/theme.js',
  '/js/portfolio-ui.js',
  '/js/last-updated.js',
  '/js/pwa.js',
  '/images/icons/icon.svg',
  '/images/icons/icon-192.png',
  '/images/icons/icon-512.png',
  '/images/icons/apple-touch-icon.png',
  '/images/vaibhav.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('vp-') && !ACTIVE_CACHES.includes(key))
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isCacheableResponse(response) {
  return Boolean(response && response.status === 200 && response.type === 'basic');
}

async function networkFirst(request, { ignoreSearch = false, isNavigation = false } = {}) {
  try {
    const response = await fetch(request);
    if (isCacheableResponse(response)) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    const cached =
      (await caches.match(request)) ||
      (ignoreSearch ? await caches.match(request, { ignoreSearch: true }) : null);
    if (cached) return cached;

    if (isNavigation) {
      const offline = await caches.match('/offline.html');
      if (offline) return offline;
      const home = await caches.match('/index.html');
      if (home) return home;
    }
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  const fetchPromise = fetch(request)
    .then((response) => {
      if (isCacheableResponse(response)) {
        caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, response.clone())).catch(() => {});
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }
  const networkResponse = await fetchPromise;
  if (networkResponse) return networkResponse;
  return Response.error();
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const pathname = url.pathname.toLowerCase();
  // Skip large PDF archives so CacheStorage stays fast and within quota
  if (pathname.endsWith('.pdf')) return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, { ignoreSearch: true, isNavigation: true }));
    return;
  }

  if (/\.(png|jpg|jpeg|webp|gif|svg|ico)$/.test(pathname)) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  event.respondWith(networkFirst(request, { ignoreSearch: true }));
});
