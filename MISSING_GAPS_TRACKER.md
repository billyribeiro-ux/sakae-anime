# Sakae-Anime — Hard-Evidence Missing Libraries & Patterns Tracker

Generated strictly from disk audits of `/Users/billyribeiro/forge-design-27b` (`release_v9`, `release_v3`) and `/Users/billyribeiro/forge-motion-corpus` on **Dec 11, 2026**.

Check an item off **ONLY** after a verified Svelte `5.60.2` + `vite-plus` + `pnpm` + Vanilla OKLCH CSS scene passes `scripts/verify_scene.mjs` (`390×844`, `768×1024`, `1440×900`, `0px` overflow, `0` leaked RAFs) **AND** passes human visual review.

---

## 1. Missing & Starved Libraries (`0`–`6` Verified Files in `forge-design v9`)

### A. GSAP `3.15.1` Official Plugins
- [ ] `SplitText` *(was `3` rows — need `40+`)*
- [ ] `ScrambleTextPlugin` *(was `0` rows — need `20+`)*
- [ ] `DrawSVGPlugin` *(was `0` rows — need `35+`)*
- [ ] `MorphSVGPlugin` *(was `0` rows — need `30+`)*
- [ ] `MotionPathPlugin` *(was `1` row — need `25+`)*
- [ ] `Draggable` *(was `5` rows — need `35+`)*
- [ ] `InertiaPlugin` *(was `2` rows — need `30+`)*
- [ ] `CustomEase` *(was `6` rows — need `40+`)*

### B. 3D, Shaders, Canvas & Physics Engines
- [ ] `postprocessing` (`EffectComposer`, `BloomEffect`, DOF, Vignette, Film Grain) *(was `5` rows — need `40+`)*
- [ ] `troika-three-text` (3D SDF typography in Three.js) *(was `0` rows — need `20+`)*
- [ ] `three-mesh-bvh` (fast 3D raycasting) *(was `0` rows — need `15+`)*
- [ ] `simplex-noise` (flow fields & terrain displacement) *(was `0` rows — need `25+`)*
- [ ] `gl-matrix` (raw WebGL2 / OGL camera rigs) *(was `0` rows — need `15+`)*
- [ ] `curtainsjs` (DOM-to-WebGL image/video planes) *(was `0` rows — need `20+`)*
- [ ] `pixi.js` (`8.23.0` 2D WebGL/WebGPU sprites & filters) *(was `2` rows — need `25+`)*
- [ ] `matter-js` (2D rigid-body physics, gravity, collisions) *(was `0` rows — need `25+`)*
- [ ] `animejs` (`5.0.1` lightweight timeline/stagger/spring/SVG) *(was `0` rows — need `25+`)*
- [ ] `lottie-web` (After Effects / Bodymovin vector playback) *(was `1` row — need `15+`)*

### C. Enterprise Admin UI/UX, Data Viz & Native 2026 Platform APIs
- [ ] `bits-ui` (`2.24.0` dialogs, drawers, tabs, `⌘K` command palettes) *(was `0` rows — need `45+`)*
- [ ] `runed` (`0.38.0` Svelte 5 rune Resize/Intersection utilities) *(was `0` rows — need `30+`)*
- [ ] `d3-shape` + `d3-scale` (precision SVG splines, radial/stream graphs) *(was `0` rows — need `25+`)*
- [ ] `phosphor-svelte` (`3.1.1` enterprise & UI iconography) *(was `0` rows — need `35+`)*
- [ ] Native `document.startViewTransition` + SvelteKit `onNavigate` *(was `3` rows — need `30+`)*
- [ ] Native `@starting-style` + `transition-behavior: allow-discrete` *(was `4` rows — need `30+`)*

---

## 2. Missing Animation & Shader Patterns (`0` Files in `forge-design v9`)

