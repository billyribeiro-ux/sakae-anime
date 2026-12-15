set -e
bash allprobe.sh
files=$(python3 geo.py ids)
if [ -n "$files" ]; then
    bash build.sh $files > geometrybuild.log 2>&1
    node geometry.cjs >> geometry.log 2>&1
fi
python3 geo.py
python3 audit.py |head -8
