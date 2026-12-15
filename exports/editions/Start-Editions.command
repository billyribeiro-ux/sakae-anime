#!/bin/zsh
set -eu
cd "${0:A:h}"
export pnpm_config_verify_deps_before_run=false
export PATH="$HOME/.local/share/vite-plus/bin:$PATH"
function editions_live() {
 /usr/bin/curl --noproxy '*' --fail --silent --max-time 3 http://127.0.0.1:4324/checks.json | /usr/bin/grep -q '"projects":60000'
}
if ! editions_live; then
 vp preview --config preview.ts --host 127.0.0.1 --port 4324 --strictPort --bypass-lock &
fi
for attempt in {1..80};do
 if editions_live;then /usr/bin/open http://127.0.0.1:4324/;break;fi
 sleep .2
done
wait
