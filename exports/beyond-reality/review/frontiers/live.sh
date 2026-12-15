set -eu
cd /private/tmp/sakae8
node play.cjs >liveplay.log 2>&1 &
walk=$!
node check.cjs >http.log 2>&1 &
http=$!
node matrix.cjs live >live-matrix.log 2>&1 &
matrix=$!
node test.cjs >live.log 2>&1 &
test=$!
node filters.cjs live >live-filters.log 2>&1
node preview.cjs >live-preview.log 2>&1
wait $matrix
wait $http
wait $test
wait $walk
tail -3 liveplay.log
cat http.log live.log live-preview.log
node timelive.cjs >timed.log 2>&1
python3 report.py >proof.log 2>&1
cat proof.log
