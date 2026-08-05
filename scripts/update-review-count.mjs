// Fetches the current Google review count for the business and updates the
// "5-Star Reviews" stat in index.html if it has changed.
// Requires env vars: GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID

import { readFileSync, writeFileSync } from "node:fs";

const apiKey = process.env.GOOGLE_PLACES_API_KEY;
const placeId = process.env.GOOGLE_PLACE_ID;

if (!apiKey || !placeId) {
  console.error("Missing GOOGLE_PLACES_API_KEY or GOOGLE_PLACE_ID env vars.");
  process.exit(1);
}

const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=user_ratings_total&key=${apiKey}`;

const res = await fetch(url);
const data = await res.json();

if (data.status !== "OK") {
  console.error(`Places API error: ${data.status} ${data.error_message ?? ""}`);
  process.exit(1);
}

const reviewCount = data.result?.user_ratings_total;
if (typeof reviewCount !== "number") {
  console.error("Places API response did not include user_ratings_total.");
  process.exit(1);
}

const indexPath = new URL("../index.html", import.meta.url);
const html = readFileSync(indexPath, "utf8");

const statPattern = /(<div class="stat"><strong>)([\d,]+)(<\/strong><span>5-Star Reviews<\/span><\/div>)/;
const match = html.match(statPattern);

if (!match) {
  console.error('Could not find the "5-Star Reviews" stat block in index.html.');
  process.exit(1);
}

const currentValue = Number(match[2].replace(/,/g, ""));

if (currentValue === reviewCount) {
  console.log(`Review count unchanged (${reviewCount}). Nothing to do.`);
  process.exit(0);
}

const updatedHtml = html.replace(statPattern, `$1${reviewCount.toLocaleString("en-US")}$3`);
writeFileSync(indexPath, updatedHtml);

console.log(`Updated review count: ${currentValue} -> ${reviewCount}`);
