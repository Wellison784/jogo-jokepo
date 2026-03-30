const cacheName = 'jokenpo-v1';
const assets = ['./', './index.html', './style.css', './script.js', './favicon.png'];

// Instala o Service Worker e guarda os arquivos no cache
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

// Responde com os arquivos do cache mesmo sem internet
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});