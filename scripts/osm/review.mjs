// Read-only: classify extracted candidates against the live DB.
// Usage: node review.mjs <candidates.json> <STATE_ABBR>  -> writes <candidates>.reviewed.json
import fs from "fs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const [, , file, STATE] = process.argv;
const cands = JSON.parse(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
const existing = await prisma.shop.findMany({
  where: { state: STATE },
  select: { id: true, name: true, city: true, lat: true, lng: true, active: true, slug: true },
});
await prisma.$disconnect();

const norm = (s) => (s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "")
  .replace(/^the/, "").replace(/(thriftstore|thriftshop|store|shop|inc|llc)$/g, "");
function km(aLat, aLng, bLat, bLng) {
  if ([aLat, aLng, bLat, bLng].some((v) => v == null)) return Infinity;
  const R = 6371, d = Math.PI / 180;
  const x = Math.sin(((bLat - aLat) * d) / 2) ** 2 + Math.cos(aLat * d) * Math.cos(bLat * d) * Math.sin(((bLng - aLng) * d) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
// Chains (Goodwill, Savers...) share a name, so for them only distance counts.
const CHAIN = /goodwill|savers|salvation army|habitat|restore|saint vincent|st\.? vincent/i;
const SUSPECT = /\bladders?\b/i;

const seen = [];
const rows = cands.map((c) => {
  let status = "NEW", note = "";
  const n = norm(c.name);
  const dbMatch = existing.find((e) => {
    const d = km(c.lat, c.lng, e.lat, e.lng);
    if (d < 0.15) return true; // same spot
    if (CHAIN.test(c.name)) return false;
    return norm(e.name) === n && (d < 3 || (e.city || "").toLowerCase() === (c.city || "").toLowerCase());
  });
  const dupInFile = seen.find((s) => norm(s.name) === n && km(c.lat, c.lng, s.lat, s.lng) < 0.3);
  if (dbMatch) { status = "IN_DB"; note = `#${dbMatch.id} ${dbMatch.name} (${dbMatch.city})${dbMatch.active ? "" : " [inactive]"}`; }
  else if (dupInFile) { status = "DUP_IN_FILE"; note = `same as ${dupInFile.osm}`; }
  else if (SUSPECT.test(c.name)) { status = "SUSPECT"; note = "name doesn't look like a shop"; }
  else if (!c.city) { status = "NO_CITY"; note = "no coords to infer a town"; }
  else if (c.cityInferredKm != null && c.cityInferredKm > 6) { status = "CHECK_CITY"; note = `nearest town ${c.cityInferredKm} km away`; }
  seen.push(c);
  return { ...c, status, note };
});

fs.writeFileSync(file.replace(/\.json$/, ".reviewed.json"), JSON.stringify(rows, null, 2));
const count = {}; rows.forEach((r) => (count[r.status] = (count[r.status] || 0) + 1));
console.log(`existing ${STATE} shops in DB: ${existing.length}`);
console.log("summary:", count);
for (const st of ["NEW", "CHECK_CITY", "IN_DB", "DUP_IN_FILE", "SUSPECT", "NO_CITY"]) {
  const list = rows.filter((r) => r.status === st);
  if (!list.length) continue;
  console.log(`\n== ${st} (${list.length})`);
  for (const r of list) {
    const where = r.cityInferredKm == null ? r.city : `${r.city}~${r.cityInferredKm}km`;
    console.log(`  ${r.name.padEnd(42)} ${String(where).padEnd(22)} ${r.note}`);
  }
}
