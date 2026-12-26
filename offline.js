const cacheName='freemix-public-544372b05f01d1e7', files=["/","/app.webmanifest","/mixer.svg","/app-192.png","/app-512.png","/assets/freemix-art-Bt4atdon.jpg","/assets/index-Cz8EiQJx.js","/assets/index-MiwF7Xgt.css","/assets/loudness-worker-BSLqcM2I.js","/assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","/assets/manrope-greek-wght-normal-DYTlBpHj.woff2","/assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","/assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","/assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","/assets/blue-hour-uuhCeBJr.mp3","/assets/pocket-change-BU5i1DPS.mp3","/assets/yoda-CT_hB5TZ.mp3"];
// Only assets from the public build belong here. Audio and projects stay in IndexedDB.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          files.map(
            (path) =>
              new Request(new URL(path.slice(1), self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith("freemix-public-") && name !== cacheName)
          await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scope)) return;
  const relative = "/" + url.pathname.slice(scope.length);
  const path =
    req.mode === "navigate" && ["/", "/index.html"].includes(relative)
      ? "/"
      : relative;
  if (!files.includes(path)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const saved = await cache.match(
        new URL(path.slice(1), self.registration.scope),
      );
      return saved ?? fetch(req);
    })(),
  );
});
