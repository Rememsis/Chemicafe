#!/usr/bin/env node
// Pre-builds spectrum JSON files for GitHub Pages (static hosting has no API server).
// Usage: node scripts/generate-spectra.js [--force] [--concurrency=4]
// ============================================================
// SPECTRA GENERATOR — DO NOT EDIT for normal content changes
// This script writes files in spectra/. Edit only if you are fixing
// spectrum data generation. Do not edit files in spectra/ by hand.
// ============================================================
const fs = require("node:fs");
const path = require("node:path");
const {getSpectrum} = require("../spectrum-service");

const symbols = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const charges = {
  H:[1,-1], Li:[1], Be:[2], B:[3], C:[-4,4], N:[-3,3,5], O:[-2,-1,2], F:[-1],
  Na:[1], Mg:[2], Al:[3], Si:[-4,4], P:[-3,3,5], S:[-2,2,4,6], Cl:[-1,1,3,5,7],
  K:[1], Ca:[2], Sc:[3], Ti:[2,3,4], V:[2,3,4,5], Cr:[2,3,6], Mn:[2,3,4,6,7],
  Fe:[2,3], Co:[2,3], Ni:[2,3], Cu:[1,2], Zn:[2], Ga:[3], Ge:[2,4], As:[-3,3,5],
  Se:[-2,4,6], Br:[-1,1,5], Rb:[1], Sr:[2], Y:[3], Zr:[4], Nb:[3,5], Mo:[2,3,4,5,6],
  Tc:[4,7], Ru:[3,4], Rh:[3], Pd:[2,4], Ag:[1], Cd:[2], In:[3], Sn:[2,4], Sb:[-3,3,5],
  Te:[-2,4,6], I:[-1,1,5,7], Cs:[1], Ba:[2], La:[3], Ce:[3,4], Pr:[3,4], Nd:[3],
  Sm:[2,3], Eu:[2,3], Gd:[3], Tb:[3,4], Dy:[3], Ho:[3], Er:[3], Tm:[2,3], Yb:[2,3],
  Lu:[3], Hf:[4], Ta:[5], W:[4,5,6], Re:[4,6,7], Os:[2,3,4,6,8], Ir:[3,4], Pt:[2,4],
  Au:[1,3], Hg:[1,2], Tl:[1,3], Pb:[2,4], Bi:[3,5], Po:[2,4], At:[-1,1], Rn:[2],
  Fr:[1], Ra:[2], Ac:[3], Th:[4], Pa:[4,5], U:[3,4,5,6], Np:[3,4,5,6,7], Pu:[3,4,5,6],
  Am:[2,3,4,5,6], Cm:[3,4], Bk:[3,4], Cf:[2,3,4], Es:[2,3], Fm:[2,3], Md:[2,3],
  No:[2,3], Lr:[3], Rf:[4], Db:[5], Sg:[6], Bh:[7], Hs:[8], Nh:[1,3], Fl:[2,4],
  Mc:[1,3], Lv:[2,4], Ts:[-1,1], Og:[]
};

function roman(n) {
  const map = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let text = "";
  for (const [value, numeral] of map) {
    while (n >= value) { text += numeral; n -= value; }
  }
  return text;
}

const outDir = path.join(__dirname, "..", "spectra");
fs.mkdirSync(outDir, {recursive: true});

const args = process.argv.slice(2);
const force = args.includes("--force");
const concurrencyArg = args.find(arg => arg.startsWith("--concurrency="));
const concurrency = Math.max(1, Number(concurrencyArg?.split("=")[1] || 2));

const work = [];
for (const symbol of symbols) {
  const list = [...new Set([0, ...(charges[symbol] || [])])].filter(charge => charge >= 0);
  for (const charge of list) {
    const fileName = `${symbol}-${charge + 1}.json`;
    work.push({symbol, charge, stage: charge + 1, species: `${symbol} ${roman(charge + 1)}`, fileName});
  }
}

function sourceComplete(spectrum) {
  return (spectrum.sources || []).every(source => source.available !== false && !(source.errors && source.errors.length));
}

function compactSpectrum(spectrum) {
  const kinds = [];
  const kindIndex = new Map();
  const lines = spectrum.lines.map(line => {
    const kind = (line.kinds || []).join(", ") || "reference";
    if (!kindIndex.has(kind)) {
      kindIndex.set(kind, kinds.length);
      kinds.push(kind);
    }
    return [Number(line.wavelength.toFixed(5)), kindIndex.get(kind)];
  });
  return {
    rangeNm: spectrum.rangeNm,
    sources: spectrum.sources,
    kinds,
    lines
  };
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function generate(item) {
  const filePath = path.join(outDir, item.fileName);
  if (!force && fs.existsSync(filePath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
      const partial = (existing.sources || []).some(source => source.available === false || source.errors?.length);
      if (!partial) return `skip ${item.fileName}`;
    } catch {}
  }
  const started = Date.now();
  let best = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const spectrum = await getSpectrum(item.species);
    const errors = (spectrum.sources || []).filter(source => source.available === false || source.errors?.length);
    if (!best || errors.length < best.errors) best = {spectrum, errors: errors.length};
    if (errors.length === 0) break;
    if (attempt < 3) await wait(4000);
  }
  const compact = compactSpectrum(best.spectrum);
  if (compact.lines.length === 0) {
    // Keep a valid empty file so the site does not report a network failure.
    compact.kinds = ["reference"];
  }
  fs.writeFileSync(filePath, JSON.stringify(compact));
  const errorNames = (best.spectrum.sources || [])
    .filter(source => source.available === false || source.errors?.length)
    .map(source => source.name.split(" ")[0]);
  return `${item.fileName} ${compact.lines.length} lines ${Date.now() - started}ms${errorNames.length ? ` (errors: ${errorNames.join(",")})` : ""}`;
}

let next = 0;
let done = 0;
const failures = [];
async function worker() {
  while (next < work.length) {
    const item = work[next++];
    try {
      console.log(await generate(item));
    } catch (error) {
      failures.push(`${item.species}: ${error.message}`);
      console.error(`FAIL ${item.species}: ${error.message}`);
    }
    done += 1;
    if (done % 25 === 0) console.log(`--- progress ${done}/${work.length} ---`);
  }
}

(async () => {
  console.log(`Generating ${work.length} spectrum files with concurrency ${concurrency}`);
  await Promise.all(Array.from({length: Math.min(concurrency, work.length)}, worker));
  console.log(`Done. ${done - failures.length} ok, ${failures.length} failed.`);
  if (failures.length) {
    console.log("Failures:");
    failures.forEach(line => console.log("  " + line));
    process.exitCode = 1;
  }
})();
