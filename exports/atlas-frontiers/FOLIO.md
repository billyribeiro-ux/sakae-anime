# Folio · Motion Atlas 06

The [new 400](http://127.0.0.1:4329/) and [all 4,000 websites](http://127.0.0.1:4329/?view=All) share an index. Select a collection, then filter by category or search titles, themes and IDs. The ten smaller Frontiers categories each receive 40 new websites. The 400 entries are W01001 through W01400. The 12,000 Rushes projects are excluded from website counts.

## Use the collection

Choose any site, scroll gently in either direction, or use the slider and the three chapter buttons. The studio lets you adjust the piece, save settings in the current browser and download a PNG. Space toggles playback and the arrow keys change chapters outside form controls. Sound is opt-in. Reduced motion disables automatic playback. The photographic reference and film sections use the existing Arc media collection.

## Local preview

From the original exports/atlas-frontiers directory with Vite Plus installed, run this command if the preview is stopped.

```sh
EDITION=audit/folio/dist vp preview --config preview.ts --host 127.0.0.1 --port 4329 --strictPort --bypass-lock
```

The flag lets this separate output directory run alongside Rushes. In the unpacked archive, start from the folio directory instead.

```sh
EDITION=site vp preview --config preview.ts --host 127.0.0.1 --port 4329 --strictPort
```

Use the root URL. The archive contains the 400 new websites, their media, a source snapshot, verification files and the complete index with thumbnails. Links to the earlier 3,600 sites need their original local servers at ports 4325, 4326 and 4328. The ZIP is only available from the workspace preview.

## Rebuild from the workspace

The builder uses original catalogs and media already present in this workspace. It reuses the WebGL compositor, sound engine, Rive runtime and plant files. The new drawings are in static/folio/art.js. Folio is a frontend exhibition, separate from model training and the training data.

```sh
pnpm exec svelte-kit sync
vp check
pnpm exec tsc --noEmit
vp test run
vp build --config folio.config.ts
node folio_build.mjs
```

Start the Folio preview and the three original previews, then run the checks and package.

```sh
export PLAYWRIGHT_BROWSERS_PATH="$(cd ../atlas-web/audit/engines && pwd)"
node folio_render.cjs
node folio_visit.cjs
node audit/folio/index.cjs
python3 folio_release.py
```
