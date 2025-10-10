const CACHE_NAME = "radio-inca-cache-v1";
const urlsToCache = [
  "./index_radio_inca_965fm_notificacion_ok.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function(event) {
  console.log("Service Worker: Instalando...");
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log("Service Worker: Caché abierta");
        return cache.addAll(urlsToCache);
      })
      .catch(err => console.error("Error al cachear archivos", err))
  );
});

self.addEventListener("activate", function(event) {
  console.log("Service Worker: Activado");
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log("Service Worker: Limpiando caché antigua", cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        return response || fetch(event.request);
      })
      .catch(err => console.error("Fetch falló:", err))
  );
});

