import sys,time
sys.path.insert(0,'..')
from lab import scenes,check
units=sorted([(f.joinpath('ready').stat().st_mtime,f) for f in scenes() if (f/'ready').is_file() and check(f)!='pass'])
for i,(t,f) in enumerate(units,1):
 if f.parents[1].name=='product':
    print(i,f.name,time.strftime('%H:%M:%S',time.gmtime(t)))
print('jobs',len(units))
