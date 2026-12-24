# Sakae-Anime — Master Effect & Pattern Catalog (`48` Families · `105` Named Patterns)

Every pattern below is mapped directly to a `sakae-anime` department and assigned to a teacher session (`O` = OpenAI, `N` = Gemini Neon, `G` = GLM 5.4, `Q` = Qwen 4 MAX, `K` = Kimi 3.1 Pro neutral) with **zero overlap**. Every single pattern must be delivered as a full Awwwards-grade, mobile-first (`390×844` → `768×1024` → `1440×900`) scene passing `scripts/verify_scene.mjs` + visual render inspection.

---

## 1. GLSL Shaders, Procedural Art & Image Planes (`03_glsl_shaders_image_planes`) — **OpenAI (`O`) & Kimi (`K`)**

### OpenAI (`O`) — Image & Surface Shaders (`22` patterns)
1. `image.ascii-shader` (ASCII shader)
2. `gl.shader-aurora` (Aurora GLSL)
3. `image.webgl-depth-displacement-parallax` (Depth displacement parallax)
4. `gl.shader-fire` (Volumetric GLSL fire)
5. `image.halftone-shader` (Halftone shader)
6. `gl.shader-ink` (Ink dispersion shader)
7. `image.light-sweep` (Specular light sweep)
8. `gl.metaballs` (Raymarched metaballs)
9. `gl.shader-ocean` (Procedural GLSL ocean)
10. `gl.shader-oil-paint` (Kuwahara / oil-paint shader)
11. `gl.shader-pencil-sketch` (Hatching pencil-sketch shader)
12. `image.webgl-pixel-sort` (WebGL pixel sort)
13. `image.pixelate-transition` (Pixelate transition)
14. `gl.shader-reaction-diffusion` (Gray-Scott reaction-diffusion FBO)
15. `image.reveal-random-blocks` (Random blocks reveal)
16. `image.reveal-checkerboard` (Checkerboard reveal)
17. `image.ripple-hover` (Optical ripple hover)
18. `image.hover-pixelate-to-sharp` (Pixelate to sharp on hover)
19. `gl.shader-truchet` (Truchet tile shader)
20. `gl.shader-voronoi` (Voronoi caustic/cell shader)
21. `gl.shader-watercolor` (Watercolor bleed shader)
22. `image.webgl-wave-distortion` (Wave distortion)

### Kimi 3.1 Pro (`K` — Framework-Neutral `inbox/_kimi_neutral/`) — Generative Canvas, FBO & Morph Shaders (`22` patterns)
1. `canvas.ascii-image`
2. `canvas.aurora`
3. `canvas.film-burn`
4. `canvas.text-fire`
5. `canvas.game-of-life-glow`
6. `gl.shader-game-of-life-glow`
7. `canvas.halftone-image`
8. `canvas.ink`
9. `canvas.metaballs`
10. `canvas.ocean`
11. `canvas.oil-paint-image`
12. `canvas.pencil-sketch-image`
13. `canvas.pixel-sort`
14. `canvas.reaction-diffusion`
15. `canvas.truchet`
16. `canvas.image-voronoi`
17. `canvas.watercolor-image`
18. `canvas.wave-distortion`
19. `canvas.image-glitch`
20. `canvas.kaleidoscope`
21. `image.webgl-kaleidoscope`
22. `gl.particle-morph` + `canvas.particle-text-morph` + `text.canvas-particle-text-disperse`

---

## 2. 3D Worlds & Spatial Flyovers (`04_3d_worlds_camera_flights_postprocessing`) — **OpenAI (`O`)**
1. `gl.wireframe-terrain-flyover`
2. `scroll.three-terrain-flyover-wireframe`
3. `image.webgl-curtain`

---

