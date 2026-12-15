set -e
cd /private/tmp/sakae6
python3 finalbuild.py "$@"
cd workers/100/verifiers/harness
export pnpm_config_verify_deps_before_run=false
pnpm exec svelte-kit sync
vp check --no-fmt src > ../../../../lint.log 2>&1
pnpm exec tsc --noEmit > ../../../../tsc.log 2>&1
vp build > ../../../../compile.log 2>&1
