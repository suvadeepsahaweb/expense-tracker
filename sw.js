self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first pass-through required for PWA installability
  event.respondWith(
    fetch(event.request).catch(() => new Response('Offline'))
  );
});
