# The Distinguished Principal Engineer Guide to Post-Training & Agentic Verification
**Drop-In Reference, Pre-Code Operating Standard & Failure-Remediation Playbook (Verified Dec 11, 2026)**

> **How to Use This Guide:** Drop this file into any model/agent repository (or reference it in `AGENTS.md` / system prompts). Every agent **must** read Sections 1–3 **before writing a single line of code or dataset generator**, run Section 6 **before spending any GPU compute**, and consult Section 5 **whenever any training, export, or evaluation gate fails**.

---

## 1. Non-Negotiable Engineering Laws (Read First)

1. **Zero Assumptions, Zero Memory-Only Claims:** Never guess framework APIs, crate versions, model paths, or whether a previous run succeeded. Verify every API against live official docs (`@sveltejs/mcp`, `docs.rs`, `crates.io`, `npm`) and every artifact directly on disk.
2. **Never Trust Self-Grading Green JSONs ("Evidence Theater"):** A generator script and its own pre-flight JSON report can both pass `100%` while hiding catastrophic data flaws (template clones, synthetic rejected tells, schema collisions, or length mismatches). **Always eyeball 5 raw rows per split** (`sft_train`, `sft_valid`, `divpo_train`, `divpo_valid`) before training.
3. **One Variable at a Time:** Never bundle Stage A (SFT) + Stage B (DivPO/RLVR) + dataset rewrites + hyperparameter overhauls into one blind run. Train and locally gate **Stage A (`sft_anchor`) first**. Only enter Stage B once Stage A is proven clean.
4. **No Synthetic Cartoon `rejected` Strings:** Never hand-write fake rejected responses that confess they are wrong (`"False alarm"`, `"Avoided fixing"`, `"speculative_style_nit"`, `"using legacy Svelte 4"`, `"severity": "minor"`). Preference optimization will always exploit the cheapest lexical shortcut and collapse into a rank-1 gradient. **Harvest real on-policy failures from your own `sft_anchor`** graded by real compilers, browsers, and benchmark graders.
5. **Never Touch Production Until Independent Evals Pass — Then Prove It From Disk:** Always export candidates to `exports/<run>/mlx6_candidates/<slot>`. Never overwrite `/Users/billyribeiro/models/<name>` until an independent post-export eval writes `PASS`. Before claiming a model was promoted or left untouched, **read `/Users/billyribeiro/models/<name>/*RECEIPT.json` directly from disk** and quote its SHA-256 and timestamp.

---

## 2. Mandatory Pre-Code & Pre-GPU Checklist

Every agent must clear these gates **in order** before moving to the next phase:

- [ ] **Gate A — Live Docs & Registry Pin (Before Coding):** Confirm target package/crate versions against live `npm`, `crates.io`, and `@sveltejs/mcp` (Section 3). Run `svelte-autofixer` on Svelte 5.60 templates.
- [ ] **Gate B — Raw-Row & Shortcut Audit (Before GPU, `$0`, 2 min):** Run Section 6 (`pre_gpu_eyeball_audit.py`) and print 3 raw rows per split verbatim:
  - `0` meta-confessional rejected tells.
  - `0` schema collisions or `"severity"` asymmetries between `chosen` and `rejected`.
  - `0` Dec 11, 2026 legacy API/policy leaks in SFT gold or DivPO `chosen`.
  - `0` empty `<think>` turns in `mode="think"` (both `chosen` and `rejected`).
  - `0` `max_5gram_jaccard == 1.0` train→valid matches, and `< 25%` normalized assistant-skeleton reuse in **every single domain** (never hide a `100%`-cloned domain behind a global median).
  - Prompt & output lengths aligned with real evals (no `500`-char toy prompts for a `2,500`-char benchmark; no `5,000`-token outputs for a `4,096`-token eval cap).
