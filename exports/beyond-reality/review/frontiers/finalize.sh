set -eu
cd /private/tmp/sakae8
python3 - <<'PY'
from package import *
assert len(scenes())==1600 and all(check(d)=='pass' for d in scenes())
for k in ('phone','desktop'):
 a=json.load(open('similarity.json'))[k]
 assert a['count']==1600 and not a['above_085'] and not a['previous_vs_new']['above_085']
assert [[r,str(d)] for r,d in collect()]==json.load(open('records.json'))
PY
touch finished stopscan donepreview
env PYTHONPATH=/private/tmp/repair14b/metrics ~/.local/share/uv/python/cpython-3.12-macos-aarch64-none/bin/python3 sim.py >sfinal.log 2>&1 &
sim=$!
env PYTHONPATH=/private/tmp/repair14b/metrics ~/.local/share/uv/python/cpython-3.12-macos-aarch64-none/bin/python3 motion.py >mfinal.log 2>&1 &
motion=$!
env PYTHONPATH=/private/tmp/repair14b/metrics ~/.local/share/uv/python/cpython-3.12-macos-aarch64-none/bin/python3 rolls.py final >rfinal.log 2>&1 &
rolls=$!
node tablet.cjs >tfinal.log 2>&1 &
tablet=$!
node thumb.cjs >thumbfinal.log 2>&1
python3 -c "from preview import preview;preview(False)"
wait $sim
wait $tablet
wait $rolls
wait $motion
cat sfinal.log mfinal.log rfinal.log tfinal.log thumbfinal.log
python3 package.py final >finalpack.log 2>&1
cat finalpack.log
test -f built101 && python3 deploy8.py
