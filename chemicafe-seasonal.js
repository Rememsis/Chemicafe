/* ============================================================
   SEASONAL EFFECTS
   Automatic date-based themes for Chemicafe:
     Dec 20-26        snow
     Dec 31-Jan 2     New Year fireworks
     Easter -2..+2    decorated eggs and a hidden egg hunt
     Apr 1            April Fools joke paywall (clearly marked fake)
     Jun 1-Jul 30     summer sun and bubbles
     Oct 26-Nov 1     pumpkins, bats, moon, and a ghost
     Nov 21-28        turkeys and fall leaves
   Everything is drawn with inline SVG, CSS, and canvas, so all
   effects work offline with no third-party files.
   Settings switch: Settings -> Effects and performance ->
   Seasonal effects (sets html[data-seasonal] to "on" or "off").
   Reduce lag turns effects off. Reduced motion shows static art.
   TEST ONLY: add ?seasonal=snow|fireworks|easter|aprilfools|summer|halloween|thanksgiving|off
   to the page URL to preview a theme on any date.
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const EGG_COUNT = 5;
  const EASTER_STORAGE_KEY = "Chemicafe-seasonal-easter-eggs";
  const APRIL_DISMISS_KEY = "Chemicafe-april-fools-dismissed";
  const THEMES = ["snow", "fireworks", "easter", "aprilfools", "summer", "halloween", "thanksgiving"];
  const queryTheme = new URLSearchParams(window.location.search).get("seasonal");
  const overrideTheme = queryTheme === "off" ? null : THEMES.includes(queryTheme) ? queryTheme : undefined;

  // English fallback text for generated elements. Translations live in translations/*.json (ui keys).
  const TXT = {
    "seasonal.easter.hunt": "Easter egg hunt",
    "seasonal.easter.panelIntro": "Five decorated eggs are hiding around Chemicafe. Find each one and click it for a chemistry surprise.",
    "seasonal.easter.hintsTitle": "Hints",
    "seasonal.easter.hint1": "Look along the left and right edges of the screen.",
    "seasonal.easter.hint2": "One egg hides in the footer of the tool pages. Open any tool page and scroll down.",
    "seasonal.easter.hint3": "The golden egg is shy. Click the Chemicafe logo 3 times, or type E-G-G when you are not in a text box.",
    "seasonal.easter.factsTitle": "Egg facts",
    "seasonal.easter.eggName": "Egg",
    "seasonal.easter.locked": "Not found yet",
    "seasonal.easter.fact1": "An eggshell is mostly calcium carbonate (CaCO₃), the same compound found in chalk and seashells.",
    "seasonal.easter.fact2": "Egg yolk is yellow because of lutein, a natural pigment in the carotenoid family.",
    "seasonal.easter.fact3": "Egg white is about 88% water and 10% protein, mostly ovalbumin.",
    "seasonal.easter.fact4": "A fresh egg sinks in water. An old egg floats because its air cell has grown.",
    "seasonal.easter.fact5": "A large egg has a mass of about 50 g. It is mostly water, but please do not titrate your breakfast.",
    "seasonal.easter.complete": "You found all 5 eggs! Great hunting, egg-spert.",
    "seasonal.easter.eggHidden": "Hidden Easter egg",
    "seasonal.easter.eggFound": "Found Easter egg",
    "seasonal.easter.close": "Close egg hunt",
    "seasonal.april.ribbon": "April Fools! This paywall is a joke.",
    "seasonal.april.title": "Chemicafe Premium Ultra Deluxe Max Pro Plus",
    "seasonal.april.per": "per month, per atom",
    "seasonal.april.sub": "Billed every second. Cancel on the third Tuesday of never. Free trial: 0.000001 seconds, already expired.",
    "seasonal.april.perk1": "Periodic table access: 118 easy payments of $19.99 per element.",
    "seasonal.april.perk2": "Electrons sold separately: $4.99 each. Valence shell not included.",
    "seasonal.april.perk3": "Oxygen subscription: first breath free, then $0.01 per mole.",
    "seasonal.april.perk4": "Student discount: 0% off. Good luck on your exam!",
    "seasonal.april.perk5": "Lab goggles rental: $7.99 per minute. Safety not included.",
    "seasonal.april.note": "This is a joke, not a real paywall. Chemicafe is 100% free today and every day. No payment, card, or account is needed.",
    "seasonal.april.pay": "Pay $9,999,999.99 now",
    "seasonal.april.payLate": "Pay $99,999,999.99 now (late fee)",
    "seasonal.april.payCalc": "Pay with your calculator's allowance",
    "seasonal.april.payKidding": "Just kidding! It is free →",
    "seasonal.april.free": "Continue to free Chemicafe →",
    "seasonal.april.status1": "Payment declined: your wallet is crying.",
    "seasonal.april.status2": "Payment declined: we only accept solid gold ingots.",
    "seasonal.april.status3": "Nice try! There is nothing to pay. Click the free button.",
    "seasonal.april.chip": "April Fools! Still 100% free."
  };

  // ---------- Dates ----------

  function easterSunday(year) {
    // Anonymous Gregorian algorithm (Meeus/Jones/Butcher). Returns a local Date.
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  function effectForDate(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    // April Fools wins if it overlaps the Easter window.
    if (month === 4 && day === 1) return "aprilfools";
    if ((month === 12 && day === 31) || (month === 1 && day <= 2)) return "fireworks";
    if (month === 3 || month === 4) {
      const today = Date.UTC(year, month - 1, day) / 86400000;
      const easter = easterSunday(year);
      const easterDay = Date.UTC(easter.getFullYear(), easter.getMonth(), easter.getDate()) / 86400000;
      const offset = today - easterDay;
      if (offset >= -2 && offset <= 2) return "easter";
    }
    if (month === 6 || (month === 7 && day <= 30)) return "summer";
    if ((month === 10 && day >= 26) || (month === 11 && day === 1)) return "halloween";
    if (month === 11 && day >= 21 && day <= 28) return "thanksgiving";
    if (month === 12 && day >= 20 && day <= 26) return "snow";
    return null;
  }

  function localDateKey(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function easterSeasonKey() {
    const now = new Date();
    const easter = easterSunday(now.getFullYear());
    return localDateKey(easter);
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function randInt(min, max) {
    return Math.floor(rand(min, max + 1));
  }

  // ---------- DOM helpers ----------

  function make(tag, className, attrs) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) Object.entries(attrs).forEach(([name, value]) => {
      if (name === "text") node.textContent = value;
      else node.setAttribute(name, value);
    });
    return node;
  }

  function i18nEl(tag, key, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.dataset.i18n = key;
    node.textContent = TXT[key] || "";
    return node;
  }

  function svgEl(markup) {
    const holder = document.createElement("span");
    holder.innerHTML = markup.trim();
    return holder.firstElementChild;
  }

  // ---------- Shared SVG art ----------

  const SNOWFLAKE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M3.4 7l17.2 10M3.4 17 20.6 7"/><path d="M9.6 4.6 12 7l2.4-2.4M9.6 19.4 12 17l2.4 2.4M5 9.4l3.2.7-.7-3.2M19 14.6l-3.2-.7.7 3.2M5 14.6l3.2-.7-.7 3.2M19 9.4l-3.2.7.7-3.2"/></g></svg>';

  const BAT_SVG = '<svg viewBox="0 0 64 36" aria-hidden="true" focusable="false"><path fill="currentColor" d="M32 10c-2-2-3-5-4-8-1 3-3 5-6 6-4-4-10-6-20-4 5 4 7 9 6 15 4-2 8-1 11 3 2-3 5-4 8-3 1 5 3 9 5 13 2-4 4-8 5-13 3-1 6 0 8 3 3-4 7-5 11-3-1-6 1-11 6-15-10-2-16 0-20 4-3-1-5-3-6-6-1 3-2 6-4 8Z"/></svg>';

  const LEAF_SVG = '<svg viewBox="0 0 64 80" aria-hidden="true" focusable="false"><path d="M32 2c9 12 24 18 26 34 2 14-12 20-22 18 0 10-2 18-4 24-2-6-4-14-4-24-10 2-24-4-22-18C8 20 23 14 32 2Z" fill="currentColor"/><path d="M32 12v62M32 34 18 24M32 42l14-12M32 52 20 44M32 56l13-9" fill="none" stroke="rgba(60,20,5,.35)" stroke-width="2.2" stroke-linecap="round"/></svg>';

  const GHOST_SVG = '<svg viewBox="0 0 64 84" aria-hidden="true" focusable="false"><path d="M32 4C15 4 8 20 8 40v34l8-6 8 6 8-6 8 6 8-6 8 6V40C56 20 49 4 32 4Z" fill="rgba(235,225,255,.88)"/><ellipse cx="24" cy="34" rx="4" ry="5" fill="#221433"/><ellipse cx="40" cy="34" rx="4" ry="5" fill="#221433"/><ellipse cx="32" cy="50" rx="5" ry="4" fill="#221433"/></svg>';

  const PUMPKIN_SVG = '<svg viewBox="0 0 120 100" aria-hidden="true" focusable="false"><ellipse cx="60" cy="92" rx="36" ry="4" fill="rgba(0,0,0,.35)"/><path d="M56 22c0-9 5-14 10-18 2 6 0 13-3 19z" fill="#4b7a3a"/><ellipse cx="60" cy="55" rx="46" ry="35" fill="#d9691a"/><ellipse cx="60" cy="55" rx="34" ry="35" fill="#f0801f"/><ellipse cx="60" cy="55" rx="20" ry="34" fill="#ffa23a"/><ellipse cx="60" cy="55" rx="7" ry="33" fill="#ffb347"/><g fill="#2a1308"><path d="M31 50 45 39 44 56Z"/><path d="M89 50 75 39 76 56Z"/><path d="M34 66c6 8 14 12 26 12s20-4 26-12c-4 4-8 4-11 1-3 7-8 7-11 1-3 6-8 6-10 0-4 7-8 6-11-1-3 3-6 3-9-1Z"/></g></svg>';

  const TURKEY_SVG = '<svg viewBox="0 0 150 120" aria-hidden="true" focusable="false"><g><ellipse cx="70" cy="48" rx="12" ry="34" fill="#6fa25a" transform="rotate(-78 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#f2c14e" transform="rotate(-54 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#e2583e" transform="rotate(-30 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#f28c3a" transform="rotate(-8 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#f2c14e" transform="rotate(14 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#e2583e" transform="rotate(36 76 78)"/><ellipse cx="70" cy="48" rx="12" ry="34" fill="#6fa25a" transform="rotate(58 76 78)"/></g><ellipse cx="78" cy="88" rx="30" ry="30" fill="#8a5634"/><ellipse cx="72" cy="90" rx="20" ry="17" fill="#a06a44"/><path d="M88 62c0-16 8-26 20-26s20 10 20 24c0 11-8 19-19 19-12 0-21-6-21-17Z" fill="#9a6440"/><circle cx="108" cy="48" r="17" fill="#a87048"/><path d="M122 46 142 53 122 60Z" fill="#f2a13a"/><path d="M122 58c5 4 6 13 2 18-4-4-6-10-6-16Z" fill="#d63a3a"/><circle cx="112" cy="44" r="3.4" fill="#fff"/><circle cx="113" cy="44" r="1.7" fill="#1a1010"/><path d="M64 70c8 6 15 8 22 8l-4 6c-8 0-14-4-18-14Z" fill="#7a4a2c"/></svg>';

  function sunSvg() {
    const rays = [];
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;
      const r1 = i % 2 === 0 ? 41 : 44;
      const r2 = i % 2 === 0 ? 56 : 53;
      rays.push('<path d="M' + (60 + Math.cos(angle) * r1).toFixed(2) + ' ' + (60 + Math.sin(angle) * r1).toFixed(2) +
        'L' + (60 + Math.cos(angle) * r2).toFixed(2) + ' ' + (60 + Math.sin(angle) * r2).toFixed(2) + '"/>');
    }
    return '<svg class="seasonal-sun" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="seasonalSunFill" cx="42%" cy="38%" r="62%"><stop offset="0%" stop-color="#fff9d6"/><stop offset="52%" stop-color="#ffd166"/><stop offset="100%" stop-color="#ff9a3d"/></radialGradient></defs>' +
      '<g class="seasonal-sun-rays" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">' + rays.join("") + '</g>' +
      '<circle cx="60" cy="60" r="31" fill="url(#seasonalSunFill)"/>' +
      '<circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,238,180,.38)" stroke-width="2"/>' +
      '</svg>';
  }

  // ---------- Egg art ----------

  const EGG_DECOR = [
    '<rect width="64" height="84" fill="#ffd6e7"/><path d="M0 26Q16 16 32 26T64 26V36Q48 46 32 36T0 36Z" fill="#ff9fc2"/><path d="M0 58h64" stroke="#fff5fa" stroke-width="5" stroke-dasharray="5 5"/><circle cx="16" cy="15" r="3" fill="#fff5fa"/><circle cx="46" cy="13" r="2.2" fill="#fff5fa"/><circle cx="26" cy="68" r="2.4" fill="#ff8fb8"/><circle cx="48" cy="70" r="3" fill="#ff8fb8"/>',
    '<rect width="64" height="84" fill="#c8f2e8"/><path d="M0 50Q16 42 32 50T64 50" fill="none" stroke="#ff9f8a" stroke-width="5"/><circle cx="16" cy="26" r="4" fill="#ffb09a"/><circle cx="32" cy="18" r="3" fill="#ffb09a"/><circle cx="48" cy="28" r="4" fill="#ffb09a"/><circle cx="22" cy="64" r="3" fill="#fff"/><circle cx="44" cy="68" r="3.6" fill="#fff"/>',
    '<rect width="64" height="84" fill="#ffe8a3"/><path d="M0 30Q16 18 32 30T64 30" fill="none" stroke="#b28dff" stroke-width="5"/><path d="M0 62Q16 50 32 62T64 62" fill="none" stroke="#ff9f8a" stroke-width="5"/><circle cx="16" cy="46" r="3" fill="#fff"/><circle cx="46" cy="44" r="2.4" fill="#fff"/>',
    '<rect width="64" height="84" fill="#d9c8ff"/><g fill="#fff"><circle cx="20" cy="28" r="3.2"/><circle cx="26" cy="28" r="3.2"/><circle cx="23" cy="23" r="3.2"/><circle cx="23" cy="33" r="3.2"/></g><circle cx="23" cy="28" r="2.4" fill="#ffcf5c"/><g fill="#ffb3d1"><circle cx="44" cy="58" r="3"/><circle cx="50" cy="58" r="3"/><circle cx="47" cy="53" r="3"/><circle cx="47" cy="63" r="3"/></g><circle cx="47" cy="58" r="2.2" fill="#fff"/><path d="M0 42h64" stroke="#fff" stroke-width="3" stroke-dasharray="3 6"/>',
    '<rect width="64" height="84" fill="#ffd45c"/><path d="M0 24Q16 14 32 24T64 24V34Q48 44 32 34T0 34Z" fill="#fff0a8"/><path d="M0 56h64" stroke="#ff9f1c" stroke-width="5" stroke-dasharray="5 5"/><g fill="#fff8d6"><path d="M22 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M46 58l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>'
  ];

  function eggSvg(id) {
    const clipId = "seasonalEggClip" + id;
    return '<svg viewBox="0 0 64 84" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="' + clipId + '"><path d="M32 4C20 4 9 24 9 46c0 19 11 32 23 32s23-13 23-32C55 24 44 4 32 4Z"/></clipPath></defs>' +
      '<g clip-path="url(#' + clipId + ')">' + EGG_DECOR[id % EGG_DECOR.length] + '</g>' +
      '<path d="M32 4C20 4 9 24 9 46c0 19 11 32 23 32s23-13 23-32C55 24 44 4 32 4Z" fill="none" stroke="rgba(40,20,40,.28)" stroke-width="2.4"/>' +
      '<path class="seasonal-egg-shine" d="M21 26c-3 8-3 17-1 25" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path class="seasonal-egg-crack" d="M20 36l7-3 4 7 6-6 4 7 6-4" fill="none" stroke="#3a2330" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '</svg>';
  }

  // ---------- Theme state ----------

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let appliedTheme = null;
  let appliedReduceMotion = null;
  let layer = null;
  let cleanups = [];

  function addCleanup(fn) {
    cleanups.push(fn);
  }

  function destroyTheme() {
    cleanups.forEach(fn => {
      try { fn(); } catch (error) { console.error("Seasonal effect cleanup failed:", error); }
    });
    cleanups = [];
    if (layer && layer.parentNode) layer.remove();
    layer = null;
    document.querySelectorAll(".seasonal-easter-widget, .seasonal-easter-confetti, .seasonal-april-chip, .seasonal-april-dialog")
      .forEach(node => {
        if (node.tagName === "DIALOG" && node.open) node.close();
        node.remove();
      });
    root.removeAttribute("data-seasonal-theme");
    appliedTheme = null;
    appliedReduceMotion = null;
  }

  function buildTheme(theme, reduceMotion) {
    root.dataset.seasonalTheme = theme;
    if (theme === "easter") { buildEaster(); return; }
    if (theme === "aprilfools") { buildAprilFools(); return; }
    layer = document.createElement("div");
    layer.className = "seasonal-layer";
    layer.dataset.theme = theme;
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    if (theme === "snow") buildSnow();
    else if (theme === "fireworks") buildFireworks(reduceMotion);
    else if (theme === "summer") buildSummer();
    else if (theme === "halloween") buildHalloween();
    else if (theme === "thanksgiving") buildThanksgiving();
  }

  function refresh() {
    const enabled = root.dataset.seasonal !== "off";
    const reduceLag = root.dataset.reduceLag === "on";
    const reduceMotion = motionQuery.matches;
    let theme;
    if (overrideTheme !== undefined) theme = overrideTheme;
    else theme = effectForDate(new Date());
    if (!enabled || reduceLag) theme = null;
    if (theme === appliedTheme && (theme !== "fireworks" || reduceMotion === appliedReduceMotion)) return;
    destroyTheme();
    if (!theme) return;
    appliedTheme = theme;
    appliedReduceMotion = reduceMotion;
    buildTheme(theme, reduceMotion);
  }

  // ---------- Snow ----------

  function buildSnow() {
    const count = window.innerWidth < 700 ? 36 : 62;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "seasonal-flake";
      const size = rand(5, 17);
      flake.style.setProperty("--x", rand(0, 100).toFixed(2) + "vw");
      flake.style.setProperty("--y", rand(0, 100).toFixed(1) + "vh");
      flake.style.setProperty("--size", size.toFixed(1) + "px");
      flake.style.setProperty("--dur", rand(9, 23).toFixed(1) + "s");
      flake.style.setProperty("--delay", (-rand(0, 24)).toFixed(1) + "s");
      flake.style.setProperty("--drift", rand(-8, 8).toFixed(1) + "vw");
      flake.style.setProperty("--spin", rand(-220, 220).toFixed(0) + "deg");
      flake.style.setProperty("--opacity", rand(0.4, 0.9).toFixed(2));
      flake.innerHTML = SNOWFLAKE_SVG;
      fragment.appendChild(flake);
    }
    layer.appendChild(fragment);
  }

  // ---------- New Year fireworks (canvas) ----------

  function buildFireworks(reduceMotion) {
    const canvas = document.createElement("canvas");
    canvas.className = "seasonal-fireworks-canvas";
    canvas.setAttribute("aria-hidden", "true");
    layer.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#ffd166", "#ff7a90", "#7de2ff", "#b392ff", "#a8f08a", "#ffb347", "#ff9be0", "#ffffff"];
    let width = 0;
    let height = 0;
    let dpr = 1;
    const rockets = [];
    const particles = [];
    let raf = 0;
    let lastTime = 0;
    let nextLaunch = 0;

    function drawStaticBurst(cx, cy, radius, colorA, colorB) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 54; i++) {
        const angle = (Math.PI * 2 * i) / 54 + rand(-0.04, 0.04);
        const distance = radius * rand(0.55, 1);
        const x = cx + Math.cos(angle) * distance;
        const y = cy + Math.sin(angle) * distance * 0.82 + distance * 0.08;
        const color = i % 2 ? colorA : colorB;
        ctx.globalAlpha = rand(0.55, 0.95);
        ctx.strokeStyle = color;
        ctx.lineWidth = rand(1.2, 2.4);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * distance * 0.55, cy + Math.sin(angle) * distance * 0.45);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, rand(1, 2.2), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawStaticScene() {
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(width, height);
      drawStaticBurst(width * 0.24, height * 0.3, unit * 0.13, "#ffd166", "#ff7a90");
      drawStaticBurst(width * 0.76, height * 0.25, unit * 0.11, "#7de2ff", "#b392ff");
      drawStaticBurst(width * 0.52, height * 0.16, unit * 0.08, "#a8f08a", "#ffd166");
    }

    function launchRocket() {
      const startX = width * rand(0.12, 0.88);
      const targetX = Math.max(width * 0.08, Math.min(width * 0.92, startX + rand(-0.14, 0.14) * width));
      const targetY = height * rand(0.1, 0.42);
      const gravity = 0.085;
      const distance = Math.max(80, height + 14 - targetY);
      const vy = -Math.sqrt(2 * gravity * distance);
      const frames = Math.abs(vy) / gravity;
      const vx = (targetX - startX) / frames;
      rockets.push({
        x: startX, y: height + 14, vx, vy, gravity,
        targetY, color: palette[randInt(0, palette.length - 1)],
        color2: palette[randInt(0, palette.length - 1)]
      });
    }

    function explode(x, y, colorA, colorB) {
      const count = width < 600 ? 42 : 66;
      const ring = Math.random() < 0.34;
      const baseSpeed = width < 600 ? 2.5 : 3.3;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rand(-0.16, 0.16);
        const speed = ring ? baseSpeed + rand(-0.25, 0.35) : baseSpeed * rand(0.22, 1.05);
        particles.push({
          x, y, px: x, py: y,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          color: i % 2 ? colorA : colorB,
          life: rand(0.74, 1), decay: rand(0.011, 0.024),
          size: rand(1.1, 2.5)
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) {
        drawStaticScene();
      } else {
        rockets.length = 0;
        particles.length = 0;
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    addCleanup(() => window.removeEventListener("resize", resize));

    if (reduceMotion) return;

    const now = performance.now();
    launchRocket();
    launchRocket();
    nextLaunch = now + 380;
    lastTime = now;

    function frame(time) {
      raf = requestAnimationFrame(frame);
      const delta = lastTime ? Math.min(50, time - lastTime) : 16.7;
      lastTime = time;
      const scale = delta / 16.667;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      if (time >= nextLaunch) {
        if (rockets.length < 5) launchRocket();
        if (Math.random() < 0.22 && rockets.length < 5) launchRocket();
        nextLaunch = time + (width < 600 ? 1050 : 760) + rand(0, 700);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        rocket.x += rocket.vx * scale;
        rocket.y += rocket.vy * scale;
        rocket.vy += rocket.gravity * scale;
        ctx.globalAlpha = 0.95;
        ctx.strokeStyle = rocket.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rocket.x - rocket.vx * 5, rocket.y - rocket.vy * 5);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.stroke();
        ctx.fillStyle = "#fff8e0";
        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (rocket.vy >= 0 || rocket.y <= rocket.targetY) {
          explode(rocket.x, rocket.y, rocket.color, rocket.color2);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.px = particle.x;
        particle.py = particle.y;
        const drag = Math.pow(0.977, scale);
        particle.vx *= drag;
        particle.vy = particle.vy * drag + 0.045 * scale;
        particle.x += particle.vx * scale;
        particle.y += particle.vy * scale;
        particle.life -= particle.decay * scale;
        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = Math.max(0, Math.min(1, particle.life));
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = particle.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(particle.px, particle.py);
        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    raf = requestAnimationFrame(frame);
    addCleanup(() => cancelAnimationFrame(raf));
  }

  // ---------- Summer ----------

  function buildSummer() {
    layer.insertAdjacentHTML("beforeend", sunSvg());
    const count = window.innerWidth < 700 ? 10 : 17;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bubble = document.createElement("span");
      bubble.className = "seasonal-bubble";
      bubble.style.setProperty("--x", rand(0, 96).toFixed(2) + "vw");
      bubble.style.setProperty("--y", rand(0, 100).toFixed(1) + "vh");
      bubble.style.setProperty("--size", rand(7, 30).toFixed(1) + "px");
      bubble.style.setProperty("--dur", rand(15, 30).toFixed(1) + "s");
      bubble.style.setProperty("--delay", (-rand(0, 30)).toFixed(1) + "s");
      bubble.style.setProperty("--sway", rand(-34, 34).toFixed(0) + "px");
      bubble.style.setProperty("--opacity", rand(0.25, 0.55).toFixed(2));
      fragment.appendChild(bubble);
    }
    layer.appendChild(fragment);
  }

  // ---------- Halloween ----------

  function buildHalloween() {
    layer.appendChild(make("span", "seasonal-moon"));
    const bats = [
      { left: "8%", top: "14%", size: 52, dur: 19, delay: -10.5, rise: "-6vh", color: "#d7c2ff" },
      { left: "70%", top: "46%", size: 38, dur: 24, delay: -11.5, rise: "5vh", color: "#ffb066" },
      { left: "55%", top: "20%", size: 42, dur: 21, delay: -8, rise: "-3vh", color: "#bcd8ff" }
    ];
    bats.forEach(bat => {
      const node = document.createElement("span");
      node.className = "seasonal-bat";
      node.style.setProperty("--left", bat.left);
      node.style.setProperty("--top", bat.top);
      node.style.setProperty("--size", bat.size + "px");
      node.style.setProperty("--dur", bat.dur + "s");
      node.style.setProperty("--delay", bat.delay + "s");
      node.style.setProperty("--rise", bat.rise);
      node.style.setProperty("--bat-color", bat.color);
      node.innerHTML = BAT_SVG;
      layer.appendChild(node);
    });
    const ghost = make("span", "seasonal-ghost");
    ghost.innerHTML = GHOST_SVG;
    layer.appendChild(ghost);
    const pumpkinLeft = make("span", "seasonal-pumpkin seasonal-pumpkin-left");
    pumpkinLeft.innerHTML = PUMPKIN_SVG;
    const pumpkinRight = make("span", "seasonal-pumpkin seasonal-pumpkin-right");
    pumpkinRight.innerHTML = PUMPKIN_SVG;
    layer.append(pumpkinLeft, pumpkinRight);
  }

  // ---------- Thanksgiving / fall ----------

  function buildThanksgiving() {
    const colors = ["#e2583e", "#f28c3a", "#f2c14e", "#d94a2b", "#ffb347", "#c9442e"];
    const count = window.innerWidth < 700 ? 14 : 22;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const leaf = document.createElement("span");
      leaf.className = "seasonal-leaf";
      leaf.style.setProperty("--x", rand(0, 98).toFixed(2) + "vw");
      leaf.style.setProperty("--y", rand(0, 100).toFixed(1) + "vh");
      leaf.style.setProperty("--size", rand(17, 38).toFixed(1) + "px");
      leaf.style.setProperty("--dur", rand(10, 23).toFixed(1) + "s");
      leaf.style.setProperty("--delay", (-rand(0, 23)).toFixed(1) + "s");
      leaf.style.setProperty("--drift", rand(-9, 9).toFixed(1) + "vw");
      leaf.style.setProperty("--spin", rand(-300, 300).toFixed(0) + "deg");
      leaf.style.setProperty("--opacity", rand(0.62, 0.95).toFixed(2));
      leaf.style.setProperty("--leaf-color", colors[i % colors.length]);
      leaf.innerHTML = LEAF_SVG;
      fragment.appendChild(leaf);
    }
    layer.appendChild(fragment);
    const turkeyLeft = make("span", "seasonal-turkey seasonal-turkey-left");
    turkeyLeft.innerHTML = TURKEY_SVG;
    const turkeyRight = make("span", "seasonal-turkey seasonal-turkey-right");
    turkeyRight.innerHTML = TURKEY_SVG;
    layer.append(turkeyLeft, turkeyRight);
  }

  // ---------- Easter egg hunt ----------

  function loadEasterFound() {
    const found = new Set();
    try {
      const raw = localStorage.getItem(EASTER_STORAGE_KEY);
      if (!raw) return found;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.key !== easterSeasonKey() || !Array.isArray(parsed.found)) return found;
      parsed.found.forEach(id => {
        if (Number.isInteger(id) && id >= 0 && id < EGG_COUNT) found.add(id);
      });
    } catch (error) {
      // Storage can be blocked; the hunt still works for this page visit.
    }
    return found;
  }

  function saveEasterFound(found) {
    try {
      localStorage.setItem(EASTER_STORAGE_KEY, JSON.stringify({ key: easterSeasonKey(), found: [...found] }));
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function buildEaster() {
    layer = document.createElement("div");
    layer.className = "seasonal-layer seasonal-layer-easter";
    layer.dataset.theme = "easter";
    document.body.appendChild(layer);

    const found = loadEasterFound();
    const buttons = new Map();
    const rows = [];
    let widget = null;
    let panelEl = null;
    let toggle = null;
    let countEl = null;
    let completeEl = null;
    let listEl = null;
    let panelOpen = false;

    function replaceSrLabel(button, key) {
      const old = button.querySelector(".seasonal-sr");
      const sr = document.createElement("span");
      sr.className = "seasonal-sr";
      sr.dataset.i18n = key;
      sr.textContent = TXT[key] || "";
      if (old) old.replaceWith(sr);
      else button.appendChild(sr);
    }

    function markEggFoundVisual(button) {
      button.classList.add("is-found");
      replaceSrLabel(button, "seasonal.easter.eggFound");
    }

    function setPanel(open, focusToggle) {
      panelOpen = open;
      if (panelEl) panelEl.hidden = !open;
      if (toggle) toggle.setAttribute("aria-expanded", String(open));
      if (widget) widget.classList.toggle("is-open", open);
      if (!open && focusToggle && toggle) toggle.focus({ preventScroll: true });
    }

    function revealGolden() {
      const golden = buttons.get(4);
      if (!golden || golden.classList.contains("is-revealed")) return;
      golden.classList.add("is-revealed");
      golden.classList.remove("is-attention");
      void golden.offsetWidth;
      golden.classList.add("is-attention");
      const timer = window.setTimeout(() => golden.classList.remove("is-attention"), 1700);
      addCleanup(() => window.clearTimeout(timer));
    }

    function updateCounter() {
      if (countEl) countEl.textContent = String(found.size);
      if (found.size === EGG_COUNT) {
        if (completeEl) completeEl.hidden = false;
        if (widget) widget.classList.add("is-complete");
      }
    }

    function launchEggConfetti() {
      if (motionQuery.matches) return;
      const burst = document.createElement("div");
      burst.className = "seasonal-easter-confetti";
      burst.setAttribute("aria-hidden", "true");
      const colors = ["#ff9fc2", "#ffe8a3", "#c8f2e8", "#d9c8ff", "#ffd45c", "#fff5fa"];
      for (let i = 0; i < 18; i++) {
        const piece = document.createElement("i");
        piece.style.setProperty("--dx", rand(-190, 190).toFixed(0) + "px");
        piece.style.setProperty("--dy", (-rand(90, 250)).toFixed(0) + "px");
        piece.style.setProperty("--rot", rand(-360, 360).toFixed(0) + "deg");
        piece.style.setProperty("--delay", rand(0, 0.16).toFixed(2) + "s");
        piece.style.setProperty("--color", colors[i % colors.length]);
        piece.style.setProperty("--w", rand(5, 9).toFixed(1) + "px");
        piece.style.setProperty("--h", rand(7, 13).toFixed(1) + "px");
        burst.appendChild(piece);
      }
      document.body.appendChild(burst);
      const timer = window.setTimeout(() => burst.remove(), 2400);
      addCleanup(() => { window.clearTimeout(timer); burst.remove(); });
    }

    function onEggClick(id) {
      const first = !found.has(id);
      if (first) {
        found.add(id);
        saveEasterFound(found);
        const button = buttons.get(id);
        if (button) {
          markEggFoundVisual(button);
          button.classList.remove("is-popping");
          void button.offsetWidth;
          button.classList.add("is-popping");
        }
        const row = rows[id];
        if (row) {
          row.classList.add("is-found");
          const text = row.querySelector(".seasonal-easter-fact-text");
          const replacement = i18nEl("span", "seasonal.easter.fact" + (id + 1), "seasonal-easter-fact-text");
          if (text) text.replaceWith(replacement);
        }
        updateCounter();
        if (found.size === EGG_COUNT) launchEggConfetti();
        else if (found.size === 4 && !found.has(4)) revealGolden();
      }
      if (id === 4) {
        const golden = buttons.get(4);
        if (golden) golden.classList.add("is-revealed");
      }
      setPanel(true, false);
    }

    function createEgg(id, inFooter) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "seasonal-egg seasonal-egg-" + id + (id === 4 ? " seasonal-egg-golden" : "") + (inFooter ? " seasonal-egg-footer" : "");
      button.dataset.egg = String(id);
      button.innerHTML = eggSvg(id);
      const sr = document.createElement("span");
      sr.className = "seasonal-sr";
      sr.dataset.i18n = "seasonal.easter.eggHidden";
      sr.textContent = TXT["seasonal.easter.eggHidden"];
      button.appendChild(sr);
      if (id === 4) {
        const revealed = found.has(4) || found.size === 4;
        if (revealed) button.classList.add("is-revealed");
      }
      if (found.has(id)) {
        button.classList.add("is-found");
        replaceSrLabel(button, "seasonal.easter.eggFound");
      }
      button.addEventListener("click", () => onEggClick(id));
      buttons.set(id, button);
      return button;
    }

    // Edges and corners (eggs 0, 1, 2)
    layer.appendChild(createEgg(0, false));
    layer.appendChild(createEgg(1, false));
    layer.appendChild(createEgg(2, false));
    // Footer egg (egg 3) on tool pages
    const footerHost = document.querySelector("footer > span:last-child") || document.querySelector("footer");
    if (footerHost) {
      const footerEgg = createEgg(3, true);
      footerHost.appendChild(footerEgg);
      addCleanup(() => footerEgg.remove());
    } else {
      layer.appendChild(createEgg(3, false));
    }
    // Golden egg (egg 4)
    layer.appendChild(createEgg(4, false));

    // Widget and panel
    widget = document.createElement("aside");
    widget.className = "seasonal-easter-widget";
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "seasonal-easter-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "seasonalEasterPanel");
    toggle.innerHTML = '<span class="seasonal-easter-mini" aria-hidden="true">' + eggSvg(0) + '</span>';
    toggle.appendChild(i18nEl("span", "seasonal.easter.hunt", "seasonal-easter-label"));
    const countWrap = document.createElement("span");
    countWrap.className = "seasonal-easter-count";
    countEl = document.createElement("b");
    countEl.textContent = "0";
    const totalEl = document.createElement("span");
    totalEl.textContent = "/" + EGG_COUNT;
    countWrap.append(countEl, totalEl);
    toggle.appendChild(countWrap);
    toggle.addEventListener("click", () => setPanel(!panelOpen, false));

    panelEl = document.createElement("div");
    panelEl.className = "seasonal-easter-panel";
    panelEl.id = "seasonalEasterPanel";
    panelEl.hidden = true;

    const panelHead = document.createElement("div");
    panelHead.className = "seasonal-easter-panel-head";
    panelHead.appendChild(i18nEl("h2", "seasonal.easter.hunt"));
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "seasonal-easter-close";
    closeBtn.innerHTML = '<span aria-hidden="true">×</span>';
    closeBtn.appendChild(i18nEl("span", "seasonal.easter.close", "seasonal-sr"));
    closeBtn.addEventListener("click", () => setPanel(false, true));
    panelHead.appendChild(closeBtn);

    panelEl.appendChild(panelHead);
    panelEl.appendChild(i18nEl("p", "seasonal.easter.panelIntro", "seasonal-easter-intro"));

    const factsTitle = i18nEl("h3", "seasonal.easter.factsTitle");
    panelEl.appendChild(factsTitle);
    listEl = document.createElement("ul");
    listEl.className = "seasonal-easter-facts";
    for (let i = 0; i < EGG_COUNT; i++) {
      const li = document.createElement("li");
      li.className = "seasonal-easter-fact-row" + (found.has(i) ? " is-found" : "");
      const name = i18nEl("strong", "seasonal.easter.eggName", "seasonal-easter-fact-name");
      name.appendChild(document.createTextNode(" " + (i + 1)));
      const body = i18nEl("span", found.has(i) ? "seasonal.easter.fact" + (i + 1) : "seasonal.easter.locked", "seasonal-easter-fact-text");
      li.append(name, body);
      rows.push(li);
      listEl.appendChild(li);
    }
    panelEl.appendChild(listEl);

    completeEl = i18nEl("p", "seasonal.easter.complete", "seasonal-easter-complete");
    completeEl.hidden = found.size !== EGG_COUNT;
    panelEl.appendChild(completeEl);

    panelEl.appendChild(i18nEl("h3", "seasonal.easter.hintsTitle"));
    const hints = document.createElement("ul");
    hints.className = "seasonal-easter-hints";
    ["seasonal.easter.hint1", "seasonal.easter.hint2", "seasonal.easter.hint3"].forEach(key => {
      hints.appendChild(i18nEl("li", key));
    });
    panelEl.appendChild(hints);
    widget.append(toggle, panelEl);
    if (found.size === EGG_COUNT) widget.classList.add("is-complete");
    document.body.appendChild(widget);
    addCleanup(() => widget.remove());

    // Hidden triggers: click the logo 3 times, or type E-G-G outside a text box.
    const brand = document.querySelector(".topbar .brand");
    let brandClicks = 0;
    let brandTimer = 0;
    const brandHandler = () => {
      brandClicks += 1;
      window.clearTimeout(brandTimer);
      brandTimer = window.setTimeout(() => { brandClicks = 0; }, 1400);
      if (brandClicks >= 3) {
        brandClicks = 0;
        window.clearTimeout(brandTimer);
        revealGolden();
      }
    };
    if (brand) brand.addEventListener("click", brandHandler);
    addCleanup(() => {
      if (brand) brand.removeEventListener("click", brandHandler);
      window.clearTimeout(brandTimer);
    });

    let typed = "";
    let typedTimer = 0;
    const keyHandler = event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']")) return;
      if (typeof event.key !== "string" || event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-8);
      window.clearTimeout(typedTimer);
      typedTimer = window.setTimeout(() => { typed = ""; }, 1600);
      if (typed.endsWith("egg")) {
        typed = "";
        revealGolden();
      }
    };
    window.addEventListener("keydown", keyHandler);
    addCleanup(() => {
      window.removeEventListener("keydown", keyHandler);
      window.clearTimeout(typedTimer);
    });

    const escHandler = event => {
      if (event.key === "Escape" && panelOpen) setPanel(false, true);
    };
    document.addEventListener("keydown", escHandler);
    addCleanup(() => document.removeEventListener("keydown", escHandler));

    updateCounter();
    if (found.size === 4 && !found.has(4)) revealGolden();
  }

  // ---------- April Fools fake paywall ----------

  function buildAprilFools() {
    const today = localDateKey(new Date());
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(APRIL_DISMISS_KEY) === today;
    } catch (error) {
      dismissed = false;
    }

    const dialog = document.createElement("dialog");
    dialog.className = "seasonal-april-dialog";
    dialog.setAttribute("aria-labelledby", "seasonalAprilTitle");
    dialog.setAttribute("aria-describedby", "seasonalAprilNote");

    const card = document.createElement("div");
    card.className = "seasonal-april-card";
    card.appendChild(i18nEl("p", "seasonal.april.ribbon", "seasonal-april-ribbon"));
    const title = i18nEl("h2", "seasonal.april.title", "seasonal-april-title");
    title.id = "seasonalAprilTitle";
    card.appendChild(title);

    const price = document.createElement("p");
    price.className = "seasonal-april-price";
    const currency = document.createElement("span");
    currency.className = "seasonal-april-currency";
    currency.textContent = "$";
    const amount = document.createElement("strong");
    amount.className = "seasonal-april-amount";
    amount.textContent = "9,999,999.99";
    price.append(currency, amount);
    card.appendChild(price);
    card.appendChild(i18nEl("p", "seasonal.april.per", "seasonal-april-per"));
    card.appendChild(i18nEl("p", "seasonal.april.sub", "seasonal-april-sub"));

    const perks = document.createElement("ul");
    perks.className = "seasonal-april-perks";
    ["seasonal.april.perk1", "seasonal.april.perk2", "seasonal.april.perk3", "seasonal.april.perk4", "seasonal.april.perk5"]
      .forEach(key => perks.appendChild(i18nEl("li", key)));
    card.appendChild(perks);

    const note = i18nEl("p", "seasonal.april.note", "seasonal-april-note");
    note.id = "seasonalAprilNote";
    card.appendChild(note);

    const actions = document.createElement("div");
    actions.className = "seasonal-april-actions";
    const pay = document.createElement("button");
    pay.type = "button";
    pay.className = "seasonal-april-pay";
    pay.appendChild(i18nEl("span", "seasonal.april.pay"));
    const free = document.createElement("button");
    free.type = "button";
    free.className = "seasonal-april-free";
    free.setAttribute("autofocus", "");
    free.appendChild(i18nEl("span", "seasonal.april.free"));
    actions.append(pay, free);
    card.appendChild(actions);

    const status = document.createElement("p");
    status.className = "seasonal-april-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    card.appendChild(status);

    dialog.appendChild(card);
    document.body.appendChild(dialog);

    let chip = null;
    let payClicks = 0;
    let wiggleTimer = 0;
    const paySteps = [
      { amount: "99,999,999.99", label: "seasonal.april.payLate", status: "seasonal.april.status1", final: false },
      { amount: "999,999,999.99", label: "seasonal.april.payCalc", status: "seasonal.april.status2", final: false },
      { amount: "999,999,999.99", label: "seasonal.april.payKidding", status: "seasonal.april.status3", final: true }
    ];

    function saveDismissed() {
      try { sessionStorage.setItem(APRIL_DISMISS_KEY, today); } catch (error) { /* ignore */ }
    }

    function showChip() {
      if (!chip) {
        chip = document.createElement("button");
        chip.type = "button";
        chip.className = "seasonal-april-chip";
        chip.appendChild(i18nEl("span", "seasonal.april.chip"));
        chip.addEventListener("click", () => {
          chip.hidden = true;
          dialog.hidden = false;
          if (!dialog.open) dialog.showModal();
        });
        document.body.appendChild(chip);
      }
      chip.hidden = false;
    }

    function closeJoke() {
      saveDismissed();
      if (dialog.open) dialog.close();
      dialog.hidden = true;
      showChip();
    }

    free.addEventListener("click", closeJoke);
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      closeJoke();
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeJoke();
    });
    pay.addEventListener("click", () => {
      if (payClicks >= paySteps.length) {
        closeJoke();
        return;
      }
      const step = paySteps[payClicks];
      payClicks += 1;
      amount.textContent = step.amount;
      pay.replaceChildren(i18nEl("span", step.label));
      status.replaceChildren(i18nEl("span", step.status));
      if (step.final) pay.classList.add("is-kidding");
      card.classList.remove("is-wiggling");
      void card.offsetWidth;
      card.classList.add("is-wiggling");
      window.clearTimeout(wiggleTimer);
      wiggleTimer = window.setTimeout(() => card.classList.remove("is-wiggling"), 420);
    });

    addCleanup(() => {
      window.clearTimeout(wiggleTimer);
      if (dialog.open) dialog.close();
      dialog.remove();
      if (chip) chip.remove();
    });

    if (dismissed) {
      dialog.hidden = true;
      showChip();
    } else {
      dialog.showModal();
    }
  }

  // ---------- Start ----------

  window.ChemicafeSeasonal = {
    effectForDate,
    easterSunday,
    refresh,
    get activeTheme() { return appliedTheme; }
  };

  new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["data-seasonal", "data-reduce-lag"] });
  if (motionQuery.addEventListener) motionQuery.addEventListener("change", refresh);
  else if (motionQuery.addListener) motionQuery.addListener(refresh);

  refresh();

  let lastDay = localDateKey(new Date());
  window.setInterval(() => {
    const day = localDateKey(new Date());
    if (day !== lastDay) {
      lastDay = day;
      refresh();
    }
  }, 60000);
})();
