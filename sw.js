/* Aula NEO · funciona sin conexión con lo último que se cargó. Sube CACHE al publicar cambios. */
const CACHE = 'aulaneo-v22';
const BASE = ['./', 'index.html', 'estilos.css?v=7', 'config.js?v=2', 'firebase-config.js?v=1', 'nube.js?v=1', 'contenido/cursos.js?v=2', 'contenido/alumnado.js?v=1', 'contenido/profesionales.js?v=1', 'contenido/ampliar.js?v=2', 'contenido/ampliacion-alumnado.js?v=1', 'contenido/ampliacion-profesionales.js?v=1', 'contenido/ampliacion-familias.js?v=1', 'contenido/ilustraciones.js?v=1', 'contenido/multimedia.js?v=1', 'gestion.js?v=13', 'gestion.css?v=10', 'app.js?v=11', 'img/logo.png', 'img/papel.jpg', 'fonts/Montserrat.woff2', 'manifest.json', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request)));
});
