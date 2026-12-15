#!/bin/zsh
cd "${0:A:h}" || exit 1
export PATH="$HOME/.local/share/vite-plus/bin:$PATH"
url=http://127.0.0.1:4173/
ready() {
  local page
  page=$(/usr/bin/curl --noproxy '*' --max-time 2 -fs "$url") || return 1
  [[ "$page" == *'After<i'*'tide</i>'* || "$page" == *'Pelóren'* ]]
}
if ready; then
  echo "Aftertide is already running at $url"
  /usr/bin/open "$url"
  exit $?
fi
node scripts/preview_scene.mjs inbox/03_glsl_shaders_image_planes/SFT-03-O001 &
server=$!
trap 'kill -TERM "$server" 2>/dev/null; wait "$server"; exit 0' INT TERM HUP
for attempt in {1..60}; do
  kill -0 "$server" 2>/dev/null || break
  if ready; then
    echo "Aftertide is responding at $url — keep this window open. Press Ctrl+C to stop."
    /usr/bin/open "$url"
    break
  fi
  sleep 0.5
done
if (( attempt == 60 )) && ! ready; then
  echo "Could not confirm Aftertide at $url. Check the server output above."
fi
wait "$server"
result=$?
if (( result != 0 )); then
  echo "Server failed. The offline preview is at $PWD/verifiers/previews/Aftertide.html"
fi
exit "$result"
