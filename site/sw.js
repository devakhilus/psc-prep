/* PSC Prep service worker.
   Offline: the app shell and data come from the cache when there is no internet.
   Update: when online, the newest files and data are fetched and saved. Bump VERSION on every release. */
const VERSION = "psc-prep-20";
const CACHE = VERSION;

const PRECACHE = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "data/version.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(PRECACHE.map(function (url) {
        return fetch(new Request(url, { cache: "reload" })).then(function (res) {
          if (res && res.ok) return cache.put(url, res);
        }).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) {
      return k.indexOf("psc-prep-") === 0 && k !== CACHE;
    }).map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: "window" });
    clients.forEach(function (c) { c.postMessage({ type: "PSC_SW_READY", version: VERSION }); });
  })());
});

/* The page sends the question bank and paper list here after it loads, so the
   data is cached without a second download. */
self.addEventListener("message", function (event) {
  const data = event.data || {};
  if (data.type === "CACHE_RESPONSE" && data.url && data.body) {
    event.waitUntil(
      caches.open(CACHE).then(function (cache) {
        const headers = { "content-type": data.contentType || "application/json; charset=utf-8" };
        return cache.put(new Request(data.url), new Response(data.body, { headers: headers }));
      }).catch(function () {})
    );
  }
});

async function networkFirst(req, fallbackKey) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      cache.put(req, res.clone()).catch(function () {});
      return res;
    }
    const hit = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
    return hit || res;
  } catch (e) {
    const hit = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
    if (hit) return hit;
    if (fallbackKey) {
      const fb = await cache.match(fallbackKey, { ignoreSearch: true });
      if (fb) return fb;
    }
    if (req.mode === "navigate") {
      return new Response(
        "<!doctype html><html><body style=\"font-family:sans-serif;padding:24px\"><h2>PSC Prep is offline</h2><p>Open the app once with internet to save it for offline use.</p></body></html>",
        { status: 503, headers: { "content-type": "text/html; charset=utf-8" } }
      );
    }
    return new Response("", { status: 503 });
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res) cache.put(req, res.clone()).catch(function () {});
    return res;
  } catch (e) {
    return new Response("", { status: 504 });
  }
}

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, "./"));
    return;
  }
  if (!sameOrigin) {
    /* Fonts from Google Fonts. Kept for offline use when possible. */
    if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
      event.respondWith(cacheFirst(req));
    }
    return;
  }
  event.respondWith(networkFirst(req, null));
});
