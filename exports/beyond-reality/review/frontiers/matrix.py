from library import *
from urllib.parse import urlencode
from collections import Counter
def rollup(preview=False):
 data=json.load(open('coverage.json'))
 docs=json.load(open('records.json'))
 world=data['all']['world_order']
 before=Counter((r['id'][4:6],w+1) for r,p in docs if r['volume']<=9 for w,v in enumerate(world) if r['world']==v)
 after=Counter((r['id'][4:6],w+1) for r,p in docs for w,v in enumerate(world) if r['world']==v)
 assert len(after)==120 and set(after.values())=={40}
 field=[dict(id=key,name=dep,b=[before[key,i] for i in range(1,11)],f=[after[key,i] for i in range(1,11)]) for key,dep in sorted(departments.items())]
 methods=[]
 for k,v in data['new']['techniques'].items():
    if k=='GSAP MotionPath' or data['all']['techniques'][k]==0:continue
    start=data['previous']['techniques'][k]
    assert start+v==data['all']['techniques'][k]
    methods.append([k,start,v,start+v])
 methods.sort(key=lambda r:(not r[2],r[1],-r[2],r[0]))
 print('Complete',len(methods))
 def counts_for(which):
    return Counter((row['id'][4:6],key) for row in data[which]['entries'] for key in row['techniques'])
 original,new,final=(counts_for(which) for which in ['previous','new','all'])
 by_department={}
 for d in field:
    k=d['id']
    results=[]
    for name,*_ in methods:
        a=original[k,name]
        n=new[k,name]
        assert a+n==final[k,name]
        if a+n:results.append([name,a,n,a+n])
    by_department[k]=sorted(results,key=lambda r:(not r[2],r[1],-r[2],r[0]))
 content=dict(worlds=world,table=field,methods=methods,by_department=by_department)
 if not preview:
    checks=json.load(open('verification.json'))['entries']
    score=json.load(open('similarity.json'))
    captures=json.load(open('trajectories.json'))['entries']
    assert len(checks)==len(captures)==1600
    content['checks']=dict(max_cls=max(v['max_cls'] for v in checks.values()),webgl=sum(v['webgl'] for v in checks.values()),mobile_changes=sum(v['different_frames']>1 for v in captures.values()),gl_max=round(max(score[k]['max'] for k in ['desktop','phone']),5),old_max=round(max(score[k]['previous_vs_new']['max'] for k in ['desktop','phone']),5))
 else:content['checks']={}
 Path('balance.json').write_text(json.dumps(content,ensure_ascii=False,indent=2))
if __name__=='__main__':rollup('partial' in sys.argv)
