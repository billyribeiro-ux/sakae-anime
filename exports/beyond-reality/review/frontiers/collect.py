from baseline import *
from volumes import vols
import re
exp=root/'exports'
dest=exp/'beyond-reality/site'
def collect():
 s=json.load(open('plan.json'))
 groups={}
 for d in scenes():
    m=json.load(open(d/'meta.json'))
    assert s[d.name]['visual_world']==m['visual_world']
    assert d.name==m['id'] and m['department'].startswith(d.name[4:6])
    assert check(d)=='pass' or 'partial' in sys.argv,d.name
    libs=[a for a in m['libraries'] if a!='svelte' and not a.startswith('@font')]
    if m['requires_webgl']:libs.append('WebGL')
    item=dict(id=d.name,title=m['title'],category=categories[m['collection']],world=m['visual_world'].replace('_',' ').capitalize(),libs=libs,brand=m.get('brand',''),volume=s[d.name]['volume'],files=[p.name for p in d.iterdir() if p.suffix in {'.ts','.js','.glsl','.css'}])
    groups.setdefault(m['collection'],[]).append((item,d))
 featured=set(json.load(open('picks.json')))
 for group in groups.values():group.sort(key=lambda z:z[0]['id'] not in featured)
 records=[]
 for vol in reversed(vols):
    for i in range(25):
        for key in vol:
            if i<len(groups.get(key,[])):records.append(groups[key][i])
 assert len(records)==len(scenes())
 records+=[(r,Path(d)) for r,d in json.load(open('../sakae7/records.json'))]
 assert len(records)==len(set(r['id'] for r,d in records)) and (len(records)==4800 or 'partial' in sys.argv)
 print(Counter(r['volume'] for r,d in records))
 if 'partial' not in sys.argv:
    assert set(Counter((r['id'][4:6],r['world']) for r,d in records).values())=={40}
    assert set(Counter(r['category'] for r,d in records if r['volume']>=10).values())=={25}
 return records
if __name__=='__main__':
 rows=collect()
 (base/'records.json').write_text(json.dumps([(i,str(d)) for i,d in rows],ensure_ascii=False))
 h=prepare(101)/'verifiers/harness'
 (base/'elsewhere').mkdir(exist_ok=True)
 for p in [*(h/'src/routes').iterdir(),h/'src/lib/scenes',h/'src/lib/gap-scenes']:
    if p.exists() and not p.name.startswith('+'):p.rename(base/'elsewhere'/p.name)
 (h/'src/routes/+page.svelte').write_text((base/'player.svelte').read_text())
 for r,d in rows:
    dst=h/'src/lib/studies'/d.name
    dst.mkdir(exist_ok=True,parents=True)
    for f in d.iterdir():
        if f.suffix in {'.svelte','.js','.css','.glsl','.ts'}:shutil.copyfile(f,dst/f.name)
 (h/'src/lib/catalogue.ts').write_text('export const catalogue = [\n'+',\n'.join("{ id:'"+r['id']+"', title:"+json.dumps(r['title'])+", load:()=>import('./studies/"+r['id']+"/CandidateScene.svelte') }" for r,d in rows)+'\n];\n')

 for r,d in rows:
    for dep in re.findall(r"#lib/candidate/([\w.-]+)",(d/'CandidateScene.svelte').read_text()):
        src=d/dep
        dst=h/'src/lib/candidate'/dep
        assert not dst.exists() or src.read_bytes()==dst.read_bytes(),dep
        shutil.copyfile(src,dst)
