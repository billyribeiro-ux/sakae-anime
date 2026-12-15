from base import *
import hashlib
d=json.load(open('type-interactions.json'))['entries']
for p in sorted((root/'scenes').glob('SFT-*')):
 src=(p/'CandidateScene.svelte').read_bytes()
 group='trigger' if 'ScrollTrigger' in str(src) else 'yes' if 'gsap' in str(src) else 'no'
 if group!=sys.argv[1]:continue
 if d.get(p.name,{}).get('component_sha256')!=hashlib.sha256(src).hexdigest():print(p.name)
