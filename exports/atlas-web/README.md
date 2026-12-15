# Motion Atlas

Open [the local gallery](http://127.0.0.1:4325/) or start at [Slipstream](http://127.0.0.1:4325/?site=slipstream). There are 100 collections with ten variations in each. The 840 additions combine ten cover layouts, seven type treatments, photographic and palette changes, shader effects and interactive modules. Each site has a cover and a separately addressable story. Use the top-right menu to switch sites or return to the index. The browser Back button works across both pages.

## Personalize the musician sites

Open the [50 musician sites](http://127.0.0.1:4325/?shelf=Drummers) and choose [Edit musician profiles](http://127.0.0.1:4325/?studio=pulse). The five musicians are fictional placeholders. A saved profile updates its ten sites in this browser. Browser storage is specific to the origin, including the port. Use Export profiles to back up your work. The export contains any chosen cover image.

Replace src/lib/encore/artists.json with the exported file before building to make those profiles the defaults. The ten original gallery screenshots for each profile are fixed reference images. Open a site to see your own profile. A custom image overrides all ten covers for that musician. Leave it empty to keep the individual photographs. Choose Load original and then Save & open to reset a profile. Changes to one do not affect the other four.

Each musician site includes a snare, kick and hi-hat sequencer. Toggle any of the 24 steps, change the tempo or press Reset. WAV renders the current four-beat bar. The [offline sample pack](http://127.0.0.1:4325/drummer-samples.zip) contains all 50 original loops and a browser player. Extract it and open index.html. The packs, results and static gallery covers describe the supplied profiles.

## Run the archive

Use Node 24, pnpm and Vite Plus. Run these commands from this directory. The archive includes compiled application code and a single copy of the media.

```sh
pnpm install --frozen-lockfile
cp -R static/. edition/
EDITION=edition vp preview --config preview.ts --host 127.0.0.1 --port 4325 --strictPort --bypass-lock
```

The original running preview uses the build directory. To run a fresh build, use `vp build` instead of the copy step. The Download link in the original preview points to the release archive. Run `python3 package_atlas.py` after building if you want to regenerate that archive locally. Copy `build/atlas.zip` to `edition/` when serving edition.

## Edit and verify

- The five directories inside src/lib hold the art directions and site data. The shared project shell lives in src/routes. The catalog and site helpers resolve slugs, photos, films and URLs.
- lens.ts implements WebGL texture upload, cover fitting, artistic filters, pointer response and cleanup. motion.ts controls video playback, heading entrances and the Rive menu. The small Rive files are original binary animations from menu.py. Run that file with Python 3 to regenerate the icon set. The films are original four- and five-second graphic loops. Regenerate them with `node films.cjs` and `node encore-films.cjs` using Chromium and FFmpeg with VP9 support.
- Each direction shares a layout system, a film and a menu animation. Each site has independent copy, identity, cover photography and a story. The Rive control is the top-right menu. WebGL is the interactive photographic cover. The films are graphic studies, separate from the photographs.
- In reduced motion mode, the cover uses a static image, the menu changes instantly and films wait for playback. Where supported, the primary page change uses a one-second View Transition. CSS view timelines drive section motion. Browsers without native timelines retain readable content.
- See [browser results](http://127.0.0.1:4325/proof.html) and static/report.json for 3,000 Chromium walkthroughs (480 first edition and 2,520 second edition). Each checks a home and its story at one width. Captures use 0.6 device scale. These are measurements from desktop Chromium emulating viewport sizes. Physical devices, other browser engines and subjective design awards are outside the measurements.
- See static/sources.html and static/inventory.json for media sources and image hashes. Photography comes from [Unsplash](https://unsplash.com/license). The editorial brands are fictional. Some photographs show real manufacturer marks. Type and Rive license files are included.

Run the checks below with a preview active on port 4325. Use a separate terminal for the preview.

```sh
pnpm exec svelte-kit sync
vp check
pnpm exec tsc --noEmit
vp test run
vp build
pnpm exec playwright-core install chromium --only-shell
mkdir -p build/covers
node verify.cjs
node musicians.cjs
node study-checks.cjs
python3 artist_pack.py
python3 evidence.py
node smoke.cjs
```

The walkthrough writes individual records into audit/runs. The evidence builder fails on missing or unsuccessful runs, missing screenshots, duplicate photos or pending animation callbacks. Use `vp build` again to incorporate regenerated captures. The Svelte MCP results for the source components are in autofix.json.
