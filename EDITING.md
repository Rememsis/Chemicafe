# Chemicafe editing guide

This file explains where to edit and what to leave alone. JSON files cannot hold comments, so this guide covers them.

## Safe to edit

| File or area | What to edit | Notes |
| --- | --- | --- |
| `index.html` — home screen | Text and feature cards in the block marked `HOME SCREEN — EDIT HERE` | Keep `id="startLearningButton"`, `home-feature-grid`, `home-feature`, and `data-home-tab` / `data-home-element` names. |
| `chemicafe.css` — home styles | The CSS block marked `HOME LANDING PAGE — EDIT STYLES HERE` | It applies only when `body` has class `home-mode`. |
| `chemicafe-app.js` | Home button logic in `initializeHomePage`, plus other tool logic | Same rules as the app script notes at the top of the file. |
| `chemicafe-seasonal.js` | Seasonal effects, their dates, and seasonal messages | Text uses `ui` keys starting with `seasonal.` in `translations/*.json`. Add new files here to `PRECACHE_URLS` in `sw.js`. |
| `index.html` — tool pages | Headings, paragraphs, labels, and help text inside each `<main id="...Page">` | Keep ids, names, `data-*` attributes, buttons, inputs, and output elements. |
| `index.html` — update log | Add new release cards at the top of `.update-list` in `#updatesPage` | Keep the newest entry first and copy the same `<article>` structure. |
| `translations/*.json` | Add or change text values | Add the same key to all 10 files. Keep valid JSON: no comments, double quotes, and correct commas. |
| `learning-mini-lessons.js` | Lesson text and questions inside `lessonContent` | Keep existing keys such as `"lab-safety"` and keep the same structure. |

## Do not edit unless you mean to

| File or area | Why |
| --- | --- |
| `vendor/` | Third-party Three.js code. Do not edit it. |
| `spectra/` | Generated data files. Regenerate them with `scripts/generate-spectra.js`, do not edit by hand. |
| `sw.js` cache logic | Only change `PRECACHE_NAME` (for example `v30` to `v31`) after you change cached files, and add new files to `PRECACHE_URLS`. |
| `chemicafe.css` shared rules (outside the home block) | They control the whole site. Edit the home block for home page changes. |
| `chemicafe-app.js` and `index.html` JavaScript lists | Tab lists, route maps, navigation settings, and element data must match the HTML and each other. |
| `id`, `class`, `name`, `data-i18n`, and `aria-*` attributes | CSS and JavaScript find elements by these names. Removing one can break a button or page. |
| `server.js`, `spectrum-service.js`, `api/spectrum.js`, `scripts/generate-spectra.js` | These run the local server and spectrum data tools. Edit only if you are fixing them. |
| `manifest.webmanifest`, `package.json`, `package-lock.json` | App setup files. Change only when you mean to change app settings or packages. |

## After you edit

1. If you change `index.html`, `chemicafe.css`, `chemicafe-app.js`, `chemicafe-3d.js`, a translation file, `learning-mini-lessons.js`, or an image, increase the version in `PRECACHE_NAME` in `sw.js` (for example, `precache-v30` to `precache-v31`).
2. Keep every JSON file valid. A missing comma or an extra comma breaks the language file.
3. Run `node scripts/check-site.mjs` to check text keys, JSON files, file names, icon files, CSS braces, and JavaScript syntax. It also lists how many `ui` values still match English for each language. That list is a warning only.
4. Test the home page button after you change home screen HTML or JavaScript.

## Page URLs and generated pages

Each tool page, lesson page, and section link has a clean URL without `#` (for example `/periodic-table/` or `/lesson/atoms/`). GitHub Pages serves these from generated folders that each contain a copy of `index.html` with its own title, description, and canonical link.

After you add or rename a page route, lesson, or section link, run:

```
node scripts/generate-routes.mjs
```

This updates the generated route pages and `sitemap.xml`. Do not edit the generated `index.html` files inside route folders by hand; edit the main `index.html`, then run the script again.

## App icons

- `icon-192.png` and `icon-512.png` are the home-screen icons. `icon-maskable-512.png` has the logo at 80% on a `#101311` background so Android can crop it safely.
- All icons come from `logo.png`. If you change the logo, make the icon files again and keep the same names. Then add the `apple-touch-icon` link in `index.html` if the file name changes.

## Quick key map

- Home button: `id="startLearningButton"` in `index.html`. Click logic: `initializeHomePage` in `chemicafe-app.js`. Text key: `home.start` in `translations/en.json`.
- Home page styles: search for `HOME LANDING PAGE — EDIT STYLES HERE`.
- Navigation tabs: `#pageNavigation` in `index.html` and the tab lists in `setPageTab`, `pageRouteByTab`, and `navigationSettingItems`.
- Update log: `#updatesPage` in `index.html`.
