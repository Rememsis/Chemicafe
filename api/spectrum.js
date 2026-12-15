const allowedSpecies = /^[A-Z][a-z]? (I{1,3}|IV|VI{0,3}|IX|X(?:I{1,3}|V)?|[1-9][0-9]*)$/;

// Elements Z = 100–118 (Fm through Og) have no optical line spectra in NIST ASD
const NO_NIST_OPTICAL_DATA = new Set([
  "Fm", "Md", "No", "Lr", "Rf", "Db", "Sg", "Bh", "Hs",
  "Mt", "Ds", "Rg", "Cn", "Nh", "Fl", "Mc", "Lv", "Ts", "Og"
]);

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    response.status(405).send("Method not allowed");
    return;
  }

  const species = request.query.species;
  if (typeof species !== "string" || !allowedSpecies.test(species)) {
    response.status(400).send("Invalid spectrum species");
    return;
  }

  const symbol = species.split(" ").at(0);
  if (NO_NIST_OPTICAL_DATA.has(symbol)) {
    response.status(404).send(`No optical spectrum data is recorded in NIST ASD for ${symbol}.`);
    return;
  }

  // The NIST Perl endpoint requires the ASD form parameters; omitting them
  // returns a server error instead of a spectrum page.
  const params = new URLSearchParams({
    spectra: species,
    output_type: "0",
    low_w: "380",
    upp_w: "700",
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

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const upstream = await fetch(`https://physics.nist.gov/cgi-bin/ASD/lines1.pl?${params}`, {
      headers: { "User-Agent": "Chemica/1.0 (NIST ASD spectrum viewer)" },
      redirect: "follow",
      signal: controller.signal
    });

    if (!upstream.ok) {
      response.status(502).send("NIST Atomic Spectra Database request failed");
      return;
    }

    const html = await upstream.text();

    // Catch NIST's HTML error / empty-line pages so the frontend gets a clear 404
    if (html.includes("Software error:")) {
      response.status(502).send("NIST Atomic Spectra Database request failed");
      return;
    }
    if (html.includes("Error Message:") || html.includes("No lines are available")) {
      response.status(404).send(`No visible lines (380–700 nm) found in NIST ASD for ${species}.`);
      return;
    }

    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    response.status(200).send(html);
  } catch (error) {
    response.status(502).send("NIST Atomic Spectra Database is unavailable");
  } finally {
    clearTimeout(timeout);
  }
};
