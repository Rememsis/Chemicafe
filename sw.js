/* ============================================================
   SERVICE WORKER — OFFLINE CACHE
   SAFE TO EDIT: PRECACHE_NAME (increase the version number after you
   change cached files), and PRECACHE_URLS (add a new file here if the
   site needs it offline).
   The install and fetch logic always asks for a fresh copy when online,
   so users get new files after an update.
   DO NOT EDIT: the install, activate, and fetch logic below unless you
   are fixing an offline caching bug.
   ============================================================ */
const CACHE_PREFIX = "chemicafe-";
// Bump this version (v30 -> v31) after you change cached files.
const PRECACHE_NAME = `${CACHE_PREFIX}precache-v100`;
const RUNTIME_NAME = `${CACHE_PREFIX}runtime-v2`;
// Files saved for offline use. Add new static files here.
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./chemicafe.css",
  "./chemicafe-app.js",
  "./chemicafe-3d.js",
  "./chemicafe-seasonal.js",
  "./learning-mini-lessons.js",
  "./logo.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./IMG_5863-home.jpg",
  "./manifest.webmanifest",
  "./vendor/three.module.js",
  "./vendor/three.core.js",
  "./translations/en.json",
  "./translations/es.json",
  "./translations/fr.json",
  "./translations/ja.json",
  "./translations/ko.json",
  "./translations/zh-CN.json",
  "./translations/zh-TW.json",
  "./translations/de.json",
  "./translations/vi.json",
  "./translations/hi.json"
];

// ---- DO NOT EDIT BELOW unless you are fixing offline caching. ----
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(PRECACHE_NAME)
      .then(cache => Promise.all(PRECACHE_URLS.map(url =>
        fetch(new Request(url, { cache: "reload" })).then(response => {
          if (!response.ok) throw new Error(`Could not cache ${url}: HTTP ${response.status}`);
          return cache.put(url, response);
        }))))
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
      fetch(requestURL.href, { cache: "no-cache", credentials: "same-origin" }).then(response => {
        if (!response.ok) {
          return caches.open(PRECACHE_NAME).then(cache => cache.match(indexURL)).then(cached => cached || response);
        }
        const indexURLPath = new URL(indexURL).pathname;
        if (requestURL.pathname !== scopeURL.pathname && requestURL.pathname !== indexURLPath) return response;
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
    fetch(new Request(request, { cache: "no-cache" })).then(response => {
      if (response.ok &&
          (!response.url || new URL(response.url).origin === scopeURL.origin) &&
          !/\bno-store\b/i.test(response.headers.get("Cache-Control") || "")) {
        return caches.open(RUNTIME_NAME)
          .then(cache => cache.put(request, response.clone()))
          .catch(() => {})
          .then(() => response);
      }
      return response;
    }).catch(() => caches.open(PRECACHE_NAME)
      .then(cache => cache.match(request))
      .then(response => response || caches.open(RUNTIME_NAME)
        .then(cache => cache.match(request)))
      .then(response => response || Response.error()))
  );
});
