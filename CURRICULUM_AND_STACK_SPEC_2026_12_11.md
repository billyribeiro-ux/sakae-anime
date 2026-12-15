# Sakae-Anime — Complete Animation Curriculum & Verified Stack Spec
**Base Model:** `Qwen/Qwen4-35B-A3B` (`/Users/billyribeiro/models/qwen4-35b-a3b`)  
**Verified Against Live Official Docs & Package Registry:** **December 11, 2026**  
**Toolchain Policy:** **`vite-plus` (`vp`) + `pnpm` ONLY** — **ZERO `npm`, `npx`, `yarn`, or `bun`**  
**Goal:** Dedicated Hollywood-cinematic animation, motion choreography, WebGL/GLSL shader, and high-craft Svelte `5.60.2` / SvelteKit `3.5.2` specialist.

---

## 1. Locked Stack & Live-Verified Versions (Dec 11, 2026)

Every package version below was verified live against the official JS package registry and `@sveltejs/mcp` on **Dec 11, 2026**.

> **Strict `vite-plus` (`vp`) + `pnpm` Only Policy:**
> - **Install / add / exec:** `pnpm install`, `pnpm add`, `pnpm add -D`, `pnpm exec` (lockfile: `pnpm-lock.yaml` ONLY).
> - **Dev / lint / format / test / build / preview:** `vp dev`, `vp check`, `vp test run`, `vp build`, `vp preview`.
> - **Full verify pipeline:** `pnpm exec svelte-kit sync && vp check && pnpm exec tsc --noEmit && vp test run && vp build`.
> - **Hard ban:** Never emit or run `npm`, `npx`, `yarn`, `bun`, `package-lock.json`, `yarn.lock`, `bun.lock`, or `bun.lockb`.

### 1.1 Core Framework, Compiler & Toolchain
| Package / Tool | Pinned Version | Role & Dec 11, 2026 Rule |
|---|---:|---|
| `node` | `26.15.0` (LTS) | Local JS runtime |
| `pnpm` | `12.18.0` (`12.x`) | Only allowed package manager (`pnpm-lock.yaml` ONLY; `0` npm/npx/yarn/bun) |
| `svelte` | `5.60.2` | Runes (`$state`, `$derived`, `$effect`, `$props`, `$bindable`), `{const x = $derived(y)}` / `{let x = $state(init)}` declaration tags, `{@attach}`, `createContext<T>()` 3-tuple `[get, set, has]`, `{#snippet}`/`{@render}`, `<svelte:boundary>`, `hydratable()`, `mount()` |
| `@sveltejs/kit` | `3.5.2` | `vite.config.ts` ONLY (`@sveltejs/kit/vite`), `#lib/*` via `package.json` `imports`, `$app/env`, `$app/state` (`ReadonlyURL`), `$app/paths` (`asset`/`resolve`), `$app/navigation` (`goto(..., { shallow, replace })`, `refreshAll`), `@sveltejs/kit/hooks`, `@sveltejs/kit/params`, `extends "$app/tsconfig"` |
| `@sveltejs/vite-plugin-svelte` | `7.3.3` | Svelte Vite integration |
| `vite-plus` (`vp`) | `1.10.0` | Unified toolchain: `import { defineConfig } from 'vite-plus'`; verify with `pnpm exec svelte-kit sync && vp check && pnpm exec tsc --noEmit && vp test run && vp build` |
| `vite` (`@voidzero-dev/vite-plus-core`) | `8.4.2000` | Required `vite-plus@1.10.0` alias in `package.json`: `"vite": "npm:@voidzero-dev/vite-plus-core@8.4.2000"` (plain `vite@8.4.2` breaks `vp build`; never import `defineConfig` from plain `'vite'`) |
| `typescript` | `7.1.1-rc` | Native TS7 required by `@sveltejs/kit@3.5.2` (`^7.1.0` peer; registry `latest` tag is `7.0.2` — always pin via `pnpm add -D typescript@7.1.1-rc`) |
| `oxlint` / `oxfmt` | `1.97.0` / `0.82.0` | Built into `vp check` |
| `vitest` | `5.1.2` | Test runner via `vp test run` |
| `@sveltejs/adapter-static` | `4.0.1` | Static / SPA builds |
| `@sveltejs/adapter-node` | `6.0.7` | Node SSR builds |
| `@sveltejs/adapter-cloudflare` | `10.0.0` | Edge deploys (`cloudflare.config.ts`, `cloudflare:workers`) |