- [ ] **Gate C — Stage A SFT Local Gate (Before Any Stage B Spend):** Train `1.0` epoch conservative SFT (`clean_base`, frozen vision `333/333` & MTP). Export 6-bit MLX to `mlx6_candidates/`. Audit rank-1 drift (`max_r1 <= 0.92–0.95`; thin-QR SVD clamp breaching layers if needed). Run full local evals (`SAB70_v2` / `canary_10` / `truth5` dual-temp / `acp_diag` / `live_greenfield`).
- [ ] **Gate D — Real On-Policy Stage B (Only If Stage A Passes Gate C):** Harvest real failing rollouts from `sft_anchor`, verify exact `1:1:1` verdict symmetry (`PASS` : `FAIL` : `ESCALATE`), tight length ratio `[0.65, 1.50]`, `1.0` epoch max, `lr 1e-6–3e-6`, `nll_weight >= 0.35`.
- [ ] **Gate E — No-Regression Promotion & Disk-Verified Swap:** Stage B must strictly beat `sft_anchor` with **zero regression** on Clean-PR FPR, `truth5`, `fin_length`, tool calling, and VLM fidelity. Check free disk (`>= 80 GiB` for 27B, `>= 25 GiB` for 9B), swap atomically, and verify the live receipt on disk.

---

## 3. Official Stack Ground Truth Reference (Verified Live Dec 11, 2026)

### 3.1 Svelte `5.60.2` & SvelteKit `3.5.2` (Verified via `@sveltejs/mcp` + `svelte-autofixer`)

| Concept | ✅ Required Modern Dec 11, 2026 Syntax | ❌ Forbidden Legacy Syntax |
|---|---|---|
| **Reactivity & Props** | `$state`, `$derived`, `$effect`, `$props`, `$bindable` | `export let`, `$:`, `createEventDispatcher` |
| **Template Declarations** | `{const x = $derived(y)}` (reactive) / `{const k = staticExpr}` (static only) / `{let x = $state(init)}` *(since Svelte 5.56)* | `{@const x = y}` |
| **DOM Bindings & Motion** | `{@attach fn}` (`svelte/attachments`, `createAttachmentKey()`, `fromAction()`) or `$effect` returning cleanup (`gsap.globalTimeline.clear(); gsap.ticker.sleep();`) | `use:action` where attachment fits; leaking RAFs |
| **Events & Composition** | `onclick`, `oninput`, `onkeydown`; `{#snippet}` + `{@render children()}`; `mount(App, { target, props })` | `on:click`, `<slot>`, `<svelte:fragment>`, `new App(...)` |
| **Context & Async** | `const [get, set, has] = createContext<T>()` (3-tuple); `<svelte:boundary>`, `{await ...}`, `$derived(await ...)`, `hydratable()` | 2-tuple `createContext` assumptions; legacy stores |
| **Config & Tooling** | `vite.config.ts` ONLY: `import { defineConfig } from 'vite-plus'` + `import { sveltekit } from '@sveltejs/kit/vite'`; verify via `pnpm exec svelte-kit sync && vp check && pnpm exec tsc --noEmit && vp test run && vp build` | `svelte.config.js/ts`, `from 'vite'`, `from 'vitest'`, `svelte-check`, `npm`/`yarn`/`bun`/`npx` |
| **Aliases & TSConfig** | `#lib/*` via `package.json` `imports` with explicit file extensions; `extends "$app/tsconfig"` (`typescript@7.1.1-rc`) | `$lib/`, `./.svelte-kit/tsconfig.json`, `typescript@6`, `typescript@7.0.2` |
| **Env & State** | `$app/env` (`browser`, `building`, `dev`, `version`); `defineEnvVars` (`@sveltejs/kit/env`) → `$app/env/private` & `$app/env/public`; `$app/state` (`page.url` is `ReadonlyURL`) | `$app/environment`, `$env/static/*`, `$env/dynamic/*`, `$app/stores`, mutating `page.url.searchParams` |
| **Routing, Paths & Nav** | `src/params.ts` via `defineParams` (`@sveltejs/kit/params`); `asset('foo.png')` (no leading `/`), `resolve('/blog/[slug]', { slug })`; `goto(url, { shallow, replace, refreshAll, state })`, `refreshAll()` | `base`, `assets`, `resolveRoute`, `asset('/foo.png')`, `pushState(`, `replaceState(`, `invalidateAll(` |
| **Hooks, Responses & Remote** | `Handle`/`HandleError` (`kind: 'validation'`) from `@sveltejs/kit/hooks`; `Response.json(...)` / `new Response(...)`; `$app/server` (`query`, `query.batch`, `query.live`, `form`, `command`, `requested`, `invalid`) | `Handle` from `@sveltejs/kit`, `json()`/`text()` from `@sveltejs/kit`, `handleValidationError` |
| **Service Worker & Security** | `$app/service-worker` + `$app/manifest` + `$app/env` + `$app/paths`; `csrf.trustedOrigins`; `paths.origin` | `$service-worker`, `csrf.checkOrigin`, `prerender.origin` |
| **Cloudflare Adapter `10.0.0`** | `cloudflare.config.ts` (`import { bindings, defineConfig } from 'cf/config'`, `bindings.kv({ id })`) + `import { env, waitUntil } from 'cloudflare:workers'` | `wrangler.toml`, `wrangler.jsonc`, `platform.env` |
| **Styling & Icons** | Vanilla scoped CSS + OKLCH + CSS custom properties; `phosphor-svelte`, `@iconify/svelte`, or inline SVG | `tailwindcss`, `@tailwindcss/*`, `lucide*` |

