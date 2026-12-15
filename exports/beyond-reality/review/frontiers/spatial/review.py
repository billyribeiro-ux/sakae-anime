import sys,json,hashlib
from pathlib import Path
sys.path.append('..')
from lab import check
root=Path("seen.json")
seen=json.loads(root.read_text()) if root.exists() else {}
af=json.loads(Path('af.json').read_text())
out=[]
for d in sorted(Path('scenes').glob('*')):
 uid=d.name
 sha=hashlib.sha256((d/'CandidateScene.svelte').read_bytes()).hexdigest()
 pair=af.get(uid,{})
 if pair.get("sha")!=sha or pair.get("issues")!=[] or pair.get("suggestions")!=[]:print('MCP',uid,file=sys.stderr)
 if check(d)=='pass' and seen.get(uid)!=sha:
    if uid in sys.argv:seen[uid]=sha
    else:out.append(uid)
if len(sys.argv)>1:root.write_text(json.dumps(seen,indent=2))
print(" ".join(out))
