set -eu
export pnpm_config_verify_deps_before_run=false
pnpm exec svelte-kit sync
vp check --no-fmt src
pnpm exec tsc --noEmit
vp build
mkdir -p build
cp -R edition/_app build/
cp edition/index.html edition/200.html build/
if [ -f static/evidence.html ] || [ ! -f build/index.json ]; then
  cp -R static/. build/
fi