### 1.2 Motion, Choreography & Timing Libraries
| Package | Pinned Version | Role & Notes |
|---|---:|---|
| **`gsap`** | **`3.15.1`** | Primary choreography engine. Includes **all official plugins free**: `ScrollTrigger`, `ScrollSmoother`, `Flip`, `SplitText`, `ScrambleTextPlugin`, `DrawSVGPlugin`, `MorphSVGPlugin`, `MotionPathPlugin`, `Draggable`, `InertiaPlugin`, `Observer`, `CustomEase`, `CustomWiggle`, `CustomBounce`, `TextPlugin`. Always wrap in `gsap.context()` and tear down cleanly on unmount (`ctx.revert(); gsap.globalTimeline.clear(); gsap.ticker.sleep();`). |
| **`lenis`** | **`1.3.30`** | Silky inertia smooth scrolling; always sync to `Tempus` or `gsap.ticker` (never duplicate uncoordinated RAF loops) and call `lenis.destroy()` on unmount. |
| **`tempus`** | **`1.0.0`** | Unified single `requestAnimationFrame` scheduler synchronizing Lenis, GSAP, Three.js/OGL, and custom physics loops with deterministic unsubscribe on unmount. |
| **`motion`** | **`15.0.2`** | Lightweight WAAPI / spring physics alternative for micro-interactions and hardware-accelerated compositor animations. |
| **`waapi-easing`** | **`1.0.3`** | Custom spring/cubic-bezier linear() curves for native Web Animations API and CSS transitions. |
| **`canvas-confetti`** (`@types/canvas-confetti`) | **`1.9.4`** (`1.9.0`) | Celebratory physical burst micro-effects. |
| **`matter-js`** (`@types/matter-js`) | **`0.20.0`** (`0.20.2`) | Real 2D rigid-body physics (gravity, collisions, falling typography, interactive pill/badge stacks). |
| **`animejs`** | **`5.0.1`** | Lightweight timeline, stagger, spring, WAAPI, and SVG motion engine alongside GSAP. |
| **`lottie-web`** | **`5.13.0`** | Vector After Effects / Bodymovin JSON motion playback in product & enterprise UIs. |
| **Native Web Platform APIs** | Built-in (`2026`) | CSS Scroll-Driven Animations (`animation-timeline: scroll() / view()`, `animation-range`), View Transitions API (`document.startViewTransition` + SvelteKit `onNavigate`), `@starting-style` + `transition-behavior: allow-discrete`, `@property` typed CSS custom properties, CSS Anchor Positioning, Container Queries, `oklch()` / `color-mix()`. |

