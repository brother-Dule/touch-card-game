// Mreža prvo, keš kao rezerva – nova verzija sa GitHub-a stiže odmah, a igra radi i bez interneta.
const CACHE = 'tac-v37';
const FILES = ['./', 'index.html', 'css/style.css', 'js/main.js', 'js/ui.js', 'js/engine.js', 'js/timer.js', 'js/i18n.js', 'js/audio.js', 'js/demo.js', 'js/keys.js', 'manifest.webmanifest', 'icons/icon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request)),
  );
});