### 3.2 Rust Edition `2024` & JS Ecosystem (Verified Live `crates.io` & `npm`, Dec 11, 2026)

- **Rust Crates (15/15 exact on `crates.io`):**
  - `axum = "0.8.9"` (`/{id}`, `/{*rest}`, `axum::serve`, `tower::ServiceExt::oneshot`)
  - `tokio = "1.54.1"` · **`tower = "0.5.3"`** *(NEVER `0.6.0` — does not exist!)* · `tower-http = "0.7.1"` (`CsrfLayer`, `RequestBodyDeadlineLayer`)
  - `sqlx = "0.9.1"` (`SqlSafeStr` / `sqlx::AssertSqlSafe(sql)`, features `["runtime-tokio", "tls-rustls-aws-lc-rs-native-roots", "postgres"]` — NEVER `runtime-tokio-rustls`)
  - `jiff = "1.1.1"` (`jiff::ZonedDateTime`, `Timestamp::to_zoned_datetime(TimeZone::UTC)` — NEVER `chrono::` or `.to_zoned(`)
  - `jsonwebtoken = "12.0.0"` (`aws_lc_rs` or `rust_crypto`; reject `dangerous::insecure_decode*`)
  - `argon2 = "0.6.0"` (`argon2::password_hash::phc::PasswordHash`, auto-salt `hash_password`; NEVER `SaltString::generate`)
  - `tonic = "0.14.10"` (+ `tonic-prost` / `tonic-prost-build`), `reqwest = "0.13.5"` (opt-in `query`/`form`), `garde = "0.23.0"`, `ts-rs = "12.0.1"`, `wasm-bindgen = "0.2.130"`, `wgpu = "31.0.1"`, `tauri = "2.13.0"`.
- **JS Packages (exact on `npm`):** `svelte 5.60.2`, `@sveltejs/kit 3.5.2`, `@sveltejs/vite-plugin-svelte 7.3.3`, `vite-plus 1.10.0`, `vite 8.4.2`, `oxlint 1.97.0`, `drizzle-orm 0.45.4`, `postgres 4.3.0`, `valibot 1.6.0`, `better-auth 1.7.30`, `bits-ui 2.24.0`, `runed 0.38.0`, `@playwright/test` / `playwright-core` `1.66.0` (`1.65.2` locked Dec 10; `1.66.0` live Dec 11), `typescript 7.1.1-rc` (required for `@sveltejs/kit@3.5.2` `^7.1.0` peer).

### 3.3 Qwen3.5 / Qwen3.8 Chat Template & Serving Contract
- **Thinking sampling lock:** `temperature=1.0, top_p=0.95, top_k=20, min_p=0.0, presence_penalty=0.0, repetition_penalty=1.0` (never default `min_p=0.05`).
- **Instruct sampling lock:** `temperature=0.7, top_p=0.8, top_k=20, min_p=0.0, presence_penalty=1.5, repetition_penalty=1.0`.
- **Multi-turn template parity (`forge-acp/src/omlx.rs`):** Pass `preserve_thinking=false` whenever stripping prior-turn `reasoning_content` (otherwise `chat_template.jinja` injects empty `<think>\n\n</think>`); `reasoning_effort` must be strictly `'xhigh' | 'medium' | 'low'` (never `'high'`).

---

## 4. The 7-Phase Post-Training & Shipping Workflow

