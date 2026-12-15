set -eu
cd /private/tmp/sakae9/glide/app
export pnpm_config_verify_deps_before_run=false NODE_OPTIONS="--max-old-space-size=12288"
pnpm exec svelte-kit sync
vp check --no-fmt src
pnpm exec tsc --noEmit
vp build
