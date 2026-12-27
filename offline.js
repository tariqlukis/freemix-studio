const cacheName='freemix-public-02bcfefdb9b6d253-mission5', files=["/our-mission.js","/","/app.webmanifest","/mixer.svg","/app-192.png","/app-512.png","/assets/CreatorLab-BGyTyHM4.css","/assets/CreatorLab-BvwZaacu.js","/assets/heavy-bag-BjlePcta.webp","/assets/index-DLPdPUwh.css","/assets/index-DsVbgXjg.js","/assets/loudness-worker-CpgaIQpv.js","/assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","/assets/manrope-greek-wght-normal-DYTlBpHj.woff2","/assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","/assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","/assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","/assets/riq-homie-cover-CL43k26s.webp","/assets/save-BjJAa8-1.js","/assets/Studio-BiTNlvOq.js","/assets/Studio-Cs5Hkjmd.css"];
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


// A waiting worker must never force-reload an active Studio or Decks window.
// Only the explicit Home update action can request activation, and only with one app window.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "FREEMIX_ACTIVATE_UPDATE" || !event.ports[0]) return;
  event.waitUntil((async () => {
    const windows = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .filter(client => client.url.startsWith(self.registration.scope));
    if (windows.length !== 1 || windows[0].id !== event.source?.id) {
      event.ports[0].postMessage({ status: "other-tabs" });
      return;
    }
    event.ports[0].postMessage({ status: "activate" });
    await self.skipWaiting();
  })());
});
