/* Service worker de Cuenta Familia.
 *
 * No cachea nada a propósito: la app siempre se usa con conexión y los datos
 * son mock locales, así que un caché solo aportaría riesgo de servir una
 * versión vieja. Existe porque Chrome y Edge exigen un service worker con
 * manejador de 'fetch' para ofrecer la instalación (beforeinstallprompt).
 */

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      // Limpia cachés de versiones anteriores que sí guardaban archivos.
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
