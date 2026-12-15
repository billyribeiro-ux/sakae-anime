from lab import *
from volumes import vols
def make():
 h=prepare(102)/'verifiers/harness'
 others=base/'elsewhere102'
 others.mkdir(exist_ok=True)
 for x in list((h/'src/routes').iterdir()):
    if not x.name.startswith('+'):x.rename(others/x.name)
 for name in ['scenes','gap-scenes']:
    x=h/'src/lib'/name
    if x.exists():x.rename(others/name)
 studies=h/'src/lib/studies'
 studies.mkdir(exist_ok=True)
 records=[]
 groups={}
 for d in scenes():
    m=json.loads((d/'meta.json').read_text())
    rec=dict(id=d.name,title=m['title'])
    groups.setdefault(m['collection'],[]).append(rec)
    folder=studies/d.name
    folder.mkdir(exist_ok=True)
    for f in d.iterdir():
        if f.suffix in ['.svelte','.ts','.js','.css','.glsl']:shutil.copyfile(f,folder/f.name)
 for vol in vols:
    for i in range(55):
        for key in vol:
            group=groups.get(key,[])
            if len(group)>i:records.append(group[i])
 assert len(records)==len(scenes()) and (len(records)==1600 or 'partial' in sys.argv)
 (h/'src/routes/+page.svelte').write_text((base/'player.svelte').read_text())
 (h/'src/lib/catalogue.ts').write_text('export const catalogue = [\n'+',\n'.join("{ id:'"+rec['id']+"', title:"+json.dumps(rec['title'])+", load:()=>import('./studies/"+rec['id']+"/CandidateScene.svelte') }" for rec in records)+'\n];\n')
 (base/'order.json').write_text(json.dumps([r['id'] for r in records]))
if __name__=='__main__':make()
