set -eu
export pnpm_config_verify_deps_before_run=false
mkdir -p audit build
pnpm exec svelte-kit sync >audit/sync.log 2>&1
vp check src >audit/check.log 2>&1
pnpm exec tsc --noEmit >audit/types.log 2>&1
vp test run >audit/tests.log 2>&1
if [ -f audit/player/player.js ] && [ -f audit/lib/cinema/draw.js ]; then
  cp audit/player/player.js static/soft-player.js
  for group in cinema rail ocean botany orbit metropolis kites aviary regatta; do
    if [ -f "audit/lib/$group/draw.js" ]; then cp "audit/lib/$group/draw.js" "static/soft-$group.js"; fi
  done
fi
vp build >audit/build.log 2>&1
if [ "${STAGE_ONLY:-0}" = 1 ]; then exit 0; fi
cp -R edition/_app build/
cp edition/index.html edition/200.html build/
cp static/* build/
echo 'Gallery bundled'
