// Guarda o app no aparelho para abrir e exportar mesmo sem internet.
const CACHE = 'relatorio-fotografico-v4';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'lib/docx.umd.js', 'lib/exceljs.min.js','lib/jspdf.umd.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {           // fontes do Google: usa a cópia guardada se estiver sem internet
    e.respondWith(caches.open(CACHE).then(async c => {
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
      catch (err) { const m = await c.match(req); if (m) return m; throw err; }
    }));
    return;
  }
  // arquivos do app: tenta a internet primeiro (pega atualizações), senão usa a cópia guardada
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
