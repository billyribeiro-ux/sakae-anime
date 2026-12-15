set -e
for mode in trigger yes no; do
 files=$(python3 pending.py "$mode")
 if [ -n "$files" ]; then
    bash build.sh $files > "build$mode.log" 2>&1
    node probe.cjs > "probe$mode.log" 2>&1
 fi
done
