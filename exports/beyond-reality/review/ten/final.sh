set -eu
cd /private/tmp/sakae9
sh show.sh >show/log 2>&1 &
pending=$!
sleep 2
node verify.cjs >verify.log 2>&1
wait "$pending"
python3 ship.py ship

