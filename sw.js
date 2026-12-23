// Работа без интернета: страница — сначала из сети, файлы сборки (имена с хешем) — из кэша.
const C = 'cbct-1660466304'
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(async c => { const r = await fetch('./'); const t = await r.clone().text(); await c.put('./', r); await c.addAll([...t.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m => m[1])); await c.addAll(["./assets/index-DVx57WiA.js","./assets/index-DwiuI80m.css","./assets/worker-sorvQh-G.js"]) })) })
self.addEventListener('activate', e => e.waitUntil(clients.claim()))
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); return r }).catch(() => caches.match('./')))
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(q => { const k = q.clone(); if (q.ok) caches.open(C).then(c => c.put(e.request, k)); return q }))) })
