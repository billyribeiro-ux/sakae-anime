from lab import *
import re,html,collections
exp=root/'exports'
dest=exp/'beyond-reality/site'
sources=['beyond-reality','midnight-fair','moving-pictures','motion-atlas','department14-volume2','department14-gallery']
def collect():
 records=[]
 for key in sources:
    site=exp/key/'site'
    index=(site/'gallery.html').read_text()
    if key.startswith('department'):
        data=[]
        for id,kind,title in re.findall(r'<article data-id="(SFT-[^"]+)"[^>]*data-workflow="([^"]+)".*?<h2>(.*?)</h2>',index,re.S):
            data.append(dict(id=id,title=html.unescape(title),category=html.unescape(kind)))
    else:
        data=json.JSONDecoder().raw_decode(re.search(r'const (?:library|works)=(\[.*)',index,re.S)[1])[0]
    print(key,len(data),flush=True)
    if key=='beyond-reality':data=[r for r in data if r.get('volume',9)==9]
    group=[]
    for row in data:
        id=row['id']
        d=(site if key.startswith('department') else site/'scenes')/id
        m=json.loads((d/'meta.json').read_text())
        assert m['id']==id
        v=json.loads((d/'verdict.json').read_text())
        assert v['pass'] and digest(d)==v['source_sha256'],id
        vol=1 if key==sources[-1] else 2 if key==sources[-2] else int(id[8:-2])-1
        libs=[l for l in m['libraries'] if not l.startswith('@font') and l!='svelte']
        if m['requires_webgl']:libs.append('WebGL')
        item=dict(id=id,title=row['title'],category=row['category'],world=m['visual_world'].replace('_',' ').capitalize(),libs=libs,brand=m.get('brand',''),volume=vol,files=[p.name for p in d.iterdir() if p.suffix in {'.ts','.js','.glsl','.css'}])
        group.append((item,d))
    records+=sorted(group,key=lambda v:-v[0]['volume'])
 print(collections.Counter(i['volume'] for i,d in records))
 assert len(records)==len(set(i['id'] for i,d in records))==3200
 return records
if __name__=='__main__':
 rows=collect()
 (base/'records.json').write_text(json.dumps([(i,str(d)) for i,d in rows],ensure_ascii=False))
 h=prepare(100)/'verifiers/harness'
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
