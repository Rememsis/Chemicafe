#!/usr/bin/env node
/* ============================================================
   CLEAN URL PAGES — run this after editing index.html or routes:
     node scripts/generate-routes.mjs
   It reads index.html and writes one static HTML page for each
   clean route (tool pages, lesson pages, and section links), so
   GitHub Pages can serve each URL without a "#". It also writes
   sitemap.xml with the home page, tool pages, and lesson pages.
   Each generated page uses the same app shell with its own title,
   description, and canonical link.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const SITE = "https://chemicafe.org";
const html = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("chemicafe-app.js", "utf8");

const decodeHtml = value => String(value)
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&#39;|&#x27;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&nbsp;/g, " ");
const escapeHtml = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const plainText = fragment => decodeHtml(String(fragment).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
const shortDescription = (text, fallback = "") => {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean) return fallback;
  if (clean.length <= 160) return clean;
  const cut = clean.slice(0, 157);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 120)).trim()}…`;
};

const routeMapMatch = app.match(/const pageRouteByTab=\{([\s\S]*?)\};/);
if (!routeMapMatch) throw new Error("Could not find pageRouteByTab in chemicafe-app.js.");
const pages = [...routeMapMatch[1].matchAll(/(\w+):"([^"]+)"/g)].map(match => ({ tab: match[1], route: match[2] }));

const mainBodies = new Map();
for (const match of html.matchAll(/<main id="([A-Za-z][\w-]*)Page"[^>]*>([\s\S]*?)<\/main>/g)) {
  mainBodies.set(match[1], match[2]);
}

function tabLabel(tab) {
  const button = html.match(new RegExp(`<button class="page-tab" id="${tab}Tab"[^>]*>([\\s\\S]*?)<\\/button>`));
  if (!button) return tab;
  const openTag = button[0].slice(0, button[0].indexOf(">") + 1);
  const aria = openTag.match(/aria-label="([^"]*)"/);
  if (aria) return plainText(aria[1]);
  const inner = button[1].replace(/<span class="update-badge">[\s\S]*?<\/span>/g, "");
  return plainText(inner) || tab;
}

function introDescription(tab) {
  const body = mainBodies.get(tab) || "";
  const paragraph = body.match(/<p class="intro-copy"[^>]*>([\s\S]*?)<\/p>/);
  return shortDescription(plainText(paragraph ? paragraph[1] : ""));
}

const homeDescription = decodeHtml(html.match(/<meta name="description" content="([^"]*)">/)?.[1] || "");

const studyCards = new Map();
for (const match of html.matchAll(/<article class="study-lesson-card">([\s\S]*?)<\/article>/g)) {
  const id = match[1].match(/data-study-quiz="([^"]+)"/)?.[1];
  const title = plainText(match[1].match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] || "");
  if (id) studyCards.set(id, { title });
}

const lessonCards = new Map();
for (const match of html.matchAll(/<article class="lesson-card">([\s\S]*?)<\/article>/g)) {
  const id = match[1].match(/data-lesson-id="([^"]+)"/)?.[1];
  const title = plainText(match[1].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1] || "");
  const description = plainText(match[1].match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || "");
  if (id) lessonCards.set(id, { title, description });
}

const specialLessons = {
  "custom-test": {
    title: "Custom test",
    description: "Build a custom chemistry test from chosen topics on Chemicafe."
  },
  "missed-questions": {
    title: "Missed questions",
    description: "Practice the questions you missed on Chemicafe."
  }
};

const sectionIds = new Set();
for (const match of html.matchAll(/href="(?:\/|#)section\/([A-Za-z][\w-]*)\/?"/g)) sectionIds.add(match[1]);
for (const match of app.matchAll(/makeHref\("([A-Za-z][\w-]*)"\s*,/g)) sectionIds.add(match[1]);

function parentMainId(targetId) {
  const index = html.indexOf(`id="${targetId}"`);
  if (index < 0) return null;
  const matches = [...html.slice(0, index).matchAll(/<main id="([A-Za-z][\w-]*)Page"[^>]*>/g)];
  return matches.at(-1)?.[1] || null;
}

const entries = [];
for (const { tab, route } of pages) {
  entries.push({
    dir: route,
    tab,
    title: `${tabLabel(tab)} · Chemicafe`,
    description: introDescription(tab) || homeDescription,
    canonicalUrl: `${SITE}/${route}/`
  });
}
for (const [id, card] of studyCards) {
  entries.push({
    dir: `lesson/${id}`,
    tab: "studyLessons",
    title: `${card.title} · Chemicafe`,
    description: shortDescription(lessonCards.get(id)?.description || "", homeDescription),
    canonicalUrl: `${SITE}/lesson/${id}/`
  });
}
for (const [id, meta] of Object.entries(specialLessons)) {
  entries.push({
    dir: `lesson/${id}`,
    tab: "lessons",
    title: `${meta.title} · Chemicafe`,
    description: shortDescription(meta.description, homeDescription),
    canonicalUrl: `${SITE}/practice-quizzes/`
  });
}
for (const id of sectionIds) {
  const mainId = parentMainId(id);
  const tab = mainId?.replace(/Page$/, "");
  const page = pages.find(item => item.tab === tab);
  if (!page) continue;
  entries.push({
    dir: `section/${id}`,
    tab,
    title: `${tabLabel(tab)} · Chemicafe`,
    description: introDescription(tab) || homeDescription,
    canonicalUrl: `${SITE}/${page.route}/`
  });
}

function replaceMeta(doc, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta ${escapedKey} content="[^"]*">`);
  return doc.replace(pattern, `<meta ${key} content="${escapeHtml(value)}">`);
}

function renderRoute(entry) {
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(entry.title)}</title>`);
  out = replaceMeta(out, 'name="description"', entry.description);
  out = replaceMeta(out, 'property="og:url"', entry.canonicalUrl);
  out = replaceMeta(out, 'property="og:title"', entry.title);
  out = replaceMeta(out, 'property="og:description"', entry.description);
  out = replaceMeta(out, 'name="twitter:title"', entry.title);
  out = replaceMeta(out, 'name="twitter:description"', entry.description);
  out = out.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(entry.canonicalUrl)}">`);
  out = out.replace(/<body class="home-mode">/, "<body>");
  const targetMain = `${entry.tab}Page`;
  out = out.replace(/<main id="([A-Za-z][\w-]*)Page"([^>]*)>/g, (full, id, attrs) => {
    const cleaned = attrs.replace(/\s+hidden(?=\s|$)/g, "").trimEnd();
    return `${id}Page` === targetMain ? `<main id="${id}Page"${cleaned}>` : `<main id="${id}Page"${cleaned} hidden>`;
  });
  out = out.replace(/<button class="page-tab" id="([A-Za-z][\w-]*)Tab"([^>]*)>/g, (full, id, attrs) => {
    const cleaned = attrs
      .replace(/\s+aria-selected="[^"]*"/g, "")
      .replace(/\s+tabindex="-1"/g, "")
      .trimEnd();
    const selected = id === entry.tab;
    return `<button class="page-tab" id="${id}Tab"${cleaned} aria-selected="${selected ? "true" : "false"}"${selected ? "" : ' tabindex="-1"'}>`;
  });
  return out;
}

for (const entry of entries) {
  const target = path.join(root, entry.dir, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, renderRoute(entry));
}

const sitemapUrls = [
  `${SITE}/`,
  ...pages.map(page => `${SITE}/${page.route}/`),
  ...[...studyCards.keys()].map(id => `${SITE}/lesson/${id}/`)
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(url => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync("sitemap.xml", sitemap);

console.log(`OK: ${entries.length} clean route pages and ${sitemapUrls.length} sitemap URLs.`);
