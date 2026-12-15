# The moving archive · Volume III

Open [the gallery](http://127.0.0.1:4322/) or use Start-Folio.command on this Mac. Scroll to move the scene, use the time slider to seek, and click the title for controls, the scene file and the render record. Search by ID, technique, collection or title. Stars are stored in this browser. Sound requires a click. WebXR requires compatible hardware.

The 10,000 JSON files V20001 through V30000 are individual scene configurations for shared Svelte components. Each collection has 50 variations. The gallery preserves the whole collection, including close visual relatives. The [optional selection](http://127.0.0.1:4322/?edit=1) includes 2,543 works covering all 200 collections. The highest pairwise desktop preview cosine in that subset was 0.849984. In the full set, 9,585 previews have a neighbor above 0.85. This statistic only measures preview similarity within Volume III.

| Discipline | Files | Selected techniques |
| --- | ---: | --- |
| Cinematic 3D | 1,250 | Skeletal animation, linked joints, focus pulls |
| Shaders | 1,250 | Ray marching, domain warping, procedural lighting |
| Scroll stories | 1,250 | Multiplane cameras, atmospheric perspective |
| Simulation | 1,000 | Cloth, waves, particle compute, worker rendering |
| Paper theatre | 1,000 | Cutout animation, hinged wings, botanical and mechanical forms |
| Film lab | 1,000 | Temporal collage, block motion, edge tracing |
| Workspaces | 1,000 | Editable motion, spatial models and graphic studies |
| Spatial | 750 | 3D camera moves and optional WebXR |
| Sound | 750 | Opt-in Web Audio synthesis, sequencing and visualization |
| Gestures | 750 | GSAP Observer, gesture replay, bounce and wiggle |

## Reopen and rebuild

The current workspace already contains the finished build. To restart it from this directory, run the following.

```sh
export pnpm_config_verify_deps_before_run=false
vp preview --config preview.ts --host 127.0.0.1 --port 4322 --strictPort --bypass-lock
```

For a clean copy of Source.zip, unpack it to an empty directory with pnpm and Vite+ available, install with `pnpm install --frozen-lockfile`, run `sh build.sh`, then run the preview command above. The archive includes the player, sources, scores, media, preview images, filmstrips and measurements. It omits dependencies, model weights and a recursive copy of Source.zip. The separate Volume-III.zip contains only the 10,000 scene definitions. To add a score elsewhere, load its JSON and pass it to src/lib/Stage.svelte with time in seconds, progress from 0 to 1, and a paused boolean. Preserve the associated film assets, global fonts and sizing.

## Verification

- The repository test verifies score parameters after excluding names, descriptions, tags, collection names, IDs and random seeds. It also checks the index, ID uniqueness and all 200 collection sizes.
- The Chromium probe captures four frames per scene, two desktop states and one frame at each smaller size, at device scale 0.4. Desktop time and scroll position change together. The 30,000 layouts showed zero detected overflow, undersized visible controls or cumulative layout shift. The test observed zero remaining frame callbacks and WebGL contexts after teardown. This measures the observed frames and tracked resources, without asserting complete memory safety.
- The reduced motion test checks one phone sample per collection, and the player test checks gallery navigation at three sizes and desktop wheel input in each discipline. See the [evidence browser](http://127.0.0.1:4322/evidence.html), individual records and CSV. Hardware headset playback and sustained performance across devices remain unverified.
- The packaged scores and browser records are gallery artifacts. No training rows were admitted and no model files were changed.

## Reproduction notes

Generation scripts under src/lib write works.json beside their source. assemble.py validates the four catalogs, then writes the score shards, index and scene archive. Film assets already ship with the gallery. media.py is only needed to extract them again from the original procedural sources in the sibling beyond-reality export. It uses ffmpeg and NumPy.

The probe, sensitivity and player scripts use Playwright Chromium. The image analysis also requires Sharp in the pnpm store. To collect fresh measurements on the local preview, run `REDO=1 node probe.cjs all`, `node sensitivity.cjs`, `python3 review.py` and `python3 publish.py --digest`. With NumPy, Pillow, ONNX Runtime and the cached Xenova DINOv2 Small quantized ONNX model, run `python3 compare.py 6` then `python3 selection.py`. Run `python3 publish.py`, `node player.cjs`, `python3 package.py` and `node http.cjs` to validate the player and published files. The optional autofix.py uses the local Svelte MCP executable. Generated measurements reflect the local browser, device and timing on the day of testing.


## Umber Conductor

[Open V21970](http://127.0.0.1:4322/?scene=V21970) or [compare both linkages at 0:41](http://127.0.0.1:4322/umber.html). This edition uses the orrery finish, with outward elbow poles and telescoping cups. The original score is retained for comparison. The pose tests cover a full loop at 60 samples per second at each of 11 scroll positions.
