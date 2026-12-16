// Amazi+ service worker — keeps the app opening with no signal.
// Bump CACHE_NAME whenever you upload new files so phones drop the old copy.
const CACHE_NAME = 'amazi-plus-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-16.png',
  './icon-32.png',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];
// The Firebase library files are cached too, so the app can still start offline.
const CACHEABLE_HOSTS = [self.location.host, 'www.gstatic.com'];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Never touch live database traffic — only the app's own files and the Firebase library.
  if (CACHEABLE_HOSTS.indexOf(url.host) === -1) return;

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        if (response && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
        }
        return response;
      })
      .catch(function () {
        // ignoreSearch lets tag links like ?add=250 open the cached app offline.
        return caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
          if (cached) return cached;
          // Only page loads fall back to the app; a missing script should just fail.
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        });
      })
  );
});
