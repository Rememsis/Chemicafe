/* ============================================================
   LOCAL DEV SERVER
   Used for local testing only: node server.js
   SAFE TO EDIT: port and host defaults if your local setup needs it.
   DO NOT EDIT: /api/spectrum routing and static file safety checks
   unless you are fixing the server.
   ============================================================ */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const {getSpectrum} = require("./spectrum-service");

const root = __dirname;
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 4173);
const allowedSpecies = /^[A-Z][a-z]? (I{1,3}|IV|VI{0,3}|IX|X(?:I{1,3}|V)?|[1-9][0-9]*)$/;
const cache = new Map();
const pending = new Map();
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json"
};

function send(response, status, body, headers = {}) {
  response.writeHead(status, headers);
  response.end(body);
}

async function handleSpectrum(requestUrl, response) {
  const species = requestUrl.searchParams.get("species");
  if (!species || !allowedSpecies.test(species)) {
    send(response, 400, "Invalid spectrum species");
    return;
  }

  const cached = cache.get(species);
  if (cached && cached.expiresAt > Date.now()) {
    send(response, 200, JSON.stringify(cached.spectrum), {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "application/json; charset=utf-8"
    });
    return;
  }

  let loading = pending.get(species);
  if (!loading) {
    loading = getSpectrum(species);
    pending.set(species, loading);
  }

  try {
    const spectrum = await loading;
    cache.set(species, {spectrum, expiresAt: Date.now() + 3600000});
    send(response, 200, JSON.stringify(spectrum), {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "application/json; charset=utf-8"
    });
  } catch (error) {
    console.error("Unable to load atomic spectrum sources.", error);
    send(response, 502, "Atomic spectrum data sources are unavailable");
  } finally {
    if (pending.get(species) === loading) pending.delete(species);
  }
}

function sendFile(response, filePath) {
  fs.createReadStream(filePath)
    .on("error", () => {
      if (!response.headersSent) send(response, 500, "Unable to read file");
      else response.destroy();
    })
    .pipe(response.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream"
    }));
}

function handleStatic(requestUrl, request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    send(response, 400, "Invalid path");
    return;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^[/\\]+/, "");
  const filePath = path.resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    send(response, 403, "Forbidden");
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (!statError && stat.isDirectory()) {
      const indexFile = path.join(filePath, "index.html");
      fs.stat(indexFile, (indexError, indexStat) => {
        if (indexError || !indexStat.isFile()) send(response, 404, "Not found");
        else sendFile(response, indexFile);
      });
      return;
    }
    if (statError || !stat.isFile()) {
      send(response, 404, "Not found");
      return;
    }
    sendFile(response, filePath);
  });
}

const server = http.createServer((request, response) => {
  let requestUrl;
  try {
    requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  } catch {
    send(response, 400, "Invalid request URL");
    return;
  }

  if (requestUrl.pathname === "/api/spectrum") {
    if (request.method !== "GET") {
      send(response, 405, "Method not allowed", {Allow: "GET"});
      return;
    }
    handleSpectrum(requestUrl, response);
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    send(response, 405, "Method not allowed", {Allow: "GET, HEAD"});
    return;
  }
  handleStatic(requestUrl, request, response);
});

server.listen(port, host, () => {
  console.log(`Chemicafe running at http://${host}:${port}`);
});
