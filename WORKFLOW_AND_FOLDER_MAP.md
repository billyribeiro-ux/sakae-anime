# Sakae-Anime — Build Order & Folder Map

Follow this exact order from **Step 1 → Step 5**. Do not skip ahead or drop unverified files into `data/sft/`.

## Working directory and model exports

Open `~/model-data-bank/projects/sakae-anime` directly. Create scenes in the department folders under `inbox/`. The shared verifier dependencies live in `verifiers/harness/`, alongside `live_preview_harness/`, `live_preview_harness_user/` and `scene_preview/`.

The bank reads the source datasets here. Its scene harvester checks the full verdict and source hash. The bank keeps record mappings, verification holds, near matches and the external Drive inventory under `../../reports/sakae-anime/`. Review the evidence again after source or Gold changes. The Drive inventory records metadata and the real storage path.

Use the bank's `scripts/bank_export.py` with `recipes/sakae_anime.json` from the bank root to produce an on-demand split in a separate output directory. Check the export receipt before use. Keep generated model splits outside the source folders.

## Exact 5-Step Build Order

1. **Step 1 — Freeze the 30-Prompt Benchmark (`benchmarks/`) & Run `$0` Baseline**
   - `benchmarks/cinema_benchmark_v1.jsonl` holds `30` unseen prompts (`10 × T1`, `10 × T2`, `10 × T3` across all `14` departments and all `10` visual worlds — `3` per world).
   - `benchmarks/FREEZE_MANIFEST.json` locks the SHA-256 hash and the `30` blocklisted brand names so zero training files can ever leak a benchmark scene.
   - Run a `$0` zero-shot baseline on `/Users/billyribeiro/models/qwen4-35b-a3b` before any fine-tuning.

2. **Step 2 — Build the `pnpm` + `vite-plus` + Chromium Verifier Harness (`verifiers/`)**
   - Single-command automated verifier using `pnpm` and `vite-plus` (`vp`) ONLY (zero `npm`/`npx`/`yarn`/`bun`).
   - Runs on every candidate file:
     ```bash
     pnpm exec svelte-kit sync && vp check && pnpm exec tsc --noEmit && vp build
     ```
     plus `svelte-autofixer` (`0` issues) and Playwright Chromium filmstrip verification across **`390×844`**, **`768×1024`**, and **`1440×900`** (non-zero motion delta, WebGL canvas `>= 60%` host rect when required, `0px` horizontal overflow at all 3 viewports, `CLS <= 0.05`, `0` console/page/WebGL errors, `0` leaked RAFs/WebGL contexts on unmount, `prefers-reduced-motion: reduce` settled frame).

3. **Step 3 — Drop Raw Teaching Files Into `inbox/` (Any Teacher Model)**
   - Generate files using **Claude, Gemini, GPT, or curated human code** following [`inbox/PROMPT_GENERATION_SPEC.md`](./inbox/PROMPT_GENERATION_SPEC.md) (no single teacher `> 45%`, no single visual world `> 12%`).
   - Drop raw files into the matching department folder under `inbox/`:
     - `inbox/01_kinetic_typography/` (`130`)
     - `inbox/02_scroll_choreography_pinned_cinema/` (`150`)
     - `inbox/03_glsl_shaders_image_planes/` (`200`)
     - `inbox/04_3d_worlds_camera_flights_postprocessing/` (`160`)
     - `inbox/05_gpu_particles_fluids_canvas/` (`130`)
     - `inbox/06_svg_architectural_morph/` (`100`)
     - `inbox/07_micro_interactions_pointer_physics/` (`120`)
     - `inbox/08_drag_inertia_flip_morphs/` (`95`)
     - `inbox/09_preloaders_curtains_menus_view_transitions/` (`95`)
     - `inbox/10_enterprise_admin_ui_ux_workflows/` (`160`)
     - `inbox/11_cross_domain_experimental_mashups/` (`160`)
     - `inbox/12_vlm_visual_critique_upgrade/` (`200`)
     - `inbox/13_sveltekit_3_5_motion_shells/` (`200`)
     - `inbox/14_multiturn_repair_and_honesty/` (`100`)
   - Nothing in `inbox/` is trusted until it passes `verifiers/`.

4. **Step 4 — Admit Verified Files Into `data/sft/` & Pass `$0` Pre-GPU Audit**
   - Promote ONLY `100%` verifier-passing files into `data/sft/sft_train.jsonl` + `data/sft/sft_valid.jsonl` (and real Chromium desktop `1440×900` + mobile `390×844` renders into `data/renders/`).
   - Run `python3 scripts/pre_gpu_eyeball_audit.py data/sft` — must print `PASS` (checks skeleton cloning, empty `<think>`, Dec 11 2026 doc leaks, `npm` ban, visual-world `<= 12%` cap, teacher `<= 45%` cap, and `0` benchmark brand leakage) and eyeball 3 raw rows per split verbatim.

5. **Step 5 — Train Stage A (`trainer/`) → Real On-Policy Stage B (`data/rlvr/`) → Export (`exports/`)**
   - Train `1.0`-epoch SFT checkpoints at **`500 → 1,000 → 1,500 → 2,000`** unique verified files on `Qwen/Qwen4-35B-A3B`.
   - Harvest **`150–250` real on-policy failure pairs** from `sft_anchor` into `data/rlvr/train_rlvr_pairs.jsonl` and run gentle Stage B RLVR (preserving creative entropy).
   - Stage MLX exports in `exports/mlx_candidates/`, pass all 3 ship gates (`>= 80%` technical pass, `>= 80%` blind visual win rate vs. base `Qwen4-35B-A3B`, `k=3` cross-seed DINOv2 similarity `<= 0.78`), then swap atomically into `/Users/billyribeiro/models/`.

---

## Quick Folder Map

| Folder | Purpose |
|---|---|
| `benchmarks/` | Frozen 30-prompt Cinema & Enterprise UX Benchmark (`cinema_benchmark_v1.jsonl`, `FREEZE_MANIFEST.json`) + zero-shot baseline results |
| `verifiers/` | Automated `pnpm` + `vite-plus` (`vp`) + Playwright multi-viewport (`390×844`, `768×1024`, `1440×900`) verifier harness |
| `inbox/` | Drop zone for raw teacher outputs (14 department folders) + `PROMPT_GENERATION_SPEC.md` |
| `data/sft/` | Verified Stage A training/validation JSONL files (`sft_train.jsonl`, `sft_valid.jsonl`) |
| `data/renders/` | Real Chromium desktop (`1440×900`) & mobile (`390×844`) screenshots/filmstrips for VLM critique pairs |
| `data/rlvr/` | Real on-policy failure → verified fix pairs harvested from `sft_anchor` (Stage B) |
| `trainer/` | `Qwen/Qwen4-35B-A3B` LoRA training scripts & locked hyperparams |
| `scripts/` | `$0` pre-GPU audit (`pre_gpu_eyeball_audit.py`) and dataset utilities |
| `exports/` | Candidate MLX exports tested before any swap into `/Users/billyribeiro/models/` |
