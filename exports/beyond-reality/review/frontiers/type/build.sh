set -e
python3 probe.py "$@"
cd probe
export pnpm_config_verify_deps_before_run=false
pnpm exec svelte-kit sync
vp check --no-fmt src
pnpm exec tsc --noEmit
vp build