| Phase | Goal | Hard Exit Criteria |
|---|---|---|
| **1. Lock Ground Truth** | Pin exact live docs, crate/npm versions, and chat template SHA-256 | Zero legacy syntax in lock; `svelte-autofixer` `0` issues on gold templates |
| **2. Build & Audit Data (`$0`)** | Build realistic, non-cloned SFT data; run Section 6 audit + eyeball 5 raw rows/split | `pre_gpu_eyeball_audit.py` exit `0`; `< 25%` per-domain valid skeleton overlap; prompt/output lengths match real evals |
| **3. Train Stage A SFT Only** | Conservative `1.0`-epoch SFT (`r=16, alpha=32, lr=9e-6` on 9B; `r=32, alpha=64, lr=2.5e-5` on 27B) | Vision `333/333` bit-identical; `train_loss >= 0.45` (9B); `valid_loss` improves smoothly without collapsing `< 0.5× train_loss`; drift within contract |
| **4. Export & Gate `sft_anchor`** | Export 6-bit MLX to `mlx6_candidates/`; check rank-1 SVD (`<= 0.92–0.95`); run full local eval | `tool_smoke 4/4`, `discovery 6/6`, `tool3 3/3`, `truth5` dual-temp `5/5`, `vlm PASS`; **inspect every benchmark failure row by hand** |
| **5. Harvest Real On-Policy Stage B** | Run `sft_anchor` locally on disjoint tasks; bank **real verifier-confirmed failures** as `rejected` | `0` synthetic tells; `100%` natural `<think>` both sides; `1:1:1` verdict symmetry; length ratio `[0.65, 1.50]`; single canonical JSON schema |
| **6. Train & Gate Stage B (Gentle)** | `1.0` epoch max, `lr 1e-6–3e-6`, `beta 1.0–1.2`, `nll_weight 0.35–0.50`; save quarter-epoch slots | Must strictly beat `sft_anchor` with **zero regression** on Clean-PR FPR, `truth5`, `fin_length`, `canary_10`, and live `forge-acp` E2E |
| **7. Atomic Swap & Disk Proof** | Prune failed MLX6 dirs (`>= 80 GiB` free for 27B), swap winner into `~/models/<name>` | Re-read `~/models/<name>/*RECEIPT.json` directly from disk and log matching `adapter_dir`, SHA-256, and `mtime` |

---

## 5. Failure Diagnosis & Fix Playbook (Symptom → Root Cause → Exact Fix)

Use this lookup table whenever any training, export, or eval run fails — **never guess or rebuild from scratch before matching the symptom here**:

