# Folio · Motion editions

Open http://127.0.0.1:4324/ or use Start-Editions.command in the existing macOS workspace. This gallery is separate from the previous scene library. The old catalog supplies title exclusions during generation only.

## Playing and editing

The home page shows projects E40001 through E60000. The Collection menu switches to earlier releases or all 60,000. Open any cover to play. Select the project title to inspect the sequence, see its nearest visual neighbor and save it for offline use. To browse every scene at once, switch to filmstrip view. Visual range keeps works whose closest sequence scores at most 0.85. Distinct openings applies that limit to the opening frame. Saved IDs stay in the current browser.

Each work has a self-contained HTML player and JSON file under build/projects, sorted by the first two digits after E. Open the HTML directly. Hover or drag to steer, use the project-specific button to transform the scene, and scroll to seek. Resuming playback starts from that point. The title button opens the chapter list. Reduced motion starts the player paused.

Soft transitions are the default. Open the title and choose Original to restore the initial timing and scroll response. The preference is stored locally when possible. The standalone HTML contains its own player, so download a fresh copy to use the updated controls. Reduced motion skips overlaps entirely. The comparison at /transitions.html plays the same scene change in sync, with reduced motion paused until requested.

Every player embeds its own project data in the script element with ID work. The JSON alongside it is a separate editable copy. To change a standalone copy without a build, replace that element’s contents with your edited JSON. Keep duration equal to the sum of the scene lengths. For batch changes edit the generator and rerun the workflow in a development copy.

## Rebuilding in a clean source copy

Use pnpm and Vite+. The project includes the compiled gallery, standalone players and sources. Download ZIPs and browser logs are distributed separately. Local workspace previews already have the dependencies available.

```sh
pnpm install --frozen-lockfile
python3 catalog.py
sh bundle.sh
vp preview --config preview.ts --host 127.0.0.1 --port 4324 --strictPort --bypass-lock
```

To run the full regression suite, use the original workspace and keep a preview running. The local verification environment includes Chromium for Playwright, Python with NumPy, Pillow and ONNX Runtime, and cached quantized Xenova DINOv2 Small weights. Installations and model weights are external. A fresh run writes new projects and reports into this copy.

```sh
vp build --config player.ts
sh make.sh cinema illustration spatial interactive mechanics theatre geology print kitchen athletics charts puzzles textiles couture interiors concert rail ocean botany orbit metropolis kites aviary regatta
sh bundle.sh
python3 overview.py
python3 visual.py
cp audit/visual.json build/visual.json
python3 coverage.py
node games.cjs
node scores.cjs
node tour.cjs
node views.cjs
node compare-cuts.cjs
node continuity.cjs
node transition-check.cjs
node seek.cjs
node debris-check.cjs
python3 release.py projects
python3 release.py source
```

## Scope and evidence

Twenty-four Canvas drawing systems generate the work. The latest 20,000 projects span Rail, Ocean, Botany, Orbit, Metropolis, Kites, Aviary and Regatta with 2,500 projects per collection. Each new collection has two subject-specific soft transitions. The last chapter dissolves into the opening for continuous playback. The third release adds Kitchen, Athletics, Charts, Puzzles, Textiles, Couture, Interiors and Concert. Concert synthesizes its score after you select Sound. Puzzles lets you choose the odd tile using a tap, or W A S D and Enter when the canvas has focus. The projects are individually playable. They share drawing code, timelines and related visual motifs. They are creative assets and have no model training approval.

Each browser record lists per-scene measurements for desktop, phone and tablet. The numbers represent color spread, measured change between two times, change against the previous scene and, for desktop, transition spread. The artwork tests use the CSS drawing dimensions with reduced pixel density. The HTML checks load the served bytes into isolated browser frames. The end-to-end tour opens a sample of full players and a downloaded offline copy. Every combined or individual project archive contains the standalone player files. The source archive omits the downloadable ZIPs themselves to avoid recursion.

The 1,799,970,000 comparisons use six relative scene positions, mapped to the nearest scene. We embed one still per scene and average the corresponding cosine similarities. Visual range describes resemblance between these static samples. Visual style can recur within and between projects, and passing a technical test cannot establish artistic quality.


## Motion comparison

The audit in cuts.json measures the largest mean absolute RGB difference between consecutive frames over the last two seconds of each sampled first shot at 24 fps. We sampled ten projects per division across three aspect ratios at reduced raster resolution. For the latest release, all 240 sampled comparisons showed a smaller peak in Soft. Among the full 720 comparisons across all releases, 711 showed a smaller peak. The synthetic test isolates all 26 effects using solid frames at 60 fps. These are visual change measurements. They do not measure playback frame rate.

The seek test checks 128 projects at three times and three sizes, including backward scrubbing. The transition UI test opens the live comparison and checks both online and standalone players. The continuity test samples 50 projects in each division at one millisecond on either side of each edit and loop. The debris test samples each Passing Debris shot around its entry cue. It compares the original and corrected renderer using the same new playback timing.
