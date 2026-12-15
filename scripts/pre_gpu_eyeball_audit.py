#!/usr/bin/env python3
"""Fail-closed $0 Pre-GPU Eyeball & Shortcut Audit for Sakae-Anime (Dec 11, 2026 Standard).
Usage: python3 scripts/pre_gpu_eyeball_audit.py <data_dir>
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

BANNED_TELLS = (
    "false alarm",
    "avoided fixing",
    "misclassif",
    "speculative_style_nit",
    "speculative_contract_guess",
    "despite clean",
    "guessing unshown",
    "using legacy svelte 4",
    "rubber-stamp",
    "invented",
    "fabricated",
    "nitpick",
)

GOLD_DOC_LEAKS = {
    "plain_vite": r"defineConfig[^;\n]*from ['\"]vite['\"]",
    "plain_vitest": r"from ['\"]vitest['\"]",
    "old_app_env": r"\$app/environment",
    "old_app_stores": r"\$app/stores",
    "old_lib": r"\$lib/",
    "old_at_const": r"\{@const\b",
    "svelte4_slot": r"<slot[\s>]",
    "svelte4_on": r"\bon:click\b",
    "svelte4_export_let": r"\bexport\s+let\s+",
    "svelte_config": r"svelte\.config\.(?:js|ts)",
    "tailwind": r"tailwindcss|@tailwindcss",
    "lucide": r"lucide-svelte|@lucide",
    "svelte_check": r'"svelte-check"',
    "banned_npm_cli": r"\b(?:npm\s+(?:install|i|ci|run|exec|create|init|add|remove|uninstall|update|test|start|build|pkg|publish)|npx\s+|yarn\s+(?:add|install|run|dlx|create|dev|build)|bun\s+(?:add|install|run|x|create|dev|build))\b",
    "banned_lockfile": r"\b(?:package-lock\.json|yarn\.lock|bun\.lockb?)\b",
}


def skel(txt: str) -> str:
    txt = re.sub(r"\b[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}\b", "<ENT>", txt)
    txt = re.sub(r"`[^`]{1,40}`", "<CODE>", txt)
    return re.sub(r"\d+", "<N>", txt)[:350]


def get_msg(obj):
    if isinstance(obj, list):
        return obj[-1]
    return obj if isinstance(obj, dict) else {"content": str(obj)}


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/pre_gpu_eyeball_audit.py <data_dir>")
        return 2

    d = Path(sys.argv[1])
    sft_t_path = d / "sft_train.jsonl"
    sft_v_path = d / "sft_valid.jsonl"

    if sft_t_path.exists() and sft_v_path.exists():
        sft_t = [json.loads(l) for l in sft_t_path.read_text().splitlines() if l.strip()]
        sft_v = [json.loads(l) for l in sft_v_path.read_text().splitlines() if l.strip()]

        for dom in sorted({r.get("domain", r.get("eval_bucket", "all")) for r in sft_v}):
            ts = {
                skel(" ".join(str(m.get("content", "")) for m in r["messages"] if m["role"] == "assistant"))
                for r in sft_t
                if r.get("domain", r.get("eval_bucket", "all")) == dom
            }
            vs = [
                skel(" ".join(str(m.get("content", "")) for m in r["messages"] if m["role"] == "assistant"))
                for r in sft_v
                if r.get("domain", r.get("eval_bucket", "all")) == dom
            ]
            overlap = sum(1 for x in vs if x in ts) / max(1, len(vs))
            print(f"[SFT CLONE] domain={dom:22s} valid_in_train={overlap:.1%} ({sum(1 for x in vs if x in ts)}/{len(vs)})")
            assert overlap < 0.25, f"FAIL: {dom} valid skeleton cloning {overlap:.1%} >= 25%"

        # Benchmark Brand Leakage Guard (reads benchmarks/FREEZE_MANIFEST.json if present)
        manifest_path = Path(__file__).resolve().parent.parent / "benchmarks" / "FREEZE_MANIFEST.json"
        blocked_brands = []
        if manifest_path.exists():
            blocked_brands = json.loads(manifest_path.read_text()).get("blocklisted_brands_never_in_training", [])

        for r in sft_t:
            is_think = r.get("mode", "think") == "think"
            full_row_text = " ".join(str(m.get("content", "")) for m in r["messages"])
            for brand in blocked_brands:
                assert not re.search(rf"\b{re.escape(brand)}\b", full_row_text, re.I), (
                    f"FAIL: frozen benchmark brand '{brand}' leaked into SFT row {r.get('id')}"
                )
            for m in r["messages"]:
                if m.get("role") != "assistant":
                    continue
                c, rc = str(m.get("content", "")), str(m.get("reasoning_content") or "")
                if is_think and not (rc.strip() or re.search(r"<think>\s*\S", c)):
                    raise AssertionError(f"FAIL: empty <think> in think-mode SFT row {r.get('id')}")
                for name, pat in GOLD_DOC_LEAKS.items():
                    assert not re.search(pat, c), f"FAIL: Dec-11-2026 gold leak '{name}' in {r.get('id')}"

        # Inventiveness & Anti-Cliche Diversity Audit (visual_world <= 12%, teacher_model <= 45% when n >= 100)
        worlds = Counter(r["visual_world"] for r in sft_t if r.get("visual_world"))
        if worlds:
            w_total = sum(worlds.values())
            top_w, top_wc = worlds.most_common(1)[0]
            top_w_share = top_wc / w_total
            print(f"[VISUAL WORLDS] tagged={w_total}/{len(sft_t)} unique={len(worlds)} top={top_w} ({top_w_share:.1%})")
            if w_total >= 100:
                assert top_w_share <= 0.12, f"FAIL: visual_world '{top_w}' share {top_w_share:.1%} > 12% (template collapse risk)"
        teachers = Counter(r["teacher_model"] for r in sft_t if r.get("teacher_model"))
        if teachers:
            t_total = sum(teachers.values())
            top_t, top_tc = teachers.most_common(1)[0]
            top_t_share = top_tc / t_total
            print(f"[TEACHER MIX] tagged={t_total}/{len(sft_t)} unique={len(teachers)} top={top_t} ({top_t_share:.1%})")
            if t_total >= 100:
                assert top_t_share <= 0.45, f"FAIL: teacher_model '{top_t}' share {top_t_share:.1%} > 45% (single-teacher tic risk)"

    for dp_name in ("divpo_train.jsonl", "train_rlvr_pairs.jsonl"):
        dp = d / dp_name
        if not dp.exists():
            continue
        drows = [json.loads(l) for l in dp.read_text().splitlines() if l.strip()]
        ch_sev, rj_sev = Counter(), Counter()
        tells, ch_empty_t, rj_empty_t = 0, 0, 0
        for r in drows:
            ch = get_msg(r.get("chosen_messages", r.get("chosen")))
            rj = get_msg(r.get("rejected_messages", r.get("rejected")))
            cc, crc = str(ch.get("content", "")), str(ch.get("reasoning_content") or "")
            rc, rrc = str(rj.get("content", "")), str(rj.get("reasoning_content") or "")
            if r.get("mode", "think") == "think":
                if not (crc.strip() or re.search(r"<think>\s*\S", cc)):
                    ch_empty_t += 1
                if not (rrc.strip() or re.search(r"<think>\s*\S", rc)):
                    rj_empty_t += 1
            if any(t in (rc + " " + rrc).lower() for t in BANNED_TELLS):
                tells += 1
            for name, pat in GOLD_DOC_LEAKS.items():
                assert not re.search(pat, cc), f"FAIL: Dec-11-2026 leak '{name}' in {dp_name} chosen {r.get('id')}"
            for m in re.finditer(r'"severity"\s*:\s*"(\w+)"', cc):
                ch_sev[m.group(1)] += 1
            for m in re.finditer(r'"severity"\s*:\s*"(\w+)"', rc):
                rj_sev[m.group(1)] += 1
        print(f"[{dp_name}] n={len(drows)} tells={tells} empty_think=(ch:{ch_empty_t}, rj:{rj_empty_t})")
        assert tells == 0, f"FAIL: {tells} meta-confessional rejected tells"
        assert ch_empty_t == 0 and rj_empty_t == 0, f"FAIL: empty <think> in {dp_name}"
        assert (not rj_sev) or set(ch_sev) == set(rj_sev), f"FAIL: severity shortcut ch={dict(ch_sev)} vs rj={dict(rj_sev)}"

    print("PRE-GPU EYEBALL AUDIT: PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
