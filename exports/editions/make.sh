set -eu
export pnpm_config_verify_deps_before_run=false
for group in "$@"; do
 DIVISION="$group" vp build --config films.ts >"audit/lib-$group.log" 2>&1
 python3 publish.py "$group"
 node check.cjs "$group" >"audit/run-$group.log" 2>&1 &
 pid=$!
 WORKERS=8 node proof.cjs "$group" >"audit/$group.log" 2>&1
 wait "$pid"
 tail -1 "audit/$group.log"
 tail -1 "audit/run-$group.log"
done