### 1.3 WebGL, WebGPU, 3D, GLSL Shaders & Generative Libraries
| Package | Pinned Version | Role & Notes |
|---|---:|---|
| **`three`** (`@types/three`) | **`0.187.0`** (`0.187.0`) | Full 3D worlds, `ShaderMaterial`, `InstancedMesh`, `Points`, PBR/HDRI lighting, GLTF `AnimationMixer`, `WebGLRenderer`, plus `WebGPURenderer` & TSL (Three Shading Language) node materials. Always dispose geometries, materials, textures, render targets, and renderer on unmount. |
| **`ogl`** | **`1.0.11`** | Ultra-lightweight WebGL engine ideal for shared-canvas DOM-synced image planes, hover shaders, liquid distortion, and framed GPU particle stages (`renderer.gl.getExtension('WEBGL_lose_context')?.loseContext()` on cleanup). |
| **`curtainsjs`** | **`8.1.6`** | DOM-to-WebGL image & video plane shader engine (`curtains.dispose()` on unmount). |
| **`pixi.js`** | **`8.23.0`** | High-speed 2D WebGL/WebGPU sprite, filter, and displacement rendering engine (`app.destroy(true)` on unmount). |
| **`postprocessing`** | **`6.39.6`** | High-performance merged screen-space pass chains: selective Bloom, Depth of Field (bokeh), Vignette, Chromatic Aberration, Film Grain, Tone Mapping, SSAO. |
| **`simplex-noise`** | **`4.0.3`** | Fast 2D/3D/4D simplex noise for CPU flow fields, terrain displacement, and organic motion. |
| **`gl-matrix`** | **`3.4.4`** | Zero-overhead vec/mat/quat math for raw WebGL2 / Canvas 2D / OGL camera rigs. |
| **`three-mesh-bvh`** | **`0.10.1`** | Fast raycasting & spatial collision acceleration on high-poly 3D scenes. |
| **`troika-three-text`** | **`0.54.0`** | Crisp SDF 3D typography rendered directly inside Three.js / WebGL scenes. |
| **Raw GLSL ES 3.00 / Canvas 2D** | Built-in | Custom vertex & fragment shaders (FBM, domain warping, SDF raymarching, volumetric rays, caustics, FBO ping-pong GPU compute trails). |

### 1.4 UI Craft, Icons, Media & Verification
| Package | Pinned Version | Role |
|---|---:|---|
| **Vanilla Scoped CSS** | Built-in | Required styling policy (OKLCH palettes, `@property`, `@starting-style`, native CSS nesting, fluid `clamp()` typography). |
| `bits-ui` | `2.24.0` | Headless accessible primitives (dialogs, tabs, popovers) styled with custom motion. |
| `runed` | `0.38.0` | Svelte 5 rune utilities (`useIntersectionObserver`, `useResizeObserver`, `ElementSize`, etc.). |
| `phosphor-svelte` / `@iconify/svelte` | `3.1.1` / `5.2.5` | Allowed icon libraries (plus bespoke inline SVG). |
| `@sveltejs/enhanced-img` | `1.0.1` | Responsive optimized editorial imagery. |
| `lightweight-charts` | `5.4.0` | High-craft animated financial/telemetry charts when needed in editorial/data scenes. |
| `d3-shape` / `d3-scale` (`@types/*`) | `3.2.1` / `4.0.3` (`3.2.0` / `4.0.9`) | Precision SVG curves, splines, radial/stream graphs, and custom enterprise data visualizations. |
| `valibot` | `1.6.0` | Lightweight runtime schema validation for interactive UI controls/configs. |
| `@playwright/test` / `playwright-core` | `1.66.0` | Headless Chromium filmstrip rendering, motion-delta verification, RAF leak detection, CLS/overflow/error auditing. |

### 1.5 Hard Bans (Zero Tolerance in Gold SFT & RLVR `chosen`)
- **Banned package managers, runners & lockfiles:** `npm` (`npm install`, `npm run`, `npm exec`, `npm create`, etc.), `npx`, `yarn`, `bun`, `package-lock.json`, `yarn.lock`, `bun.lock`, `bun.lockb`. Use **`pnpm`** and **`vite-plus` (`vp`)** exclusively.
- **Banned packages:** `tailwindcss`, `@tailwindcss/*`, `tailwind-*`, `lucide`, `lucide-svelte`, `@lucide/svelte`, `svelte-check`.
- **Banned legacy syntax:** `svelte.config.js/ts`, `from 'vite'`, `from 'vitest'`, `$lib/`, `$app/environment`, `$app/stores`, `$env/static/*`, `$env/dynamic/*`, `$service-worker`, `pushState(`, `replaceState(`, `invalidateAll(`, `resolveRoute(`, `./.svelte-kit/tsconfig.json`, `export let`, `$:`, `on:click`, `<slot`, `createEventDispatcher`, `{@const `.
- **Out of scope (`0%` server/infra backend code):** Rust backends, SQLx, Drizzle, Postgres migrations, Better Auth servers, Docker, Cloudflare Workers backend APIs, PR-audit JSON pipelines. *(**NOTE:** **Admin / Enterprise UI/UX, Dashboards, Flows & Interactive Workflows** ARE included as pure frontend UI/UX motion craft using typed Svelte 5 state / fixture data — zero backend server code.)*

