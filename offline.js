const cacheName='freemix-public-ce4613a4faf3482d', files=["/our-mission.js","/","/app.webmanifest","/mixer.svg","/app-192.png","/app-512.png","/assets/check-UUmbb2Zx.js","/assets/CreatorLab-CIn874V1.js","/assets/CreatorLab-mGGPw6bi.css","/assets/CreatorPlayer-BgEb6WIH.js","/assets/CreatorPlayer-cdJR5fPM.css","/assets/DJ-CYU2iPJH.css","/assets/DJ-Dx_dKJdE.js","/assets/folder-open-CDpRKqFz.js","/assets/globe-6p09iY49.js","/assets/grip-vertical-C1dDlrVD.js","/assets/index-CypK3Ycz.js","/assets/index-Y5ronjBq.css","/assets/jpegDimensions-CR8jq-8C.js","/assets/Lab-C-AdiEgY.css","/assets/Lab-NS8ja5EI.js","/assets/loudness-worker-CpgaIQpv.js","/assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","/assets/manrope-greek-wght-normal-DYTlBpHj.woff2","/assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","/assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","/assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","/assets/maximize-005o02lQ.js","/assets/mediaLibrary-BV6Pl3nK.js","/assets/MediaPages-D9jC_ns9.js","/assets/MediaPages-D_lYgDsv.css","/assets/playerPlaylists-B7if02gk.js","/assets/repeat-BZLrojaG.js","/assets/rhymeSounds-DDnYwyMU.js","/assets/riq-homie-cover-CL43k26s.webp","/assets/rotate-cw-BPyufxaF.js","/assets/SavedSets-De_aWtpD.css","/assets/SavedSets-sGJDtWhy.js","/assets/scissors-O3aEASWB.js","/assets/separate-CFEFFmF_.js","/assets/separate-uttDGOM5.css","/assets/square-taio7nAc.js","/assets/Studio-BVoSykse.js","/assets/Studio-DAroPp7e.css","/assets/tempo.worker-CTHiSkAB.js"];
const sampleFiles={"/samples/Bodega-Polaroids.mp3":{"size":971756,"digest":"a96be875e8d892f32a2629ca14711572382cbb43b3feb0671b8e50907ce4a34c","cache":"freemix-samples-Bodega-Polaroids-a96be875e8d892f32a2629ca14711572382cbb43b3feb0671b8e50907ce4a34c"},"/samples/Black-Ice-on-Mars.mp3":{"size":950876,"digest":"7fa0470c73ec417935353e2b36917adb6e61a6fbd4c94e8dc03ea3dc39e6f6ca","cache":"freemix-samples-Black-Ice-on-Mars-7fa0470c73ec417935353e2b36917adb6e61a6fbd4c94e8dc03ea3dc39e6f6ca"},"/samples/Room-404-Is-Dancing.mp3":{"size":944588,"digest":"658b9c759b16827920e6b14e465bed813e0b60e71de2dfffa3f7da5a249e0680","cache":"freemix-samples-Room-404-Is-Dancing-658b9c759b16827920e6b14e465bed813e0b60e71de2dfffa3f7da5a249e0680"},"/samples/Mango-Tree-Radio.mp3":{"size":847772,"digest":"9c15f3b30e81ab351df9f1ffa6bea0cc0cb241914581e3c85da6f3667e4630d8","cache":"freemix-samples-Mango-Tree-Radio-9c15f3b30e81ab351df9f1ffa6bea0cc0cb241914581e3c85da6f3667e4630d8"},"/samples/Last-Train-to-Orbit.mp3":{"size":1061612,"digest":"49009cf9bc6ddee9d12df42c0d9e995ddfb4096a7589020f3ba14571aa6bc70c","cache":"freemix-samples-Last-Train-to-Orbit-49009cf9bc6ddee9d12df42c0d9e995ddfb4096a7589020f3ba14571aa6bc70c"}};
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
// Retain old, content-addressed chunks for workspaces left open across a
// confirmed update. A later activation with no peers reclaims those chunks.
const assetPath=/^assets\/[^/]+\.(?:css|js|woff2?|png|svg|webp|jpe?g)$/;
let peerIds=[];
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Storage access may be revoked between install and activation.
      // Keep the new worker available for network fallback in that case.
      let names = [];
      try { names = await caches.keys(); } catch { /* Cleanup can wait. */ }
      for (const name of names) {
        const shell = name.startsWith("freemix-public-") && name !== cacheName;
        const sample = name.startsWith("freemix-samples-") &&
          !Object.values(sampleFiles).some(file => file.cache === name);
        if (!shell && !sample) continue;
        // Cache Storage is shared by every site on the same Pages origin.
        // A content hash may even be shared across two deployment paths.
        try {
          const cache = await caches.open(name);
          const keys = await cache.keys();
          const scope = self.registration.scope;
          const owned = keys.filter(({url}) => {
            if (!url.startsWith(scope)) return false;
            const path = url.slice(scope.length);
            if (shell && peerIds.length && assetPath.test(path) && !files.includes("/"+path)) return false;
            return sample ? /^samples\/[^/]+\.mp3$/.test(path)
              : files.includes("/"+path) || assetPath.test(path);
          });
          if (owned.length === keys.length && keys.length) await caches.delete(name);
          else await Promise.all(owned.map(request => cache.delete(request)));
        } catch {
          // Cleanup failures must not strand a newly installed app.
        }
      }
      await self.clients.claim();
      for(const id of peerIds){
        try{
          const client=await self.clients.get(id);
          if(client?.url.startsWith(self.registration.scope))client.postMessage({type:"FREEMIX_RETIRE_IDLE"});
        }catch{ /* A tab can disappear while activation is in progress. */ }
      }
      peerIds=[];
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
  // Only whole, same-origin DJ sample requests. Never cache user media or listening demos.
  if (Object.hasOwn(sampleFiles,path) && !url.search && !req.headers.has("Range") && req.destination==="") {
    event.respondWith((async()=>{
      const file=sampleFiles[path];
      const cache=await caches.open(file.cache).catch(()=>null);
      const saved=await cache?.match(req).catch(()=>null);
      if(saved)return saved;
      const response=await fetch(req,{cache:"reload"});
      if(cache && response.status===200 && !response.redirected &&
         response.headers.get("Content-Type")?.split(";")[0]==="audio/mpeg"){
        try {
          // A CDN can still serve an older recording of the same length.
          const bytes=await response.clone().arrayBuffer();
          if(bytes.byteLength===file.size){
            const hash=await crypto.subtle.digest("SHA-256",bytes);
            const digest=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
            if(digest===file.digest)await cache.put(req,response.clone());
          }
        }catch{/* Storage limits must not prevent online playback. */}
      }
      return response;
    })());
    return;
  }
  if (!files.includes(path)) {
    if(assetPath.test(relative.slice(1)) && !url.search){
      event.respondWith(caches.match(req).catch(()=>undefined).then(old=>old||fetch(req)));
    }
    return;
  }
  event.respondWith(
    (async () => {
      // Refreshes and fresh launches revalidate only the tiny entry document.
      // Existing tabs keep their content-addressed bundles and editing state.
      if (path === "/" && req.mode === "navigate") {
        const deadline = new AbortController();
        const timer = setTimeout(() => deadline.abort(), 4000);
        try {
          const live = await fetch(req, {cache:"no-cache",signal:deadline.signal});
          if (live.ok && !live.redirected && live.headers.get("Content-Type")?.includes("text/html")) return live;
        } catch { /* Offline or slow connection. Use the complete saved release. */ }
        finally { clearTimeout(timer); }
      }
      try {
        const cache = await caches.open(cacheName);
        const saved = await cache.match(
          new URL(path.slice(1), self.registration.scope),
        );
        if (saved) return saved;
      } catch {
        // Browser storage can become unavailable after installation.
      }
      return fetch(req);
    })(),
  );
});


// A waiting worker must never force-reload an active Studio or Decks window.
// Only a confirmed Settings action requests early activation. Recheck all open windows.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "FREEMIX_ACTIVATE_UPDATE" || !event.ports[0]) return;
  event.waitUntil((async () => {
    const windows = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .filter(client => client.url.startsWith(self.registration.scope));
    if (!windows.some(client=>client.id===event.source?.id)) {
      event.ports[0].postMessage({ status: "invalid-source" });
      return;
    }
    peerIds=windows.filter(client=>client.id!==event.source.id).map(client=>client.id);
    event.ports[0].postMessage({ status: "activate" });
    await self.skipWaiting();
  })());
});
