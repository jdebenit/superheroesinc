const CACHE_PREFIX = 'shi-offline-';
const CACHE_NAME = `${CACHE_PREFIX}v1`;

// Core tabletop routes & assets pre-cached for offline use at the RPG table
const PRECACHE_URLS = [
  '/',
  '/recursos/',
  '/recursos/generador-fichas/',
  '/recursos/visor-fichas/',
  '/recursos/tactic-player-terminal/',
  '/recursos/tactic-master-terminal/',
  '/recursos/reglas/',
  '/rpg-catalog.json',
  '/manifest.webmanifest',
  '/logo_SHI.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Modo Sin Conexión | Superhéroes INC.</title>
  <style>
    body { font-family: 'Courier New', Courier, monospace; background: #f4f1e8; color: #1a1a1a; margin: 0; padding: 2rem 1rem; }
    .card { max-width: 640px; margin: 2rem auto; background: #fff; border: 3px solid #1a1a1a; box-shadow: 6px 6px 0 #1a1a1a; padding: 2rem; }
    .badge { display: inline-block; background: #c41e3a; color: #fff; padding: 0.2rem 0.6rem; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; }
    h1 { margin: 0.8rem 0 1rem; font-size: 1.6rem; }
    p { line-height: 1.6; }
    ul { list-style: none; padding: 0; display: grid; gap: 0.6rem; margin-top: 1.25rem; }
    a { display: block; padding: 0.65rem 0.9rem; border: 2px solid #1a1a1a; color: #1a1a1a; text-decoration: none; font-weight: 700; background: #faf8f2; }
    a:hover { background: #1a1a1a; color: #fff; }
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">MODO SIN CONEXIÓN</span>
    <h1>Esta página no está disponible offline</h1>
    <p>No tienes conexión a Internet ahora mismo y este archivo todavía no se ha guardado en la caché local de tu dispositivo. Puedes seguir usando las herramientas de mesa almacenadas:</p>
    <ul>
      <li><a href="/recursos/generador-fichas/">Generador de Fichas</a></li>
      <li><a href="/recursos/visor-fichas/">Visor de Fichas</a></li>
      <li><a href="/recursos/tactic-player-terminal/">Tactic Player Terminal</a></li>
      <li><a href="/recursos/tactic-master-terminal/">Tactic Master Terminal</a></li>
      <li><a href="/recursos/reglas/">Guía Rápida de Reglas</a></li>
      <li><a href="/">Volver al inicio</a></li>
    </ul>
  </main>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: 'reload' }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Only handle same-origin requests; never intercept GoatCounter, YouTube, etc.
  if (url.origin !== self.location.origin) return;

  // 1. Immutable hashed assets (/_astro/*) and fonts: Cache-First
  if (url.pathname.startsWith('/_astro/') || url.pathname.endsWith('.woff2')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // 2. HTML navigations & JSON catalogs: Network-First with Cache Fallback
  if (
    request.mode === 'navigate' ||
    url.pathname === '/rpg-catalog.json' ||
    url.pathname === '/search-index.json'
  ) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') {
              return new Response(OFFLINE_FALLBACK_HTML, {
                status: 503,
                headers: { 'Content-Type': 'text/html; charset=utf-8' },
              });
            }
            return new Response('', { status: 503 });
          })
        )
    );
    return;
  }

  // 3. Other same-origin static assets (PDF template, images, icons, CSS/JS): Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
