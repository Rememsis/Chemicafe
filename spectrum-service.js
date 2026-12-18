/* ============================================================
   SPECTRUM SERVICE — DO NOT EDIT for normal content changes
   Fetches and cleans atomic spectrum data from outside data sources.
   Edit only if you are fixing spectrum data or adding a data source.
   ============================================================ */
const atomicLineListRanges = [
  [0.05, 0.5],
  [0.5, 5],
  [5, 50],
  [50, 500],
  [500, 5000],
  [5000, 50000],
  [50000, 1000000]
];
const nistRanges = atomicLineListRanges;
const atomicLineListPublicationLimit = 4999;
const chiantiElements = new Set([
  "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P",
  "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn"
]);

const requestTimeout = 9000;
const nistRequestLimit = 128;
const atomicLineListRequestLimit = 64;

async function fetchText(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), requestTimeout);
  try {
    const response = await fetch(url, {...options, signal: controller.signal});
    if (!response.ok) {
      const error = new Error(`Upstream request failed with HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

function cellText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&minus;/gi, "-")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function numericValue(text) {
  const match = text.replace(/,/g, "").match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:[Ee][-+]?\d+)?/);
  return match ? Number(match[0]) : NaN;
}

function parseNistLines(html) {
  const lines = [];
  const tables = html.match(/<table\b[^>]*>[\s\S]*?<\/table>/gi) || [];
  for (const table of tables) {
    const rows = table.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || [];
    const headerIndex = rows.findIndex(row => /observed\s+wavelength/i.test(cellText(row)));
    if (headerIndex < 0) continue;

    const headers = (rows[headerIndex].match(/<t[dh]\b[^>]*>[\s\S]*?<\/t[dh]>/gi) || [])
      .map(cell => cellText(cell).toLowerCase());
    const observedIndex = headers.findIndex(header => header.includes("observed wavelength"));
    const ritzIndex = headers.findIndex(header => header.includes("ritz wavelength"));
    if (observedIndex < 0 && ritzIndex < 0) continue;

    for (const row of rows.slice(headerIndex + 1)) {
      const cells = (row.match(/<t[dh]\b[^>]*>[\s\S]*?<\/t[dh]>/gi) || []).map(cellText);
      const observed = observedIndex >= 0 ? numericValue(cells[observedIndex] || "") : NaN;
      const ritz = ritzIndex >= 0 ? numericValue(cells[ritzIndex] || "") : NaN;
      const wavelength = Number.isFinite(observed) ? observed : ritz;
      if (Number.isFinite(wavelength) && wavelength >= 0.05 && wavelength <= 1000000) {
        lines.push({wavelength, source: "NIST ASD", kind: Number.isFinite(observed) ? "observed" : "Ritz"});
      }
    }
  }
  return lines;
}

function parseAtomicLineList(html) {
  const pre = html.match(/<pre\b[^>]*>([\s\S]*?)<\/pre>/i);
  if (!pre) {
    if (/query results/i.test(html) && !/error/i.test(html)) return [];
    throw new Error("Atomic Line List returned an unrecognized response");
  }

  const lines = [];
  for (const row of pre[1].split(/\r?\n/)) {
    const match = row.match(/^\s*([0-9][0-9.,]*(?:[Ee][-+]?\d+)?)\s+/);
    if (!match) continue;
    const wavelength = numericValue(match[1]);
    if (Number.isFinite(wavelength) && wavelength >= 0.05 && wavelength <= 1000000) {
      lines.push({wavelength, source: "Atomic Line List", kind: "calculated"});
    }
  }
  return lines;
}

async function fetchNistRange(species, low, high) {
  const params = new URLSearchParams({
    spectra: species,
    output_type: "0",
    unit: "1",
    de: "0",
    plot_out: "0",
    I_scale_type: "1",
    format: "0",
    line_out: "0",
    en_unit: "0",
    output: "0",
    bibrefs: "1",
    page_size: "1000",
    show_obs_wl: "1",
    show_calc_wl: "1",
    unc_out: "1",
    order_out: "0",
    max_low_enrg: "",
    show_av: "2",
    max_upp_enrg: "",
    tsb_value: "0",
    min_str: "",
    A_out: "0",
    intens_out: "on",
    max_str: "",
    allowed_out: "1",
    forbid_out: "1",
    min_accur: "",
    min_intens: "",
    conf_out: "on",
    term_out: "on",
    enrg_out: "on",
    J_out: "on"
  });
  if (Number.isFinite(low)) params.set("low_w", String(low));
  if (Number.isFinite(high)) params.set("upp_w", String(high));
  const html = await fetchText(`https://physics.nist.gov/cgi-bin/ASD/lines1.pl?${params}`, {
    headers: {"User-Agent": "Chemica/1.0 (atomic spectrum viewer)"}
  });
  if (html.includes("Software error:")) {
    throw new Error("NIST ASD returned an error");
  }
  if (/No lines are available/i.test(html)) return [];
  if (html.includes("Error Message:")) throw new Error("NIST ASD returned an error");
  return parseNistLines(html);
}

