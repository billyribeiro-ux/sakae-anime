from base import *
import collections,random,re
source=base/'original.html'
if not source.exists():shutil.copy2(site/'gallery.html',source)
text=source.read_text()
archive=json.loads(text.split('const library=')[1].splitlines()[0])
data=text.split('const departments=')[1].splitlines()[0]
dept=json.loads(data.split(',worlds=')[0])
names=json.loads(data.split(',worlds=')[1].split(',techs=')[0])
tags=json.loads(data.split(',techs=')[1])
assert len(archive)==4800
roman=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','XXV','XXVI']
def pack(d):return json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def group(t):return t.replace('/','_')
def load():
 modules={};order={};by={};plans={};new=[]
 for t in teams:
    p=Path(t+('/overrides.json' if t=='type' else '/selection.json'))
    linked=json.loads(p.read_text()) if p.exists() else {}
    for i,q in enumerate(json.load(open(t+'/quota.json'))):
       k=q['id'];j=linked.get(k,t)
       if j not in modules:modules[j]=json.load(open(j+'/src/works.json'))
       w=modules[j][i]
       assert w['world']==q['world'],(t,i)
       tech=list(dict.fromkeys({'canvas':'Canvas 2D','scroll':'Scroll choreography','Scroll-driven motion':'Scroll choreography','Scroll-driven':'Scroll choreography','typography':'Typography','morphing':'Morphing','parallax':'Parallax'}.get(s,s)for s in w['tech']))
       if w['scroll'] and 'Scroll choreography' not in tech:tech+=['Scroll choreography']
       for tag in tech:
           if tag not in tags:tags.append(tag)
       libs=[]
       if 'Three.js' in tech:libs.append('three')
       if 'WebGL2' in tech or 'WebGL (manual context)' in tech:libs.append('WebGL')
       if 'GSAP' in tech:libs.append('gsap')
       row=dict(id=k,title=w['title'],category=w['collection'],world=names[q['world']],libs=libs,brand=w['description'],tags=[tags.index(x)for x in tech],team=group(j),scroll=w['scroll'])
       assert k not in by
       by[k]=row
       plans[k]=(t,j,i,w)
       order.setdefault(q['dept'],[]).append(k)
 rng=random.Random(44862)
 groups=['04','03','01','10','14','02','05','09','06','07','11','08']
 pick={'04':[0,1,4,10],'03':[20,0,17,9],'14':[867-867,881-867,878-867]}
 for j,ids in order.items():
    start=[ids[i]for i in pick.get(j,[])]
    extra=[k for k in ids if k not in start];rng.shuffle(extra)
    order[j]=start+extra
 for i in range(434):
   if i>0:rng.shuffle(groups)
   for j in groups:
      if i>=len(order[j]):continue
      k=order[j][i];row=by[k]
      row['volume']=26-len(new)//400
      new.append(row)
 assert len(set(r['id']for r in new+archive))==10000
 assert set(collections.Counter(r['world']for r in new+archive).values())=={1000}
 return new,plans,modules
def build():
 new,plans,modules=load()
 src=init('show')/'src'
 lib=src/'lib'
 if not (lib/'studies').exists():shutil.copytree(old/'src/lib',lib,dirs_exist_ok=True)
 for j in modules:
    shutil.copytree(j+'/src',lib/group(j),dirs_exist_ok=True)
 shutil.copyfile('player.svelte',src/'routes/+page.svelte')
 previous=(old/'src/lib/catalogue.ts').read_text().split('export const catalogue = [')[1]
 front=[]
 for r in new:
    k=r['id'];t,j,i,w=plans[k]
    front.append("{id:'"+k+"',title:"+json.dumps(w['title'])+",n:"+str(i)+",load:()=>import('./"+group(j)+"/Scene.svelte')}")
 (lib/'catalogue.ts').write_text("import type { Component } from 'svelte'\ntype Work = {id:string;title:string} & ({n:number;load:()=>Promise<{default:Component<{index:number}>}>}|{load:()=>Promise<{default:Component}>})\n"+'function entry(w:Work):Work{return w}\nexport const catalogue:Work[] = [\n'+',\n'.join('entry('+u+')' for u in front+previous.strip().removesuffix('];').strip().split(',\n'))+'\n];\n')
 Path('order.json').write_text(pack([r['id']for r in new+archive]))
 Path('manifest.json').write_text(pack(new+archive))
 Path('registry.json').write_text(pack({k:[t,j,i]for k,(t,j,i,w)in plans.items()}))
 print('Preview',len(new),len(archive),list(modules),len(set(r['category']for r in new)),sum(r['scroll']for r in new),flush=True)
if __name__=='__main__':build()