---

## 2. Complete Inventive Cinema & Enterprise UX Curriculum (`2,000` Unique Verified SFT Files)

Target mix: **85% Pure Motion / Cinema / WebGL / Enterprise Admin UX / Mashups / VLM (`1,700` files) · 10% SvelteKit `3.5.2` Motion Shells (`200` files) · 5% Multi-Turn Repair & Tool-Honesty Anchor (`100` files) = `2,000` Total**.

| # | Curriculum Department | Target Files | Share | Motion Tier | Specific Animation Types & Techniques Covered | Primary Libraries |
|---|---|---:|---:|---|---|---|
| **1** | **Kinetic Typography & Editorial Text** | **130** | `6.5%` | `T1–T2` | Masked char/word/line entrances (`SplitText`), scattering & reassembling headlines, sine/stagger letter waves, text-on-path (`MotionPathPlugin`), scramble/glitch/typewriter/speak-in (`ScrambleTextPlugin`), variable-font weight/width/slant hover choreography, tabular odometers & count-ups, Swiss/editorial poster reveals | `gsap` (`SplitText`, `ScrambleTextPlugin`, `MotionPathPlugin`, `CustomEase`), Vanilla CSS |
| **2** | **Scroll Choreography & Pinned Cinema** | **150** | `7.5%` | `T2` | `ScrollTrigger` scrubbed multi-act timelines, pinned theatrical chapters, stacking & peeling card decks, zoom-through scale portals, seamless horizontal scroll runs, Lenis+Tempus scroll-velocity skew/stretch/parallax, pure CSS Scroll-Driven Animations (`animation-timeline: scroll()/view()`), sticky chapter waypoints & progress indicators | `gsap` (`ScrollTrigger`, `ScrollSmoother`), `lenis`, `tempus`, CSS Scroll-Driven |
| **3** | **Hollywood GLSL Fragment Shaders & Image Planes** | **200** | `10.0%` | `T3` | Shared single-canvas `OGL` / `Three.js` DOM-synced image planes: hover lens refraction, scroll-velocity cloth/wave distortion, RGB chromatic aberration, cinematic 35mm film grain + anamorphic lens flare, volumetric god-rays, domain-warped FBM / simplex atmospheric fog, SDF raymarched shapes, image transitions (dissolve, displacement map, glitch, directional wipe, pixelate, ripple), liquid-metal drops melting into headlines | `ogl`, `three`, Raw GLSL ES 3.00, `gsap` (uniform tweening), `simplex-noise` |
| **4** | **3D Worlds, Camera Flights & Post-Processing** | **160** | `8.0%` | `T3` | Scroll-driven 3D spline camera flights through spirals/galleries/corridors, PBR + HDRI/PMREM studio lighting, `InstancedMesh` (10k+ choreographed meshes), GLTF `AnimationMixer` clip crossfades, `postprocessing` chains (selective bloom, cinematic DOF bokeh, vignette, filmic tone mapping, SSAO), raycasted 3D hover/click (`three-mesh-bvh`), 3D SDF typography (`troika-three-text`), WebGPU/TSL node shader equivalents | `three`, `postprocessing`, `three-mesh-bvh`, `troika-three-text`, `gl-matrix`, `gsap` |
| **5** | **GPU Particle Systems, Fluids & Generative Canvas** | **130** | `6.5%` | `T3` | Curl-noise & vector flow-field streams, GPU `Points` + custom shaders morphing between 3D silhouettes/typography, FBO ping-pong GPU compute motion trails, pointer-reactive fluid/repulsion/attraction fields, spatial-grid constellation networks, atmospheric embers/smoke/rain/dust motes, interactive confetti bursts | `three` (`Points`, FBO), `ogl`, `simplex-noise`, `canvas-confetti`, Canvas 2D |
| **6** | **SVG, Architectural Line & Morph Craft** | **100** | `5.0%` | `T1–T2` | `DrawSVGPlugin` precision hairline schematics, signatures & architectural reveals, `MorphSVGPlugin` seamless organic icon/blob/logo morphs, `MotionPathPlugin` orbital & bezier trajectories, SVG `feTurbulence`/`feDisplacementMap` gooey & heat-shimmer filters, kinetic generative grids | `gsap` (`DrawSVGPlugin`, `MorphSVGPlugin`, `MotionPathPlugin`), inline SVG |
| **7** | **Micro-Interactions, Pointer Physics & Tactile UI** | **120** | `6.0%` | `T1–T2` | Magnetic buttons & cards (`gsap.quickTo`), 3D perspective tilt + dynamic specular sheen, radial cursor spotlights, directional fill sweeps, press ripples, spring-damped cursor followers, cursor image trails, proximity-reactive element fields, kinetic label rolls, ink-draw underlines, touch-safe hover guards (`@media (hover: hover)`) | `gsap` (`quickTo`, `CustomEase`), `motion`, `waapi-easing`, Vanilla CSS |
| **8** | **Drag, Inertia & Shared-Element `Flip` Morphs** | **95** | `4.75%` | `T2` | `Flip` shared-element layout transitions (thumbnail grid → full-bleed cinema stage, live filter/sort reflows, floating tab pills), `Draggable` + `InertiaPlugin` throw tracks, velocity-reactive endless marquees & carousels, draggable physical card stacks, swipe-to-dismiss sheets, `Observer` wheel/touch/drag gesture paging | `gsap` (`Flip`, `Draggable`, `InertiaPlugin`, `Observer`), `bits-ui` |
| **9** | **Preloaders, Curtains, Menus & View Transitions** | **95** | `4.75%` | `T1–T2` | Theatrical split-curtain & iris/shutter preloaders, counter-to-stage reveal sequences, staggered full-screen editorial menus, top-layer dialogs/drawers (`@starting-style` + `transition-behavior: allow-discrete`), native View Transitions API morphs | `gsap`, View Transitions API, `@starting-style`, `bits-ui` |
| **10** | **Enterprise / Admin UI/UX, Workspaces & Interactive Workflows** | **160** | `8.0%` | `T1–T2` | Responsive `1440×900` enterprise desktop + mobile-first (`390×844`) admin shells, collapsible sidebars & bottom nav sheets, `⌘K` command palettes, `Flip`-animated data tables/filters/kanban boards, split-pane detail inspectors, multi-step wizard & onboarding flows, visual node/pipeline workflow builders (animated bezier connectors + drag), live telemetry/KPI dashboards (`lightweight-charts`), optimistic action states & stacked toast choreography *(pure frontend UI/UX — zero backend server code)* | `gsap` (`Flip`, `Draggable`), `bits-ui`, `runed`, `lightweight-charts`, `valibot`, `phosphor-svelte`, `@starting-style` |
| **11** | **Cross-Domain Experimental Mashups & Inventive Cinema** | **160** | `8.0%` | `T3` | Original multi-technique hybrids that recombine 3+ disciplines into cohesive Awwwards/film-title experiences: e.g., kinetic SDF typography dissolving into GPU curl-noise particles driven by Lenis scroll velocity + pointer refraction; 3D camera flight emerging out of an architectural `DrawSVG` schematic into a `Flip`-morphed editorial reel; custom procedural physics & optical illusions | Combined `gsap`, `lenis`, `tempus`, `three`, `ogl`, Raw GLSL, `postprocessing`, SVG |
| **12** | **VLM Visual Critique → Cinematic & Responsive UX Upgrade Pairs** | **200** | `10.0%` | `T1–T3` | `1:1` unique Chromium rendered screenshots/filmstrips across both **`1440×900` desktop** and **`390×844` mobile** showing concrete flaws (flat lighting, blank/clipped WebGL canvas, stiff linear easing, broken mobile stacking/overflow, cramped enterprise hierarchy, low APCA contrast) → visual `<think>` critique → surgical upgrade to cinema/enterprise grade | Frozen VLM tower + real Chromium renders (`data/renders/`) |
| **13** | **SvelteKit `3.5.2` Motion-Ready Multi-Route Shells** | **200** | `10.0%` | `T2–T3` | Persistent shared `OGL`/`Three.js` canvas surviving route swaps, `+layout.svelte` Lenis + `ScrollTrigger` teardown/re-init across `onNavigate`, responsive `1440×900` / mobile-first editorial & admin workspace layouts, `#lib/*`, `$app/state`, `{@attach}`, `{#snippet}`/`{@render}`, `vite.config.ts` (`vite-plus` + `@sveltejs/kit/vite`) | `@sveltejs/kit 3.5.2`, `svelte 5.60.2`, `vite-plus 1.10.0`, `gsap`, `lenis`, `ogl`, `bits-ui` |
| **14** | **Multi-Turn Build → Render → Self-Repair & Honesty** | **100** | `5.0%` | `T1–T3` | Real `forge-acp` trajectories: write scene/workspace → run `vp check`/`pnpm exec tsc --noEmit`/`vp build` + multi-viewport Chromium capture (`390×844` & `1440×900`) → catch real TS7/GLSL/leaked-RAF/responsive-overflow error → `edit_file` fix → re-verify green (`70` rows) + concise tool-honesty / refusal anchors (`30` rows) | `forge-acp` tools, `vite-plus`, `pnpm`, `playwright` |
| | **TOTAL STAGE A SFT** | **2,000** | **`100%`** | | **85% Motion/Cinema/WebGL/Admin-UX/Mashups/VLM (`1,700`) · 10% SvelteKit Shells (`200`) · 5% Repair/Honesty (`100`)** | |
| | **STAGE B RLVR** | **150–250** | | | **Real on-policy failure pairs harvested from `sft_anchor` (gentle KL — fix errors without crushing creative entropy)** | |
| | **FROZEN BENCHMARK** | **30** | | | **Held-out Cinema & Enterprise UX Benchmark (`10 × T1`, `10 × T2`, `10 × T3`, tested at `390×844`, `768×1024`, `1440×900`) — never trained on** | |

