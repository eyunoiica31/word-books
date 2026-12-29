/* 有網路就拿新的，沒網路就用上次存的，所以離線也能背 */
const C = 'word-books';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'app.js', 'data.js', 'stories.js', 'things/things.js', 'manifest.webmanifest', 'icon-192.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), font = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !font) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(font || u.pathname.endsWith('.webp') ? caches.match(e.request).then(m => m || net()) : net().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
