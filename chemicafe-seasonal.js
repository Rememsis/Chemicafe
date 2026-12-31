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
  const EGG_COUNT = 8;
  const EASTER_STORAGE_KEY = "Chemicafe-seasonal-easter-eggs";
  const APRIL_DISMISS_KEY = "Chemicafe-april-fools-dismissed";
  const APRIL_OFF_KEY = "Chemicafe-april-fools-off";
  const APRIL_LOGIN_KEY = "Chemicafe-april-fools-login-seen";
  const APRIL_UNLOCK_KEY = "Chemicafe-april-unlocked";
  const APRIL_UNLOCK_SECTIONS_KEY = "Chemicafe-april-unlocked-sections";
  const APRIL_UNLOCK_FEATURES_KEY = "Chemicafe-april-unlocked-features";
  const THEMES = ["snow", "fireworks", "easter", "aprilfools", "summer", "halloween", "thanksgiving"];
  const queryTheme = new URLSearchParams(window.location.search).get("seasonal");
  const overrideTheme = queryTheme === "off" ? null : THEMES.includes(queryTheme) ? queryTheme : undefined;

  // English fallback text for generated elements. Translations live in translations/*.json (ui keys).
  const TXT = {
    "seasonal.easter.hunt": "Easter egg hunt",
    "seasonal.easter.panelIntro": "Eight decorated eggs are hiding around Chemicafe. Find each one and click it for a chemistry surprise. Three of them are extra secret.",
    "seasonal.easter.hintsTitle": "Hints",
    "seasonal.easter.hint1": "Look along the left and right edges of the screen.",
    "seasonal.easter.hint2": "One egg hides in the footer of the tool pages. Open any tool page and scroll down.",
    "seasonal.easter.hint3": "The golden egg is shy. Click the Chemicafe logo 3 times, or type E-G-G when you are not in a text box.",
    "seasonal.easter.hint4": "Three secret eggs are extra shy. Try typing bunny, choco, rainbow, or hop when you are not in a text box.",
    "seasonal.easter.hint5": "Tap the hunt button 5 times fast, or enter the classic cheat code: ↑ ↑ ↓ ↓ ← → ← → B A.",
    "seasonal.easter.factsTitle": "Egg facts",
    "seasonal.easter.eggName": "Egg",
    "seasonal.easter.locked": "Not found yet",
    "seasonal.easter.fact1": "An eggshell is mostly calcium carbonate (CaCO₃), the same compound found in chalk and seashells.",
    "seasonal.easter.fact2": "Egg yolk is yellow because of lutein, a natural pigment in the carotenoid family.",
    "seasonal.easter.fact3": "Egg white is about 88% water and 10% protein, mostly ovalbumin.",
    "seasonal.easter.fact4": "A fresh egg sinks in water. An old egg floats because its air cell has grown.",
    "seasonal.easter.fact5": "A large egg has a mass of about 50 g. It is mostly water, but please do not titrate your breakfast.",
    "seasonal.easter.fact6": "Rabbits have 28 teeth. Their front teeth never stop growing, so they must chew to wear them down.",
    "seasonal.easter.fact7": "Chocolate contains theobromine, a mild stimulant for people but harmful to dogs and cats. Keep your Easter candy away from pets.",
    "seasonal.easter.fact8": "A rainbow appears when sunlight bends and reflects inside raindrops. Each color bends by a different amount.",
    "seasonal.easter.eggName5": "Bunny egg",
    "seasonal.easter.eggName6": "Chocolate egg",
    "seasonal.easter.eggName7": "Rainbow egg",
    "seasonal.easter.complete": "You found all 8 eggs! Great hunting, egg-spert.",
    "seasonal.easter.eggHidden": "Hidden Easter egg",
    "seasonal.easter.eggFound": "Found Easter egg",
    "seasonal.easter.close": "Close egg hunt",
    "seasonal.april.ribbon": "April Fools! This paywall is a joke.",
    "seasonal.april.title": "Chemicafe Premium Ultra Deluxe Max Pro Plus",
    "seasonal.april.was": "Normally $0.00. Today only:",
    "seasonal.april.per": "per month, per atom",
    "seasonal.april.sub": "Billed every second. Cancel on the third Tuesday of never. Free trial: 0.000001 seconds, already expired.",
    "seasonal.april.trust": "Trusted by 0 Nobel Prize winners, 0 universities, and 1 very confident hamster.",
    "seasonal.april.scarcity": "Limited offer! Only 9,999,999,999 spots left. Offer resets every second.",
    "seasonal.april.perk1": "Periodic table access: 118 easy payments of $19.99 per element.",
    "seasonal.april.perk2": "Electrons sold separately: $4.99 each. Valence shell not included.",
    "seasonal.april.perk3": "Oxygen subscription: first breath free, then $0.01 per mole.",
    "seasonal.april.perk4": "Student discount: 0% off. Good luck on your exam!",
    "seasonal.april.perk5": "Lab goggles rental: $7.99 per minute. Safety not included.",
    "seasonal.april.perk6": "Priority support: answered by a hamster on a coffee break.",
    "seasonal.april.perk7": "Ad-free experience: the ads are free, the experience costs extra.",
    "seasonal.april.note": "This is a joke, not a real paywall. Chemicafe is 100% free today and every day. No payment, card, or account is needed.",
    "seasonal.april.pay": "Pay $9,999,999.99 now",
    "seasonal.april.payLate": "Pay $99,999,999.99 now (late fee)",
    "seasonal.april.payCalc": "Pay with your calculator's allowance",
    "seasonal.april.paySodium": "Pay with a jar of pure sodium",
    "seasonal.april.payMole": "Pay with 1 mole of pennies",
    "seasonal.april.payKidding": "Just kidding! It is free →",
    "seasonal.april.free": "Continue to free Chemicafe →",
    "seasonal.april.status1": "Payment declined: your wallet is crying.",
    "seasonal.april.status2": "Payment declined: we only accept solid gold ingots.",
    "seasonal.april.status3": "Nice try! There is nothing to pay. Click the free button.",
    "seasonal.april.status4": "Payment declined: that exploded. Try a smaller jar.",
    "seasonal.april.status5": "Payment declined: the cashier is counting to 6.022×10²³.",
    "seasonal.april.review": "★★★★★ “I paid $9,999,999.99 and all I got was this paywall.” — Nobody, ever",
    "seasonal.april.fineTitle": "Fine print (the only readable fine print on Earth)",
    "seasonal.april.fine1": "By reading this, you agree to smile at least once today.",
    "seasonal.april.fine2": "Fees: $9,000,000.00. Taxes: $0.00. Service fee: one favorite pen.",
    "seasonal.april.fine3": "Warranty: valid until you open the box. There is no box.",
    "seasonal.april.chip": "April Fools! Still 100% free.",
    "seasonal.april.switchLabel": "April Fools",
    "seasonal.april.switchOn": "On",
    "seasonal.april.switchOff": "Off",
    "seasonal.april.signin": "Sign in",
    "seasonal.april.adLabel": "Fake ad · not real",
    "seasonal.april.adHide": "Hide ad",
    "seasonal.april.ad1.title": "You are visitor 1,000,000! Claim a free mole of gold.",
    "seasonal.april.ad1.cta": "Claim prize",
    "seasonal.april.ad2.title": "Single atoms near you want to bond!",
    "seasonal.april.ad2.cta": "Meet atoms",
    "seasonal.april.ad3.title": "One weird trick to convert grams to moles!",
    "seasonal.april.ad3.cta": "Learn the trick",
    "seasonal.april.adResult": "Thanks for clicking! You won 1 imaginary electron. Delivery takes 6.022×10²³ seconds.",
    "seasonal.april.login.ribbon": "April Fools! This login is fake.",
    "seasonal.april.login.title": "Sign in to Chemicafe Premium",
    "seasonal.april.login.sub": "Your atoms miss you. Log in to continue using the 100% free site.",
    "seasonal.april.login.email": "Email or atom number",
    "seasonal.april.login.password": "Password",
    "seasonal.april.login.remember": "Remember me on this planet",
    "seasonal.april.login.submit": "Sign in",
    "seasonal.april.login.google": "Continue with Google (fake)",
    "seasonal.april.login.free": "Continue as a free human →",
    "seasonal.april.login.error1": "Error 401: your password is missing a neutron.",
    "seasonal.april.login.error2": "Error 403: your account was eaten by a black hole.",
    "seasonal.april.login.error3": "Error 200: just kidding! No account is needed. Click the free button.",
    "seasonal.april.login.note": "This is a joke. Chemicafe has no accounts, and this form does not send anything.",
    "seasonal.april.el.ribbon": "Premium element · April Fools joke",
    "seasonal.april.el.desc": "Elements 10–118 are locked behind Chemicafe Premium. Elements 1–9 are free today.",
    "seasonal.april.el.price": "$4.99 per electron, per month",
    "seasonal.april.el.perk1": "Bonus: one free neutron with every purchase.",
    "seasonal.april.el.perk2": "Cancel on the third Tuesday of never. Bring a snack.",
    "seasonal.april.el.ad": "Sponsored (not really): Buy one mole of pennies, get 6.022×10²³ free!",
    "seasonal.april.el.pay": "Pay $4.99 (again)",
    "seasonal.april.el.payLate": "Pay $49.99 (late fee)",
    "seasonal.april.el.free": "Unlock for free →",
    "seasonal.april.el.status1": "Payment declined: electrons do not accept IOUs.",
    "seasonal.april.el.status2": "Payment declined: your card expired in 1897.",
    "seasonal.april.el.status3": "Payment declined: the cashier is a duck.",
    "seasonal.april.el.note": "This is a joke, not a real paywall. Click Unlock for free to open the element.",
    "seasonal.april.lock.note": "This is a joke, not a real paywall. Click Unlock for free to continue.",
    "seasonal.april.section.ribbon": "Premium section · April Fools joke",
    "seasonal.april.section.desc": "This section is locked behind Chemicafe Premium. The Periodic table is free today.",
    "seasonal.april.section.price": "$9.99 per section, per month",
    "seasonal.april.section.pay": "Pay $9.99 (again)",
    "seasonal.april.section.payLate": "Pay $99.99 (late fee)",
    "seasonal.april.section.status1": "Payment declined: sections do not accept IOUs.",
    "seasonal.april.section.status2": "Payment declined: your card expired in 1834.",
    "seasonal.april.section.status3": "Payment declined: the cashier is a cat.",
    "seasonal.april.feature.ribbon": "Premium feature · April Fools joke",
    "seasonal.april.feature.desc": "This feature is locked behind Chemicafe Premium. Basic browsing is free today.",
    "seasonal.april.feature.price": "$0.99 per feature, per month",
    "seasonal.april.feature.pay": "Pay $0.99 (again)",
    "seasonal.april.feature.payLate": "Pay $9.99 (late fee)",
    "seasonal.april.feature.status1": "Payment declined: features do not accept IOUs.",
    "seasonal.april.feature.status2": "Payment declined: your card expired in 1650.",
    "seasonal.april.feature.status3": "Payment declined: the cashier is a fish."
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

  // ---------- Seasonal background scenes and ground piles ----------

  function seededRandom(seed) {
    let value = seed >>> 0;
    return function () {
      value = (value + 0x6d2b79f5) >>> 0;
      let t = Math.imul(value ^ (value >>> 15), 1 | value);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sceneStars(count, maxY, seed, color) {
    const rnd = seededRandom(seed);
    let marks = "";
    for (let i = 0; i < count; i++) {
      const x = Math.round(rnd() * 1600);
      const y = Math.round(rnd() * maxY);
      const r = (0.7 + rnd() * 1.4).toFixed(1);
      const alpha = (0.2 + rnd() * 0.55).toFixed(2);
      marks += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" opacity="' + alpha + '"/>';
    }
    return marks;
  }

  function sceneSvg(defs, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>' + defs + '</defs>' + body + '</svg>';
  }

  function pineTree(x, baseY, height, halfWidth, fill) {
    const h = height;
    const w = halfWidth;
    return '<path d="M' + x + ' ' + (baseY - h) +
      'L' + (x + w * 0.34) + ' ' + (baseY - h * 0.64) +
      'L' + (x + w * 0.2) + ' ' + (baseY - h * 0.66) +
      'L' + (x + w * 0.52) + ' ' + (baseY - h * 0.32) +
      'L' + (x + w * 0.3) + ' ' + (baseY - h * 0.34) +
      'L' + (x + w * 0.7) + ' ' + baseY +
      'L' + (x - w * 0.7) + ' ' + baseY +
      'L' + (x - w * 0.3) + ' ' + (baseY - h * 0.34) +
      'L' + (x - w * 0.52) + ' ' + (baseY - h * 0.32) +
      'L' + (x - w * 0.2) + ' ' + (baseY - h * 0.66) +
      'L' + (x - w * 0.34) + ' ' + (baseY - h * 0.64) + 'Z" fill="' + fill + '"/>';
  }

  function palmTree(x, baseY, scale, fill) {
    return '<g transform="translate(' + x + ' ' + baseY + ') scale(' + scale + ')" fill="' + fill + '">' +
      '<path d="M0 0C-10-70 4-150 24-214L36-212C16-148 8-72 14 0Z"/>' +
      '<path d="M30-214C-18-246-84-242-132-204C-78-222-18-224 28-196Z"/>' +
      '<path d="M30-214C82-248 152-238 200-196C142-218 82-222 32-196Z"/>' +
      '<path d="M30-214C6-260-52-290-108-286C-62-270-16-246 26-200Z"/>' +
      '<path d="M30-214C66-260 128-280 184-266C132-258 80-240 34-200Z"/>' +
      '<path d="M30-214C-6-218-56-198-86-162C-48-186-4-196 28-200Z"/>' +
      '<path d="M30-214C74-216 124-196 154-158C114-184 70-196 32-200Z"/>' +
      '<circle cx="24" cy="-204" r="7"/><circle cx="40" cy="-200" r="6"/>' +
      '</g>';
  }

  function snowScene() {
    return sceneSvg(
      '<linearGradient id="scSnowSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040d19"/><stop offset=".4" stop-color="#0b1e34"/><stop offset=".72" stop-color="#1a3d59"/><stop offset="1" stop-color="#2c5d7a"/></linearGradient>' +
      '<linearGradient id="scSnowAurora" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6effd0" stop-opacity="0"/><stop offset=".35" stop-color="#6effd0" stop-opacity=".3"/><stop offset=".7" stop-color="#8fb7ff" stop-opacity=".22"/><stop offset="1" stop-color="#b28dff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="scSnowFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#356f94"/><stop offset="1" stop-color="#173851"/></linearGradient>' +
      '<linearGradient id="scSnowField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4f3ff" stop-opacity=".44"/><stop offset="1" stop-color="#e4f3ff" stop-opacity=".08"/></linearGradient>',
      '<rect width="1600" height="1000" fill="url(#scSnowSky)"/>' +
      '<path d="M-60 110C280 10 520 250 840 150S1330 20 1680 130L1680 300C1320 210 1080 420 780 310S300 230 -60 330Z" fill="url(#scSnowAurora)" opacity=".95"/>' +
      '<path d="M-60 210C260 140 560 330 900 240S1400 120 1680 220L1680 330C1360 250 1040 430 760 360S280 290 -60 370Z" fill="url(#scSnowAurora)" opacity=".55"/>' +
      sceneStars(72, 520, 7, "#dceeff") +
      '<path d="M0 740 110 650 230 690 360 580 470 665 590 520 700 615 810 558 930 650 1040 532 1160 632 1280 575 1400 655 1500 610 1600 665V1000H0Z" fill="url(#scSnowFar)"/>' +
      '<path d="M590 520 552 566 584 556 606 586 626 550 598 540Z" fill="#f2f9ff" opacity=".82"/>' +
      '<path d="M1040 532 1004 574 1034 564 1056 592 1074 558 1048 548Z" fill="#f2f9ff" opacity=".78"/>' +
      '<path d="M360 580 332 612 356 604 372 626 386 600 364 592Z" fill="#eef8ff" opacity=".6"/>' +
      '<path d="M0 840C220 750 410 790 620 825 840 780 1080 780 1290 825 1420 800 1520 810 1600 830V1000H0Z" fill="#b9daef" opacity=".22"/>' +
      '<path d="M0 925C260 875 470 905 720 918 980 890 1250 895 1600 928V1000H0Z" fill="url(#scSnowField)"/>' +
      pineTree(64, 990, 270, 82, "#061623") + pineTree(185, 990, 205, 64, "#071a29") +
      pineTree(455, 990, 255, 74, "#071a29") + pineTree(542, 990, 178, 54, "#081d2d") +
      pineTree(1082, 990, 250, 72, "#071a29") + pineTree(1164, 990, 176, 52, "#081d2d") +
      pineTree(1415, 990, 210, 66, "#071a29") + pineTree(1535, 990, 290, 86, "#061623") +
      '<g fill="#ffffff" opacity=".55"><circle cx="420" cy="300" r="2"/><circle cx="980" cy="210" r="1.6"/><circle cx="1180" cy="330" r="2.2"/><circle cx="710" cy="160" r="1.7"/><circle cx="240" cy="460" r="1.8"/><circle cx="1390" cy="470" r="1.6"/></g>'
    );
  }

  function fireworksScene() {
    const rnd = seededRandom(99);
    const buildings = [[-10, 92, 118], [78, 58, 168], [134, 92, 140], [222, 62, 208], [282, 70, 150], [350, 56, 246], [404, 88, 174], [488, 68, 128], [554, 62, 198], [614, 88, 156], [700, 58, 236], [756, 80, 144], [834, 66, 186], [898, 88, 122], [984, 60, 220], [1042, 72, 160], [1112, 94, 182], [1204, 58, 138], [1260, 84, 230], [1342, 70, 152], [1410, 62, 196], [1470, 80, 136], [1546, 60, 176]];
    let skyline = "";
    buildings.forEach(([x, w, h]) => {
      const top = 1000 - h;
      skyline += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="#02040e"/>';
      if (w > 50 && rnd() > 0.25) skyline += '<rect x="' + (x + w * 0.36) + '" y="' + (top - 16) + '" width="3" height="16" fill="#02040e"/>';
      const cols = Math.max(1, Math.floor(w / 22));
      const rows = Math.max(1, Math.floor(h / 22));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() > 0.68) continue;
          skyline += '<rect x="' + (x + 8 + c * (w - 16) / cols).toFixed(1) + '" y="' + (top + 12 + r * 20) + '" width="6" height="9" fill="' + (rnd() > 0.25 ? "#ffd27a" : "#8fe6ff") + '" opacity="' + (0.3 + rnd() * 0.45).toFixed(2) + '"/>';
        }
      }
    });
    return sceneSvg(
      '<linearGradient id="scFwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02040f"/><stop offset=".45" stop-color="#090c2b"/><stop offset=".8" stop-color="#1b1142"/><stop offset="1" stop-color="#2a1247"/></linearGradient>' +
      '<radialGradient id="scFwGlow" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ff9d5c" stop-opacity=".3"/><stop offset=".55" stop-color="#b05cff" stop-opacity=".14"/><stop offset="1" stop-color="#b05cff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scFwNebulaA" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8a5cff" stop-opacity=".24"/><stop offset="1" stop-color="#8a5cff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scFwNebulaB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3fd6ff" stop-opacity=".16"/><stop offset="1" stop-color="#3fd6ff" stop-opacity="0"/></radialGradient>',
      '<rect width="1600" height="1000" fill="url(#scFwSky)"/>' +
      '<circle cx="1180" cy="240" r="460" fill="url(#scFwNebulaA)"/><circle cx="330" cy="330" r="420" fill="url(#scFwNebulaB)"/>' +
      sceneStars(130, 720, 12, "#e8edff") +
      '<circle cx="820" cy="170" r="3" fill="#fff" opacity=".85"/><circle cx="1020" cy="330" r="2.2" fill="#ffe6b0" opacity=".8"/>' +
      '<ellipse cx="800" cy="1000" rx="980" ry="300" fill="url(#scFwGlow)"/>' +
      skyline
    );
  }

  function summerScene() {
    return sceneSvg(
      '<linearGradient id="scSumSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061827"/><stop offset=".3" stop-color="#0c3247"/><stop offset=".52" stop-color="#1d5a6b"/><stop offset=".6" stop-color="#b06a4c"/><stop offset=".635" stop-color="#2a6770"/><stop offset="1" stop-color="#071f2c"/></linearGradient>' +
      '<radialGradient id="scSumGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd38a" stop-opacity=".72"/><stop offset=".45" stop-color="#ff9d62" stop-opacity=".32"/><stop offset="1" stop-color="#ff9d62" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="scSumSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8bb7c" stop-opacity=".36"/><stop offset="1" stop-color="#e8bb7c" stop-opacity=".04"/></linearGradient>',
      '<rect width="1600" height="1000" fill="url(#scSumSky)"/>' +
      '<circle cx="1060" cy="550" r="470" fill="url(#scSumGlow)"/>' +
      '<g fill="#ffd9b8" opacity=".18"><ellipse cx="360" cy="250" rx="170" ry="28"/><ellipse cx="480" cy="228" rx="115" ry="22"/><ellipse cx="1160" cy="270" rx="160" ry="24"/><ellipse cx="1280" cy="250" rx="105" ry="18"/><ellipse cx="760" cy="170" rx="130" ry="17"/></g>' +
      '<path d="M470 580Q580 538 700 580Z" fill="#0a2830" opacity=".85"/><path d="M880 580Q945 548 1016 580Z" fill="#0a2830" opacity=".85"/>' +
      '<g transform="translate(1020 580)" fill="#06171f" opacity=".92"><path d="M0 0H92L80 12H10Z"/><path d="M44 0V-58L84-10H44Z"/><path d="M38 0V-46L8-10H38Z"/></g>' +
      '<g fill="none" stroke="rgba(232,248,255,.55)" stroke-width="2.8" stroke-linecap="round"><path d="M470 330q12-14 24 0q12-14 24 0"/><path d="M552 294q9-11 18 0q9-11 18 0"/><path d="M760 384q10-12 20 0q10-12 20 0"/><path d="M1110 350q10-12 20 0q10-12 20 0"/></g>' +
      '<g fill="rgba(255,206,140,.4)"><ellipse cx="1030" cy="600" rx="230" ry="6"/><ellipse cx="1010" cy="624" rx="150" ry="4"/><ellipse cx="1050" cy="646" rx="96" ry="3"/><ellipse cx="1020" cy="666" rx="54" ry="2.4"/></g>' +
      '<g fill="none" stroke="rgba(200,240,255,.16)" stroke-width="3" stroke-linecap="round"><path d="M90 720q80-16 160 0t160 0 160 0 160 0 160 0 160 0 160 0 160 0 160 0"/><path d="M20 810q90-18 180 0t180 0 180 0 180 0 180 0 180 0 180 0 180 0"/><path d="M120 900q100-18 200 0t200 0 200 0 200 0 200 0 200 0 160 0"/></g>' +
      '<path d="M0 950C260 916 520 936 800 948 1080 926 1350 922 1600 942V1000H0Z" fill="url(#scSumSand)"/>' +
      palmTree(330, 1010, 0.96, "#04141d") + palmTree(1270, 1012, 1.02, "#04141d") +
      palmTree(470, 792, 0.9, "#04141d") + palmTree(1128, 802, 0.98, "#04141d")
    );
  }

  function easterScene() {
    const rnd = seededRandom(42);
    const colors = ["#ffb3d1", "#ffe8a3", "#c8f2e8", "#d9c8ff", "#ffd45c", "#a8d8ff"];
    const spots = [[360, 150, 1.5, -14], [520, 285, 1.1, 12], [790, 130, 1.25, 6], [1080, 230, 1.4, -8], [1240, 390, 1.05, 16], [320, 470, 1.15, -6], [1290, 620, 1.2, 9], [560, 570, 0.95, -18], [980, 540, 1.0, 14], [700, 430, 0.85, 4], [140, 310, 1.3, 18], [1480, 300, 1.25, -12], [850, 700, 1.1, 8], [430, 720, 1.0, -10]];
    let eggs = "";
    spots.forEach(([x, y, s, rot], index) => {
      const base = colors[index % colors.length];
      const accent = colors[(index + 2) % colors.length];
      eggs += '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ') translate(-32 -44)" opacity=".24">' +
        '<path d="M32 4C20 4 9 24 9 46c0 19 11 32 23 32s23-13 23-32C55 24 44 4 32 4Z" fill="' + base + '" fill-opacity=".14" stroke="' + base + '" stroke-width="5"/>' +
        '<path d="M13 32Q22 25 32 32T51 32M13 56Q22 49 32 56T51 56" fill="none" stroke="' + accent + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<circle cx="23" cy="20" r="3" fill="' + accent + '"/><circle cx="43" cy="20" r="3" fill="' + accent + '"/></g>';
    });
    let dots = "";
    for (let i = 0; i < 26; i++) {
      dots += '<circle cx="' + Math.round(rnd() * 1600) + '" cy="' + Math.round(rnd() * 900) + '" r="' + (2 + rnd() * 3).toFixed(1) + '" fill="' + colors[i % colors.length] + '" opacity="' + (0.1 + rnd() * 0.12).toFixed(2) + '"/>';
    }
    return sceneSvg(
      '<linearGradient id="scEaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150f22"/><stop offset=".5" stop-color="#241938"/><stop offset="1" stop-color="#382444"/></linearGradient>' +
      '<radialGradient id="scEaPink" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb3d1" stop-opacity=".2"/><stop offset="1" stop-color="#ffb3d1" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scEaMint" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ff0d4" stop-opacity=".16"/><stop offset="1" stop-color="#9ff0d4" stop-opacity="0"/></radialGradient>',
      '<rect width="1600" height="1000" fill="url(#scEaSky)"/>' +
      '<circle cx="300" cy="150" r="480" fill="url(#scEaPink)"/><circle cx="1330" cy="200" r="420" fill="url(#scEaMint)"/>' +
      eggs + dots +
      '<path d="M0 840C240 760 460 790 700 830 930 780 1180 770 1600 820V1000H0Z" fill="#b48ad8" opacity=".12"/>' +
      '<path d="M0 900C280 850 500 870 760 905 1020 860 1280 860 1600 900V1000H0Z" fill="#8fd8bf" opacity=".1"/>' +
      '<path d="M0 955C320 920 620 930 900 950 1180 930 1420 930 1600 945V1000H0Z" fill="#ffb3d1" opacity=".1"/>'
    );
  }

  function aprilScene() {
    const rnd = seededRandom(1234);
    const colors = ["#ffd166", "#ff7a90", "#7de2ff", "#b392ff", "#a8f08a", "#ffb347", "#ff9be0"];
    let confetti = "";
    for (let i = 0; i < 88; i++) {
      const x = (rnd() * 1600).toFixed(0);
      const y = (rnd() * 1000).toFixed(0);
      const color = colors[i % colors.length];
      const alpha = (0.3 + rnd() * 0.3).toFixed(2);
      const kind = i % 4;
      if (kind === 0) {
        confetti += '<rect x="' + x + '" y="' + y + '" width="' + (10 + rnd() * 16).toFixed(0) + '" height="' + (5 + rnd() * 6).toFixed(0) + '" rx="2" fill="' + color + '" opacity="' + alpha + '" transform="rotate(' + Math.round(rnd() * 180) + ' ' + x + ' ' + y + ')"/>';
      } else if (kind === 1) {
        confetti += '<circle cx="' + x + '" cy="' + y + '" r="' + (4 + rnd() * 7).toFixed(1) + '" fill="' + color + '" opacity="' + alpha + '"/>';
      } else if (kind === 2) {
        confetti += '<path d="M' + x + ' ' + y + 'l' + (14 + rnd() * 10).toFixed(0) + ' ' + (6 + rnd() * 9).toFixed(0) + 'l-' + (7 + rnd() * 6).toFixed(0) + ' ' + (12 + rnd() * 7).toFixed(0) + 'Z" fill="' + color + '" opacity="' + alpha + '"/>';
      } else {
        confetti += '<path d="M' + x + ' ' + y + 'q14-16 28 0t28 0" fill="none" stroke="' + color + '" stroke-width="' + (4 + rnd() * 3).toFixed(1) + '" stroke-linecap="round" opacity="' + alpha + '"/>';
      }
    }
    const tag = (tx, ty, rot, scale, label, tone) => {
      const rgb = tone || "255,209,102";
      return '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + rot + ') scale(' + scale + ')">' +
        '<path d="M0 0h300l72 82-72 82H0Z" fill="rgba(' + rgb + ',.08)" stroke="rgba(' + rgb + ',.34)" stroke-width="6"/>' +
        '<circle cx="34" cy="84" r="12" fill="none" stroke="rgba(' + rgb + ',.42)" stroke-width="6"/>' +
        '<text x="166" y="114" font-family="Arial,sans-serif" font-size="92" font-weight="800" fill="rgba(' + rgb + ',.24)" text-anchor="middle">' + label + '</text></g>';
    };
    const element = (x, y, rot, scale, symbol, number, name, color) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + scale + ')">' +
      '<rect x="-70" y="-70" width="140" height="140" rx="20" fill="rgba(255,255,255,.035)" stroke="' + color + '" stroke-width="4"/>' +
      '<text x="-52" y="-34" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="' + color + '">' + number + '</text>' +
      '<text x="0" y="26" font-family="Arial,sans-serif" font-size="54" font-weight="800" fill="' + color + '" text-anchor="middle">' + symbol + '</text>' +
      '<text x="0" y="54" font-family="Arial,sans-serif" font-size="12" font-weight="600" fill="' + color + '" text-anchor="middle">' + name + '</text></g>';
    const duck = '<g transform="translate(1210 700) rotate(-6) scale(1.25)" opacity=".58">' +
      '<ellipse cx="95" cy="152" rx="92" ry="13" fill="rgba(0,0,0,.28)"/>' +
      '<path d="M10 112c0-36 32-62 80-62 46 0 76 24 80 58 2 22-18 36-58 38-34 2-62 4-84 0-12-2-18-14-18-34Z" fill="#ffd166"/>' +
      '<path d="M60 96c22 9 48 11 80 6" fill="none" stroke="rgba(180,120,20,.5)" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="68" cy="56" r="40" fill="#ffe08a"/>' +
      '<path d="M102 52 148 62 102 74Z" fill="#ff8a3d"/>' +
      '<path d="M34 52c0-24 18-42 42-42 18 0 32 10 38 26" fill="none" stroke="rgba(125,226,255,.8)" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="72" cy="48" r="18" fill="rgba(20,40,60,.55)" stroke="#7de2ff" stroke-width="7"/>' +
      '<circle cx="66" cy="43" r="4" fill="#fff" opacity=".8"/></g>';
    return sceneSvg(
      '<linearGradient id="scApSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c26"/><stop offset=".5" stop-color="#21123c"/><stop offset="1" stop-color="#341648"/></linearGradient>' +
      '<radialGradient id="scApPink" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a90" stop-opacity=".28"/><stop offset="1" stop-color="#ff7a90" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scApCyan" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7de2ff" stop-opacity=".22"/><stop offset="1" stop-color="#7de2ff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scApAmber" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd166" stop-opacity=".2"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>' +
      '<pattern id="scApStripes" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="15" height="44" fill="rgba(255,255,255,.05)"/></pattern>',
      '<rect width="1600" height="1000" fill="url(#scApSky)"/>' +
      '<rect width="1600" height="1000" fill="url(#scApStripes)"/>' +
      '<circle cx="380" cy="200" r="480" fill="url(#scApPink)"/><circle cx="1260" cy="760" r="480" fill="url(#scApCyan)"/><circle cx="760" cy="900" r="420" fill="url(#scApAmber)"/>' +
      element(150, 430, -9, 0.9, "LOL", "404", "Laughium", "rgba(255,209,102,.42)") +
      element(1360, 450, 8, 0.82, "HAH", "1", "Hahagen", "rgba(255,122,144,.42)") +
      element(780, 140, -4, 0.62, "JK", "42", "Justkiddinium", "rgba(125,226,255,.42)") +
      tag(920, 500, -14, 1.05, "$999", "255,209,102") + tag(590, 250, 12, 0.68, "$19.99", "255,122,144") + tag(210, 700, 9, 0.86, "FREE", "125,226,255") +
      duck + confetti
    );
  }

  function halloweenScene() {
    return sceneSvg(
      '<linearGradient id="scHwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07040f"/><stop offset=".48" stop-color="#150b28"/><stop offset=".8" stop-color="#24103a"/><stop offset="1" stop-color="#31143f"/></linearGradient>' +
      '<radialGradient id="scHwOrange" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".34"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="scHwPurple" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a5cff" stop-opacity=".3"/><stop offset="1" stop-color="#9a5cff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="scHwFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b18cff" stop-opacity="0"/><stop offset=".6" stop-color="#b18cff" stop-opacity=".16"/><stop offset="1" stop-color="#b18cff" stop-opacity=".24"/></linearGradient>',
      '<rect width="1600" height="1000" fill="url(#scHwSky)"/>' +
      '<circle cx="1200" cy="150" r="430" fill="url(#scHwOrange)"/><circle cx="330" cy="760" r="520" fill="url(#scHwPurple)"/><circle cx="1450" cy="700" r="400" fill="url(#scHwPurple)" opacity=".6"/>' +
      sceneStars(70, 500, 21, "#efe4ff") +
      '<path d="M0 800C180 720 360 730 540 770 760 720 980 720 1200 770 1370 730 1500 740 1600 770V1000H0Z" fill="#0d071a"/>' +
      '<g transform="translate(360 600)" fill="#070312">' +
        '<path d="M0 190V70L38 30 76 70V190Z"/><path d="M-16 78 38 20 92 78 82 86 38 40 -6 86Z"/>' +
        '<path d="M76 190V110L102 84 128 110V190Z"/><path d="M60 116 102 72 144 116 136 122 102 84 68 122Z"/>' +
        '<rect x="48" y="84" width="16" height="24"/><rect x="34" y="114" width="14" height="22"/><rect x="64" y="122" width="14" height="22"/>' +
        '<path d="M40 26 46 6 52 26Z"/>' +
        '<g fill="#ffc15c" opacity=".96"><rect x="18" y="100" width="14" height="18"/><rect x="48" y="132" width="10" height="14"/><rect x="96" y="130" width="10" height="16"/><rect x="114" y="148" width="9" height="12"/></g>' +
      '</g>' +
      '<g fill="none" stroke="#070312" stroke-linecap="round">' +
        '<path d="M1210 1000C1218 860 1204 760 1232 650 1250 580 1238 520 1258 460" stroke-width="46"/>' +
        '<path d="M1236 690C1180 640 1140 610 1094 570M1240 610C1300 566 1330 530 1364 488M1248 520C1206 486 1188 452 1178 418M1256 488C1282 452 1290 420 1296 390M1150 618C1120 588 1098 574 1072 566M1328 542C1352 512 1362 486 1368 456" stroke-width="14"/>' +
        '<path d="M1094 570C1074 550 1058 540 1040 536M1364 488C1384 466 1392 446 1396 424M1178 418C1164 394 1154 378 1140 366M1296 390C1300 366 1296 346 1286 328M1072 566C1050 560 1034 562 1018 570" stroke-width="7"/>' +
      '</g>' +
      '<g fill="#080413"><path d="M560 850V806c0-16 12-28 27-28s27 12 27 28v44Z"/><path d="M660 872V838c0-12 9-21 20-21s20 9 20 21v34Z"/></g>' +
      '<rect y="820" width="1600" height="180" fill="url(#scHwFog)"/>' +
      '<g fill="#ffb347" opacity=".55"><circle cx="1232" cy="690" r="7"/><circle cx="500" cy="250" r="4"/><circle cx="1280" cy="230" r="5"/></g>'
    );
  }

  function thanksgivingScene() {
    const crowns = [[110, 720, 78, "#b8451e"], [260, 700, 62, "#d97a1f"], [430, 690, 54, "#c9a43a"], [620, 705, 66, "#a63a1a"], [980, 700, 58, "#c96a1f"], [1120, 720, 52, "#a8431e"], [1460, 700, 74, "#b8451e"], [1330, 720, 50, "#d9a13a"]];
    let trees = "";
    crowns.forEach(([x, y, r, color]) => {
      trees += '<rect x="' + (x - 7) + '" y="' + y + '" width="14" height="' + (840 - y) + '" fill="#1c0b07"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" opacity=".36"/>' +
        '<circle cx="' + (x - r * 0.55) + '" cy="' + (y - r * 0.2) + '" r="' + (r * 0.62) + '" fill="' + color + '" opacity=".28"/>' +
        '<circle cx="' + (x + r * 0.55) + '" cy="' + (y - r * 0.12) + '" r="' + (r * 0.6) + '" fill="' + color + '" opacity=".2"/>';
    });
    const barn = '<g transform="translate(1120 648)">' +
      '<path d="M0 130V52L62 0 124 52V130Z" fill="#160906"/>' +
      '<path d="M-12 58 62-6 136 58 130 66 62 10 -6 66Z" fill="#0d0504"/>' +
      '<rect x="46" y="72" width="34" height="58" fill="#0b0403"/><path d="M46 72 80 130M80 72 46 130" stroke="#2a1410" stroke-width="4"/>' +
      '<rect x="22" y="74" width="16" height="18" fill="#ffd27a" opacity=".62"/><rect x="88" y="74" width="16" height="18" fill="#ffd27a" opacity=".5"/>' +
      '<path d="M54 0 62-24 70 0Z" fill="#160906"/>' +
      '</g>';
    return sceneSvg(
      '<linearGradient id="scTgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c08"/><stop offset=".45" stop-color="#29160d"/><stop offset=".78" stop-color="#432111"/><stop offset="1" stop-color="#36190d"/></linearGradient>' +
      '<radialGradient id="scTgGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffbe63" stop-opacity=".46"/><stop offset=".5" stop-color="#f07a2a" stop-opacity=".2"/><stop offset="1" stop-color="#f07a2a" stop-opacity="0"/></radialGradient>',
      '<rect width="1600" height="1000" fill="url(#scTgSky)"/>' +
      '<circle cx="900" cy="560" r="560" fill="url(#scTgGlow)"/><circle cx="880" cy="610" r="78" fill="#ffcf7a" opacity=".4"/>' +
      trees + barn +
      '<path d="M0 830C220 760 420 780 640 820 860 770 1120 770 1600 820V1000H0Z" fill="#2a1209" opacity=".8"/>' +
      '<path d="M0 900C280 850 540 870 800 900 1080 862 1340 864 1600 895V1000H0Z" fill="#3e1c0c" opacity=".85"/>' +
      '<g fill="none" stroke="rgba(255,190,110,.12)" stroke-width="4" stroke-linecap="round"><path d="M80 890C260 850 420 858 620 892M1020 888C1200 858 1380 856 1540 882M220 944C460 910 700 916 960 946M1040 948C1220 924 1380 924 1520 942"/></g>' +
      '<g fill="#ffcf7a" opacity=".45"><circle cx="520" cy="330" r="3"/><circle cx="1080" cy="280" r="2.4"/><circle cx="780" cy="410" r="2.8"/></g>'
    );
  }

  function buildScene(theme) {
    if (theme === "snow") return snowScene();
    if (theme === "fireworks") return fireworksScene();
    if (theme === "summer") return summerScene();
    if (theme === "easter") return easterScene();
    if (theme === "aprilfools") return aprilScene();
    if (theme === "halloween") return halloweenScene();
    if (theme === "thanksgiving") return thanksgivingScene();
    return "";
  }

  function snowPileSvg(id) {
    return '<svg viewBox="0 0 460 180" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="scPileBack' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcecfb"/><stop offset="1" stop-color="#8fb6d8"/></linearGradient>' +
      '<linearGradient id="scPileFront' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e4f1fc"/><stop offset="1" stop-color="#b7d4ec"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="230" cy="176" rx="224" ry="10" fill="rgba(8,27,45,.4)"/>' +
      '<path d="M0 180V104C42 78 96 74 140 92 166 76 204 70 238 82 282 52 342 48 390 74 416 82 442 94 460 110V180Z" fill="url(#scPileBack' + id + ')" opacity=".95"/>' +
      '<path d="M0 180V126C48 104 106 108 158 124 202 104 264 102 316 122 352 112 398 112 436 130 446 134 454 138 460 142V180Z" fill="url(#scPileFront' + id + ')"/>' +
      '<path d="M36 132C64 120 98 120 126 130M188 116C222 104 260 104 292 114M346 130C372 122 398 124 420 134" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="3.4" stroke-linecap="round"/>' +
      '<g fill="#ffffff" opacity=".9"><path d="M118 72l2.6 6.6 6.6 2.6-6.6 2.6-2.6 6.6-2.6-6.6-6.6-2.6 6.6-2.6z"/><path d="M282 50l2.2 5.6 5.6 2.2-5.6 2.2-2.2 5.6-2.2-5.6-5.6-2.2 5.6-2.2z"/><path d="M374 88l1.8 4.6 4.6 1.8-4.6 1.8-1.8 4.6-1.8-4.6-4.6-1.8 4.6-1.8z"/><circle cx="60" cy="100" r="2.4"/><circle cx="212" cy="84" r="2"/><circle cx="330" cy="78" r="2.2"/></g>' +
      '</svg>';
  }

  function leafPileSvg(seed, colors, backColors) {
    const rnd = seededRandom(seed);
    const moundTop = x => {
      const nx = (x - 230) / 210;
      return 172 - 112 * Math.pow(Math.max(0, 1 - nx * nx), 0.62);
    };
    const leafPath = "M32 2c9 12 24 18 26 34 2 14-12 20-22 18 0 10-2 18-4 24-2-6-4-14-4-24-10 2-24-4-22-18C8 20 23 14 32 2Z";
    let leaves = "";
    const layers = [
      { count: 22, size: [0.78, 1.05], palette: backColors },
      { count: 18, size: [0.62, 0.86], palette: colors },
      { count: 14, size: [0.48, 0.68], palette: colors }
    ];
    layers.forEach(layer => {
      for (let i = 0; i < layer.count; i++) {
        const x = 26 + rnd() * 408;
        const top = moundTop(x);
        const y = top + 6 + rnd() * Math.max(12, 170 - top);
        const s = layer.size[0] + rnd() * (layer.size[1] - layer.size[0]);
        const angle = -80 + rnd() * 160;
        const color = layer.palette[Math.floor(rnd() * layer.palette.length)];
        const transform = "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + angle.toFixed(0) + ") scale(" + s.toFixed(2) + ") translate(-32 -44)";
        leaves += '<g transform="' + transform + '"><path d="' + leafPath + '" fill="' + color + '"/><path d="M32 12V74" fill="none" stroke="rgba(50,15,5,.32)" stroke-width="3.4" stroke-linecap="round"/></g>';
      }
    });
    return '<svg viewBox="0 0 460 180" aria-hidden="true" focusable="false">' +
      '<ellipse cx="230" cy="173" rx="212" ry="12" fill="rgba(0,0,0,.32)"/>' +
      '<path d="M12 180C30 140 92 118 150 118 186 94 240 90 280 108 330 100 390 122 428 156 442 166 450 172 456 180Z" fill="' + backColors[0] + '" opacity=".85"/>' +
      leaves + '</svg>';
  }

  function ensureGround() {
    if (!ground) {
      ground = document.createElement("div");
      ground.className = "seasonal-ground";
      ground.setAttribute("aria-hidden", "true");
      document.body.appendChild(ground);
    }
    return ground;
  }

  function appendPiles(className, leftMarkup, rightMarkup) {
    const left = make("span", "seasonal-pile seasonal-pile-left " + className);
    left.innerHTML = leftMarkup;
    const right = make("span", "seasonal-pile seasonal-pile-right " + className);
    right.innerHTML = rightMarkup;
    ensureGround().append(left, right);
  }

  // ---------- Egg art ----------

  const EGG_DECOR = [
    '<rect width="64" height="84" fill="#ffd6e7"/><path d="M0 26Q16 16 32 26T64 26V36Q48 46 32 36T0 36Z" fill="#ff9fc2"/><path d="M0 58h64" stroke="#fff5fa" stroke-width="5" stroke-dasharray="5 5"/><circle cx="16" cy="15" r="3" fill="#fff5fa"/><circle cx="46" cy="13" r="2.2" fill="#fff5fa"/><circle cx="26" cy="68" r="2.4" fill="#ff8fb8"/><circle cx="48" cy="70" r="3" fill="#ff8fb8"/>',
    '<rect width="64" height="84" fill="#c8f2e8"/><path d="M0 50Q16 42 32 50T64 50" fill="none" stroke="#ff9f8a" stroke-width="5"/><circle cx="16" cy="26" r="4" fill="#ffb09a"/><circle cx="32" cy="18" r="3" fill="#ffb09a"/><circle cx="48" cy="28" r="4" fill="#ffb09a"/><circle cx="22" cy="64" r="3" fill="#fff"/><circle cx="44" cy="68" r="3.6" fill="#fff"/>',
    '<rect width="64" height="84" fill="#ffe8a3"/><path d="M0 30Q16 18 32 30T64 30" fill="none" stroke="#b28dff" stroke-width="5"/><path d="M0 62Q16 50 32 62T64 62" fill="none" stroke="#ff9f8a" stroke-width="5"/><circle cx="16" cy="46" r="3" fill="#fff"/><circle cx="46" cy="44" r="2.4" fill="#fff"/>',
    '<rect width="64" height="84" fill="#d9c8ff"/><g fill="#fff"><circle cx="20" cy="28" r="3.2"/><circle cx="26" cy="28" r="3.2"/><circle cx="23" cy="23" r="3.2"/><circle cx="23" cy="33" r="3.2"/></g><circle cx="23" cy="28" r="2.4" fill="#ffcf5c"/><g fill="#ffb3d1"><circle cx="44" cy="58" r="3"/><circle cx="50" cy="58" r="3"/><circle cx="47" cy="53" r="3"/><circle cx="47" cy="63" r="3"/></g><circle cx="47" cy="58" r="2.2" fill="#fff"/><path d="M0 42h64" stroke="#fff" stroke-width="3" stroke-dasharray="3 6"/>',
    '<rect width="64" height="84" fill="#ffd45c"/><path d="M0 24Q16 14 32 24T64 24V34Q48 44 32 34T0 34Z" fill="#fff0a8"/><path d="M0 56h64" stroke="#ff9f1c" stroke-width="5" stroke-dasharray="5 5"/><g fill="#fff8d6"><path d="M22 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M46 58l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/></g>',
    '<rect width="64" height="84" fill="#cfe8ff"/><path d="M0 30Q16 20 32 30T64 30V38Q48 48 32 38T0 38Z" fill="#eaf6ff"/><circle cx="32" cy="55" r="15" fill="#ffffff"/><ellipse cx="25" cy="34" rx="4.2" ry="12" transform="rotate(-10 25 34)" fill="#ffffff"/><ellipse cx="39" cy="34" rx="4.2" ry="12" transform="rotate(10 39 34)" fill="#ffffff"/><ellipse cx="25" cy="35" rx="1.9" ry="7.5" transform="rotate(-10 25 35)" fill="#ffb3d1"/><ellipse cx="39" cy="35" rx="1.9" ry="7.5" transform="rotate(10 39 35)" fill="#ffb3d1"/><circle cx="27" cy="53" r="1.9" fill="#3a2a45"/><circle cx="37" cy="53" r="1.9" fill="#3a2a45"/><path d="M29.5 58.5 32 61l2.5-2.5Z" fill="#ff8fb8"/><circle cx="46" cy="70" r="3" fill="#fff"/><circle cx="18" cy="72" r="2.4" fill="#ffb3d1"/>',
    '<rect width="64" height="84" fill="#6b3a1e"/><path d="M0 18Q16 28 32 18T64 18V26Q48 36 32 26T0 26Z" fill="#3f2010"/><path d="M0 42Q16 32 32 42T64 42V50Q48 60 32 50T0 50Z" fill="#8a4d26"/><path d="M0 66Q16 56 32 66T64 66V74Q48 84 32 74T0 74Z" fill="#3f2010"/><g><rect x="12" y="34" width="7" height="3" rx="1.5" fill="#ffd166" transform="rotate(24 12 34)"/><rect x="42" y="30" width="7" height="3" rx="1.5" fill="#7de2ff" transform="rotate(-18 42 30)"/><rect x="24" y="58" width="7" height="3" rx="1.5" fill="#ff9fc2" transform="rotate(-28 24 58)"/><rect x="46" y="60" width="7" height="3" rx="1.5" fill="#a8f08a" transform="rotate(20 46 60)"/><circle cx="18" cy="16" r="2" fill="#fff"/><circle cx="46" cy="12" r="1.6" fill="#fff"/></g>',
    '<rect width="64" height="84" fill="#ff8a8a"/><rect y="10" width="64" height="9" fill="#ffb347"/><rect y="19" width="64" height="9" fill="#ffe066"/><rect y="28" width="64" height="9" fill="#a8f08a"/><rect y="37" width="64" height="9" fill="#7de2ff"/><rect y="46" width="64" height="9" fill="#8f9bff"/><rect y="55" width="64" height="9" fill="#c79bff"/><rect y="64" width="64" height="10" fill="#ff9fc2"/><g fill="#fff"><path d="M16 22l1.8 4.2L22 28l-4.2 1.8L16 34l-1.8-4.2L10 28l4.2-1.8z"/><path d="M46 46l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6z"/><circle cx="44" cy="70" r="2.4"/><circle cx="20" cy="48" r="2"/></g>'
  ];

  const BUNNY_SVG = '<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false"><ellipse cx="34" cy="42" rx="20" ry="12" fill="#f3f0ff"/><circle cx="49" cy="30" r="11" fill="#f7f5ff"/><ellipse cx="45" cy="13" rx="4.5" ry="13" transform="rotate(-12 45 13)" fill="#f7f5ff"/><ellipse cx="54" cy="14" rx="4.5" ry="13" transform="rotate(10 54 14)" fill="#f7f5ff"/><ellipse cx="45" cy="14" rx="2" ry="8" transform="rotate(-12 45 14)" fill="#ffb3d1"/><ellipse cx="54" cy="15" rx="2" ry="8" transform="rotate(10 54 15)" fill="#ffb3d1"/><circle cx="52" cy="28" r="1.6" fill="#33243a"/><path d="M58 32l4 2-4 2Z" fill="#ff8fb8"/><circle cx="16" cy="38" r="6" fill="#ffffff"/><ellipse cx="28" cy="53" rx="7" ry="3" fill="#e4def5"/><ellipse cx="44" cy="53" rx="7" ry="3" fill="#e4def5"/></svg>';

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
  let ground = null;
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
    if (ground && ground.parentNode) ground.remove();
    ground = null;
    document.querySelectorAll(".seasonal-easter-widget, .seasonal-easter-confetti, .seasonal-easter-bunnies, .seasonal-april-chip, .seasonal-april-dialog, .seasonal-april-confetti, .seasonal-april-login-dialog, .seasonal-april-element-dialog, .seasonal-april-hub")
      .forEach(node => {
        if (node.tagName === "DIALOG" && node.open) node.close();
        node.remove();
      });
    root.style.removeProperty("--seasonal-scene");
    root.removeAttribute("data-seasonal-theme");
    appliedTheme = null;
    appliedReduceMotion = null;
  }

  function buildTheme(theme, reduceMotion) {
    root.dataset.seasonalTheme = theme;
    const scene = buildScene(theme);
    if (scene) root.style.setProperty("--seasonal-scene", 'url("data:image/svg+xml,' + encodeURIComponent(scene) + '")');
    else root.style.removeProperty("--seasonal-scene");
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
    appendPiles("seasonal-pile-snow", snowPileSvg("L"), snowPileSvg("R"));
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
    const halloweenLeaves = ["#e2583e", "#f07a2a", "#d9a441", "#b23a2a", "#f2a13a", "#c9442e", "#9a3d5a"];
    const halloweenBackLeaves = ["#5a2118", "#6b2a1a", "#4a1a16", "#7a2c18"];
    appendPiles("seasonal-pile-leaves", leafPileSvg(31, halloweenLeaves, halloweenBackLeaves), leafPileSvg(47, halloweenLeaves, halloweenBackLeaves));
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
    ensureGround().append(pumpkinLeft, pumpkinRight);
  }

  // ---------- Thanksgiving / fall ----------

  function buildThanksgiving() {
    const colors = ["#e2583e", "#f28c3a", "#f2c14e", "#d94a2b", "#ffb347", "#c9442e"];
    appendPiles("seasonal-pile-leaves", leafPileSvg(23, colors, ["#7a2c16", "#8f3a18", "#6a2a12", "#963f1a"]), leafPileSvg(29, colors, ["#7a2c16", "#8f3a18", "#6a2a12", "#963f1a"]));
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
    ensureGround().append(turkeyLeft, turkeyRight);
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
    const rowNames = [];
    const revealedSecrets = new Set();
    const SECRET_EGGS = [5, 6, 7];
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

    function baseFoundCount() {
      let count = 0;
      for (let i = 0; i < 4; i++) if (found.has(i)) count += 1;
      return count;
    }

    function updateCounter() {
      if (countEl) countEl.textContent = String(found.size);
      if (found.size === EGG_COUNT) {
        if (completeEl) completeEl.hidden = false;
        if (widget) widget.classList.add("is-complete");
      }
    }

    function revealSecret(id) {
      if (!SECRET_EGGS.includes(id)) return false;
      if (found.has(id) || revealedSecrets.has(id)) return false;
      const button = buttons.get(id);
      if (!button) return false;
      revealedSecrets.add(id);
      button.classList.add("is-revealed");
      button.classList.remove("is-attention");
      void button.offsetWidth;
      button.classList.add("is-attention");
      const timer = window.setTimeout(() => button.classList.remove("is-attention"), 1800);
      addCleanup(() => window.clearTimeout(timer));
      launchEggConfetti();
      return true;
    }

    function revealNextSecret() {
      const next = SECRET_EGGS.find(id => !found.has(id) && !revealedSecrets.has(id));
      if (next === undefined) return false;
      return revealSecret(next);
    }

    function launchBunnyParade(count) {
      if (motionQuery.matches) return;
      const wrap = document.createElement("div");
      wrap.className = "seasonal-easter-bunnies";
      wrap.setAttribute("aria-hidden", "true");
      for (let i = 0; i < count; i++) {
        const bunny = document.createElement("span");
        bunny.className = "seasonal-easter-bunny";
        bunny.style.setProperty("--delay", (i * 0.5).toFixed(2) + "s");
        bunny.style.setProperty("--lane", rand(60, 86).toFixed(0) + "vh");
        bunny.innerHTML = BUNNY_SVG;
        wrap.appendChild(bunny);
      }
      document.body.appendChild(wrap);
      const timer = window.setTimeout(() => wrap.remove(), 5800);
      addCleanup(() => { window.clearTimeout(timer); wrap.remove(); });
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
          if (SECRET_EGGS.includes(id)) {
            revealedSecrets.add(id);
            button.classList.add("is-revealed");
          }
          markEggFoundVisual(button);
          button.classList.remove("is-popping");
          void button.offsetWidth;
          button.classList.add("is-popping");
        }
        const row = rows[id];
        if (row) {
          row.classList.add("is-found");
          if (SECRET_EGGS.includes(id) && rowNames[id]) {
            rowNames[id].replaceWith(i18nEl("strong", "seasonal.easter.eggName" + id, "seasonal-easter-fact-name"));
            rowNames[id] = row.querySelector(".seasonal-easter-fact-name");
          }
          const text = row.querySelector(".seasonal-easter-fact-text");
          const replacement = i18nEl("span", "seasonal.easter.fact" + (id + 1), "seasonal-easter-fact-text");
          if (text) text.replaceWith(replacement);
        }
        updateCounter();
        if (found.size === EGG_COUNT) {
          launchEggConfetti();
          launchBunnyParade(5);
        } else if (baseFoundCount() === 4 && !found.has(4)) {
          revealGolden();
        }
      }
      if (id === 4) {
        const golden = buttons.get(4);
        if (golden) golden.classList.add("is-revealed");
      }
      if (SECRET_EGGS.includes(id)) {
        revealedSecrets.add(id);
        const secret = buttons.get(id);
        if (secret) secret.classList.add("is-revealed");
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
        const revealed = found.has(4) || baseFoundCount() === 4;
        if (revealed) button.classList.add("is-revealed");
      }
      if (SECRET_EGGS.includes(id) && (found.has(id) || revealedSecrets.has(id))) {
        button.classList.add("is-revealed");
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
    // Secret eggs (eggs 5, 6, 7): bunny, chocolate, and rainbow
    layer.appendChild(createEgg(5, false));
    layer.appendChild(createEgg(6, false));
    layer.appendChild(createEgg(7, false));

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
    let toggleTaps = 0;
    let toggleTapTimer = 0;
    toggle.addEventListener("click", () => {
      toggleTaps += 1;
      window.clearTimeout(toggleTapTimer);
      toggleTapTimer = window.setTimeout(() => { toggleTaps = 0; }, 1900);
      if (toggleTaps >= 5) {
        toggleTaps = 0;
        window.clearTimeout(toggleTapTimer);
        if (revealNextSecret()) setPanel(false, false);
      }
    });
    addCleanup(() => window.clearTimeout(toggleTapTimer));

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
      const name = i18nEl("strong", i >= 5 && found.has(i) ? "seasonal.easter.eggName" + i : "seasonal.easter.eggName", "seasonal-easter-fact-name");
      if (i < 5 || !found.has(i)) name.appendChild(document.createTextNode(" " + (i + 1)));
      const body = i18nEl("span", found.has(i) ? "seasonal.easter.fact" + (i + 1) : "seasonal.easter.locked", "seasonal-easter-fact-text");
      li.append(name, body);
      rows.push(li);
      rowNames.push(name);
      listEl.appendChild(li);
    }
    panelEl.appendChild(listEl);

    completeEl = i18nEl("p", "seasonal.easter.complete", "seasonal-easter-complete");
    completeEl.hidden = found.size !== EGG_COUNT;
    panelEl.appendChild(completeEl);

    panelEl.appendChild(i18nEl("h3", "seasonal.easter.hintsTitle"));
    const hints = document.createElement("ul");
    hints.className = "seasonal-easter-hints";
    ["seasonal.easter.hint1", "seasonal.easter.hint2", "seasonal.easter.hint3", "seasonal.easter.hint4", "seasonal.easter.hint5"].forEach(key => {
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

    const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let typed = "";
    let typedTimer = 0;
    let konamiIndex = 0;
    const keyHandler = event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']")) return;
      if (typeof event.key !== "string") return;
      const konamiKey = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (konamiKey === KONAMI[konamiIndex]) {
        konamiIndex += 1;
        if (konamiIndex >= KONAMI.length) {
          konamiIndex = 0;
          revealSecret(7);
        }
      } else {
        konamiIndex = konamiKey === KONAMI[0] ? 1 : 0;
      }
      if (event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-10);
      window.clearTimeout(typedTimer);
      typedTimer = window.setTimeout(() => { typed = ""; }, 1600);
      let matched = true;
      if (typed.endsWith("chocolate") || typed.endsWith("choco")) revealSecret(6);
      else if (typed.endsWith("rainbow")) revealSecret(7);
      else if (typed.endsWith("bunny")) revealSecret(5);
      else if (typed.endsWith("hop")) launchBunnyParade(3);
      else if (typed.endsWith("candy")) launchEggConfetti();
      else if (typed.endsWith("egg")) revealGolden();
      else matched = false;
      if (matched) typed = "";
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
    if (baseFoundCount() === 4 && !found.has(4)) revealGolden();
  }

  // ---------- April Fools fake paywall ----------

  function launchAprilConfetti() {
    if (motionQuery.matches) return;
    const wrap = document.createElement("div");
    wrap.className = "seasonal-april-confetti";
    wrap.setAttribute("aria-hidden", "true");
    const colors = ["#ffd166", "#ff7a90", "#7de2ff", "#b392ff", "#a8f08a", "#ffb347", "#ff9be0"];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement("i");
      piece.style.setProperty("--x", rand(28, 72).toFixed(2) + "vw");
      piece.style.setProperty("--y", rand(28, 55).toFixed(2) + "vh");
      piece.style.setProperty("--dx", rand(-160, 160).toFixed(0) + "px");
      piece.style.setProperty("--dy", rand(-180, 160).toFixed(0) + "px");
      piece.style.setProperty("--rot", rand(-420, 420).toFixed(0) + "deg");
      piece.style.setProperty("--color", colors[i % colors.length]);
      piece.style.setProperty("--delay", rand(0, 0.12).toFixed(2) + "s");
      wrap.appendChild(piece);
    }
    document.body.appendChild(wrap);
    addCleanup(() => wrap.remove());
    window.setTimeout(() => wrap.remove(), 1900);
  }

  function buildAprilFools() {
    const today = localDateKey(new Date());
    let dismissed = false;
    let off = false;
    try {
      dismissed = sessionStorage.getItem(APRIL_DISMISS_KEY) === today;
      off = localStorage.getItem(APRIL_OFF_KEY) === today;
    } catch (error) {
      dismissed = false;
      off = false;
    }
    let active = !off;

    function readSession(key) {
      try { return sessionStorage.getItem(key); } catch (error) { return null; }
    }
    function writeSession(key, value) {
      try { sessionStorage.setItem(key, value); } catch (error) { /* ignore */ }
    }

    // ----- Corner hub: fake ads, fake sign in, and the April Fools switch -----
    const hub = document.createElement("div");
    hub.className = "seasonal-april-hub";
    hub.classList.toggle("is-off", off);

    const adBox = document.createElement("div");
    adBox.className = "seasonal-april-ad";
    const adHead = document.createElement("div");
    adHead.className = "seasonal-april-ad-head";
    adHead.appendChild(i18nEl("span", "seasonal.april.adLabel", "seasonal-april-ad-label"));
    const adHide = document.createElement("button");
    adHide.type = "button";
    adHide.className = "seasonal-april-ad-hide";
    adHide.appendChild(i18nEl("span", "seasonal.april.adHide"));
    adHead.appendChild(adHide);
    const adTitle = document.createElement("p");
    adTitle.className = "seasonal-april-ad-title";
    const adCta = document.createElement("button");
    adCta.type = "button";
    adCta.className = "seasonal-april-ad-cta";
    const adResult = document.createElement("p");
    adResult.className = "seasonal-april-ad-result";
    adResult.hidden = true;
    adBox.append(adHead, adTitle, adCta, adResult);

    const hubRow = document.createElement("div");
    hubRow.className = "seasonal-april-hub-row";
    const signInButton = document.createElement("button");
    signInButton.type = "button";
    signInButton.className = "seasonal-april-signin";
    signInButton.appendChild(i18nEl("span", "seasonal.april.signin"));
    const switchLabel = document.createElement("label");
    switchLabel.className = "seasonal-april-switch";
    const switchInput = document.createElement("input");
    switchInput.type = "checkbox";
    switchInput.className = "seasonal-april-switch-input";
    switchInput.setAttribute("role", "switch");
    switchInput.checked = !off;
    const switchTrack = document.createElement("span");
    switchTrack.className = "seasonal-april-switch-track";
    switchTrack.setAttribute("aria-hidden", "true");
    switchLabel.append(
      i18nEl("span", "seasonal.april.switchLabel", "seasonal-april-switch-label"),
      switchInput,
      switchTrack,
      i18nEl("span", "seasonal.april.switchOn", "seasonal-april-switch-on"),
      i18nEl("span", "seasonal.april.switchOff", "seasonal-april-switch-off")
    );
    hubRow.append(signInButton, switchLabel);
    hub.append(adBox, hubRow);
    document.body.appendChild(hub);
    const shade = document.createElement("div");
    shade.className = "seasonal-april-shade";
    shade.hidden = true;
    document.body.appendChild(shade);

    const aprilAds = [
      { title: "seasonal.april.ad1.title", cta: "seasonal.april.ad1.cta" },
      { title: "seasonal.april.ad2.title", cta: "seasonal.april.ad2.cta" },
      { title: "seasonal.april.ad3.title", cta: "seasonal.april.ad3.cta" }
    ];
    let adIndex = 0;
    let adTimer = 0;
    let adHiddenByUser = false;
    function showAd(index) {
      const ad = aprilAds[index % aprilAds.length];
      adTitle.replaceChildren(i18nEl("span", ad.title));
      adCta.replaceChildren(i18nEl("span", ad.cta));
      adCta.disabled = false;
      adResult.hidden = true;
      adResult.replaceChildren();
    }
    function stopAdTimer() {
      window.clearInterval(adTimer);
      adTimer = 0;
    }
    function startAdTimer() {
      stopAdTimer();
      adTimer = window.setInterval(() => {
        if (!active || document.hidden || adHiddenByUser) return;
        adIndex += 1;
        showAd(adIndex);
      }, 9000);
    }
    adCta.addEventListener("click", () => {
      adCta.disabled = true;
      adResult.hidden = false;
      adResult.replaceChildren(i18nEl("span", "seasonal.april.adResult"));
      launchAprilConfetti();
    });
    adHide.addEventListener("click", () => {
      adHiddenByUser = true;
      adBox.hidden = true;
      stopAdTimer();
    });
    showAd(0);

    // ----- Main fake paywall -----
    const dialog = document.createElement("dialog");
    dialog.className = "seasonal-april-dialog";
    dialog.setAttribute("aria-labelledby", "seasonalAprilTitle");
    dialog.setAttribute("aria-describedby", "seasonalAprilNote");

    const card = document.createElement("div");
    card.className = "seasonal-april-card";
    card.appendChild(i18nEl("p", "seasonal.april.ribbon", "seasonal-april-ribbon"));
    const title = i18nEl("h2", "seasonal.april.title", "seasonal-april-title");
    title.id = "seasonalAprilTitle";
    title.tabIndex = -1;
    card.appendChild(title);
    card.appendChild(i18nEl("p", "seasonal.april.was", "seasonal-april-was"));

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
    card.appendChild(i18nEl("p", "seasonal.april.scarcity", "seasonal-april-scarcity"));
    card.appendChild(i18nEl("p", "seasonal.april.trust", "seasonal-april-trust"));

    const perks = document.createElement("ul");
    perks.className = "seasonal-april-perks";
    ["seasonal.april.perk1", "seasonal.april.perk2", "seasonal.april.perk3", "seasonal.april.perk4", "seasonal.april.perk5", "seasonal.april.perk6", "seasonal.april.perk7"]
      .forEach(key => perks.appendChild(i18nEl("li", key)));
    card.appendChild(perks);
    card.appendChild(i18nEl("p", "seasonal.april.review", "seasonal-april-review"));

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
    free.appendChild(i18nEl("span", "seasonal.april.free"));
    actions.append(pay, free);
    card.appendChild(actions);

    const status = document.createElement("p");
    status.className = "seasonal-april-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    card.appendChild(status);

    const fine = document.createElement("details");
    fine.className = "seasonal-april-fine";
    fine.appendChild(i18nEl("summary", "seasonal.april.fineTitle"));
    ["seasonal.april.fine1", "seasonal.april.fine2", "seasonal.april.fine3"]
      .forEach(key => fine.appendChild(i18nEl("p", key)));
    card.appendChild(fine);

    dialog.appendChild(card);
    document.body.appendChild(dialog);

    function readUnlockedSet(key, accept) {
      try {
        const raw = JSON.parse(readSession(key) || "[]");
        return new Set(Array.isArray(raw) ? raw.filter(accept) : []);
      } catch (error) {
        return new Set();
      }
    }
    const unlockedElements = readUnlockedSet(APRIL_UNLOCK_KEY, number => Number.isInteger(number));
    const unlockedSections = readUnlockedSet(APRIL_UNLOCK_SECTIONS_KEY, id => typeof id === "string");
    const unlockedFeatures = readUnlockedSet(APRIL_UNLOCK_FEATURES_KEY, id => typeof id === "string");

    let chip = null;
    let payClicks = 0;
    let wiggleTimer = 0;
    let loginTimer = 0;
    let loginDialog = null;
    let loginCard = null;
    let loginTitle = null;
    let loginStatus = null;
    let loginAttempts = 0;
    let lockDialog = null;
    let lockCard = null;
    let lockRibbon = null;
    let lockTitle = null;
    let lockDesc = null;
    let lockPrice = null;
    let lockPerks = null;
    let lockAd = null;
    let lockNote = null;
    let lockPay = null;
    let lockFree = null;
    let lockStatus = null;
    let lockClicks = 0;
    let lockContext = null;
    let lastTrendMode = "none";
    let lastCategoryFilter = "all";
    const SECTION_EXEMPT = ["periodicTab", "settingsTab"];
    const LOCK_CONFIG = {
      element: {
        ribbon: "seasonal.april.el.ribbon",
        desc: "seasonal.april.el.desc",
        price: "seasonal.april.el.price",
        pay: "seasonal.april.el.pay",
        payLate: "seasonal.april.el.payLate",
        statuses: ["seasonal.april.el.status1", "seasonal.april.el.status2", "seasonal.april.el.status3"],
        note: "seasonal.april.el.note"
      },
      section: {
        ribbon: "seasonal.april.section.ribbon",
        desc: "seasonal.april.section.desc",
        price: "seasonal.april.section.price",
        pay: "seasonal.april.section.pay",
        payLate: "seasonal.april.section.payLate",
        statuses: ["seasonal.april.section.status1", "seasonal.april.section.status2", "seasonal.april.section.status3"],
        note: "seasonal.april.lock.note"
      },
      feature: {
        ribbon: "seasonal.april.feature.ribbon",
        desc: "seasonal.april.feature.desc",
        price: "seasonal.april.feature.price",
        pay: "seasonal.april.feature.pay",
        payLate: "seasonal.april.feature.payLate",
        statuses: ["seasonal.april.feature.status1", "seasonal.april.feature.status2", "seasonal.april.feature.status3"],
        note: "seasonal.april.lock.note"
      }
    };
    const paySteps = [
      { amount: "99,999,999.99", label: "seasonal.april.payLate", status: "seasonal.april.status1", final: false },
      { amount: "999,999,999.99", label: "seasonal.april.payCalc", status: "seasonal.april.status2", final: false },
      { amount: "9,999,999,999.99", label: "seasonal.april.paySodium", status: "seasonal.april.status4", final: false },
      { amount: "999,999,999,999.99", label: "seasonal.april.payMole", status: "seasonal.april.status5", final: false },
      { amount: "0.00", label: "seasonal.april.payKidding", status: "seasonal.april.status3", final: true }
    ];

    function syncAprilLayers() {
      const anyOpen = !!(dialog.open || (loginDialog && loginDialog.open) || (lockDialog && lockDialog.open));
      shade.hidden = !anyOpen;
      hub.classList.toggle("has-dialog", anyOpen);
    }
    shade.addEventListener("click", () => {
      if (lockDialog && lockDialog.open) closeLockDialog();
      else if (loginDialog && loginDialog.open) closeLogin();
      else if (dialog.open) { if (active) closeJoke(); else dialog.close(); }
    });
    function onAprilKeydown(event) {
      if (event.key !== "Escape") return;
      if (lockDialog && lockDialog.open) { event.preventDefault(); closeLockDialog(); }
      else if (loginDialog && loginDialog.open) { event.preventDefault(); closeLogin(); }
      else if (dialog.open) { event.preventDefault(); if (active) closeJoke(); else dialog.close(); }
    }
    document.addEventListener("keydown", onAprilKeydown);
    addCleanup(() => document.removeEventListener("keydown", onAprilKeydown));

    function saveDismissed() {
      writeSession(APRIL_DISMISS_KEY, today);
    }

    function markLoginSeen() {
      writeSession(APRIL_LOGIN_KEY, today);
    }

    function showChip() {
      if (!active) return;
      if (!chip) {
        chip = document.createElement("button");
        chip.type = "button";
        chip.className = "seasonal-april-chip";
        chip.appendChild(i18nEl("span", "seasonal.april.chip"));
        chip.addEventListener("click", () => {
          if (!active) return;
          chip.hidden = true;
          dialog.hidden = false;
          if (!dialog.open) dialog.show();
          syncAprilLayers();
          dialog.scrollTop = 0;
          title.focus({ preventScroll: true });
        });
        document.body.appendChild(chip);
      }
      chip.hidden = false;
    }

    function ensureLoginDialog() {
      if (loginDialog) return;
      loginDialog = document.createElement("dialog");
      loginDialog.className = "seasonal-april-login-dialog";
      loginDialog.setAttribute("aria-labelledby", "seasonalAprilLoginTitle");
      loginCard = document.createElement("div");
      loginCard.className = "seasonal-april-card seasonal-april-login-card";
      loginCard.appendChild(i18nEl("p", "seasonal.april.login.ribbon", "seasonal-april-ribbon"));
      loginTitle = i18nEl("h2", "seasonal.april.login.title", "seasonal-april-title");
      loginTitle.id = "seasonalAprilLoginTitle";
      loginTitle.tabIndex = -1;
      loginCard.appendChild(loginTitle);
      loginCard.appendChild(i18nEl("p", "seasonal.april.login.sub", "seasonal-april-sub"));

      const form = document.createElement("form");
      form.className = "seasonal-april-login-form";
      form.noValidate = true;
      const emailLabel = i18nEl("label", "seasonal.april.login.email", "seasonal-april-login-label");
      emailLabel.htmlFor = "seasonalAprilLoginEmail";
      const emailInput = document.createElement("input");
      emailInput.id = "seasonalAprilLoginEmail";
      emailInput.type = "text";
      emailInput.className = "seasonal-april-login-input";
      emailInput.autocomplete = "off";
      emailInput.placeholder = "you@periodic.table";
      const passwordLabel = i18nEl("label", "seasonal.april.login.password", "seasonal-april-login-label");
      passwordLabel.htmlFor = "seasonalAprilLoginPassword";
      const passwordInput = document.createElement("input");
      passwordInput.id = "seasonalAprilLoginPassword";
      passwordInput.type = "password";
      passwordInput.className = "seasonal-april-login-input";
      passwordInput.autocomplete = "off";
      passwordInput.placeholder = "••••••••";
      const rememberLabel = document.createElement("label");
      rememberLabel.className = "seasonal-april-login-remember";
      const rememberInput = document.createElement("input");
      rememberInput.type = "checkbox";
      rememberLabel.append(rememberInput, i18nEl("span", "seasonal.april.login.remember"));

      const loginActions = document.createElement("div");
      loginActions.className = "seasonal-april-actions";
      const loginSubmit = document.createElement("button");
      loginSubmit.type = "submit";
      loginSubmit.className = "seasonal-april-pay";
      loginSubmit.appendChild(i18nEl("span", "seasonal.april.login.submit"));
      const google = document.createElement("button");
      google.type = "button";
      google.className = "seasonal-april-google";
      google.appendChild(i18nEl("span", "seasonal.april.login.google"));
      loginActions.append(loginSubmit, google);
      form.append(emailLabel, emailInput, passwordLabel, passwordInput, rememberLabel, loginActions);
      loginCard.appendChild(form);
      loginStatus = document.createElement("p");
      loginStatus.className = "seasonal-april-status";
      loginStatus.setAttribute("role", "status");
      loginStatus.setAttribute("aria-live", "polite");
      loginCard.appendChild(loginStatus);
      loginCard.appendChild(i18nEl("p", "seasonal.april.login.note", "seasonal-april-note"));
      const freeLogin = document.createElement("button");
      freeLogin.type = "button";
      freeLogin.className = "seasonal-april-free seasonal-april-login-free";
      freeLogin.appendChild(i18nEl("span", "seasonal.april.login.free"));
      loginCard.appendChild(freeLogin);
      loginDialog.appendChild(loginCard);
      document.body.appendChild(loginDialog);

      const loginErrors = ["seasonal.april.login.error1", "seasonal.april.login.error2", "seasonal.april.login.error3"];
      form.addEventListener("submit", event => {
        event.preventDefault();
        loginAttempts += 1;
        const key = loginErrors[Math.min(loginAttempts, loginErrors.length) - 1];
        loginStatus.replaceChildren(i18nEl("span", key));
        loginCard.classList.remove("is-wiggling");
        void loginCard.offsetWidth;
        loginCard.classList.add("is-wiggling");
        window.setTimeout(() => { if (loginCard) loginCard.classList.remove("is-wiggling"); }, 420);
      });
      google.addEventListener("click", () => {
        loginStatus.replaceChildren(i18nEl("span", "seasonal.april.login.error2"));
      });
      freeLogin.addEventListener("click", closeLogin);
      loginDialog.addEventListener("cancel", event => { event.preventDefault(); closeLogin(); });
      loginDialog.addEventListener("click", event => { if (event.target === loginDialog) closeLogin(); });
    }

    function openLogin() {
      if (!active || off) return;
      if (document.querySelector(".seasonal-april-dialog[open], .seasonal-april-element-dialog[open]")) return;
      markLoginSeen();
      ensureLoginDialog();
      loginAttempts = 0;
      loginStatus.replaceChildren();
      loginCard.classList.remove("is-wiggling");
      loginDialog.hidden = false;
      if (!loginDialog.open) loginDialog.show();
      syncAprilLayers();
      loginDialog.scrollTop = 0;
      loginTitle.focus({ preventScroll: true });
    }

    function closeLogin() {
      markLoginSeen();
      if (loginDialog && loginDialog.open) loginDialog.close();
      syncAprilLayers();
    }

    function scheduleLoginPrompt() {
      if (!active) return;
      if (readSession(APRIL_LOGIN_KEY) === today) return;
      window.clearTimeout(loginTimer);
      loginTimer = window.setTimeout(() => {
        if (!active || document.querySelector("dialog[open]")) return;
        openLogin();
      }, 1600);
    }

    function ensureLockDialog() {
      if (lockDialog) return;
      lockDialog = document.createElement("dialog");
      lockDialog.className = "seasonal-april-element-dialog";
      lockDialog.setAttribute("aria-labelledby", "seasonalAprilElementTitle");
      lockCard = document.createElement("div");
      lockCard.className = "seasonal-april-card seasonal-april-element-card";
      lockRibbon = document.createElement("p");
      lockRibbon.className = "seasonal-april-ribbon";
      lockCard.appendChild(lockRibbon);
      lockTitle = document.createElement("h2");
      lockTitle.className = "seasonal-april-title seasonal-april-element-title";
      lockTitle.id = "seasonalAprilElementTitle";
      lockTitle.tabIndex = -1;
      lockCard.appendChild(lockTitle);
      lockDesc = document.createElement("p");
      lockDesc.className = "seasonal-april-sub";
      lockCard.appendChild(lockDesc);
      lockPrice = document.createElement("p");
      lockPrice.className = "seasonal-april-element-price";
      lockCard.appendChild(lockPrice);
      lockPerks = document.createElement("ul");
      lockPerks.className = "seasonal-april-perks seasonal-april-element-perks";
      lockCard.appendChild(lockPerks);
      lockAd = document.createElement("p");
      lockAd.className = "seasonal-april-element-ad";
      lockCard.appendChild(lockAd);
      lockNote = document.createElement("p");
      lockNote.className = "seasonal-april-note";
      lockCard.appendChild(lockNote);
      const lockActions = document.createElement("div");
      lockActions.className = "seasonal-april-actions";
      lockPay = document.createElement("button");
      lockPay.type = "button";
      lockPay.className = "seasonal-april-pay";
      lockFree = document.createElement("button");
      lockFree.type = "button";
      lockFree.className = "seasonal-april-free";
      lockActions.append(lockPay, lockFree);
      lockCard.appendChild(lockActions);
      lockStatus = document.createElement("p");
      lockStatus.className = "seasonal-april-status";
      lockStatus.setAttribute("role", "status");
      lockStatus.setAttribute("aria-live", "polite");
      lockCard.appendChild(lockStatus);
      lockDialog.appendChild(lockCard);
      document.body.appendChild(lockDialog);

      lockPay.addEventListener("click", () => {
        if (!lockContext) return;
        const cfg = LOCK_CONFIG[lockContext.type];
        lockClicks += 1;
        if (lockClicks === 1) {
          lockPay.replaceChildren(i18nEl("span", cfg.payLate));
          lockStatus.replaceChildren(i18nEl("span", cfg.statuses[0]));
        } else if (lockClicks === 2) {
          lockStatus.replaceChildren(i18nEl("span", cfg.statuses[1]));
        } else {
          lockStatus.replaceChildren(i18nEl("span", cfg.statuses[2]));
        }
        lockCard.classList.remove("is-wiggling");
        void lockCard.offsetWidth;
        lockCard.classList.add("is-wiggling");
        window.setTimeout(() => { if (lockCard) lockCard.classList.remove("is-wiggling"); }, 420);
      });
      lockFree.addEventListener("click", () => {
        const context = lockContext;
        if (!context) return;
        closeLockDialog();
        launchAprilConfetti();
        if (typeof context.onUnlock === "function") context.onUnlock();
      });
      lockDialog.addEventListener("cancel", event => { event.preventDefault(); closeLockDialog(); });
      lockDialog.addEventListener("click", event => { if (event.target === lockDialog) closeLockDialog(); });
    }

    function showLockedDialog(type, titleText, onUnlock) {
      if (!active) return;
      ensureLockDialog();
      const cfg = LOCK_CONFIG[type];
      lockContext = { type, onUnlock };
      lockClicks = 0;
      lockRibbon.replaceChildren(i18nEl("span", cfg.ribbon));
      lockTitle.textContent = titleText;
      lockDesc.replaceChildren(i18nEl("span", cfg.desc));
      lockPrice.replaceChildren(i18nEl("span", cfg.price));
      lockPerks.replaceChildren(i18nEl("li", "seasonal.april.el.perk1"), i18nEl("li", "seasonal.april.el.perk2"));
      lockAd.replaceChildren(i18nEl("span", "seasonal.april.el.ad"));
      lockNote.replaceChildren(i18nEl("span", cfg.note));
      lockPay.replaceChildren(i18nEl("span", cfg.pay));
      lockPay.classList.remove("is-kidding");
      lockFree.replaceChildren(i18nEl("span", "seasonal.april.el.free"));
      lockStatus.replaceChildren();
      lockCard.classList.remove("is-wiggling");
      lockDialog.hidden = false;
      if (!lockDialog.open) lockDialog.show();
      syncAprilLayers();
      lockDialog.scrollTop = 0;
      lockTitle.focus({ preventScroll: true });
    }

    function closeLockDialog() {
      if (lockDialog && lockDialog.open) lockDialog.close();
      lockContext = null;
      syncAprilLayers();
    }

    function saveUnlockedSet(key, set) {
      writeSession(key, JSON.stringify([...set]));
    }

    function cleanLabel(text) {
      return (text || "").replace(/\s+/g, " ").trim();
    }

    function showElementPaywall(number, titleText, action) {
      if (!active) return;
      showLockedDialog("element", titleText, () => {
        unlockedElements.add(number);
        saveUnlockedSet(APRIL_UNLOCK_KEY, unlockedElements);
        if (typeof action === "function") action();
      });
    }

    function sectionTitleForTab(tab) {
      const label = tab.querySelector(".page-tab-label");
      if (label) {
        const copy = label.cloneNode(true);
        copy.querySelectorAll(".update-badge").forEach(node => node.remove());
        const text = cleanLabel(copy.textContent);
        if (text) return text;
      }
      return cleanLabel(tab.getAttribute("aria-label") || tab.textContent);
    }

    function syncSectionLocks() {
      document.querySelectorAll(".page-tabs .page-tab").forEach(tab => {
        const locked = active && SECTION_EXEMPT.indexOf(tab.id) === -1 && !unlockedSections.has(tab.id);
        tab.classList.toggle("seasonal-april-locked", locked);
      });
    }

    function showSectionPaywall(tab, titleText, action) {
      if (!active || !tab) return;
      const id = tab.id;
      showLockedDialog("section", cleanLabel(titleText) || sectionTitleForTab(tab), () => {
        unlockedSections.add(id);
        saveUnlockedSet(APRIL_UNLOCK_SECTIONS_KEY, unlockedSections);
        syncSectionLocks();
        if (typeof action === "function") action();
      });
    }

    function showFeaturePaywall(info) {
      if (!active) return;
      showLockedDialog("feature", info.title, () => {
        unlockedFeatures.add(info.id);
        saveUnlockedSet(APRIL_UNLOCK_FEATURES_KEY, unlockedFeatures);
        if (typeof info.action === "function") info.action();
      });
    }

    function onPeriodicClick(event) {
      if (!active) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const tile = target.closest("#periodicGrid .element");
      const homeLink = tile ? null : target.closest("a.home-element[data-home-element]");
      if (!tile && !homeLink) return;
      const number = Number(tile ? tile.dataset.number : homeLink.dataset.homeElement);
      if (!Number.isInteger(number) || number < 10 || number > 118) return;
      if (unlockedElements.has(number)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const source = tile || homeLink;
      const symbol = cleanLabel(source.querySelector(tile ? ".element-symbol" : ".home-element-symbol")?.textContent) || ("#" + number);
      const name = cleanLabel(source.querySelector(tile ? ".element-name" : ".home-element-name")?.textContent);
      showElementPaywall(number, name ? symbol + " · " + name : symbol, () => {
        if (document.contains(source)) source.click();
      });
    }
    document.addEventListener("click", onPeriodicClick, true);
    addCleanup(() => document.removeEventListener("click", onPeriodicClick, true));

    function onSectionClick(event) {
      if (!active) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const tab = target.closest(".page-tabs .page-tab");
      if (tab) {
        if (SECTION_EXEMPT.indexOf(tab.id) !== -1 || unlockedSections.has(tab.id)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        showSectionPaywall(tab, sectionTitleForTab(tab), () => tab.click());
        return;
      }
      const homeLink = target.closest("a.home-feature[data-home-tab]");
      if (homeLink) {
        const tabEl = document.getElementById(homeLink.dataset.homeTab + "Tab");
        if (!tabEl || SECTION_EXEMPT.indexOf(tabEl.id) !== -1 || unlockedSections.has(tabEl.id)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const heading = cleanLabel(homeLink.querySelector("h2")?.textContent);
        showSectionPaywall(tabEl, heading || sectionTitleForTab(tabEl), () => {
          if (document.contains(homeLink)) homeLink.click();
        });
        return;
      }
      const pageButton = target.closest("[data-page-tab]");
      if (pageButton) {
        const tabEl = document.getElementById(pageButton.dataset.pageTab + "Tab");
        if (!tabEl || SECTION_EXEMPT.indexOf(tabEl.id) !== -1 || unlockedSections.has(tabEl.id)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        showSectionPaywall(tabEl, cleanLabel(pageButton.textContent) || sectionTitleForTab(tabEl), () => {
          if (document.contains(pageButton)) pageButton.click();
        });
      }
    }
    document.addEventListener("click", onSectionClick, true);
    addCleanup(() => document.removeEventListener("click", onSectionClick, true));

    function lockedFeatureInfo(target) {
      if (!(target instanceof Element)) return null;
      const density = target.closest("#periodicPage [data-tile-density]");
      if (density) {
        const mode = density.dataset.tileDensity;
        if (mode === "full" || mode === "custom") {
          return {
            id: "density-" + mode,
            title: cleanLabel(density.getAttribute("aria-label") || density.textContent),
            action: () => { if (document.contains(density)) density.click(); }
          };
        }
        return null;
      }
      const summary = target.closest("#periodicPage .tile-data-settings > summary");
      if (summary) {
        return {
          id: "choose-data",
          title: cleanLabel(summary.textContent),
          action: () => { if (document.contains(summary)) summary.click(); }
        };
      }
      const printButton = target.closest('#periodicPage [data-print-reference="periodic"]');
      if (printButton) {
        return {
          id: "print-table",
          title: cleanLabel(printButton.textContent),
          action: () => { if (document.contains(printButton)) printButton.click(); }
        };
      }
      const legendButton = target.closest("#legend button");
      if (legendButton) {
        return {
          id: "legend",
          title: cleanLabel(legendButton.textContent),
          action: () => { if (document.contains(legendButton)) legendButton.click(); }
        };
      }
      return null;
    }

    function onFeatureClick(event) {
      if (!active) return;
      const target = event.target instanceof Element ? event.target : null;
      const info = lockedFeatureInfo(target);
      if (!info || unlockedFeatures.has(info.id)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      showFeaturePaywall(info);
    }
    document.addEventListener("click", onFeatureClick, true);
    addCleanup(() => document.removeEventListener("click", onFeatureClick, true));

    function anyAprilDialogOpen() {
      return !!((dialog && dialog.open) || (loginDialog && loginDialog.open) || (lockDialog && lockDialog.open));
    }

    function onSearchFocus(event) {
      if (!active) return;
      const target = event.target;
      if (!(target instanceof Element) || target.id !== "search") return;
      if (unlockedFeatures.has("search")) return;
      target.blur();
      if (anyAprilDialogOpen()) return;
      showFeaturePaywall({
        id: "search",
        title: cleanLabel(target.getAttribute("aria-label") || target.placeholder || "Search"),
        action: () => {
          const input = document.getElementById("search");
          if (input) input.focus();
        }
      });
    }
    document.addEventListener("focusin", onSearchFocus, true);
    addCleanup(() => document.removeEventListener("focusin", onSearchFocus, true));

    function onLockedSelectChange(event) {
      const target = event.target;
      if (!(target instanceof Element) || target.tagName !== "SELECT") return;
      if (target.id === "periodicTrendMode") {
        if (!active || unlockedFeatures.has("trend")) { lastTrendMode = target.value; return; }
        event.stopImmediatePropagation();
        target.value = lastTrendMode;
        const label = document.querySelector('label[for="periodicTrendMode"]');
        showFeaturePaywall({
          id: "trend",
          title: cleanLabel((label && label.textContent) || target.getAttribute("aria-label") || "Trend heatmap"),
          action: () => target.focus()
        });
        return;
      }
      if (target.id === "categoryFilter") {
        if (!active || unlockedFeatures.has("category-filter")) { lastCategoryFilter = target.value; return; }
        event.stopImmediatePropagation();
        target.value = lastCategoryFilter;
        showFeaturePaywall({
          id: "category-filter",
          title: cleanLabel(target.getAttribute("aria-label") || "Filter by element category"),
          action: () => target.focus()
        });
      }
    }
    const trendSelect = document.getElementById("periodicTrendMode");
    if (trendSelect) lastTrendMode = trendSelect.value;
    const categorySelect = document.getElementById("categoryFilter");
    if (categorySelect) lastCategoryFilter = categorySelect.value;
    document.addEventListener("change", onLockedSelectChange, true);
    addCleanup(() => document.removeEventListener("change", onLockedSelectChange, true));

    function closeJoke() {
      saveDismissed();
      if (dialog.open) dialog.close();
      dialog.hidden = true;
      syncAprilLayers();
      launchAprilConfetti();
      showChip();
      scheduleLoginPrompt();
    }

    free.addEventListener("click", () => { if (active) closeJoke(); });
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      if (active) closeJoke(); else dialog.close();
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog && active) closeJoke();
    });
    pay.addEventListener("click", () => {
      if (!active) return;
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

    function applyAprilEnabled(enabled) {
      active = enabled;
      off = !enabled;
      switchInput.checked = enabled;
      hub.classList.toggle("is-off", !enabled);
      try {
        if (enabled) localStorage.removeItem(APRIL_OFF_KEY);
        else localStorage.setItem(APRIL_OFF_KEY, today);
      } catch (error) { /* ignore */ }
      if (!enabled) {
        window.clearTimeout(loginTimer);
        window.clearTimeout(wiggleTimer);
        stopAdTimer();
        [dialog, loginDialog, lockDialog].forEach(node => {
          if (!node) return;
          if (node.open) node.close();
          node.hidden = true;
        });
        lockContext = null;
        lockClicks = 0;
        if (chip) chip.hidden = true;
        document.querySelectorAll(".seasonal-april-confetti").forEach(node => node.remove());
        syncAprilLayers();
      } else {
        if (!adHiddenByUser) {
          adBox.hidden = false;
          showAd(adIndex);
          startAdTimer();
        }
        if (dismissed) {
          showChip();
        } else if (!document.querySelector("dialog[open]")) {
          dialog.hidden = false;
          dialog.show();
          syncAprilLayers();
          dialog.scrollTop = 0;
          title.focus({ preventScroll: true });
        }
      }
      syncSectionLocks();
    }
    switchInput.addEventListener("change", () => applyAprilEnabled(switchInput.checked));
    signInButton.addEventListener("click", openLogin);

    addCleanup(() => {
      window.clearTimeout(wiggleTimer);
      window.clearTimeout(loginTimer);
      stopAdTimer();
      if (dialog.open) dialog.close();
      dialog.remove();
      if (chip) chip.remove();
      if (loginDialog) { if (loginDialog.open) loginDialog.close(); loginDialog.remove(); }
      if (lockDialog) { if (lockDialog.open) lockDialog.close(); lockDialog.remove(); }
      document.querySelectorAll(".page-tab.seasonal-april-locked").forEach(tab => tab.classList.remove("seasonal-april-locked"));
      hub.remove();
      shade.remove();
    });

    syncSectionLocks();
    if (off) {
      dialog.hidden = true;
    } else {
      if (dismissed) {
        dialog.hidden = true;
        showChip();
      } else {
        dialog.show();
        syncAprilLayers();
        dialog.scrollTop = 0;
        title.focus({ preventScroll: true });
      }
      startAdTimer();
      scheduleLoginPrompt();
    }
    syncAprilLayers();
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
