# Folio · Atlas of motion

Open http://127.0.0.1:4323/ for all six volumes. Use /?volume=7 for the 30,000 additions, /?range=1 for a spaced selection, and /evidence.html#A30001 to inspect an individual record.

## Playing locally

In the original workspace, double-click Start-Atlas.command on macOS. It starts missing local previews and leaves existing players alone. Keep the launcher terminal open. The launcher expects Vite+ and the three sibling folders listed below.

The source archive includes the compiled static gallery, all new scenes and the metadata for the earlier editions. Extract the archive, change into its folder, then use these commands in a clean copy with pnpm and Vite+ available.

```sh
pnpm install --frozen-lockfile
vp preview --config preview.ts --host 127.0.0.1 --port 4323 --strictPort --bypass-lock
```

Open http://127.0.0.1:4323/?volume=7 to use the new volumes independently. The first 30,000 cards, including their original images and players, rely on existing local volumes. They are separate from this package.

| Port | Folder | Edition |
| --- | --- | --- |
| 4320 | ../beyond-reality/site | I |
| 4321 | ../folio20/build | II |
| 4322 | ../volume3/build | III |
| 4323 | build | IV, V, VI and index |

## Scenes

Each new edition contains 10 disciplines with 50 collections of 20 scenes per discipline. Each definition in build/scores is an individual JSON file. Its group selects a Svelte renderer under src/lib. Files use the first two digits of the scene number as their folder. Look up the same ID under thumb, film or checks for its preview, filmstrip or browser record. The three smaller ZIPs contain just the definitions. Run the player to animate them.

The gallery shows all scenes by default. Search by ID, collection or technique. Stars are local to the browser. The Visual range filter uses a greedy selection across all volumes and checks that every selected pair has cosine similarity at most 0.85. It compares desktop previews using quantized DINOv2 Small. This is a similarity measure for stills. It does not score craft or interaction. Related variations remain in the main gallery. Splats are procedural, characters are stylized and data studies use simulated records. Sound requires user activation.

## Development and verification

For UI changes run the following in a development copy. The last command preserves the generated media under build.

```sh
pnpm exec svelte-kit sync
vp check src
pnpm exec tsc --noEmit
vp test run
sh bundle.sh
```

The optional Python and Chromium scripts reproduce the local project's audit. Extract Verification.zip alongside the source to inspect the existing results. Reproducing the entire audit requires the original workspace and its previous galleries and coverage inventory, Python with Pillow, NumPy and ONNX Runtime, the cached Xenova DINOv2 Small quantized ONNX model, the local Svelte MCP executable and Playwright Chromium with GPU support. The workspace has a pnpm virtual store with Sharp. No model weights, previous players or installed dependencies are bundled.

* baseline.py inventories the earlier releases. catalog.py writes the scene definitions and archives. Rerunning it overwrites those outputs.
* With all four previews running, REDO=1 node probe.cjs all regenerates captures. INTERACT=1 SAMPLE=1 REDO=1 node probe.cjs all tests one representative per collection. stability.cjs retests flagged resting samples. Use node wheel.cjs separately for real input timing.
* The full render audit uses three CSS sizes at one-third pixel density in Chromium. It compares two desktop states with different progress and time. Phone and tablet capture a single state each. Collection samples isolate scroll and action effects. Timing measurements use full desktop resolution. These results describe the tested frames and machine.
* Run python3 report.py audit for file and browser checks. Run python3 vision.py old 8 and python3 vision.py new 8 before python3 distance.py for similarity. Then python3 report.py publish updates the evidence page and CSV.
* navigate.cjs enumerates every link and thumbnail URL in the rendered gallery. compare.cjs tests the comparison tool. verify.cjs takes original, new or assets to check the HTTP responses against local files. The first HTTP pass overlapped media generation. The final receipt is audit/http-new.json.
* The archive is for browsing and creative development. It has no training or deployment approval.
