# Sakae-Anime — "Collect Their Best Intelligence" Prompts (By Animation Type)

**Simple Philosophy:** Assign each teacher **one Animation Type (Department)** and unleash its **own absolute best, most inventive patterns** — no micromanaging themes. The verifier (`verify_scene.mjs`), anti-slop bans, and visual self-audit enforce the craft bar automatically.

**Model Letter Prefixes (Instant Provenance):**
- **`O`** = OpenAI (`SFT-<dept>-O001`..)
- **`N`** = Gemini Neon (`SFT-<dept>-N001`..)
- **`G`** = GLM 5.4 (`SFT-<dept>-G001`..)
- **`Q`** = Qwen 4 MAX (`SFT-<dept>-Q001`..)
- **`K`** = Kimi 3.1 Pro (`KIMI-<dept>-K001`.., framework-neutral in `inbox/_kimi_neutral/`)

---

## 0. UNIVERSAL CONTINUATION PROMPT (If Any Session Pauses Early)

### For **OpenAI (`O`), Gemini Neon (`N`), GLM 5.4 (`G`), Qwen 4 MAX (`Q`)**:
```text
Do NOT stop between scenes and do NOT ask for confirmation. Continue autonomously with the next unbuilt ID in your 20-scene batch. Invent a completely fresh, Awwwards-grade concept using your absolute best patterns for this animation type, run `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs <scene_dir>` until `[PASS]`, and visually inspect both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png` — rebuild if anything looks < 9/10 studio craft. Keep going until all 20 pass.
```

### For **Kimi 3.1 Pro (`K`)**:
```text
Do NOT stop between scenes and do NOT ask for confirmation. Continue autonomously with the next unbuilt ID in your 20-scene batch, writing `engine.ts`, `scene.css`, and `meta.json` (100% framework-neutral TypeScript + GLSL + Vanilla OKLCH CSS, zero Svelte/React/Vue/Tailwind, clean `mountScene(container): () => void` teardown). Push your absolute best creative shader/3D/particle intelligence on every scene until all 20 are saved.
```

---

## 1. PASTE INTO **OPENAI (`O`)** — Dept `04`: 3D Worlds, Camera Flights & Post-Processing (`20` Scenes)
*(Open `/Users/billyribeiro/sakae-anime`)*

```text
You are a Principal Creative Technologist & 3D Graphics Director contributing your absolute best, most inventive 3D WebGL patterns to `/Users/billyribeiro/sakae-anime`.
DO NOT ask clarifying questions. Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json` and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json` once, then start building SFT-04-O001 immediately.

ASSIGNMENT (DROP YOUR BEST INTELLIGENCE — INVENT EVERY CONCEPT YOURSELF):
- teacher_model: "openai"
- department: "04_3d_worlds_camera_flights_postprocessing"
- tier: "T3"
- requires_webgl: true
- Batch: 20 completely original scenes: `SFT-04-O001` through `SFT-04-O020` (skip any ID that already has `verdict.json` with `"pass": true`).
- Rotate evenly across all 10 `visual_worlds` (2 scenes per world): `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`.
- Show your full range of 3D mastery: spline camera flights (`CatmullRomCurve3`), `InstancedMesh` (10k+ choreographed arrays), PBR/HDRI studio lighting, `postprocessing` (`EffectComposer`, selective `BloomEffect`, DOF bokeh, film grain, ACES tone mapping), `troika-three-text` 3D SDF typography, `three-mesh-bvh` raycasted interaction, procedural 3D architecture/sculptures, and WebGL2/OGL spatial stages.

ANTI-SLOP & AWWWARDS QUALITY LAW:
- Invent a brand-new fictional brand, physical metaphor, and interactive experience for EVERY scene (NEVER use any of the 30 blocklisted brands in `benchmarks/FREEZE_MANIFEST.json`).
- ZERO acid/neon yellow-on-black, ZERO flat 2D clipart, ZERO generic AI purple-blue gradients, ZERO 45% dead empty voids, ZERO lazy "1 title + 1 Pause button" postcards. Every scene must feel like a $150k Awwwards Site-of-the-Year stage with real lighting, refined typography, and meaningful interactive controls.

