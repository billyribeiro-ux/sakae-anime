# Scene library • Volumes XIV–XXVI

This release extends the local Sakae Anime gallery from 4,800 to 10,000 selectable scenes. Thirteen volumes add 400 entries each. The 12 populated departments have 833 or 834 entries and each world has 1,000. Departments 12 and 13 are outside this gallery allocation. Counts describe assigned categories. They are not a classification inferred from pixels.

## What to open

The gallery at http://127.0.0.1:4320/ has desktop, phone and motion views. Select New 5,200 or open http://127.0.0.1:4320/?volume=100 for the new volumes. Each card opens a scene. Inspect shows its score, source links, images and check report. Volume selectors retain the earlier aggregate links for the first 3,200 and next 1,600. The first 4,800 are available with volume=99. Volumes XIV through XXVI use volume=101 through 113.

The player controls move within the selection. The cursor keys can move between scenes. Chapter-based scenes use the cursor keys internally. Escape returns to the library when focus is outside an input or modal. The saved shelf uses local browser storage.

## Source

The 5,200 additions are individually configured works using shared Svelte, TypeScript, canvas, WebGL and SVG implementations. Each ID identifies a single work. Titles may recur. Several compositions explore the same motif or interaction. The archive includes multiple generations of a renderer for the works that passed at each stage. Only the 10,000 entries referenced by the catalog are live.

The self-contained project source snapshot is svelte-gallery.tar.gz. Its src/lib/catalogue.ts lists the dynamic component imports, including the scene index for the new work. The source archive includes the old studies required by the player. The gallery interface and static media are separate in the site folder. After extraction to a new directory, use the locked dependencies with pnpm install --frozen-lockfile, then pnpm exec svelte-kit sync, vp check --no-fmt src, pnpm exec tsc --noEmit and vp build. The static front end uses the build's 200.html for both the root index and fallback. The static previews and the gallery must remain beside the build's _app directory.

The remaining scripts document the release procedure and its original machine paths. Some use temporary working directories from the production run. For a new audit use the source snapshot with registry.json and the individual scores and reports under site/ten. The release leaves the training datasets, teacher assignments, model exports and weights unchanged.

## Verification boundaries

- probe.cjs records the 5,200 new works in Chromium with the application components mounted in a test page at three CSS viewport sizes. The device scale is 0.65. The resulting images are compressed for the gallery. The tablet capture is a single frame. The reduced-motion check is an additional phone pass.
- A positive desktop and phone frame difference is required. Mobile filmstrips show the initial frames and, where applicable, forward and reverse scroll positions. Scroll tests compare positions and resulting pixels, including ambient motion. They are not isolated tests of every animation timeline. Small nonzero reduced-motion deltas up to 0.05 mean RGB levels are allowed while rendering settles.
- Visible buttons, links and inputs are sampled for a 44 by 44 CSS pixel minimum. The checks measure document overflow and layout shift. Desktop unmount checks observe pending animation frames and active WebGL contexts. The spatial heading warnings in totals.json are intentional one-pixel screen-reader headings, with visible lettering drawn separately. These warnings are retained for inspection.
- Each new report is tied to a digest of its renderer source plus the individual JSON record. Desktop and phone thumbnail hashes are rechecked by verify.cjs. QA details are in site/ten/qa, with scores in site/ten/scores. A representative set of spatial control checks is included in release-controls.json.
- DINOv2 Small uses quantized ONNX inference, RGB resized to 224 square, normalized class-token vectors and cosine similarity. The desktop and phone comparisons are independent. No cross-device pairs are counted. Existing PNG captures and new WebP previews are different encodings. These 99,990,000 comparisons screen for close stills at 0.85. They cannot certify artistic quality, originality of motion or training suitability.
- mounted.json is a separate live player smoke test for all 10,000 entries. It uses reduced motion, a desktop viewport with half-scale rendering, a direct load every 50 entries and Next for the remaining entries. The asset test compares HTTP response bodies to files on disk. The gallery test covers phone, tablet and desktop.
- The training contract's three-seed benchmark, teacher diversity cap and model deployment gates are separate. This release does not approve training rows or promote a model.


## Final checks

10000 scenes mounted with no reported errors. The live gallery exposed 10,000 unique card IDs across 125 pages. All 120 department and world filters returned exactly the expected IDs. 68744 files verified over HTTP including 20000 preview images, 9738 app files and 38930 inspection assets.

## Scroll update

The current project source archive includes the smoother player. The previous archive is preserved in scroll/original.tar.gz. The initial release reports and thumbnails document the original build. The updated renderer sources and scrollResponse.ts are available via Inspect. New measurements, the Chromium timing traces, build output and all 3,655 forward and reverse checks are under scroll/. The sweep uses one viewport per ID. Timing samples cover the ten renderer variants at phone and desktop sizes.
