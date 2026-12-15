from base import *
import hashlib,collections
entries=json.load(open('type-interactions.json'))['entries']
mcp=json.load(open('af.json'))
status=collections.Counter()
brands=collections.Counter()
meta=[]
norm=[]
for d in sorted((root/'scenes').glob('SFT-*')):
 id=d.name
 ref=json.load(open(d/'meta.json'));meta.append(ref)
 m=mcp.get(id,{})
 src=(d/'CandidateScene.svelte').read_bytes()
 sha=hashlib.sha256(src).hexdigest()
 f=entries.get(id,{})
 if m.get('sha')!=sha or m.get('issues') or m.get('suggestions'):status['missing_mcp']+=1;print('MCP',id)
 if f.get('component_sha256')!=sha:status['missing_probe']+=1;print('PROBE',id)
 brands[ref['brand']]+=1
 norm.append(len(src))
 for v in ['mobile','reduced_motion_tablet']:
    r=f.get(v,{})
    if r.get('errors') or r.get('overflow') or r.get('leaks') or r.get('running'):
        status['failure']+=1;print('FAIL',id,v,str(r)[:450])
    else:status[v]+=1
    if r.get('cls',0)>.05:print('stability',id,v,r['cls'])
print(status,len(entries),len(mcp),len(meta),len(brands),[b for b,c in brands.items() if c>1])
print('UTF-8 lengths',min(norm),sum(norm)//len(norm),max(norm))
print('collection',collections.Counter(x['collection'] for x in meta))
print('titles',len(set(x['title'] for x in meta)))

