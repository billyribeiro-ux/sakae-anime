from base import *
import hashlib,collections
fixed=json.load(open('af.json'))
def sha(d):
 return hashlib.sha256((d/'CandidateScene.svelte').read_bytes()).hexdigest()
mix=collections.Counter()
missing=collections.defaultdict(list)
for d in sorted((root/'scenes').glob('SFT-*')):
 x=fixed.get(d.name,{})
 if x.get('sha')!=sha(d) or x.get('issues') or x.get('suggestions'):missing[d.name[4:6]].append(int(d.name[-4:]))
 meta=json.loads((d/'meta.json').read_text())
 mix[meta['visual_world']]+=1
print(json.dumps(missing),json.dumps(mix))

