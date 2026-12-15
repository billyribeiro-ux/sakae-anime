set -e
export pnpm_config_verify_deps_before_run=false
pnpm exec svelte-kit sync
vp check src
pnpm exec tsc --noEmit
vp build
cp -R edition/_app build/
cp edition/index.html edition/200.html build/
