// Insert reviewed candidates. Only creates new rows; never updates existing shops.
// Usage: node insert.mjs <reviewed.json> [--include=name1|name2] [--exclude=name1|name2]
import fs from "fs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const [, , file, ...flags] = process.argv;
const arg = (k) => (flags.find((f) => f.startsWith(`--${k}=`)) || "").split("=")[1];
const include = new Set((arg("include") || "").split("|").filter(Boolean));
const exclude = new Set((arg("exclude") || "").split("|").filter(Boolean));

const rows = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const picked = rows.filter((r) =>
  !exclude.has(r.name) && (["NEW", "CHECK_CITY"].includes(r.status) || include.has(r.name)));

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
const taken = new Set((await prisma.shop.findMany({ select: { slug: true } })).map((s) => s.slug));
const unique = (base) => { let s = base, i = 2; while (taken.has(s)) s = `${base}-${i++}`; taken.add(s); return s; };

let added = 0;
for (const r of picked) {
  const slug = unique(slugify(`${r.name}-${r.city}-${r.state}`));
  await prisma.shop.create({
    data: {
      name: r.name, slug, city: r.city, state: r.state,
      address: r.address || `${r.city}, ${r.state}`,
      zip: r.zip, phone: r.phone, website: r.website,
      lat: r.lat, lng: r.lng, categories: r.categories, active: true,
    },
  });
  added++;
  console.log(`+ ${r.name} — ${r.city}, ${r.state} (${slug})`);
}
console.log(`\nAdded ${added} shops.`);
await prisma.$disconnect();
