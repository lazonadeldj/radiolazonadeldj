
self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open("la-zona-dj-dj-cache").then(function(cache) {
      return cache.addAll([
        "index_la_zona_del_dj_notificacion_ok.htm",
        "manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
