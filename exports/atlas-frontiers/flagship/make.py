"""From exports/atlas-frontiers after the flagship build."""
import json,csv,html,os,hashlib,shutil
from pathlib import Path as P
from collections import Counter
folder=P('audit/flagship')
dist=folder/'dist'
plan=P('../../planning/flagships-420')
def dump(d):return json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
def link(path,out):
 path=P(path)
 assert path.is_file(),path
 out=dist/out
 out.parent.mkdir(exist_ok=True,parents=True)
 if out.exists():
  if out.samefile(path):return
  out.unlink()
 try:os.link(path,out)
 except OSError:shutil.copy2(path,out)
def load(p):return json.loads(P(p).read_text())
styles='Paper ledger|Timing tower|Material study|Plan to volume|Moving silhouette|Window light|Live score|Match cut|Revision desk|Orbit trace|Prismatic pieces|Track line|Contact sheet|Color wash|Field notebook|Route atlas|Room study|Optical bench|Gallery hang|Layered collage'.split('|')
briefs=list(csv.DictReader((plan/'Briefs.csv').open(encoding='utf-8-sig')))
headers={b[:3]:b.splitlines()[1].split('|') for b in (plan/'concepts.txt').read_text().strip().split('\n\n')}
packs={b[:3]:[line.split(' ',2) for line in b.splitlines()[1:]] for b in P('flagship/choices.txt').read_text().strip().split('\n\n')}
assert len(briefs)==420 and len(packs)==21 and all(len(i)==20 for i in packs.values())
dist.mkdir(parents=True,exist_ok=True)
(dist/'sites').mkdir(exist_ok=True)
(dist/'comparison').mkdir(exist_ok=True)
shutil.copyfile('flagship/compare.html',dist/'comparison'/'index.html')
for f in P('build/type').iterdir():link(f,'type/'+f.name)
for f in ['rive.wasm','rive_fallback.wasm','rive-LICENSE.txt']+[f'marks/{i}.riv' for i in range(20)]:link('build/'+f,f)
counts=Counter()
sites=[]
photos={}
web=load('../atlas-web/audit/catalog.json')
oldalts={(r['group'],r['variant']):r['alt'] for r in web}
for i,row in enumerate(briefs):
 id,industry,wave,n,name,task,style=row.values()
 code=id[:3]
 num=int(id[-2:])
 media,mode,values=packs[code][num-1]
 options=values.split(',')
 assert len(options)==3 and style in styles
 root=P('build') if P('build/media',media).is_dir() else P('../atlas-web/build')
 m=root/'media'/media
 film=f'motion/{media}.webm'
 link(root/film,film)
 alts=load(m/'alts.json') if (m/'alts.json').exists() else {}
 urls=load(m/'sources.json')
 images=[]
 offset=counts[media]*3%10
 for k in range(3):
  ix=(offset+k*3)%10
  image=f'{ix}.jpg'
  path=f'media/{media}/{image}'
  link(m/image,path)
  photos[path]=urls.get(image) if isinstance(urls,dict) else urls[ix]
  images.append(dict(path='/'+path,alt=alts.get(image) or oldalts.get((media,ix)) or name))
 counts[media]+=1
 sites.append(dict(id=id,code=code,i=i,number=num,industry=industry,wave=int(wave),length=int(n),name=name,task=task,style=style,design=styles.index(style),mode=mode,options=options,images=images,film='/'+film,headings=headers[code] if num==1 else [],url=f'/sites/{id}.html'))
assert len(set(s['name'] for s in sites))==420 and sum(s['length'] for s in sites)==2730
(dist/'catalog.json').write_text(dump(sites))
(dist/'sources.json').write_text(dump(photos))
for p in ['Briefs.csv','Creative-plan.md','Flagships-420.xlsx','concepts.txt']:link(plan/p,p)
shell=folder/'shell'
if (shell/'flagship.html').exists():
 shutil.copytree(shell/'assets',dist/'assets',dirs_exist_ok=True)
 base=(shell/'flagship.html').read_text()
 (dist/'index.html').write_text(base)
 for i,s in enumerate(sites):
  nxt=sites[(i+1)%len(sites)]
  payload=dict(**s,nextName=nxt['name'],nextUrl=nxt['url'])
  (dist/s['url'][1:]).write_text(base.replace('<title>Longform', '<title>'+html.escape(s['name'])+' · Longform').replace('<body>','<body><script type="application/json" id="edition">'+dump(payload)+'</script>'))
print('sites',len(sites),'sections',sum(s['length'] for s in sites),'films',len(counts),'photos',len(photos),'modes',dict(Counter(s['mode'] for s in sites)))
