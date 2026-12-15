from pathlib import Path
import json,zipfile,collections,hashlib,shutil,csv,statistics,sys
site=Path('build')
load=lambda p:json.loads(Path(p).read_text())
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
prior=load(site/'prior.json');current=load(site/'current.json')
allrows=prior+current
assert len({x['id']for x in allrows})==60000
def renderAudit():
 digests={};total=gl=0
 pixels=[set(),set(),set()]
 cls=[];motion=[];actions=collections.Counter();flags=[]
 for v in range(4,7):
    with zipfile.ZipFile(site/f'Volume-{v}.zip')as z:
     assert len(z.namelist())==10000
     for x in current[(v-4)*10000:(v-3)*10000]:
        k=x['id'];shard=k[1:3];file=k+'.json';photo=k+'.webp'
        data=site/'scores'/shard/file
        assert z.read('scenes/'+file)==data.read_bytes()
        test=site/'checks'/shard/file
        a=load(test)
        if len(a['layouts'])!=3 or a['issues'] or a['delta']<=0:flags.append([k,a['issues']])
        actions[a['action']]+=1
        for i,l in enumerate(a['layouts']):
            assert (l['w'],l['h'])==[(1440,900),(390,844),(768,1024)][i]
            if l['area']>0:gl+=1
            total+=1;pixels[i].add(l['pixels'])
            cls.append(l['unmount']['cls'])
        motion.append(a['delta'])
        t=sha(site/'thumb'/shard/photo);f=sha(site/'film'/shard/photo)
        assert t==a['preview']and f==a['strip']
        digests[k]=dict(scene=sha(data),desktop=t,strip=f,record=sha(test),delta=a['delta'],peakCLS=max(l['unmount']['cls'] for l in a['layouts']))
    print('verified',v,len(flags),flush=True)
 (Path('audit')/'flags.json').write_text(json.dumps(flags))
 print('flags',flags[:6])
 assert not flags and len(digests)==30000
 reactions=load('audit/reactions.json');rest=load('audit/rest.json')
 assert len({r['collection']for r in reactions})==1500
 assert all(r['stable']for r in rest)
 assert {r['id']for r in reactions if r['rest']}=={r['id']for r in rest}
 assert all(r['travel']>0 and r['action']>0 and not r['errors'] for r in reactions)
 report=dict(layouts=total,gl=gl,distinctPixels=[len(q) for q in pixels],capturedPreviews=len({r['desktop']for r in digests.values()}),maxCLS=max(cls),minDelta=min(motion),medianDelta=statistics.median(motion),actions=actions,collections=len(reactions),settledRetests=len(rest),minScroll=min(x['travel']for x in reactions),minAction=min(x['action']for x in reactions))
 (site/'summary.json').write_text(json.dumps(report,indent=1))
 print(report,flush=True)
 (Path('audit')/'digest.json').write_text(json.dumps(digests,separators=(',',':')))
def publish():
 d=load('audit/digest.json');originals=load('audit/originals.json')
 spaced=set(load(site/'range.json')['ids'])
 with (site/'records.csv').open('w',newline='')as f:
    writer=csv.writer(f)
    writer.writerow('id title volume collection category tags url preview_sha256 scene_sha256 strip_sha256 check_sha256 motion peak_cls nearest cosine nearest_other_volume other_volume_cosine visual_range'.split())
    for i,r in enumerate(allrows):
      if i%1000==0:group=load(site/'matches'/f'{i//1000}.json')
      k=r['id'];v=r['volume'];near=group[k];m=d.get(k,{})
      url=f'http://127.0.0.1:{4319+min(v,4)}/?scene={k}'
      n=max(near,key=lambda pair:pair[1]);other=max([x for j,x in enumerate(near) if j!=v-1],key=lambda pair:pair[1])
      writer.writerow([k,r['title'],v,r['collection'],r.get('category',''),' | '.join(r['tags']),url,m['desktop']if m else sha(Path(originals[k])),*[m.get(x,'')for x in ['scene','strip','record','delta','peakCLS']],*n,*other,int(k in spaced)])
 assert len(load('audit/wheel.json')['wheel'])==30
 shutil.copyfile('audit/wheel.json',site/'wheel.json')
 shutil.copyfile('evidence.html',site/'evidence.html')
 print('Rows',len(allrows))
if sys.argv[1]=='audit':renderAudit()
else:publish()
