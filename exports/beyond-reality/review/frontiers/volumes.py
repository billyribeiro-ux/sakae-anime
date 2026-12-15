from lab import *
teams=['studio','spatial','type','product']
books=[json.load(open(t+'/groups.json')) for t in teams]
vols=[]
for i in range(4):
 vol={}
 for k in range(4):
    for b in books:
        key=list(b[i])[k]
        vol[key]=b[i][key]
 vols.append(vol)
categories={k:v for vol in vols for k,v in vol.items()}
assert len(categories)==64
