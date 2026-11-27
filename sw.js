// Service worker TournoiTerrain : fonctionnement hors ligne au gymnase
const CACHE = 'tournoiterrain-v3';
const FILES = ['./', './index.html', './manifest.json', './lib/qrcode.js', './lib/jsQR.js', './lib/qr-tools.js', './icon-192.png', './icon-512.png', './footer.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('./index.html'))));
});
