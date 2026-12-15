from pack import *
import csv,io
keys=list(sets)
with (D/'Catalog.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f)
 w.writerow(['Type','Collection','ID','Title','ZIP','Path in ZIP','Local preview','Scenes in project'])
 def row(k,kind,collection,id,title,p,url='',scenes=''):
  if title.lstrip().startswith(('=','+','-','@')):title="'"+title
  path='exports/'+p
  assert path in z.NameToInfo,path
  w.writerow([kind,collection,id,title,keys[k-1]+'.zip',path,url,scenes])
 for k in [1,3,2]:
  with zipfile.ZipFile(D/(keys[k-1]+'.zip')) as z:
   def records(path):return csv.DictReader(io.StringIO(z.read('exports/'+path).decode()))
   if k==1:
    a='atlas-frontiers/audit/after/dist/'
    b='atlas-frontiers/audit/folio/dist/'
    for i in json.loads(z.read('exports/'+b+'catalog.json')):
     batch=i['batch']
     if batch in ('Rushes','Folio'):p=(a if batch=='Rushes' else b)+'records/'+i['id']+'.html'
     else:p=('atlas-web' if batch=='Original' else 'atlas-frontiers')+'/build/index.html'
     url=i['url']
     row(k,'Website',batch,i['id'],i['name'],p,('http://127.0.0.1:4329'+url if url.startswith('/') else url))
    for item in json.loads(z.read('exports/'+a+'catalog.json')):
     id=item[0]
     if id.startswith('F'):row(k,'Project','Rushes',id,item[1],a+'records/'+id+'.html','http://127.0.0.1:4328/records/'+id+'.html',item[5])
   elif k==3:
    for r in records('editions/build/projects.csv'):
     i=r['id']
     row(k,'Project','Editions',i,r['title'],'editions/build/projects/'+i[1:3]+'/'+i+'.html','',r['scenes'])
   else:
    for r in records('atlas60/build/records.csv'):
     i=r['id'];v=int(r['volume'])
     if v==1:
      paths=['beyond-reality/site/'+d+'scenes/'+i+'/CandidateScene.svelte' for d in ['','archive/','frontiers/']]+['beyond-reality/site/ten/scores/'+i+'.json']
      p=next(x for x in paths if 'exports/'+x in z.NameToInfo)
     elif v==2:p='folio20/build/scenes/'+i+'.json'
     else:p=('volume3' if v==3 else 'atlas60')+'/build/scores/'+i[1:3]+'/'+i+'.json'
     row(k,'Scene','Volume '+str(v),i,r['title'],p,r['url'])
with (D/'Catalog.csv').open(encoding='utf-8-sig') as f:
 rows=list(csv.DictReader(f))
 assert len(rows)==len({(r['Collection'],r['ID']) for r in rows})==136000
 print('Catalog verified',len(rows))
