#!/usr/bin/env node
/* ============================================================
   SITE CHECK — run this before you commit changes:
     node scripts/check-site.mjs
   It checks:
   - all 7 translation files are valid JSON with the same home keys
   - every data-i18n key in index.html exists in all 7 files
   - English fallback text in index.html matches translations/en.json
   - local files used by index.html and sw.js exist
   - each language has the same ui keys, with no empty values
   - manifest icons exist and are in the sw.js precache list
   - CSS braces match and all JavaScript files parse
   The last line also shows how many ui values still match English
   for each language. That is a warning only and does not fail the check.
   SAFE TO EDIT: add new checks at the bottom if you need them.
   DO NOT EDIT: the checks below unless a check gives a wrong result.
   ============================================================ */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const problems = [];
const fail = message => problems.push(message);
const read = file => fs.readFileSync(file, 'utf8');
const langs = ['en', 'es', 'fr', 'ja', 'ko', 'zh-CN', 'zh-TW', 'de', 'vi', 'hi'];
const html = read('index.html');

// 1. Translation files: valid JSON and valid structure.
const cats = {};
for (const lang of langs) {
  const file = `translations/${lang}.json`;
  try {
    const json = JSON.parse(read(file));
    if (json.schema !== 1 || !json.strings || !json.ui || !json.chema || !Array.isArray(json.chema.terms)) {
      fail(`${file}: expected schema 1 with strings, ui, and chema`);
    } else {
      cats[lang] = json;
    }
  } catch (error) {
    fail(`${file}: invalid JSON (${error.message})`);
  }
}

// 2. Text keys and English fallback text.
let keyCount = 0;
const htmlNoComments = html.replace(/<!--[\s\S]*?-->/g, '');
if (Object.keys(cats).length === langs.length) {
  for (const match of htmlNoComments.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
    keyCount++;
    const key = match[1];
    const fallback = match[2];
    for (const lang of langs) {
      if (!(key in cats[lang].ui)) fail(`${lang}: missing ui key ${key}`);
    }
    if (cats.en.ui[key] !== fallback) {
      fail(`fallback text mismatch for ${key}: HTML="${fallback}" en.json="${cats.en.ui[key]}"`);
    }
  }
  for (const lang of langs) {
    // 3. No repeated home keys.
    const seen = new Set();
    for (const line of read(`translations/${lang}.json`).split(/\r?\n/)) {
      if (!/^\s*"home\./.test(line)) continue;
      const key = line.match(/^\s*"((?:[^"\\]|\\.)*)":/)?.[1];
      if (seen.has(key)) fail(`${lang}: duplicate key ${key}`);
      seen.add(key);
    }
    // 4. Required ui keys.
    for (const key of ['home.start', 'home.cta.note', 'element.factEnglishNote', 'site.metaDescription']) {
      if (!cats[lang].ui[key]) fail(`${lang}: missing ui key ${key}`);
    }
  }
}

// 5. Local files used by index.html exist.
for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)) {
  const rel = match[1].slice(2);
  if (!fs.existsSync(rel)) fail(`index.html uses a missing file: ${match[1]}`);
}

// 6. Home screen keeps the names that scripts and styles need.
const homeStart = html.indexOf('<main class="home-screen" id="homeScreen">');
const homeEnd = html.indexOf('  </main>', homeStart);
if (homeStart === -1 || homeEnd === -1) {
  fail('home screen main element is missing');
} else {
  const homeBlock = html.slice(homeStart, homeEnd);
  for (const needle of ['id="startLearningButton"', 'data-start-learning', 'data-home-tab', 'data-home-element']) {
    if (!homeBlock.includes(needle)) fail(`home screen is missing ${needle}`);
  }
  const headerClose = html.indexOf('  </header>');
  if (!(headerClose !== -1 && headerClose < homeStart)) fail('the topbar header must come before the home screen main');
}

// 7. CSS braces match.
const css = read('chemicafe.css');
const cssOpen = (css.match(/\{/g) || []).length;
const cssClose = (css.match(/\}/g) || []).length;
if (cssOpen !== cssClose) fail(`chemicafe.css braces do not match: ${cssOpen} open, ${cssClose} close`);

// 8. JavaScript files parse.
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chemicafe-check-'));
const checkCode = (label, code, asModule) => {
  const file = path.join(tempDir, `${label}.${asModule ? 'mjs' : 'js'}`);
  fs.writeFileSync(file, code);
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (error) {
    const firstLine = String(error.stderr || error.message).split('\n').find(line => /Error/.test(line)) || 'syntax error';
    fail(`${label}: ${firstLine}`);
  }
};
for (const file of ['chemicafe-app.js', 'chemicafe-3d.js', 'sw.js', 'learning-mini-lessons.js']) {
  if (fs.existsSync(file)) checkCode(file, read(file), file === 'chemicafe-3d.js');
}
let scriptCount = 0;
for (const [index, match] of [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].entries()) {
  if (!match[1].trim()) continue;
  scriptCount++;
  checkCode(`inline-script-${index}`, match[1], false);
}
fs.rmSync(tempDir, { recursive: true, force: true });

