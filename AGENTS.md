# Sakae-Anime — Agent Operating Contract

**Mission:** Fine-tune **`Qwen/Qwen4-35B-A3B`** into a dedicated **Hollywood-Cinematic Motion, WebGL/GLSL & High-Craft Svelte `5.60.2` Specialist** (no backend bloat).

## Mandatory Pre-Code Rule
Read [`DISTINGUISHED_ENGINEER_POST_TRAINING_PLAYBOOK_2026_12_11.md`](./DISTINGUISHED_ENGINEER_POST_TRAINING_PLAYBOOK_2026_12_11.md), [`CURRICULUM_AND_STACK_SPEC_2026_12_11.md`](./CURRICULUM_AND_STACK_SPEC_2026_12_11.md), [`WORKFLOW_AND_FOLDER_MAP.md`](./WORKFLOW_AND_FOLDER_MAP.md), and [`SAKAE_ANIME_LOCK.json`](./SAKAE_ANIME_LOCK.json) **before writing any code, dataset generator, training config, or eval script**.

## Core Rules (Fail-Closed)
1. **Strict `vite-plus` (`vp`) + `pnpm` Only — Zero `npm`:** Use `pnpm` (`pnpm install`, `pnpm add`, `pnpm exec`, `pnpm-lock.yaml`) and `vite-plus` (`vp dev`, `vp check`, `vp test run`, `vp build`, `vp preview`) exclusively. Never use or emit `npm`, `npx`, `yarn`, `bun`, `package-lock.json`, `yarn.lock`, or `bun.lock*`.
2. **Live Official Docs Only (Dec 11, 2026):** Verify Svelte `5.60.2` and SvelteKit `3.5.2` syntax via `@sveltejs/mcp` + `svelte-autofixer`. Zero legacy leaks (`$lib/`, `$app/environment`, `$app/stores`, `{@const`, `svelte.config.*`, `from 'vite'`, `from 'vitest'`, `<slot`, `on:click`, `export let`, `$:`, `svelte-check`, `tailwindcss`, `lucide`).
3. **Scope & Inventiveness Discipline (`2,000` SFT Files across 14 Departments — 85 / 10 / 5):**
   - **85% (`1,700` files)** Pure Motion, Cinema, WebGL, **Enterprise / Admin UI/UX & Interactive Workflows (`160` — frontend UI/UX only, zero server code)**, **Cross-Domain Experimental Mashups (`160`)**, and `1:1` VLM Visual Critique → Upgrade Pairs (`200`) — all in clean Svelte `5.60.2` + Vanilla CSS/OKLCH.
   - **10% (`200` files)** SvelteKit `3.5.2` motion-ready frontend shells (`+layout.svelte` / `+page.svelte` route transitions, responsive editorial & admin workspaces, `#lib/*`, `$app/state`, `{@attach}`, `{#snippet}`/`{@render}`, clean unmount teardown).
   - **5% (`100` files)** Multi-turn compile/render/responsive self-repair (`70`) + tool-honesty anchor (`30`).
   - **0% Server/Infra Backend Code** (no Rust, SQLx, Drizzle, Postgres, Better Auth servers, Docker, Cloudflare Workers APIs, PR auditing).
   - **Anti-Cliché Diversity Caps:** Spread creative rows across all 10 `visual_worlds` (`<= 12%` per world) and blend multiple frontier teachers (`<= 45%` per teacher). Every motion `<think>` must state the invented physical/visual metaphor, responsive `390×844` → `1440×900` plan, and easing/shader math.
4. **Always Mobile-First + `1440×900` Enterprise Desktop Responsive (In Every Prompt & Every File):**
   - Every generation prompt MUST explicitly require mobile-first CSS (`390×844` base → `768×1024` tablet → **`1440×900` standard enterprise desktop**), `>= 44×44px` touch targets, `@media (hover: hover) and (pointer: fine)` guards, `100dvh` framing, fluid `clamp()` type, and `0px` horizontal overflow at all 3 viewports.
5. **Every Single Teaching File Must Pass Real Verification:** `pnpm exec svelte-kit sync`, `vp check`, `pnpm exec tsc --noEmit`, `vp build`, `svelte-autofixer` (`0` issues), real Chromium filmstrip rendering across **`390×844`**, **`768×1024`**, and **`1440×900`** (non-zero motion delta, non-blank WebGL `>= 60%` host rect, `0` leaked RAFs/WebGL contexts on unmount, `0` console/page/WebGL errors, `CLS <= 0.05`, `0px` overflow on all 3 viewports), and compact single-shot budget (`~1,200–2,800` tokens).
6. **Zero Synthetic Tells & Mandatory Pre-GPU Audit (`$0`):** Run `python3 scripts/pre_gpu_eyeball_audit.py data/sft` (and `data/rlvr`) and inspect 3 raw rows per split verbatim before any GPU launch.
7. **One Variable at a Time & Entropy Protection:**
   - Freeze `benchmarks/` (`30` unseen Cinema & Enterprise UX Benchmark briefs: `10 × T1`, `10 × T2`, `10 × T3`) **before** training, and run a `$0` zero-shot baseline on `/Users/billyribeiro/models/qwen4-35b-a3b` first.
   - Train and locally gate **Stage A (`sft_anchor`, strictly `1.0` epoch)** at checkpoints `500 → 1,000 → 1,500 → 2,000`.
   - Build **Stage B (`data/rlvr/`, `150–250` pairs)** ONLY from **real on-policy failures** harvested from `sft_anchor` (gentle KL so creative entropy is preserved).
8. **Production Safety:** Never write to `/Users/billyribeiro/models/` directly. Export to `exports/mlx_candidates/`, pass all independent gates (technical pass `>= 80%`, blind visual win rate `>= 80%`, `k=3` cross-seed DINOv2 similarity `<= 0.78`), swap atomically, and prove the live state by reading the receipt on disk.
9. **On Any Failure:** Consult Section 5 (*Symptom → Root Cause → Exact Fix*) of `DISTINGUISHED_ENGINEER_POST_TRAINING_PLAYBOOK_2026_12_11.md` before proposing a rebuild.