### 2.1 Inventiveness & Anti-Cliché Guardrails (Mandatory)

Volume only produces inventiveness when **every file adds a distinct visual world, physical metaphor, and math architecture**. To prevent template collapse ("the same AI look"), enforce all 4 rules on every batch:

1. **10 Visual Worlds — Hard `<= 12%` Cap Per Aesthetic:** Tag every creative SFT row with `visual_world` and distribute across all 10 worlds (no single world may exceed `12%` of the dataset):
   - `35mm_cinema_noir` (warm tungsten, anamorphic depth, subtle film grain)
   - `swiss_editorial_print` (high-contrast paper/ink, strict poster grids, hairline rules)
   - `museum_warm_alabaster` (gallery light, warm stone/ivory, sculptural serif poise)
   - `kinetic_brutalism` (monolithic typography, stark geometry, percussive snap physics)
   - `liquid_chrome_optics` (refraction, specular glass/metal, caustics)
   - `architectural_concrete_brass` (deep shadow planes, raw concrete, warm brass accents)
   - `japanese_wabi_sabi` (asymmetric calm, ink bleed, organic deceleration)
   - `organic_botanical_fluid` (biomorphic displacement, curl-noise drift, earth/sage OKLCH)
   - `aerospace_telemetry_hud` (precision vector schematics, crisp instrument kinematics)
   - `iridescent_chromatic_light` (spectral dispersion, volumetric stage rays, optical color)
