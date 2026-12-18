/* ============================================================
   SERVICE WORKER — OFFLINE CACHE
   SAFE TO EDIT: PRECACHE_NAME (increase the version number after you
   change cached files), and PRECACHE_URLS (add a new file here if the
   site needs it offline).
   DO NOT EDIT: the install, activate, and fetch logic below unless you
   are fixing an offline caching bug.
   ============================================================ */
const CACHE_PREFIX = "chemicafe-";
// Bump this version (v30 -> v31) after you change cached files.
const PRECACHE_NAME = `${CACHE_PREFIX}precache-v30`;
const RUNTIME_NAME = `${CACHE_PREFIX}runtime-v2`;
// Files saved for offline use. Add new static files here.
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./learning-mini-lessons.js",
  "./logo.png",
  "./manifest.webmanifest",
  "./vendor/three.module.js",
  "./vendor/three.core.js",
  "./translations/en.json",
  "./translations/es.json",
  "./translations/fr.json",
  "./translations/ja.json",
  "./translations/ko.json",
  "./translations/zh-CN.json",
  "./translations/zh-TW.json"
];

// ---- DO NOT EDIT BELOW unless you are fixing offline caching. ----
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(PRECACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names
        .filter(name => name.startsWith(CACHE_PREFIX) &&
          name !== PRECACHE_NAME && name !== RUNTIME_NAME)
        .map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestURL = new URL(request.url);
  const scopeURL = new URL(self.registration.scope);
  if (requestURL.origin !== scopeURL.origin ||
      !requestURL.pathname.startsWith(scopeURL.pathname)) return;

  if (request.mode === "navigate") {
    const indexURL = new URL("./index.html", self.registration.scope).href;
    event.respondWith(
      fetch(request).then(response => {
        if (!response.ok) {
          return caches.open(PRECACHE_NAME).then(cache => cache.match(indexURL)).then(cached => cached || response);
        }
        return caches.open(PRECACHE_NAME)
          .then(cache => cache.put(indexURL, response.clone()).then(() => response)
            .catch(error => {
              console.warn("Could not refresh the cached Chemicafe page.", error);
              return response;
            }));
      }).catch(() => caches.open(PRECACHE_NAME)
        .then(cache => cache.match(indexURL))
        .then(response => response || Response.error()))
    );
    return;
  }

  event.respondWith(
    fetch(request).then(response => {
      if (response.ok &&
          (!response.url || new URL(response.url).origin === scopeURL.origin) &&
          !/\bno-store\b/i.test(response.headers.get("Cache-Control") || "")) {
        return caches.open(RUNTIME_NAME)
          .then(cache => cache.put(request, response.clone()))
          .catch(() => {})
          .then(() => response);
      }
      return response;
    }).catch(() => caches.open(RUNTIME_NAME)
      .then(cache => cache.match(request))
      .then(response => response || Response.error()))
  );
});
