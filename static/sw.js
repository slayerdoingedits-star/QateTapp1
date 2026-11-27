/* ҚатеТап service worker — offline-first shell cache. */
var CACHE = "qatetap-v14";
var ASSETS = [
  "/",
  "/index.html",
  "/sw.js",
  "/static/index.html",
  "/static/manifest.json",
  "/static/sw.js",
  "/static/icon.svg",
  "/static/icon-192.png",
  "/static/icon-512.png",
  "/static/social.js?v=8",
  "/static/manual.js?v=8",
  "/static/selfgen.js?v=12"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(ASSETS.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* API is never served from cache; offline UI never calls it anyway. */
  if (url.pathname.indexOf("/api/") === 0 || url.pathname === "/sw.js") {
    event.respondWith(fetch(req));
    return;
  }

  /* Navigation: network first so a new build shows up immediately;
     offline fallback stays available from the cache. */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(new Request(req, { cache: "reload" })).then(function (response) {
        if (response && response.ok && response.type === "basic") {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put("/index.html", copy); });
        }
        return response;
      }).catch(function () {
        return caches.match("/index.html").then(function (r) {
          return r || caches.match("/");
        });
      })
    );
    return;
  }

  /* Assets: stale-while-revalidate — instant offline load, background update. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(new Request(req, { cache: "reload" })).then(function (response) {
        if (response && response.ok && response.type === "basic") {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
