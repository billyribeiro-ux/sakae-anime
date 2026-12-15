# Arc · Motion Atlas 04

The default gallery holds 1,000 new sites across 100 collections. Every collection has ten variants. Filter by category, use the search field or open /arc.html for the complete image index and audit files. Frontiers 600 includes the preceding release. The combined 2,600 view also links to the original Motion Atlas at http://127.0.0.1:4325/, served independently.

## Preview

Use Node 24, pnpm and Vite+. From the extracted arc directory, run

```sh
pnpm install --frozen-lockfile
mkdir -p build
cp -R edition/. build/
cp -R static/. build/
vp preview --config preview.ts --host 127.0.0.1 --port 4326 --strictPort --bypass-lock
```

Open http://127.0.0.1:4326/. The archive contains the 1,000 Arc and 600 Frontiers sites. To re-serve the download links after extraction, place the two release archives in build/ as arc.zip and frontiers.zip. The original gallery and its download are separate.

## Creative systems

Site records live in src/lib/directions.json. The shared catalog assigns a URL, collection, treatment and palette to each site. Components in src/lib/expansion implement the new interactions. Geometry uses procedural meshes, a WebGL2 camera and textured materials. The film sequences are original edits of still photographs, with landscape and portrait renders and an optional synthesized score. Each collection shares one film. Data and profiles are illustrative. Reservations and store examples save locally without processing a payment. Image sources appear in /arc.html. Review attribution, brands and subject rights before publishing commercially.

## Build and check

```sh
pnpm exec svelte-kit sync
vp check
pnpm exec tsc --noEmit
vp test run
vp build
cp -R edition/. build/
```

Set SVELTE_MCP to the official local Svelte MCP executable and run python3 autofix.py for changed components. With the gallery running and PLAYWRIGHT_BROWSERS_PATH set to the matching Playwright engines, use a second terminal for verification. These commands replace the evidence for this release. The search probe needs both local galleries.

```sh
node arc_check.cjs
ENGINE=firefox JOBS=2 node arc_check.cjs
ENGINE=webkit JOBS=2 node arc_check.cjs
node audit/next/recheck.cjs
python3 probe_arc.py
python3 arc_report.py
python3 package_arc.py
```

The media probe uses FFprobe. Regeneration of the 12-second films uses FFmpeg via arc_films.py. The shipped media is ready to use. The walkthrough records the three cover sizes in the same browser page. The film and Rive menu are also checked on the first site in each Arc collection. Firefox and WebKit cover one representative site per area. The data does not establish physical-device performance or subjective design quality.
