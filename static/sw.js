/* ҚатеТап service worker — offline-first shell cache. */
var CACHE = "qatetap-v16";
var ROOT = new URL("./", self.registration.scope).href;
var ASSETS = [
  ROOT,
  ROOT + "index.html",
  ROOT + "sw.js",
  ROOT + "static/index.html",
  ROOT + "static/manifest.json",
  ROOT + "static/sw.js",
  ROOT + "static/icon.svg",
  ROOT + "static/icon-192.png",
  ROOT + "static/icon-512.png",
  ROOT + "static/social.js?v=10",
  ROOT + "static/manual.js?v=11",
  ROOT + "static/selfgen.js?v=15"
];
var API_PATH = new URL("api/", ROOT).pathname;
var SW_PATH = new URL("sw.js", ROOT).pathname;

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
  if (url.pathname.indexOf(API_PATH) === 0 || url.pathname === SW_PATH) {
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
          caches.open(CACHE).then(function (cache) { cache.put(ROOT + "index.html", copy); });
        }
        return response;
      }).catch(function () {
        return caches.match(ROOT + "index.html").then(function (r) {
          return r || caches.match(ROOT);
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
