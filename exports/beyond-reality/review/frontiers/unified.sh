set -e
python3 collect.py "$@"
cd workers/101/verifiers/harness
export pnpm_config_verify_deps_before_run=false
export NODE_OPTIONS="--max-old-space-size=12288"
pnpm exec svelte-kit sync
vp check --no-fmt src > ../../../../ulint.log 2>&1
pnpm exec tsc --noEmit > ../../../../utsc.log 2>&1
vp build > ../../../../ucompile.log 2>&1
