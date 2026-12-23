// Guarda el juego para jugar sin conexión. Código: red primero. Modelos: copia primero (no cambian)
const N = 'beryllium-17';
self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k != N).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method != 'GET' || !e.request.url.startsWith(self.location.origin)) return; const net = () => fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(N).then(k => k.put(e.request, c)); } return r; });
  e.respondWith(/\/(modelos|vendor|fonts|img)\//.test(e.request.url) ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
