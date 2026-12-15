#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="$HOME/.local/share/vite-plus/bin:$PATH"
export pnpm_config_verify_deps_before_run=false
function atlas_has_page() {
 /usr/bin/curl --silent --noproxy '*' --fail --max-time 3 "http://127.0.0.1:$1/$2" --output /dev/null
}
function atlas_serve_folder() {
 local port="$1" folder="$2" check="$3"
 if atlas_has_page "$port" "$check"; then return; fi
 if [ ! -f "$folder/index.html" ]; then echo "Missing local volume at $folder"; return; fi
 EDITION="$folder" vp preview --config preview.ts --host 127.0.0.1 --port "$port" --strictPort --bypass-lock &
}
atlas_serve_folder 4320 ../beyond-reality/site ten/release.json
atlas_serve_folder 4321 ../folio20/build evidence.html
atlas_serve_folder 4322 ../volume3/build evidence.html
atlas_serve_folder 4323 build evidence.html
for attempt in {1..60}; do
 if atlas_has_page 4323 evidence.html; then
   /usr/bin/open http://127.0.0.1:4323/
   break
 fi
 sleep .2
done
wait