async function fetchAtomicLineListRange(species, low, high) {
  const body = new URLSearchParams({
    wavl: `${low}-${high}`,
    wave: "nanometer",
    air: "Vacuum",
    elmion: species,
    type: "All",
    hydr: "Show",
    auto: "Show",
    form: "spec",
    mode: "Plain"
  });
  const html = await fetchText("https://linelist.pa.uky.edu/atomic/query.cgi", {
    method: "POST",
    headers: {"Content-Type": "application/x-www-form-urlencoded"},
    body
  });
  return parseAtomicLineList(html);
}

async function collectRangeLines(ranges, limit, requestRange, requestLimit) {
  let requests = 0;
  let limited = false;
  const errors = [];

  async function collect(low, high, depth = 0) {
    if (requests >= requestLimit) {
      limited = true;
      return [];
    }
    requests += 1;
    let lines;
    try {
      lines = await requestRange(low, high);
    } catch (error) {
      errors.push(`A wavelength band (${low}–${high} nm) could not be loaded.`);
      return [];
    }

    if (lines.length < limit) return lines;
    const midpoint = Math.sqrt(low * high);
    if (depth >= 12 || !Number.isFinite(midpoint) || midpoint <= low || midpoint >= high || requests + 2 > requestLimit) {
      limited = true;
      return lines;
    }
    const [lowerLines, upperLines] = await Promise.all([
      collect(low, midpoint, depth + 1),
      collect(midpoint, high, depth + 1)
    ]);
    return [...lowerLines, ...upperLines];
  }

  const rangeResults = await Promise.all(ranges.map(([low, high]) => collect(low, high)));
  const lines = rangeResults.flat();
  return {lines, limited, errors};
}

async function fetchNist(species) {
  const allLines = await fetchNistRange(species);
  if (allLines.length < 1000) return {lines: allLines, limited: false, errors: []};
  const splitResults = await collectRangeLines(
    nistRanges,
    1000,
    (low, high) => fetchNistRange(species, low, high),
    nistRequestLimit
  );
  return splitResults;
}

async function fetchAtomicLineList(species) {
  const result = await collectRangeLines(
    atomicLineListRanges,
    500,
    (low, high) => fetchAtomicLineListRange(species, low, high),
    atomicLineListRequestLimit
  );
  if (result.lines.length === 0 && result.errors.length === atomicLineListRanges.length) {
    throw new Error("Atomic Line List could not be loaded");
  }
  let lines = result.lines;
  if (lines.length > atomicLineListPublicationLimit) {
    const perRangeLimit = Math.floor(atomicLineListPublicationLimit / atomicLineListRanges.length);
    const selected = new Set();
    const rangeLines = atomicLineListRanges.map(([low, high], index) =>
      lines.filter(line => line.wavelength >= low && (index === atomicLineListRanges.length - 1 ? line.wavelength <= high : line.wavelength < high))
        .slice(0,perRangeLimit)
    );
    rangeLines.flat().forEach(line => selected.add(line));
    lines = [...selected];
    for (const line of result.lines) {
      if (lines.length >= atomicLineListPublicationLimit) break;
      if (!selected.has(line)) lines.push(line);
    }
  }
  return {
    ...result,
    lines,
    limited: result.limited || result.lines.length > atomicLineListPublicationLimit
  };
}