### A. GLSL Shaders, Procedural Art & Image Planes (`0` → Target `2+` Verified Each)
- [ ] `film-burn` (`canvas.film-burn`, `transition.film-burn`)
- [ ] `depth-displacement-parallax` (`image.webgl-depth-displacement-parallax`, `scroll.parallax-depth-displacement`)
- [ ] `game-of-life` (`canvas.game-of-life-glow`, `gl.shader-game-of-life-glow`)
- [ ] `light-sweep` (`image.light-sweep`, `transition.light-sweep`)
- [ ] `oil-paint` / Kuwahara (`canvas.oil-paint-image`, `gl.shader-oil-paint`)
- [ ] `pencil-sketch` (`canvas.pencil-sketch-image`, `gl.shader-pencil-sketch`)
- [ ] `pixel-sort` (`canvas.pixel-sort`, `image.webgl-pixel-sort`)
- [ ] `random-blocks-reveal` (`image.reveal-random-blocks`, `scroll.random-blocks-reveal`)
- [ ] `checkerboard-reveal` (`image.reveal-checkerboard`, `scroll.checkerboard-reveal`)
- [ ] `tilt-shift` (`pointer.hover-image-tilt-shift`, `scroll.tilt-shift`)
- [ ] `wave-distortion` (`canvas.wave-distortion`, `image.webgl-wave-distortion`)
- [ ] `kaleidoscope` (`canvas.kaleidoscope`, `image.webgl-kaleidoscope`, `scroll.canvas-kaleidoscope-scrub`)
- [ ] `particle-morph` (`canvas.particle-text-morph`, `gl.particle-morph`, `scroll.canvas-particle-morph-scrub`)
- [ ] `wireframe-terrain-flyover` (`gl.wireframe-terrain-flyover`, `scroll.three-terrain-flyover-wireframe`)

### B. Scroll, Typography, Pointer & Drag Patterns (`0` → Target `2+` Verified Each)
- [ ] `card-flip` (`scroll.card-flip`, `ui.card-flip`)
- [ ] `color-split` (`pointer.hover-text-color-split`, `text.split-color`)
- [ ] `fan-of-cards` (`pointer.hover-fan-cards`, `scroll.cards-fan`)
- [ ] `book-flip` (`scroll.flip-book`, `transition.book-flip`)
- [ ] `inner-parallax` (`image.hover-inner-parallax`, `scroll.scrub-image-inner-parallax`)
- [ ] `rotate-3d` (`pointer.drag-rotate-3d`, `text.rotate-3d`)
- [ ] `velocity-skew` (`scroll.velocity-skew`, `text.skew-velocity`)
- [ ] `sortable-drag` (`pointer.drag-sortable`, `ui.sortable-drag`)
- [ ] `speed-lines` (`scroll.speed-lines`, `transition.speed-lines`)
- [ ] `cursor-trail` (`image.hover-cursor-image-trail`, `pointer.cursor-trail`)

### C. Severely Starved Patterns (`1–2` Rows Only in `forge-design v9` → Target `3+` Verified Each)
- [ ] `ascii` (`canvas.ascii-image`, `image.ascii-shader`) — was `2`
- [ ] `halftone` (`canvas.halftone-image`, `image.halftone-shader`) — was `2`
- [ ] `metaballs` (`canvas.metaballs`, `gl.metaballs`) — was `2`
- [ ] `ocean` (`canvas.ocean`, `gl.shader-ocean`) — was `1`
- [ ] `pixelate` & `pixelate-to-sharp` — was `1`
- [ ] `reaction-diffusion` / Gray-Scott — was `1`
- [ ] `watercolor` (`canvas.watercolor-image`, `gl.shader-watercolor`) — was `1`
- [ ] `image-trail` (`pointer.image-trail`, `scroll.image-trail-scroll`) — was `1`
- [ ] `truchet` (`canvas.truchet`, `gl.shader-truchet`) — was `2`
- [ ] `glitch` (`canvas.image-glitch`, `image.glitch-transition`, `text.glitch`) — was `2`

---

## 3. Structural Standards Missing From Previous Corpora (Enforced on Every Scene)
- [ ] Mobile-first `390×844` → `768×1024` → `1440×900` enterprise desktop (`0px` overflow across all 3 viewports)
- [ ] Svelte `5.60.2` `{@attach}` + `{const x = $derived(y)}` (zero `{@const`, zero Svelte 4 / SK2 leaks)
- [ ] Deterministic unmount teardown (`0` leaked RAF ticks proven by `verify_scene.mjs`)
- [ ] Human visual approval on both `1440×900` desktop and `390×844` mobile renders before entering `data/sft/`
