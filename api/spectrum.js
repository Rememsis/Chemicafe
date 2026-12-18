/* ============================================================
   SPECTRUM API — DO NOT EDIT for normal content changes
   Serverless endpoint that sends spectrum data to the site.
   Edit only if you are fixing the spectrum API.
   ============================================================ */
const {getSpectrum} = require("../spectrum-service");

const allowedSpecies = /^[A-Z][a-z]? (I{1,3}|IV|VI{0,3}|IX|X(?:I{1,3}|V)?|[1-9][0-9]*)$/;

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

  try {
    const spectrum = await getSpectrum(species);
    response.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    response.status(200).json(spectrum);
  } catch (error) {
    console.error("Unable to load atomic spectrum sources.", error);
    response.status(502).send("Atomic spectrum data sources are unavailable");
  }
};
