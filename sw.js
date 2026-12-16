// ============================================================================
// AJH StrokeSim — Network-First with Offline Fallback Service Worker (v5)
// ============================================================================

const CACHE_NAME = "ajh-strokesim-v5";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=5",
  "./js/data-protocols.js?v=5",
  "./js/data-scenarios.js?v=5",
  "./js/app.js?v=5",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./images/case-1.jpg",
  "./images/case-2.jpg",
  "./images/case-3.jpg",
  "./images/case-4.jpg",
  "./images/case-5.jpg",
  "./images/case-6.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match("./index.html")))
  );
});
