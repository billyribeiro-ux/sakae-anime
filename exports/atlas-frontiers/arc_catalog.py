from pathlib import Path
import json,hashlib,random
def read(p):return json.loads(Path(p).read_text())
rows=read('src/lib/directions.json')[:60]
old=read('src/lib/legacy.json')
used={x['name'].lower() for x in old}|{n.lower() for r in rows for n in r['names']}
hashes=set();urls=set()
randomizer=random.Random(1088)
def name(n):
 if n.lower() in used:
  while True:
   a=randomizer.choice('Ar El Ri Ke Mo Ne Av Jo Len Fre Vale Sel Ori Tri Kie Ina Te Ma Vio Co Eno Ez Ose Ren Nia Cor Eri Mae Ira Niko Lo Vi Ora Lea Dai Al Si Mar Flo Rei Cie Ver Ema Una Eli Alu Lia Kit Mio Rin Koa Aya Uma Remi Anna Leo Kai'.split())
   b=randomizer.choice('ro en or ia no na re o ra ar el n u te a vo se ta lo es ca is ken ie va ne li air vi ren sa e to so la ki ri mi ko sa'.split())
   n=(a+b).capitalize()
   if n.lower() not in used:break
 used.add(n.lower())
 return n
for folder in [Path('../atlas-web'),Path('.')]:
 for r in read(folder/'static/inventory.json'):
  if True:
   hashes.add(r['sha256']);urls.add(r['source'].split('?')[0])
for i,(line,words) in enumerate(zip(Path('series.txt').read_text().splitlines(),Path('arc_titles.txt').read_text().splitlines())):
 g='arc'+chr(97+i//10)+chr(97+i%10)
 folder=Path('static/media')/g
 alts=read(folder/'alts.json')
 for file,src in read(folder/'sources.json').items():
  url=src.split('?')[0];h=hashlib.sha256((folder/file).read_bytes()).hexdigest()
  if url in urls or h in hashes:print('repeat',g,file)
  hashes.add(h);urls.add(url)
 rows.append(dict(group=g,direction=line.split('|')[0],intro=line.split('|')[0],names=[name(n) for n in words.split()],alts=[alts[str(v)+'.jpg'] for v in range(10)]))
print(len(rows),len(hashes),len(urls))
Path('src/lib/directions.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n')