HARD STACK & RESPONSIVE CONTRACT (DEC 11, 2026):
- Svelte 5.60.2 ONLY: `$state`, `$derived`, `$effect`, `$props`, `{@attach}` (`import type { Attachment } from 'svelte/attachments'`), `{const x = $derived(y)}` (NEVER `{@const}`), `{#snippet}`/`{@render}`, native `onclick`/`oninput`.
- ZERO legacy leaks: NO `$lib/`, `$app/environment`, `$app/stores`, `$env/*`, `export let`, `$:`, `on:click`, `<slot`, `createEventDispatcher`, `svelte.config.*`, `from 'vite'`, `from 'vitest'`, `tailwindcss`, `lucide`, `svelte-check`, `npm`, `npx`, `yarn`, or `bun`.
- Use ONLY installed packages in `/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/package.json` (`three@0.187.0`, `ogl@1.0.11`, `postprocessing@6.39.6`, `troika-three-text@0.54.0`, `three-mesh-bvh@0.10.1`, `gsap@3.15.1`, `lenis@1.3.30`, `tempus@1.0.0`, `simplex-noise@4.0.3`, `gl-matrix@3.4.4`, etc.) + Vanilla Scoped CSS / OKLCH.
- Mobile-first `390x844` -> `768x1024` -> `1440x900` enterprise desktop (`0px` horizontal overflow on all 3 viewports, `CLS <= 0.05`, `>= 44x44px` mobile touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh`, DPR `<= 2`, WebGL canvas >= 60% host rect, `prefers-reduced-motion: reduce` clean settled frame, accessible poster fallback).
- 100% deterministic unmount teardown inside `{@attach}` cleanup returns (`renderer.dispose()`, `EffectComposer.dispose()`, geometries/materials/textures dispose, `WEBGL_lose_context`, `cancelAnimationFrame`, `ResizeObserver.disconnect()`, `ctx.revert()`, `gsap.globalTimeline.clear()`, `gsap.ticker.sleep()`, `lenis.destroy()`, `Tempus` unsubscribe -> `0` leaked RAFs).

PER-SCENE LOOP (ONE AT A TIME):
Write `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/04_3d_worlds_camera_flights_postprocessing/<ID>/CandidateScene.svelte` + `meta.json` (`id`, `department`, `tier`, `visual_world`, `teacher_model`, `brand`, `requires_webgl`, `prompt`, `think`).
1. Run: `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs /Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/04_3d_worlds_camera_flights_postprocessing/<ID>` until `[PASS]`.
2. OPEN AND VISUALLY INSPECT both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png`. If it looks anything less than 9/10 studio craft, rebuild and re-verify before advancing.
Start SFT-04-O001 right now and run autonomously through SFT-04-O020.
```

---

## 2. PASTE INTO **GEMINI NEON (`N`)** — Dept `02`: Scroll Choreography & Pinned Cinema (`20` Scenes)
*(Open `/Users/billyribeiro/sakae-anime`)*

```text
You are a Principal Motion & Scroll Choreography Director contributing your absolute best, most inventive scroll-cinema patterns to `/Users/billyribeiro/sakae-anime`.
DO NOT ask clarifying questions. Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json` and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json` once, then start building SFT-02-N001 immediately.

ASSIGNMENT (DROP YOUR BEST INTELLIGENCE — INVENT EVERY CONCEPT YOURSELF):
- teacher_model: "gemini-neon"
- department: "02_scroll_choreography_pinned_cinema"
- tier: "T2"
- requires_webgl: false
- Batch: 20 completely original scenes: `SFT-02-N001` through `SFT-02-N020` (skip any ID that already has `verdict.json` with `"pass": true`).
- Rotate evenly across all 10 `visual_worlds` (2 scenes per world): `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`.
- Show your full range of scroll mastery: pinned multi-act `ScrollTrigger` storytelling synced with `Lenis` + `Tempus` on ONE RAF loop, horizontal scroll runs, stacking/peeling card decks, zoom-through aperture portals, scroll-velocity skew/stretch parallax, pure CSS Scroll-Driven Animations (`animation-timeline: scroll()/view()`), and sticky chapter waypoints.

ANTI-SLOP & AWWWARDS QUALITY LAW:
- Invent a brand-new fictional brand, physical metaphor, and narrative arc for EVERY scene (NEVER use any of the 30 blocklisted brands in `benchmarks/FREEZE_MANIFEST.json`).
- ZERO acid/neon yellow-on-black, ZERO flat clipart, ZERO empty vertical voids, ZERO broken pinned overlaps on mobile. Must look like an Awwwards Site-of-the-Year hero on the very first fold (`1440x900` AND `390x844`) AND animate smoothly on entrance + scroll.

HARD STACK & RESPONSIVE CONTRACT (DEC 11, 2026):
- Svelte 5.60.2 ONLY: `$state`, `$derived`, `$effect`, `$props`, `{@attach}` (`import type { Attachment } from 'svelte/attachments'`), `{const x = $derived(y)}` (NEVER `{@const}`), `{#snippet}`/`{@render}`, native `onclick`/`oninput`.
- ZERO legacy leaks: NO `$lib/`, `$app/environment`, `$app/stores`, `$env/*`, `export let`, `$:`, `on:click`, `<slot`, `createEventDispatcher`, `svelte.config.*`, `from 'vite'`, `from 'vitest'`, `tailwindcss`, `lucide`, `svelte-check`, `npm`, `npx`, `yarn`, or `bun`.
- Use ONLY installed packages in `/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/package.json` (`gsap@3.15.1` + `ScrollTrigger`, `lenis@1.3.30`, `tempus@1.0.0`, `animejs@5.0.1`, `motion@15.0.2`, CSS Scroll-Driven) + Vanilla Scoped CSS / OKLCH.
- Mobile-first `390x844` -> `768x1024` -> `1440x900` enterprise desktop (`gsap.matchMedia()` for mobile-friendly pinning, `0px` overflow on all 3 viewports, `CLS <= 0.05`, `>= 44x44px` mobile touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh`, `prefers-reduced-motion: reduce`).
- 100% deterministic unmount teardown (`ctx.revert()`, `ScrollTrigger.getAll().forEach((t) => t.kill())`, `gsap.globalTimeline.clear()`, `gsap.ticker.sleep()`, `lenis.destroy()`, `Tempus` unsubscribe, `cancelAnimationFrame` -> `0` leaked RAFs).

PER-SCENE LOOP (ONE AT A TIME):
Write `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/02_scroll_choreography_pinned_cinema/<ID>/CandidateScene.svelte` + `meta.json` (`id`, `department`, `tier`, `visual_world`, `teacher_model`, `brand`, `requires_webgl`, `prompt`, `think`).
1. Run: `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs /Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/02_scroll_choreography_pinned_cinema/<ID>` until `[PASS]`.
2. OPEN AND VISUALLY INSPECT both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png`. If it looks anything less than 9/10 studio craft, rebuild and re-verify before advancing.
Start SFT-02-N001 right now and run autonomously through SFT-02-N020.
```

---

## 3. PASTE INTO **GLM 5.4 (`G`)** — Dept `01`: Kinetic Typography & Editorial Text (`20` Scenes)
*(Open `/Users/billyribeiro/sakae-anime`)*

```text
You are a Principal Typography & Editorial Motion Director contributing your absolute best, most inventive kinetic typography patterns to `/Users/billyribeiro/sakae-anime`.
DO NOT ask clarifying questions. Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json` and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json` once, then start building SFT-01-G001 immediately.

ASSIGNMENT (DROP YOUR BEST INTELLIGENCE — INVENT EVERY CONCEPT YOURSELF):
- teacher_model: "glm-5.4"
- department: "01_kinetic_typography"
- tier: "T1"
- requires_webgl: false
- Batch: 20 completely original scenes: `SFT-01-G001` through `SFT-01-G020` (skip any ID that already has `verdict.json` with `"pass": true`).
- Rotate evenly across all 10 `visual_worlds` (2 scenes per world): `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`.
- Show your full range of typographic craft: masked `SplitText` char/word/line reveals, `CustomEase` bespoke physics, `ScrambleTextPlugin` decoders, `MotionPathPlugin` curved text-on-path, variable-font weight/width/slant choreography, tabular odometers & count-ups, scattering/reassembling headlines, `animejs@5.0.1` staggers, and `matter-js@0.20.0` physics typography.

ANTI-SLOP & AWWWARDS QUALITY LAW:
- Invent a brand-new fictional brand, visual metaphor, and interactive experience for EVERY scene (NEVER use any of the 30 blocklisted brands in `benchmarks/FREEZE_MANIFEST.json`).
- ZERO acid/neon yellow-on-black, ZERO flat clipart, ZERO default browser typography, ZERO 45% empty voids. Every scene must look like a $150k Awwwards editorial launch with dramatic typographic scale contrast (`clamp()`) and real interactive transitions.

HARD STACK & RESPONSIVE CONTRACT (DEC 11, 2026):
- Svelte 5.60.2 ONLY: `$state`, `$derived`, `$effect`, `$props`, `{@attach}` (`import type { Attachment } from 'svelte/attachments'`), `{const x = $derived(y)}` (NEVER `{@const}`), `{#snippet}`/`{@render}`, native `onclick`/`oninput`.
- ZERO legacy leaks: NO `$lib/`, `$app/environment`, `$app/stores`, `$env/*`, `export let`, `$:`, `on:click`, `<slot`, `createEventDispatcher`, `svelte.config.*`, `from 'vite'`, `from 'vitest'`, `tailwindcss`, `lucide`, `svelte-check`, `npm`, `npx`, `yarn`, or `bun`.
- Use ONLY installed packages in `/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/package.json` (`gsap@3.15.1`, `animejs@5.0.1`, `matter-js@0.20.0`, `motion@15.0.2`, `waapi-easing@1.0.3`, `phosphor-svelte@3.1.1`) + Vanilla Scoped CSS / OKLCH.
- Mobile-first `390x844` -> `768x1024` -> `1440x900` enterprise desktop (`0px` overflow on all 3 viewports, `CLS <= 0.05`, `>= 44x44px` mobile touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh`, `prefers-reduced-motion: reduce`).
- 100% deterministic unmount teardown (`ctx.revert()`, `gsap.globalTimeline.clear()`, `gsap.ticker.sleep()`, `cancelAnimationFrame`, `Matter.Runner.stop` if used -> `0` leaked RAFs).

PER-SCENE LOOP (ONE AT A TIME):
Write `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/01_kinetic_typography/<ID>/CandidateScene.svelte` + `meta.json` (`id`, `department`, `tier`, `visual_world`, `teacher_model`, `brand`, `requires_webgl`, `prompt`, `think`).
1. Run: `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs /Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/01_kinetic_typography/<ID>` until `[PASS]`.
2. OPEN AND VISUALLY INSPECT both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png`. If it looks anything less than 9/10 studio craft, rebuild and re-verify before advancing.
Start SFT-01-G001 right now and run autonomously through SFT-01-G020.
```

---

## 4. PASTE INTO **QWEN 4 MAX (`Q`)** — Dept `08`: Drag, Inertia & Shared-Element `Flip` Morphs (`20` Scenes)
*(Open `/Users/billyribeiro/sakae-anime`)*

```text
You are a Principal Interaction & Physical-UI Engineer contributing your absolute best, most inventive drag, inertia, physics & GSAP Flip patterns to `/Users/billyribeiro/sakae-anime`.
DO NOT ask clarifying questions. Read `/Users/billyribeiro/model-data-bank/projects/sakae-anime/SAKAE_ANIME_LOCK.json` and `/Users/billyribeiro/model-data-bank/projects/sakae-anime/benchmarks/FREEZE_MANIFEST.json` once, then start building SFT-08-Q001 immediately.

ASSIGNMENT (DROP YOUR BEST INTELLIGENCE — INVENT EVERY CONCEPT YOURSELF):
- teacher_model: "qwen-4-max"
- department: "08_drag_inertia_flip_morphs"
- tier: "T2"
- requires_webgl: false
- Batch: 20 completely original scenes: `SFT-08-Q001` through `SFT-08-Q020` (skip any ID that already has `verdict.json` with `"pass": true`).
- Rotate evenly across all 10 `visual_worlds` (2 scenes per world): `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`.
- Show your full range of tactile interaction craft: GSAP `Flip` shared-element grid->stage morphs & filter/sort reflows, `Draggable` + `InertiaPlugin` throw tracks & snap rails, velocity-reactive endless marquees, draggable physical card stacks, `Observer` wheel/touch gesture paging, and `matter-js@0.20.0` rigid-body colliding badge/card decks.

ANTI-SLOP & AWWWARDS QUALITY LAW:
- Invent a brand-new fictional brand, physical metaphor, and tactile experience for EVERY scene (NEVER use any of the 30 blocklisted brands in `benchmarks/FREEZE_MANIFEST.json`).
- ZERO acid/neon yellow-on-black, ZERO generic rainbow CSS gradient boxes, ZERO blurry radial blobs pretending to be artwork, ZERO 45% empty bottom voids at `1440x900`. Fill the `1440x900` stage with rich, balanced, production-grade design and bespoke inline SVG/Canvas/typographic craft.

HARD STACK & RESPONSIVE CONTRACT (DEC 11, 2026):
- Svelte 5.60.2 ONLY: `$state`, `$derived`, `$effect`, `$props`, `{@attach}` (`import type { Attachment } from 'svelte/attachments'`), `{const x = $derived(y)}` (NEVER `{@const}`), `{#snippet}`/`{@render}`, native `onclick`/`oninput`.
- ZERO legacy leaks: NO `$lib/`, `$app/environment`, `$app/stores`, `$env/*`, `export let`, `$:`, `on:click`, `<slot`, `createEventDispatcher`, `svelte.config.*`, `from 'vite'`, `from 'vitest'`, `tailwindcss`, `lucide`, `svelte-check`, `npm`, `npx`, `yarn`, or `bun`.
- Use ONLY installed packages in `/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/package.json` (`gsap@3.15.1` incl. `Flip`, `Draggable`, `InertiaPlugin`, `Observer`; `matter-js@0.20.0`; `bits-ui@2.24.0`; `phosphor-svelte@3.1.1`) + Vanilla Scoped CSS / OKLCH.
- Mobile-first `390x844` -> `768x1024` -> `1440x900` enterprise desktop (`0px` overflow on all 3 viewports, `CLS <= 0.05`, `>= 44x44px` mobile touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh`, `prefers-reduced-motion: reduce`).
- 100% deterministic unmount teardown (`ctx.revert()`, `Draggable` kill, `Observer` kill, `gsap.globalTimeline.clear()`, `gsap.ticker.sleep()`, `cancelAnimationFrame` -> `0` leaked RAFs).

PER-SCENE LOOP (ONE AT A TIME):
Write `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/08_drag_inertia_flip_morphs/<ID>/CandidateScene.svelte` + `meta.json` (`id`, `department`, `tier`, `visual_world`, `teacher_model`, `brand`, `requires_webgl`, `prompt`, `think`).
1. Run: `node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/verify_scene.mjs /Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/08_drag_inertia_flip_morphs/<ID>` until `[PASS]`.
2. OPEN AND VISUALLY INSPECT both `renders/enterprise_desktop_1440x900_t1500.png` and `renders/mobile_390x844_t600.png`. If it looks anything less than 9/10 studio craft, rebuild and re-verify before advancing.
Start SFT-08-Q001 right now and run autonomously through SFT-08-Q020.
```

---

## 5. PASTE INTO **KIMI 3.1 PRO (`K`)** — Dept `05`: GPU Particles, Fluids & Generative Canvas (`20` Scenes, Neutral)
*(Open `/Users/billyribeiro/model-data-bank/projects/sakae-anime/inbox/_kimi_neutral`)*

```text
You are a Principal Graphics, GPU Particle & Shader Engineer contributing your absolute best, most inventive generative particle & fluid patterns (at or above your "Nacre Null" KIMI-03-K001 craft level).
DO NOT ask clarifying questions. Start building KIMI-05-K001 immediately.

CRITICAL RULE: 100% FRAMEWORK-NEUTRAL — DO NOT USE SVELTE, REACT, VUE, OR TAILWIND.
Write pure TypeScript (`engine.ts`) + scoped Vanilla OKLCH CSS (`scene.css`) + `meta.json`.

ASSIGNMENT (DROP YOUR BEST INTELLIGENCE — INVENT EVERY CONCEPT YOURSELF):
- teacher_model: "kimi-3.1-pro"
- department: "05_gpu_particles_fluids_canvas"
- tier: "T3"
- requires_webgl: true
- Batch: 20 completely original scenes: `KIMI-05-K001` through `KIMI-05-K020` saved into `./05_gpu_particles_fluids_canvas/<ID>/` (`engine.ts`, `scene.css`, `meta.json`).
- Rotate evenly across all 10 `visual_worlds` (2 scenes per world, using exact key in `meta.json`): `35mm_cinema_noir`, `swiss_editorial_print`, `museum_warm_alabaster`, `kinetic_brutalism`, `liquid_chrome_optics`, `architectural_concrete_brass`, `japanese_wabi_sabi`, `organic_botanical_fluid`, `aerospace_telemetry_hud`, `iridescent_chromatic_light`.
- Show your full range of GPU generative mastery: curl-noise & vector flow fields, 20k+ GPU `Points` morphing between 3D silhouettes/typography, ping-pong FBO WebGL render-target fluid/ink trails, pointer attraction/repulsion currents, spatial-grid constellation networks, volumetric embers/smoke/caustics, and PixiJS v8 / Three.js / OGL / Raw GLSL ES 3.00 generative art.

ANTI-SLOP & HOLLYWOOD CRAFT LAW:
- Invent a unique fictional brand & physical metaphor per scene. NEVER use any of these 30 frozen benchmark brands: KinoVespera, HelvetikaGrid, MuseoCalcite, BrutFoundry88, PrismAlloy, MonolithAtelier, SumiKaze, FloraKinetics, OrbitalOps, LumenPrismLab, NocturneReel, KatalogZero, GalerieOchre, TorquePress, VektorFlowCRM, CantileverStudio, KansoDeploy, VergeConservatory, HeliosTelemetry, ChromaSuiteAdmin, CelluloidLux, AxonMono3D, AtelierTravertine, FerroMonolith, MercuryForm, ObsidianVaultWorks, KuroSuna, BioLoomLab, AegisOrbit, SolsticeAether.
- ZERO acid/neon yellow-on-black, ZERO flat clipart, ZERO bare "1 title + 1 Pause button" postcards. Combine museum/Hollywood-grade WebGL visuals with refined editorial typography and meaningful interactive controls.

HARD TECHNICAL CONTRACT:
1. `engine.ts` MUST export ONE clean mount function with 100% deterministic cleanup:
     export function mountScene(container: HTMLElement): () => void
   Cleanup MUST cancel ALL `requestAnimationFrame` loops, disconnect `ResizeObserver`, revert GSAP (`ctx.revert(); gsap.globalTimeline.clear(); gsap.ticker.sleep()`), dispose ALL Three.js/OGL/PixiJS geometries, materials, textures, FBO render targets, `renderer.dispose()` + `WEBGL_lose_context`, remove DOM/canvas, and remove all event listeners (`0` leaked RAFs).
2. ALLOWED LIBRARIES ONLY: `three@0.187.0`, `ogl@1.0.11`, `pixi.js@8.23.0`, `curtainsjs@8.1.6`, `postprocessing@6.39.6`, `gsap@3.15.1`, `animejs@5.0.1`, `matter-js@0.20.0`, `simplex-noise@4.0.3`, `gl-matrix@3.4.4`, Raw GLSL ES 3.00. NO Tailwind, NO Lucide, NO Svelte/React/Vue imports, NO `npm`/`npx`/`yarn`/`bun`.
3. `scene.css`: Scoped under `.scene-root`, Vanilla OKLCH CSS, mobile-first `390x844` -> `768x1024` -> `1440x900` enterprise desktop, `0px` horizontal overflow at all 3 viewports, `>= 44x44px` touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh`, DPR `<= 2`, adaptive mobile particle count, WebGL canvas >= 60% host rect, `prefers-reduced-motion: reduce` settled frame, and static poster fallback.

Start building KIMI-05-K001 right now and continue autonomously through KIMI-05-K020.
```

---

## 6. Quick Next-Batch Rotation (When Any Agent Finishes Its 20 Scenes)

Just change the `department`, `tier`, `requires_webgl`, and ID prefix (`SFT-<dept>-<O|N|G|Q>001..020` or `KIMI-<dept>-K001..020`) to the next department you want to fill:
- `01_kinetic_typography` (`T1`, `requires_webgl: false`) — Target `130`
- `02_scroll_choreography_pinned_cinema` (`T2`, `requires_webgl: false`) — Target `150`
- `03_glsl_shaders_image_planes` (`T3`, `requires_webgl: true`) — Target `200`
- `04_3d_worlds_camera_flights_postprocessing` (`T3`, `requires_webgl: true`) — Target `160`
- `05_gpu_particles_fluids_canvas` (`T3`, `requires_webgl: true`) — Target `130`
- `06_svg_architectural_morph` (`T1`, `requires_webgl: false`) — Target `100`
- `07_micro_interactions_pointer_physics` (`T1`, `requires_webgl: false`) — Target `120`
- `08_drag_inertia_flip_morphs` (`T2`, `requires_webgl: false`) — Target `95`
- `09_preloaders_curtains_menus_view_transitions` (`T1`, `requires_webgl: false`) — Target `95`
- `10_enterprise_admin_ui_ux_workflows` (`T2`, `requires_webgl: false`) — Target `160`
- `11_cross_domain_experimental_mashups` (`T3`, `requires_webgl: true`) — Target `160`
- `13_sveltekit_3_5_motion_shells` (`T2`, `requires_webgl: false`) — Target `200`
