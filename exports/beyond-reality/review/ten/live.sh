set -eu
cd /private/tmp/sakae9
grep 'Installed ' final.log
env WORKERS=8 node play.cjs >play.log 2>&1 &
p=$!
node ui.cjs >ui-live.log 2>&1 &
q=$!
node check.cjs >links.log 2>&1 &
r=$!
wait "$p"
wait "$q"
wait "$r"