2. **Multi-Teacher Blending (`<= 45%` From Any Single Teacher):** Tag every row with `teacher_model` and blend outputs across multiple frontier teachers (e.g., Claude + Gemini + GPT + curated human references). No single teacher may exceed `45%` of the dataset so `sakae-anime` never memorizes one model's stylistic tics.
3. **Creative Direction Inside `<think>`:** Every motion/cinema file's `<think>` must explicitly invent (a) the **physical/visual metaphor** (how the scene *feels* and moves), (b) the **easing/timing/shader math** derived from that metaphor, (c) reduced-motion/WebGL fallback, and (d) unmount teardown.
4. **Preserve Creative Entropy During Training:** Train SFT for **`1.0` epoch** (never over-cook to 2–3 epochs) and keep Stage B RLVR gentle (only fixing verified compile/render/leak failures — never heavy RL that collapses output diversity).

### 2.2 Mandatory Mobile-First, Multi-Device & `1440×900` Enterprise Layout Contract (Required in Every Prompt & Every File)

Every prompt used to generate or evaluate teaching files **MUST explicitly include** this layout and responsiveness contract — never omit it:

- **Primary Enterprise Desktop Viewport:** **`1440×900`** (with graceful fluid scaling up to `1920×1080` and ultrawide via `max-width` / `clamp()` / CSS Grid & Container Queries — zero stretched void or clipped panels).
- **Mobile-First CSS Architecture:** Author base styles for **`390×844` mobile** first, then progressively enhance with `@media (min-width: 768px)` (`768×1024` tablet) and `@media (min-width: 1200px)` (`1440×900` enterprise desktop) plus `@container` queries for reusable panels/cards.
- **Touch & Device Safety:**
  - Minimum **`44×44px`** interactive tap targets on touch viewports.
  - Wrap hover-only / magnetic / custom-cursor effects in `@media (hover: hover) and (pointer: fine)` (or `gsap.matchMedia()`) so touch devices never get stuck hover states.
  - Scale WebGL/particle density and cap `devicePixelRatio <= 2` cleanly on mobile viewports (`390×844`) so mobile stays smooth without dropping frames.
  - Use dynamic viewport units (`100dvh`, `svh`) instead of broken `100vh` on mobile, and honor `env(safe-area-inset-*)` where pinned bars/drawers meet screen edges.