## 3. Scroll Choreography & Scrubbed Cinema (`02_scroll_choreography_pinned_cinema`) — **Gemini Neon (`N`)**
1. `scroll.card-flip`
2. `scroll.split-curtain-reveal`
3. `scroll.parallax-depth-displacement`
4. `scroll.cards-fan`
5. `scroll.flip-book`
6. `scroll.counter-odometer-scrub`
7. `scroll.scrub-image-inner-parallax`
8. `scroll.random-blocks-reveal`
9. `scroll.checkerboard-reveal`
10. `scroll.gradient-shift-background`
11. `scroll.velocity-skew`
12. `scroll.speed-lines`
13. `scroll.tilt-shift`
14. `scroll.pixelate-to-sharp-scrub`
15. `scroll.image-trail-scroll`
16. `scroll.canvas-waveform-scrub`
17. `scroll.canvas-kaleidoscope-scrub`
18. `scroll.canvas-particle-morph-scrub`
19. `transition.scroll-curtain`

---

## 4. Kinetic Typography & Text Effects (`01_kinetic_typography`) — **GLM 5.4 (`G`)**
1. `text.split-color`
2. `pointer.hover-text-color-split`
3. `text.underline-draw-scroll`
4. `pointer.underline-draw`
5. `text.marquee-velocity`
6. `text.rotate-3d`
7. `text.skew-velocity`
8. `text.glitch`
9. `transition.text-curtain`
10. `ui.counter-odometer`

---

## 5. Pointer Physics, Drag, Flip & UI Micro-Interactions (`07_micro_interactions_pointer_physics` & `08_drag_inertia_flip_morphs`) — **Qwen 4 MAX (`Q`)**
1. `ui.card-flip`
2. `pointer.hover-curtain-split-reveal`
3. `pointer.hover-fan-cards`
4. `ui.scroll-marquee-velocity`
5. `image.hover-inner-parallax`
6. `pointer.hover-image-pixelate`
7. `pointer.click-ripple`
8. `pointer.drag-rotate-3d`
9. `ui.background-gradient-shift`
10. `pointer.drag-sortable`
11. `ui.sortable-drag`
12. `pointer.hover-image-tilt-shift`
13. `pointer.image-trail`
14. `image.hover-cursor-image-trail`
15. `pointer.cursor-trail`
16. `ui.waveform-scrub`

---

## 6. Transitions, Preloaders & Curtains (`09_preloaders_curtains_menus_view_transitions`) — **Gemini Neon (`N`) / GLM 5.4 (`G`)**
1. `transition.film-burn`
2. `transition.book-flip`
3. `transition.light-sweep`
4. `transition.particle-disperse`
5. `transition.speed-lines`
6. `image.glitch-transition`
7. `transition.curtain`

---

## 7. Paste-and-Go Session Prompts (Point Each Model Straight at Its Assigned Patterns)