function parseChiantiLines(text) {
  const lines = [];
  for (const row of text.split(/\r?\n/)) {
    const match = row.match(/^\s*\d+\s+\d+\s+(-?\d+(?:\.\d+)?(?:[Ee][-+]?\d+)?)(?:\s|$)/);
    if (!match) continue;
    const rawWavelength = Number(match[1]);
    const wavelength = Math.abs(rawWavelength) / 10;
    if (Number.isFinite(wavelength) && wavelength >= 0.05 && wavelength <= 1000000) {
      lines.push({wavelength, source: "CHIANTI atomic database", kind: rawWavelength < 0 ? "theoretical" : "radiative transition"});
    }
  }
  return lines;
}

function ionStage(species) {
  const stage = species.split(/\s+/)[1];
  if (/^\d+$/.test(stage)) return Number(stage);
  const values = {I: 1, V: 5, X: 10};
  let total = 0;
  for (let index = 0; index < stage.length; index += 1) {
    const value = values[stage[index]];
    const next = values[stage[index + 1]] || 0;
    total += value < next ? -value : value;
  }
  return total;
}

async function fetchChianti(species) {
  const [symbol]=species.split(/\s+/);
  const stage=ionStage(species);
  if(!chiantiElements.has(symbol)||stage>30) {
    return {lines:[],limited:false,errors:[],notCovered:true};
  }
  const lower = symbol.toLowerCase();
  const ionFile = `${lower}_${stage}`;
  const url = `https://sohoftp.nascom.nasa.gov/solarsoft/packages/chianti/dbase/${lower}/${ionFile}/${ionFile}.wgfa`;
  try {
    const text=await fetchText(url);
    return {lines:parseChiantiLines(text),limited:false,errors:[]};
  } catch(error) {
    if(error.status===404)return {lines:[],limited:false,errors:[],notCovered:true};
    throw error;
  }
}

function mergeLines(sourceResults) {
  const merged = new Map();
  for (const result of sourceResults) {
    for (const line of result.lines) {
      const key = line.wavelength.toFixed(5);
      let existing = merged.get(key);
      if (!existing) {
        existing = {wavelength: line.wavelength, sources: [], kinds: []};
        merged.set(key, existing);
      }
      if (!existing.sources.includes(line.source)) existing.sources.push(line.source);
      if (!existing.kinds.includes(line.kind)) existing.kinds.push(line.kind);
    }
  }
  return [...merged.values()].sort((a, b) => a.wavelength - b.wavelength);
}

async function getSpectrum(species) {
  const results = await Promise.all([
    fetchNist(species).then(data => ({name: "NIST ASD", url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html", ...data}), error => ({name: "NIST ASD", url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html", lines: [], available: false, limited: false, errors: ["NIST ASD could not be loaded."]})),
    fetchAtomicLineList(species).then(data => ({name: "Atomic Line List (multi-source compilation)", url: "https://linelist.pa.uky.edu/atomic/", ...data}), error => ({name: "Atomic Line List (multi-source compilation)", url: "https://linelist.pa.uky.edu/atomic/", lines: [], available: false, limited: false, errors: ["Atomic Line List could not be loaded."]})),
    fetchChianti(species).then(data => ({name: "CHIANTI atomic database", url: "https://db.chiantidatabase.org/", ...data}), error => ({name: "CHIANTI atomic database", url: "https://db.chiantidatabase.org/", lines: [], available: false, limited: false, errors: ["CHIANTI data could not be loaded."]}))
  ]);
  if (results.every(source => source.available === false || source.notCovered)) {
    const error = new Error("No spectrum data sources are available");
    error.sources = results;
    throw error;
  }
  return {
    rangeNm: [0.05, 1000000],
    lines: mergeLines(results),
    sources: results.map(source => ({
      name: source.name,
      url: source.url,
      available: source.available !== false,
      notCovered: Boolean(source.notCovered),
      lineCount: source.lines.length,
      limited: source.limited,
      errors: source.errors
    }))
  };
}

module.exports = {getSpectrum, parseNistLines, parseAtomicLineList};
