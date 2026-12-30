const CACHE = "klascal";

importScripts(
  "https://storage.googleapis.com/workbox-cdn/releases/7.4.1/workbox-sw.js"
);

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// In de oude cache voor lettertypen kwamen door een fout ook roosters terecht
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.delete(`${CACHE}-fonts`));
});

// Cache images using StaleWhileRevalidate strategy
workbox.routing.registerRoute(
  ({ request }) => request.destination === "image",
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: `${CACHE}-images`,
  })
);

// Cache fonts using StaleWhileRevalidate strategy
workbox.routing.registerRoute(
  ({ request }) => request.destination === "font" || /css2/.test(request.url),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: `${CACHE}-fonts-v2`,
  })
);

// Cache scripts using StaleWhileRevalidate strategy, excluding "schedule"
workbox.routing.registerRoute(
  ({ request }) =>
    request.destination === "script" && !/schedule/.test(request.url),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: `${CACHE}-scripts`,
  })
);

// Use NetworkFirst strategy for all other requests
workbox.routing.registerRoute(
  /\/*/,
  new workbox.strategies.NetworkFirst({
    cacheName: CACHE,
    networkTimeoutSeconds: 5,
  })
);