// 9. sw.js precache list: files exist and key files are included.
const sw = read('sw.js');
let precacheUrls = [];
const precacheBlock = sw.match(/const PRECACHE_URLS = \[([\s\S]*?)\];/);
if (!precacheBlock) {
  fail('sw.js: PRECACHE_URLS is missing');
} else {
  const urls = [...precacheBlock[1].matchAll(/"([^"]+)"/g)].map(match => match[1]);
  precacheUrls = urls;
  for (const url of urls) {
    if (url !== './' && !fs.existsSync(url.slice(2))) fail(`sw.js: precache file is missing: ${url}`);
  }
  for (const need of ['./index.html', './chemicafe.css', './chemicafe-app.js', './chemicafe-3d.js', './logo.png']) {
    if (!urls.includes(need)) fail(`sw.js: add ${need} to PRECACHE_URLS`);
  }
}

// 10. ui keys: every language has the same keys as English and no empty values.
// Text that still matches English is counted for the final note, not treated as an error.
const sameAsEnglish = [];
if (Object.keys(cats).length === langs.length) {
  const enKeys = Object.keys(cats.en.ui);
  for (const lang of langs) {
    for (const key of enKeys) {
      if (!(key in cats[lang].ui)) {
        if (lang !== 'en') fail(`${lang}: missing ui key ${key}`);
      } else if (String(cats[lang].ui[key]).trim() === '') {
        fail(`${lang}: empty ui value for ${key}`);
      }
    }
    if (lang === 'en') continue;
    for (const key of Object.keys(cats[lang].ui)) {
      if (!(key in cats.en.ui)) fail(`${lang}: extra ui key ${key}`);
    }
    const same = enKeys.filter(key => key in cats[lang].ui && cats[lang].ui[key] === cats.en.ui[key]).length;
    sameAsEnglish.push(`${lang} ${same}`);
  }
}

// 11. Manifest icons exist and are saved for offline use.
try {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
  if (icons.length === 0) fail('manifest.webmanifest: no icons are listed');
  for (const icon of icons) {
    const src = String(icon.src || '');
    const rel = src.replace(/^\.\//, '');
    if (!src || !fs.existsSync(rel)) fail(`manifest.webmanifest: icon is missing: ${src || '(empty src)'}`);
    if (src && !precacheUrls.includes(src.startsWith('./') ? src : `./${rel}`)) {
      fail(`sw.js: add ${src} to PRECACHE_URLS`);
    }
  }
} catch (error) {
  fail(`manifest.webmanifest: invalid JSON (${error.message})`);
}

// 12. Clean page URLs: no hash links in index.html, and every sitemap URL has a static page.
try {
  if (!html.includes('<base href="/">')) fail('index.html: missing <base href="/"> for clean page URLs');
  for (const match of html.matchAll(/href="#[^"]*"/g)) {
    fail(`index.html: hash link found: ${match[0]}`);
  }
  for (const match of html.matchAll(/href="(\/[^"?#]*)"/g)) {
    const rel = match[1].replace(/^\/+/, '');
    if (!rel) continue;
    const file = rel.endsWith('/') ? path.join(rel, 'index.html') : rel;
    if (!fs.existsSync(file)) fail(`index.html: clean link has no page: ${match[1]}`);
  }
  const sitemap = read('sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (!urls.length) fail('sitemap.xml: no URLs found');
  for (const url of urls) {
    if (!url.startsWith('https://chemicafe.org/')) {
      fail(`sitemap.xml: unexpected URL: ${url}`);
      continue;
    }
    const rel = url.slice('https://chemicafe.org/'.length);
    const file = rel ? path.join(rel.endsWith('/') ? rel : `${rel}/`, 'index.html') : 'index.html';
    if (!fs.existsSync(file)) fail(`sitemap.xml: URL has no static page: ${url}`);
  }
} catch (error) {
  fail(`clean URL check failed: ${error.message}`);
}

if (problems.length) {
  console.error(`Found ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}
const sameNote = sameAsEnglish.length ? ` UI text same as English (warning only): ${sameAsEnglish.join(', ')}.` : '';
console.log(`OK: ${langs.length} language files, ${keyCount} text keys, ${scriptCount} inline scripts, CSS braces ${cssOpen}/${cssClose}.${sameNote}`);
