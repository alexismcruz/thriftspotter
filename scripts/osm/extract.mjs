// Extract secondhand shops from a Geofabrik .osm.pbf, two passes:
//  1) collect matching nodes + matching ways (and the node ids those ways need)
//  2) resolve way centers from their node coordinates
// Usage: node extract.mjs <file.osm.pbf> <STATE_ABBR> > candidates.json
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const parseOSM = require("osm-pbf-parser");
import { Writable } from "stream";

const [, , file, STATE] = process.argv;
const SHOP_TAGS = new Set(["second_hand", "charity", "thrift", "vintage", "consignment"]);

const CATEGORY = {
  vintage: ["Thrift Store", "Vintage Store"],
  consignment: ["Thrift Store", "Consignment Shop"],
  charity: ["Thrift Store", "Nonprofit Resale"],
  second_hand: ["Thrift Store"],
  thrift: ["Thrift Store"],
};

function stream(onItem) {
  return new Promise((resolve, reject) => {
    fs.createReadStream(file)
      .pipe(parseOSM())
      .pipe(new Writable({ objectMode: true, write(items, _enc, next) { for (const it of items) onItem(it); next(); } }))
      .on("finish", resolve)
      .on("error", reject);
  });
}

const shops = [];
const wayNeeds = new Map(); // wayId -> {tags, refs}
const neededNodes = new Set();
const places = []; // town/city/village centers, used to infer a missing addr:city

await stream((it) => {
  const t = it.tags || {};
  if (it.type === "node" && t.name && (t.place === "city" || t.place === "town" || t.place === "village")) {
    places.push({ name: t.name, lat: it.lat, lng: it.lon, kind: t.place });
  }
  if (!SHOP_TAGS.has(t.shop) || !t.name) return;
  if (it.type === "node") shops.push({ osm: `node/${it.id}`, tags: t, lat: it.lat, lng: it.lon });
  if (it.type === "way") { wayNeeds.set(it.id, { tags: t, refs: it.refs }); it.refs.forEach((r) => neededNodes.add(r)); }
});

const coords = new Map();
if (neededNodes.size) {
  await stream((it) => { if (it.type === "node" && neededNodes.has(it.id)) coords.set(it.id, [it.lat, it.lon]); });
}
for (const [id, w] of wayNeeds) {
  const pts = w.refs.map((r) => coords.get(r)).filter(Boolean);
  const lat = pts.length ? pts.reduce((a, p) => a + p[0], 0) / pts.length : null;
  const lng = pts.length ? pts.reduce((a, p) => a + p[1], 0) / pts.length : null;
  shops.push({ osm: `way/${id}`, tags: w.tags, lat, lng });
}

function km(aLat, aLng, bLat, bLng) {
  const R = 6371, d = Math.PI / 180;
  const x = Math.sin(((bLat - aLat) * d) / 2) ** 2 +
    Math.cos(aLat * d) * Math.cos(bLat * d) * Math.sin(((bLng - aLng) * d) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function nearestPlace(lat, lng) {
  let best = null;
  for (const p of places) {
    const dist = km(lat, lng, p.lat, p.lng);
    if (!best || dist < best.dist) best = { name: p.name, dist };
  }
  return best;
}

const out = shops.map(({ osm, tags: t, lat, lng }) => {
  const tagged = t["addr:city"] || null;
  const guess = !tagged && lat != null ? nearestPlace(lat, lng) : null;
  const city = tagged || (guess ? guess.name : null);
  const address = [t["addr:housenumber"], t["addr:street"], city, STATE, t["addr:postcode"]].filter(Boolean).join(", ");
  return {
    osm,
    shopTag: t.shop,
    name: t.name,
    city,
    cityInferredKm: guess ? Math.round(guess.dist * 10) / 10 : null, // null = city came from addr:city
    state: STATE,
    address: address || null,
    zip: t["addr:postcode"] || null,
    phone: t.phone || t["contact:phone"] || null,
    website: t.website || t["contact:website"] || null,
    lat, lng,
    categories: CATEGORY[t.shop],
  };
});
process.stdout.write(JSON.stringify(out, null, 2));
console.error(`${out.length} candidates (${out.filter((o) => o.city).length} with a city tag)`);
