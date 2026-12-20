/* GastosXC — service worker
   - Guarda una copia de la app en el teléfono: abre sin internet y aunque el sitio esté apagado.
   - NO se actualiza solo: una versión nueva solo se instala si la app dejó el permiso
     (botón "Buscar actualización" en Ajustes). Sin permiso, la instalación se cancela
     y sigue funcionando la versión actual.
   - Para publicar una versión nueva: cambia VERSION aquí, APP_VERSION en index.html
     y "version" en version.json (los tres iguales).
   - Los registros viven en IndexedDB; este archivo nunca los toca. */
const VERSION = 'v11.1';
const CACHE = 'gastosxc-' + VERSION;
const CONTROL = 'gastosxc-control';
const PERMISO = './__permitir_actualizacion__';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (e)=>{
  e.waitUntil((async ()=>{
    // Primera instalación: libre. Actualización: solo con permiso de la app.
    if(self.registration.active){
      const ctl = await caches.open(CONTROL);
      if(!(await ctl.match(PERMISO))) throw new Error('Actualización no autorizada desde la app');
    }
    const cache = await caches.open(CACHE);
    // cache:'reload' = siempre la versión del servidor, nunca una copia vieja del navegador
    await cache.addAll(ARCHIVOS.map(u => new Request(u, {cache:'reload'})));
  })());
});

self.addEventListener('activate', (e)=>{
  e.waitUntil((async ()=>{
    const claves = await caches.keys();
    await Promise.all(claves.filter(k => k !== CACHE && k !== CONTROL).map(k => caches.delete(k)));
    await (await caches.open(CONTROL)).delete(PERMISO);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e)=>{
  if(e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e)=>{
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== location.origin) return;           // WhatsApp, etc.: directo
  if(url.pathname.endsWith('/version.json')) return;   // siempre al servidor
  e.respondWith((async ()=>{
    const cache = await caches.open(CACHE);
    let r = await cache.match(req, {ignoreSearch:true});
    if(!r && req.mode === 'navigate') r = await cache.match('./index.html');
    return r || fetch(req);
  })());
});