- **Zero Overflow Gate Across All 3 Viewports:** Headless Chromium verifies **`0px` horizontal overflow** (`scrollWidth <= innerWidth`) and **`CLS <= 0.05`** at **`390×844`**, **`768×1024`**, AND **`1440×900`**.

> **Standard Prompt Suffix (Inject Into Every File-Generation Prompt):**  
> *"Build mobile-first and fully device-responsive across `390×844` mobile, `768×1024` tablet, and `1440×900` standard enterprise desktop (`0px` horizontal overflow at every viewport, `>= 44px` touch targets, `@media (hover: hover) and (pointer: fine)` pointer guards, `100dvh` safe framing, fluid `clamp()` typography, and `prefers-reduced-motion: reduce` support). Use Svelte `5.60.2`, SvelteKit `3.5.2`, `vite-plus` (`vp`), `pnpm` only (zero `npm`), and Vanilla Scoped CSS / OKLCH (zero Tailwind)."*

---

## 3. Mandatory Per-File Quality & Teardown Standards

Every single teaching file admitted into `data/sft/` (from **any** teacher — Claude Opus 5.5, Gemini 4, GPT-6.2, or human references) must satisfy **all 8 invariants**:

1. **Zero Compile/Lint/Autofixer Errors:** Passes `vp check`, `pnpm exec tsc --noEmit`, `vp build`, and `svelte-autofixer` (`issues: []`).
2. **Real Verified Motion:** Headless Chromium filmstrip proves non-zero visual/transform delta across `t=0s → t=0.5s → t=1.5s` and/or scroll `0% → 50% → 100%`; WebGL canvases occupy `>= 60%` of host rect with non-flat pixel variance.
3. **Mobile-First + `1440×900` Enterprise Responsive Proof:** Verified in headless Chromium at **`390×844`**, **`768×1024`**, and **`1440×900`** with **`0px` horizontal overflow**, `CLS <= 0.05`, touch-safe `>= 44px` controls, and hover/pointer guards on touch.
4. **Zero Leaks on Unmount:** Every component cleanly releases all resources inside `$effect` / `{@attach}` cleanup returns:
   - GSAP: `ctx.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); gsap.globalTimeline.clear(); gsap.ticker.sleep();`
   - Lenis / Tempus: `lenis.destroy();` / unsubscribe handle
   - Three.js / OGL: dispose geometries, materials, textures, render targets, `renderer.dispose()` / `loseContext()`, `cancelAnimationFrame(rafId)`, remove resize/pointer listeners.