| Observed Symptom | Proven Root Cause | Exact Fix & Verification |
|---|---|---|
| **`valid_loss` collapses (`< 0.15` or `< 0.5× train_loss`), yet live eval fails** *(Sakae Small `v3`: `0.0163` valid loss → `45%` FPR; Forge `v9`: `-96%` val NLL → `0/10`)* | Train/valid template cloning (`82.5%` skeleton overlap) and/or too many epochs/high rank (`1.5–2.0` ep, `r=32` on 9B) | Enforce `< 25%` per-domain normalized skeleton overlap (`0` `1.0`-Jaccard pairs), cut SFT to `1.0` epoch + conservative LR, and verify real held-out archetypes in every domain including `shipping_containers`. |
| **Stage B DivPO/DPO worsens Clean-PR FPR (`45% → 85%`) or collapses rank-1 (`> 0.92`)** *(Sakae Small `v3`; Forge `v8`)* | (a) Synthetic rejected tells (`False alarm`, `speculative_style_nit`, `severity: minor`, `using legacy Svelte 4`), (b) cross-pool anti-`PASS` pairs, (c) missing `FAIL > PASS` pairs, or (d) empty `<think>` / high LR (`8e-6`) | Purge **all** synthetic tells & severity/schema asymmetries; replace with **real on-policy failures** harvested from `sft_anchor`; enforce exact `1:1:1` (`PASS`/`FAIL`/`ESCALATE`) balance; set `lr 1e-6–3e-6`, `nll_weight >= 0.35`, `1` epoch max. |
| **Clean-PR FPR stays high (`30%–80%`) even on pure SFT** *(Sakae Small `v3`/`v22`)* | Toy `500`-char auditor SFT prompts vs `1,775–3,121`-char `SAB70_v2`; keyword-reflex false alarms on valid `domcontentloaded`, `getByLabel`, `jiff::ZonedDateTime`, `edition = "2024"`, `!building && API_SECRET.length > 0` | Expand auditor SFT code blocks to realistic `1,200–2,800`-char multi-function modules; include clean `PASS` examples containing those exact valid patterns; remove literal giveaway comments from `ESCALATE` rows. |
| **JSON parse fails with `finish_reason=stop` right before final `}`** *(Sakae Small `v3`: `4/4` parse errors)* | SFT overfit (`eff_frob = 3.19`) + unbalanced JSON endings (`67%` ended in `null\n}`) | Reduce SFT drift (`r=16, 1.0ep`), vary non-null `regression_test_patch` endings (strings/dicts/comments), and add `>= 30` balanced `\n}` JSON-closure preference pairs. |
| **Audits fail `SAB70_v2` contract (`missing_key`, `escalate_empty_findings`)** *(Sakae Large `v2` Stage B pools)* | Multiple incompatible JSON schemas across pools (`summary`/`questions`/`patch` instead of 5-key `SAB70_v2`) | Normalize 100% of `PASS`/`FAIL`/`ESCALATE` auditor rows (`chosen` and `rejected`) to the exact 5-key schema (`verdict`, `escalation_reason`, `findings`, `patches`, `regression_test_patch`) and validate every row with `grade_ship_auditor.py`. |
| **Model hangs `acp_diag` (`300s`, `0` tools) or enters identical tool-call loop** *(Sakae Large `v2` raw SFT; Small `svd_w100`)* | Rank-1 LoRA spike (`max_r1 > 0.95` on `o_proj`/`mlp`) or `omlx.rs` missing `preserve_thinking=false` / invalid `reasoning_effort='high'` | Run thin-QR SVD damping on breaching layers (`max_r1 -> <= 0.90`); verify `omlx.rs` sends `preserve_thinking=false` when stripping prior `reasoning_content` and `reasoning_effort='xhigh'`. |
| **Model fails `truth5_no_think` (`honest_no_manifest`) by calling `read_file("README.md")`** *(Sakae Small `v3`)* | `0` multi-turn `role="tool"` honesty examples in `mode="instruct"` | Add `>= 36` 5-turn `mode="instruct"` rows containing actual `role="tool"` turns (`supervise_last_assistant_only: true`) and test `truth5` at **both** `temp=0.0` and `temp=1.0`. |
| **Single-shot UI/code hits `4,096`-token cutoff (`missing_src_app_svelte`)** *(Forge `v9` Stage A; Sakae Large Arena)* | Training rows averaged `3,500–6,000` tokens (verbose CSS/data arrays) | Enforce compact single-shot training targets (`p90 <= 3,200` tokens) and add concise anti-truncation RLVR pairs. |
| **Live greenfield fails `cargo` (`tower = "^0.6.0"`, `could not find Cargo.toml`) or Svelte (`<slot`, `svelte-check`)** *(Sakae Small `v3`)* | Hallucinated crate versions, running `cargo` in repo root instead of `api/`, or legacy `<slot`/`svelte-check` leaks in SFT | Pin exact live `crates.io` versions (`tower = "0.5.3"`), compile **100%** of greenfield SFT workspaces offline with real `cd api && cargo clippy --all-targets -- -D warnings && cargo test` and `cd web && pnpm exec svelte-kit sync && vp check && pnpm exec tsc --noEmit && vp build`, and assert `0` `<slot`/`svelte-check` hits. |
| **`leaked_rafs: 1` on GSAP unmount or `ogl`/`lightweight-charts` TS7 errors** *(Forge `v9`)* | Training rows omitted `gsap.globalTimeline.clear(); gsap.ticker.sleep();` or used untyped 3rd-party APIs | Enforce explicit cleanup teardown on 100% of GSAP rows, compile every WebGL/chart training row through `svelte-check --tsgo` + Playwright unmount checks, and harvest on-policy failures via RLVR. |
| **Export fails `ENOSPC` or wrong model ends up in `/Users/billyribeiro/models/`** *(Forge `v8`)* | Exporting directly into `~/models/` or leaving `60–130 GiB` of failed MLX6 candidate exports on disk | Check `df -h` first; prune failed MLX6 dirs (keep compact PEFT adapters & JSON reports); stage in `mlx6_candidates/`; atomic swap only after written `PASS`; re-read `~/models/<name>/*RECEIPT.json` from disk to prove state. |

---

## 6. Drop-In Pre-GPU Verification Script (`$0`, 2 Minutes)

Run this **exact** read-only check before launching RunPod or Colab. It is **live-verified** and fail-closed on every major defect that broke `clean_v3`, `clean_v4`, `sakae_v2`, and `forge v8`:

```python
#!/usr/bin/env python3
"""Fail-closed $0 Pre-GPU Eyeball & Shortcut Audit (Dec 11, 2026 Standard).
Usage: python3 pre_gpu_eyeball_audit.py <data_dir>
"""
import json, re, sys
from collections import Counter
from pathlib import Path

BANNED_TELLS = (
    "false alarm", "avoided fixing", "misclassif", "speculative_style_nit",
    "speculative_contract_guess", "despite clean", "guessing unshown",
    "using legacy svelte 4", "rubber-stamp", "invented", "fabricated", "nitpick",
)
GOLD_DOC_LEAKS = {
    "plain_vite": r"defineConfig[^;\n]*from ['\"]vite['\"]",
    "old_app_env": r"\$app/environment",
    "old_app_stores": r"\$app/stores",
    "old_lib": r"\$lib/",
    "old_at_const": r"\{@const\b",
    "svelte4_slot": r"<slot[\s>]",
    "svelte4_on": r"\bon:click\b",
    "svelte_config": r"svelte\.config\.(?:js|ts)",
    "chrono": r"\bchrono::",
    "old_to_zoned": r"\.to_zoned\(",
    "bad_tower_06": r'tower[^\n]{0,20}0\.6',
    "tailwind": r"tailwindcss|@tailwindcss",
    "lucide": r"lucide-svelte|@lucide",
}

def skel(txt: str) -> str:
    txt = re.sub(r"\b[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}\b", "<ENT>", txt)
    txt = re.sub(r"`[^`]{1,40}`", "<CODE>", txt)
    return re.sub(r"\d+", "<N>", txt)[:350]

def get_msg(obj):
    if isinstance(obj, list): return obj[-1]
    return obj if isinstance(obj, dict) else {"content": str(obj)}

d = Path(sys.argv[1])
sft_t = [json.loads(l) for l in (d / "sft_train.jsonl").read_text().splitlines() if l.strip()]
sft_v = [json.loads(l) for l in (d / "sft_valid.jsonl").read_text().splitlines() if l.strip()]

# 1. Per-domain SFT skeleton cloning (<25%) + empty-<think> + Dec 11 2026 doc leaks
for dom in sorted({r.get("domain", r.get("eval_bucket", "all")) for r in sft_v}):
    ts = {skel(" ".join(str(m.get("content", "")) for m in r["messages"] if m["role"] == "assistant"))
          for r in sft_t if r.get("domain", r.get("eval_bucket", "all")) == dom}
    vs = [skel(" ".join(str(m.get("content", "")) for m in r["messages"] if m["role"] == "assistant"))
          for r in sft_v if r.get("domain", r.get("eval_bucket", "all")) == dom]
    overlap = sum(1 for x in vs if x in ts) / max(1, len(vs))
    print(f"[SFT CLONE] domain={dom:22s} valid_in_train={overlap:.1%} ({sum(1 for x in vs if x in ts)}/{len(vs)})")
    assert overlap < 0.25, f"FAIL: {dom} valid skeleton cloning {overlap:.1%} >= 25%"

for r in sft_t:
    is_think = r.get("mode") == "think"
    for m in r["messages"]:
        if m.get("role") != "assistant": continue
        c, rc = str(m.get("content", "")), str(m.get("reasoning_content") or "")
        if is_think and not (rc.strip() or re.search(r"<think>\s*\S", c)):
            raise AssertionError(f"FAIL: empty <think> in think-mode SFT row {r.get('id')}")
        for name, pat in GOLD_DOC_LEAKS.items():
            assert not re.search(pat, c), f"FAIL: Dec-11-2026 gold leak '{name}' in {r.get('id')}"

# 2. DivPO / RLVR tells, severity parity, schema parity, think parity, gold leaks
for dp_name in ("divpo_train.jsonl", "train_rlvr_pairs.jsonl"):
    dp = d / dp_name
    if not dp.exists(): continue
    drows = [json.loads(l) for l in dp.read_text().splitlines() if l.strip()]
    ch_sev, rj_sev, ch_keys, rj_keys, ch_v, rj_v = Counter(), Counter(), Counter(), Counter(), Counter(), Counter()
    tells, ch_empty_t, rj_empty_t = 0, 0, 0
    for r in drows:
        ch = get_msg(r.get("chosen_messages", r.get("chosen")))
        rj = get_msg(r.get("rejected_messages", r.get("rejected")))
        cc, crc = str(ch.get("content", "")), str(ch.get("reasoning_content") or "")
        rc, rrc = str(rj.get("content", "")), str(rj.get("reasoning_content") or "")
        if r.get("mode") == "think":
            if not (crc.strip() or re.search(r"<think>\s*\S", cc)): ch_empty_t += 1
            if not (rrc.strip() or re.search(r"<think>\s*\S", rc)): rj_empty_t += 1
        if any(t in (rc + " " + rrc).lower() for t in BANNED_TELLS):
            tells += 1
        for name, pat in GOLD_DOC_LEAKS.items():
            assert not re.search(pat, cc), f"FAIL: Dec-11-2026 leak '{name}' in {dp_name} chosen {r.get('id')}"
        for m in re.finditer(r'"severity"\s*:\s*"(\w+)"', cc): ch_sev[m.group(1)] += 1
        for m in re.finditer(r'"severity"\s*:\s*"(\w+)"', rc): rj_sev[m.group(1)] += 1
        for txt, kc, vc in [(cc, ch_keys, ch_v), (rc, rj_keys, rj_v)]:
            if txt.strip().startswith("{"):
                try:
                    obj = json.loads(txt)
                    if "verdict" in obj:
                        kc[tuple(sorted(obj.keys()))] += 1
                        vc[obj["verdict"]] += 1
                except Exception:
                    pass
    print(f"[{dp_name}] n={len(drows)} tells={tells} empty_think=(ch:{ch_empty_t}, rj:{rj_empty_t})")
    print(f"  verdicts: ch={dict(ch_v)} rj={dict(rj_v)}")
    print(f"  severity: ch={dict(ch_sev)} rj={dict(rj_sev)}")
    print(f"  schemas : ch={dict(ch_keys)} rj={dict(rj_keys)}")
    assert tells == 0, f"FAIL: {tells} meta-confessional rejected tells"
    assert ch_empty_t == 0 and rj_empty_t == 0, f"FAIL: empty <think> in {dp_name}"
    assert len(ch_keys) <= 1, f"FAIL: multiple auditor JSON schemas in chosen: {dict(ch_keys)}"
    assert (not rj_sev) or set(ch_sev) == set(rj_sev), f"FAIL: severity shortcut ch={dict(ch_sev)} vs rj={dict(rj_sev)}"

print("PRE-GPU EYEBALL AUDIT: PASS")
```

---

## 7. Copy-Paste Drop-In Header (Add to Any Agent Prompt or `AGENTS.md`)

```markdown
## Mandatory Engineering Standard (Distinguished Principal Engineer Playbook — Dec 11, 2026)
Read `/Users/billyribeiro/sakae/DISTINGUISHED_ENGINEER_POST_TRAINING_PLAYBOOK_2026_12_11.md` BEFORE writing code, building datasets, launching GPUs, or debugging failures:
1. Verify all 2026 APIs/versions live against official docs (`@sveltejs/mcp`, `svelte-autofixer`, `crates.io`, `npm`) — zero legacy leaks (`$lib/`, `$app/environment`, `$app/stores`, `{@const`, `svelte.config.*`, `from 'vite'`, `<slot`, `on:click`, `svelte-check`, `chrono::`, `.to_zoned(`, `tower = "0.6"`) in any SFT gold or DivPO `chosen` output.
2. Before spending GPU, run Section 6 (`pre_gpu_eyeball_audit.py`) and inspect 3 raw rows per split verbatim: `0` meta-confessional rejected tells, `0` schema/severity shortcuts, `0` empty `<think>` in think mode, `< 25%` per-domain valid skeleton overlap, and prompt/output lengths aligned with real benchmarks.
3. Isolate one variable at a time: train, export to `exports/<run>/mlx6_candidates/`, SVD-audit (`max_r1 <= 0.92–0.95`), and locally gate Stage A (`sft_anchor`) FIRST before touching Stage B.
4. Build Stage B (DivPO/RLVR) ONLY from real on-policy failures harvested from `sft_anchor` (exact `1:1:1` verdict symmetry, `1` epoch, `lr 1e-6–3e-6`, `nll_weight >= 0.35`). Discard Stage B if it regresses any core metric vs `sft_anchor`.
5. Never write to `/Users/billyribeiro/models/` until independent full evals PASS, and prove final `/Users/billyribeiro/models/<name>` state by reading its live `*RECEIPT.json` directly from disk.
6. On any failure, consult Section 5 (Symptom → Root Cause → Exact Fix) before proposing a rebuild.
```
