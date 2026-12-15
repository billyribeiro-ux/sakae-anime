from baseline import *
from random import Random
quotas={
'type': [{6:50,1:25,2:25},{6:25,1:50,2:25},{6:25,1:45,2:30},{6:20,1:35,2:45}],
'product':[{7:25,8:25,9:25,10:25},{7:25,8:25,10:25,9:15,11:10},{7:30,8:25,9:20,10:25},{7:30,8:25,9:15,10:30}],
'spatial':[{4:25,5:25,7:25,8:25},{4:20,7:25,8:25,9:15,10:15},{7:20,8:20,9:25,10:25,11:10},{7:15,8:15,9:25,10:20,11:25}],
'studio':[{3:75,11:25},{3:60,2:15,9:25},{3:60,2:15,9:10,11:15},{3:50,2:15,9:35}]}
def plan():
 records=json.load(open('../sakae7/records.json'))
 before=json.load(open('before.json'))
 old=Counter((int(r['id'][4:6]),before['world_order'].index(r['world'])) for r,p in records)
 existing={}
 for d in scenes():
    m=json.load(open(d/'meta.json'))
    if m['collection'] in ['swarms','instruments','sorting','transitions','shoals','stardust','masks','routes']:existing[d.name.replace('-05-','-04-') if m['collection']=='shoals' else d.name]=worlds.index(m['visual_world'])
 assert len(existing)==200
 assigned=Counter((int(x[4:6]),w) for x,w in existing.items())
 schedule={}
 for team,q in quotas.items():
    for vol,rows in enumerate(q,10):
        assert sum(rows.values())==100
        for dep,count in rows.items():
            start=1 if team in ['type','product'] or dep in (3,4) else 26 if dep==5 else 31 if team=='spatial' else 51 if dep==2 else 56
            for i in range(count):
                key=f'SFT-{dep:02}-O{vol+1}{i+start:02}'
                assert key not in schedule,key
                schedule[key]={'team':team,'volume':vol,'department':dep,'world':existing.get(key)}
 assert set(existing)<=set(schedule)
 rng=Random(324)
 for dep in range(1,12):
    needs=[40-old[(dep,w)]-assigned[(dep,w)] for w in range(10)]
    assert min(needs)>=0
    ids=[key for key,p in schedule.items() if p['department']==dep and p['world']==None]
    assert sum(needs)==len(ids),(dep,sum(needs),len(ids))
    while ids:
        for w in sorted(range(10),key=lambda j:(-needs[j],rng.random())):
            if needs[w]:
                schedule[ids.pop(0)]['world']=w
                needs[w]-=1
 for key,p in schedule.items():
    old[(p['department'],p['world'])]+=1
    p['visual_world']=worlds[p['world']]
 assert set(old.values())=={40} and len(old)==120
 for team in quotas:
    d={x:p['world'] for x,p in schedule.items() if p['team']==team}
    Path(team+'/quota.json').write_text(json.dumps(d,indent=2))
 Path('plan.json').write_text(json.dumps(schedule,indent=2))
 print(len(schedule),len(old),Counter(p['world'] for p in schedule.values()))
if __name__=='__main__':plan()
