#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="$HOME/.local/share/vite-plus/bin:$PATH"
export pnpm_config_verify_deps_before_run=false
url=http://127.0.0.1:4322/
function folio_gallery_available() {
  local title
  title=$(/usr/bin/curl --noproxy '*' -fSs --max-time 2 "${url}evidence.html" 2>/dev/null) || return 1
  [[ "$title" == *"Folio III · Evidence"* ]]
}
if folio_gallery_available; then
 /usr/bin/open "$url"
 exit
fi
vp preview --config preview.ts --host 127.0.0.1 --port 4322 --strictPort --bypass-lock &
preview=$!
for attempt in {1..50}; do
 if folio_gallery_available; then
  /usr/bin/open "$url"
  break
 fi
 sleep .2
done
wait "$preview"
