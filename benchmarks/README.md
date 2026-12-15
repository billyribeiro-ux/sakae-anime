# Sakae-Anime Frozen Cinema & Enterprise UX Benchmark (`v1`)

**Status:** **FROZEN** (`benchmarks/cinema_benchmark_v1.jsonl`)  
**SHA-256:** Locked in [`FREEZE_MANIFEST.json`](./FREEZE_MANIFEST.json)  
**Rule:** **NEVER** train on these prompts, their `30` fictional brands, or their scenes. Any training file containing a blocklisted benchmark brand automatically fails `scripts/pre_gpu_eyeball_audit.py`.

## Stratification (`30` Prompts Exact)
- **Tiers:** `10 × T1` (`BM-01`..`BM-10`), `10 × T2` (`BM-11`..`BM-20`), `10 × T3` (`BM-21`..`BM-30`)
- **Visual Worlds:** Exact **`3` prompts per visual world** across all `10` worlds (`1 × T1`, `1 × T2`, `1 × T3` each)
- **Responsive Viewports Tested on Every Prompt:** `390×844` (mobile-first base), `768×1024` (tablet), `1440×900` (standard enterprise desktop)
- **Eval Protocol:**
  1. Run `$0` zero-shot baseline on `/Users/billyribeiro/models/qwen4-35b-a3b`.
  2. Score SFT checkpoints at `500 → 1,000 → 1,500 → 2,000` unique verified files (`1.0` epoch).
  3. Generate `k = 3` seeds per prompt to measure **inventiveness** (mean pairwise cross-seed DINOv2 similarity `<= 0.78`).
  4. **Ship Gates:** Technical pass rate `>= 80%`, blind side-by-side visual win rate vs. base `Qwen4-35B-A3B` `>= 80%`, cross-seed DINOv2 `<= 0.78`, `finish_reason == "length"` `<= 2%`.
