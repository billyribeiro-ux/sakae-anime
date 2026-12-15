set -eu
export pnpm_config_verify_deps_before_run=false
vp build
cp -R edition/_app build/
cp edition/index.html edition/200.html build/

