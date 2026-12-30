/* 有網路就拿新的，沒網路就用上次存的，所以離線也能背。圖片網址帶內容編號（?v=），圖一換編號就變，不會再拿到舊圖 */
const C = 'italiano-2';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'app.js', 'data.js', 'stories.js', 'gloss.js', 'things/things.js', 'manifest.webmanifest', 'icon-192.png'].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && /^(word-books|italiano)/.test(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const keep = async (q, r) => { const c = await caches.open(C); if (/\.webp\?v=/.test(q.url)) for (const o of await c.keys(q, { ignoreSearch: true })) if (o.url !== q.url) await c.delete(o); await c.put(q, r); };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), font = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !font) return;
  const pic = u.pathname.endsWith('.webp'), net = () => fetch(e.request, font || pic ? {} : { cache: 'no-cache' }).then(r => { if (r.ok || r.type === 'opaque') e.waitUntil(keep(e.request, r.clone())); return r; });
  e.respondWith(font || pic ? caches.match(e.request).then(m => m || net().catch(async x => { const o = pic && await caches.match(e.request, { ignoreSearch: true }); if (o) return o; throw x; })) : net().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