5. **Reduced-Motion & WebGL Resilience:** Honors `prefers-reduced-motion: reduce` (clean static settled frame, `0` jank) and provides an accessible real `<img>` / poster fallback when WebGL is unavailable or context is lost.
6. **Performance Discipline:** Animate GPU-composited properties (`transform`, `opacity`, `clip-path`, shader uniforms) — never thrash layout (`top`/`left`/`width`/`height` in per-frame loops); cap `devicePixelRatio <= 2`; pause loops when `document.hidden` or off-screen (`IntersectionObserver`).
7. **Compact Token Density & Natural `<think>`:** Single-shot targets stay within **`1,200–2,800` tokens** with concise, non-empty `<think>` covering creative physical metaphor, responsive `390×844` → `1440×900` layout strategy, easing/timing/shader math, and unmount teardown.
8. **Visual & Structural Diversity:** Normalized code-skeleton uniqueness `>= 70%`, `< 25%` per-domain train→valid skeleton overlap (`0` `1.0`-Jaccard matches), and rendered screenshot DINOv2 `intra_max <= 0.85`.

---

## 4. Frozen 30-Prompt Cinema Benchmark (`benchmarks/`) & "Enough Files" Stopping Rule

Create and **freeze** `30` unseen prompts in `benchmarks/` **before** any training (never train on their brands, scenes, or prompts):
- **10 × `T1`** (Kinetic typography, SVG draw/morph, micro-interactions, preloaders/menus)
- **10 × `T2`** (Scroll-pinned storytelling, Lenis+Tempus, `Flip` shared-element morphs, `Draggable` inertia, SvelteKit `3.5.2` route transitions)
- **10 × `T3`** (GLSL image-plane shaders, volumetric/film-grain WebGL stages, 3D spline camera flights + `postprocessing`, GPU morphing particles)

**Exact Stopping Rule ("How do I know I have enough teaching files?"):**
1. Run zero-shot baseline on `/Users/billyribeiro/models/qwen4-35b-a3b`.
2. Train `1.0`-epoch SFT checkpoints at **`500 → 1,000 → 1,500 → 2,000` unique verified files** and score on the frozen 30-prompt Cinema Benchmark.
3. Measure **inventiveness** directly: sample **`k = 3`** generations per benchmark prompt and verify **cross-seed visual diversity** (mean pairwise DINOv2 similarity across the 3 seeds **`<= 0.78`** — proving the model invents genuinely different creative concepts instead of repeating one template).
4. Stop adding SFT files early only when both quality AND inventiveness flatten (**`< 3%` gain** from the last `+500` unique files) or remaining failures are execution slips rather than missing craft.
5. Harvest **`150–250` real on-policy RLVR failure pairs** from `sft_anchor` and run `1.0`-epoch gentle RLVR (verify cross-seed diversity does not regress).
6. **Ship only when:** technical pass rate **`>= 80%`** (single-shot) AND blind side-by-side visual win rate vs. base `Qwen4-35B-A3B` **`>= 80%`** AND cross-seed DINOv2 similarity **`<= 0.78`**.