### Paste Into **OpenAI (`O`)** — 22 GLSL/Image Shaders (`SFT-03-O011`..`SFT-03-O032`)
```text
Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/PATTERN_CATALOG.md` (Section 1: OpenAI's 22 patterns), `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json`, and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json`.
DO NOT ask clarifying questions. Build all 22 of OpenAI's assigned patterns (`image.ascii-shader` through `image.webgl-wave-distortion`) as `SFT-03-O011` through `SFT-03-O032` inside `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/03_glsl_shaders_image_planes/<ID>/` (`CandidateScene.svelte` + `meta.json`, `teacher_model: "openai"`, `tier: "T3"`, `requires_webgl: true`, rotating evenly across all 10 `visual_worlds`, unique non-blocklisted brand per scene).
Deliver your absolute best Awwwards Site-of-the-Year craft on every pattern (same level as your O004/O006/O009/O010: real shader depth, refined typography, real interactive controls — ZERO acid yellow-on-black, ZERO flat clipart, ZERO bare postcards).
Obey Svelte 5.60.2 (`{@attach}`, runes, `{const x = $derived(y)}`), `pnpm` + `vite-plus` ONLY, Vanilla OKLCH CSS, mobile-first `390x844` -> `768x1024` -> `1440x900` (`0px` overflow, `>= 44px` tap targets, `0` leaked RAFs).
Build ONE AT A TIME: run `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs <scene_dir>` until `[PASS]`, then visually inspect both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png` — rebuild if < 9/10 before advancing. Start `SFT-03-O011` (`image.ascii-shader`) right now.
```

### Paste Into **Gemini Neon (`N`)** — 19 Scroll Choreography Patterns (`SFT-02-N001`..`SFT-02-N019`)
```text
Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/PATTERN_CATALOG.md` (Section 3: Gemini Neon's 19 scroll patterns), `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json`, and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json`.
DO NOT ask clarifying questions. Build all 19 of Gemini Neon's assigned patterns (`scroll.card-flip` through `transition.scroll-curtain`) as `SFT-02-N001` through `SFT-02-N019` inside `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/02_scroll_choreography_pinned_cinema/<ID>/` (`CandidateScene.svelte` + `meta.json`, `teacher_model: "gemini-neon"`, `tier: "T2"`, `requires_webgl: false`, rotating evenly across all 10 `visual_worlds`, unique non-blocklisted brand per scene; skip any ID already `[PASS]`).
Deliver your absolute best Awwwards Site-of-the-Year scroll-cinema craft on every pattern (single `Tempus` RAF loop syncing `Lenis` + `ScrollTrigger`, `gsap.matchMedia()` mobile adaptation, refined typography — ZERO neon yellow-on-black, ZERO dead vertical voids).
Obey Svelte 5.60.2 (`{@attach}`, runes, `{const x = $derived(y)}`), `pnpm` + `vite-plus` ONLY, Vanilla OKLCH CSS, mobile-first `390x844` -> `768x1024` -> `1440x900` (`0px` overflow, `>= 44px` tap targets, `0` leaked RAFs).
Build ONE AT A TIME: run `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs <scene_dir>` until `[PASS]`, visually inspect both desktop `1440x900` and mobile `390x844` renders, and rebuild if < 9/10 before advancing. Start right now.
```

### Paste Into **GLM 5.4 (`G`)** — 10 Kinetic Typography Patterns (`SFT-01-G001`..`SFT-01-G010`)
```text
Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/PATTERN_CATALOG.md` (Section 4: GLM 5.4's 10 kinetic typography patterns), `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json`, and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json`.
DO NOT ask clarifying questions. Build all 10 of GLM 5.4's assigned patterns (`text.split-color` through `ui.counter-odometer`) as `SFT-01-G001` through `SFT-01-G010` inside `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/01_kinetic_typography/<ID>/` (`CandidateScene.svelte` + `meta.json`, `teacher_model: "glm-5.4"`, `tier: "T1"`, `requires_webgl: false`, 1 per `visual_world` across all 10 worlds, unique non-blocklisted brand per scene; skip any ID already `[PASS]`).
Deliver your absolute best Awwwards editorial typography craft (`gsap@3.15.1` SplitText/ScrambleText/MotionPath/CustomEase, `animejs@5.0.1`, `matter-js@0.20.0`, dramatic `clamp()` scale contrast, real interactive triggers — ZERO neon yellow-on-black, ZERO default browser typography).
Obey Svelte 5.60.2 (`{@attach}`, runes, `{const x = $derived(y)}`), `pnpm` + `vite-plus` ONLY, Vanilla OKLCH CSS, mobile-first `390x844` -> `768x1024` -> `1440x900` (`0px` overflow, `>= 44px` tap targets, `0` leaked RAFs).
Build ONE AT A TIME: run `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs <scene_dir>` until `[PASS]`, visually inspect both desktop `1440x900` and mobile `390x844` renders, and rebuild if < 9/10 before advancing. Start right now.
```

### Paste Into **Qwen 4 MAX (`Q`)** — 16 Pointer Physics, Drag & Micro-Interaction Patterns (`SFT-07-Q001`..`SFT-07-Q016`)
```text
Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/PATTERN_CATALOG.md` (Section 5: Qwen 4 MAX's 16 pointer/drag/UI patterns), `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json`, and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json`.
DO NOT ask clarifying questions. Build all 16 of Qwen's assigned patterns (`ui.card-flip` through `ui.waveform-scrub`) as `SFT-07-Q001` through `SFT-07-Q016` inside `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/07_micro_interactions_pointer_physics/<ID>/` (`CandidateScene.svelte` + `meta.json`, `teacher_model: "qwen-4-max"`, `tier: "T2"`, `requires_webgl: false`, rotating evenly across all 10 `visual_worlds`, unique non-blocklisted brand per scene).
Deliver your absolute best flagship studio craft (`gsap@3.15.1` Flip/Draggable/InertiaPlugin/quickTo, `matter-js@0.20.0`, `motion@15.0.2`, rich full-viewport `1440x900` composition — ZERO rainbow CSS gradient boxes, ZERO blurry radial blobs, ZERO 45% empty bottom voids).
Obey Svelte 5.60.2 (`{@attach}`, runes, `{const x = $derived(y)}`), `pnpm` + `vite-plus` ONLY, Vanilla OKLCH CSS, mobile-first `390x844` -> `768x1024` -> `1440x900` (`0px` overflow, `>= 44px` tap targets, `@media (hover: hover) and (pointer: fine)` pointer guards, `0` leaked RAFs).
Build ONE AT A TIME: run `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs <scene_dir>` until `[PASS]`, visually inspect both desktop `1440x900` and mobile `390x844` renders, and rebuild if < 9/10 before advancing. Start `SFT-07-Q001` (`ui.card-flip`) right now.
```

### Paste Into **Kimi 3.1 Pro (`K`)** — 22 Canvas, FBO & Morph Patterns (`KIMI-05-K001`..`KIMI-05-K022`, Neutral)
*(Open `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/_kimi_neutral`)*
```text
You are building 22 framework-neutral, Hollywood-cinema-grade Canvas/WebGL/GLSL/FBO pattern scenes (same craft level as your "Nacre Null" KIMI-03-K001).
DO NOT ask clarifying questions. DO NOT USE SVELTE, REACT, VUE, OR TAILWIND.
Build ALL 22 patterns below ONE AT A TIME into `./05_gpu_particles_fluids_canvas/<ID>/` (`engine.ts` exporting `export function mountScene(container: HTMLElement): () => void`, scoped Vanilla OKLCH `scene.css`, and `meta.json` with `teacher_model: "kimi-3.1-pro"`, `department: "05_gpu_particles_fluids_canvas"`, `tier: "T3"`, `requires_webgl: true`, rotating evenly across all 10 exact `visual_world` keys: `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`):
1. KIMI-05-K001: `canvas.ascii-image`
2. KIMI-05-K002: `canvas.aurora`
3. KIMI-05-K003: `canvas.film-burn`
4. KIMI-05-K004: `canvas.text-fire`
5. KIMI-05-K005: `canvas.game-of-life-glow`
6. KIMI-05-K006: `gl.shader-game-of-life-glow`
7. KIMI-05-K007: `canvas.halftone-image`
8. KIMI-05-K008: `canvas.ink`
9. KIMI-05-K009: `canvas.metaballs`
10. KIMI-05-K010: `canvas.ocean`
11. KIMI-05-K011: `canvas.oil-paint-image`
12. KIMI-05-K012: `canvas.pencil-sketch-image`
13. KIMI-05-K013: `canvas.pixel-sort`
14. KIMI-05-K014: `canvas.reaction-diffusion`
15. KIMI-05-K015: `canvas.truchet`
16. KIMI-05-K016: `canvas.image-voronoi`
17. KIMI-05-K017: `canvas.watercolor-image`
18. KIMI-05-K018: `canvas.wave-distortion`
19. KIMI-05-K019: `canvas.image-glitch`
20. KIMI-05-K020: `canvas.kaleidoscope`
21. KIMI-05-K021: `image.webgl-kaleidoscope`
22. KIMI-05-K022: `gl.particle-morph` + `canvas.particle-text-morph`

HARD RULES: Allowed libs only (`three@0.187.0`, `ogl@1.0.11`, `pixi.js@8.23.0`, `curtainsjs@8.1.6`, `postprocessing@6.39.6`, `gsap@3.15.1`, `animejs@5.0.1`, `matter-js@0.20.0`, `simplex-noise@4.0.3`, `gl-matrix@3.4.4`, Raw GLSL ES 3.00). Mobile-first `390x844` -> `768x1024` -> `1440x900`, `0px` overflow, `>= 44px` tap targets, `@media (hover: hover)` guards, DPR `<= 2`, WebGL/canvas >= 60% host rect, `prefers-reduced-motion: reduce`, deterministic zero-leak `cleanup()`, unique non-blocklisted brand per scene (NEVER use any of the 30 frozen benchmark brands). Start KIMI-05-K001 right now and run autonomously through KIMI-05-K022.
```
