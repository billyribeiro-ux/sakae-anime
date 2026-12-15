from pathlib import Path
import json
def matching(uid,sha):
 for root in ['tests','tests102','benchtests']:
  p=Path('..')/root/(uid+'.json')
  if p.exists():
   v=json.loads(p.read_text())
   if v['sha']==sha:return v
 return None

