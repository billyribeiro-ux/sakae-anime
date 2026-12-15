set -eu
cd /private/tmp/sakae9
python3 base.py "$1"
cd "$1/app"
export pnpm_config_verify_deps_before_run=false NODE_OPTIONS="--max-old-space-size=12288"
pnpm exec svelte-kit sync
vp check --no-fmt src
pnpm exec tsc --noEmit
vp build
