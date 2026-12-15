from pack import *
from collections import Counter
from urllib.parse import urlparse,parse_qs
import csv,io
def inventory(k):
 key=list(sets)[k-1]
 if not (D.parent/(key+'.verified.json')).exists():raise RuntimeError('Verification pending')
 with (D/(key+'.sha256')).open() as f:return {line[66:].rstrip('\n'):line[:64] for line in f}
def check(key):
 paths=inventory(key)
 z=zipfile.ZipFile(D/(list(sets)[key-1]+'.zip'))
 def data(f):return json.loads(z.read('exports/'+f))
 def rows(f):return csv.DictReader(io.StringIO(z.read('exports/'+f).decode()))
 def need(f,sha=None):
  p='exports/'+f
  if p not in paths or z.getinfo(p).file_size==0:raise ValueError('Missing '+p)
  if sha and paths[p]!=sha:raise ValueError('Hash mismatch '+p)
 proof={}
 if key==1:
  a='atlas-frontiers/audit/after/dist/'
  b='atlas-frontiers/audit/folio/dist/'
  for d in [a,b,'atlas-frontiers/build/','atlas-web/build/']:need(d+'index.html')
  records=data(a+'catalog.json')
  assert len(records)==len({i[0] for i in records})==13000
  for i in records:
   need(a+'records/'+i[0]+'.html')
   need(a+'thumb/'+i[0]+'.jpg')
  proof['Rushes projects']=sum(i[0][0]=='F' for i in records)
  proof['Rushes project shots']=sum(i[5] for i in records if i[0][0]=='F')
  assert proof['Rushes projects']==12000
  sites=data(b+'catalog.json')
  assert len(sites)==len({i['url'] for i in sites})==len({i['id'] for i in sites})==4000
  slugs={}
  for batch,d in [('Original','atlas-web/build/'),('Frontiers','atlas-frontiers/build/'),('Arc','atlas-frontiers/build/')]:
   items=data(d+('arc-media.json' if batch=='Arc' else 'inventory.json'))
   slugs[batch]={i['slug'] for i in items}
   for i in items:
    need(d+'covers/'+i['slug']+'.jpg')
    if batch!='Arc':
     need(d+i['photo'].removeprefix('static/'),i['sha256'])
     need(d+'motion/'+i['film'])
     need(d+'marks/'+i['menu'])
    else:need(d+i['film'].lstrip('/'))
  for i in sites:
   need(b+i['img'].lstrip('/'))
   u=urlparse(i['url'])
   if i['batch'] in slugs:
    slug=parse_qs(u.query)['site'][0]
    slugs[i['batch']].remove(slug)
   else:need((b if i['batch']=='Folio' else a)+u.path.lstrip('/'))
  assert not any(slugs.values())
  proof['Websites']=len(sites)
  proof['Website releases']=dict(Counter(i['batch'] for i in sites))
 if key==2:
  catalog=list(rows('atlas60/build/records.csv'))
  assert len(catalog)==len({r['id'] for r in catalog})==60000
  counts=Counter()
  for r in catalog:
   i=r['id'];v=int(r['volume'])
   if v==1:
    candidates=['beyond-reality/site/'+d+'scenes/'+i+'/CandidateScene.svelte' for d in ['','archive/','frontiers/']]+['beyond-reality/site/ten/scores/'+i+'.json']
    match=[f for f in candidates if 'exports/'+f in paths]
    if len(match)!=1:raise ValueError((i,match))
    need(match[0])
   elif v==2:need('folio20/build/scenes/'+i+'.json')
   else:need(('volume3' if v==3 else 'atlas60')+'/build/scores/'+i[1:3]+'/'+i+'.json',r['scene_sha256'])
   counts[v]+=1
  assert counts==Counter({i:10000 for i in range(1,7)})
  proof['Standalone scenes']=len(catalog)
  proof['Volumes']=dict(counts)
 if key==3:
  catalog=list(rows('editions/build/projects.csv'))
  assert len(catalog)==len({r['id'] for r in catalog})==60000
  for r in catalog:
   i=r['id']
   for d,ext,sha in [('projects','html','html'),('projects','json','json'),('covers','webp','cover'),('strips','webp','filmstrip')]:
    need('editions/build/'+d+'/'+i[1:3]+'/'+i+'.'+ext,r[sha+'_sha256'])
  proof['Editions projects']=len(catalog)
  proof['Editions project scenes']=sum(int(i['scenes']) for i in catalog)
 z.close()
 print(proof,flush=True)
 (D.parent/('coverage-'+str(key)+'.json')).write_text(json.dumps(proof))
if __name__=='__main__':check(int(sys.argv[1]))
