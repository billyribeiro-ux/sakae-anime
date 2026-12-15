set -e
cd /private/tmp/sakae8
python3 finalbuild.py "$@"
cd workers/102/verifiers/harness
export NODE_OPTIONS="--max-old-space-size=12288"
export pnpm_config_verify_deps_before_run=false
pnpm exec svelte-kit sync
vp check --no-fmt src > ../../../../lint.log 2>&1
pnpm exec tsc --noEmit > ../../../../tsc.log 2>&1
vp build > ../../../../compile.log 2>&1
