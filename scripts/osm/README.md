# Adding shops from OpenStreetMap

Use this instead of `fetch-by-state.mjs` / `fetch-overpass.mjs`. Those query public
Overpass servers, and overpass-api.de permanently banned our IP for repeated bulk
scrapes (found 2026-12-14). Don't work around the ban; use Geofabrik's state files,
which are published for bulk use.

Run from the project root, one state at a time (files are roughly 70-130 MB or more):

    npm install --prefix scripts/osm
    curl -L -o scripts/data/nh.osm.pbf https://download.geofabrik.de/north-america/us/new-hampshire-latest.osm.pbf
    node scripts/osm/extract.mjs scripts/data/nh.osm.pbf NH > scripts/data/nh.json
    node --env-file=.env scripts/osm/review.mjs scripts/data/nh.json NH
    node --env-file=.env scripts/osm/insert.mjs scripts/data/nh.reviewed.json "--exclude=Bad Name|Other Bad Name"
    node --env-file=.env scripts/generate-descriptions.mjs

- `review` is read-only. Read its output before running `insert`.
- `insert` writes to whichever database DATABASE_URL points at, and new shops go live.
- `Town~3.1km` means the town was inferred from the nearest town center, so it can be
  wrong near town borders.
- `scripts/data/` is gitignored. Delete the .pbf when finished.

Done: NH (2026-12-14, 54 added). Skipped: ND.
