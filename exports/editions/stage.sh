set -eu
export pnpm_config_verify_deps_before_run=false
mkdir -p audit/next60
export DIVISION="$1" FOLIO_ONLY="$1" FOLIO_ROWS="audit/next60/$1.json"
export FOLIO_OFFSET=$(python3 -c "from library import directions; print(2500*directions.index('$1'))")
python3 catalog.py
vp build --config films.ts >audit/lib-$1.log 2>&1
python3 publish.py "$1"
node check.cjs "$1" >audit/run-$1.log 2>&1 &
testpid=$!
WORKERS=6 node proof.cjs "$1" >audit/$1.log 2>&1
tail -1 audit/$1.log
wait $testpid
tail -1 audit/run-$1.log
