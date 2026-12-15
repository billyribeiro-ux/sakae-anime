from pathlib import Path
import time,sys,json,collections
sys.path.insert(0,'..')
from lab import check
end=time.time()+int(sys.argv[1])
while True:
 statuses={d.name:check(d) for d in Path('scenes').glob('SFT-*')}
 counts=collections.Counter(statuses.values())
 pairs=[]
 for line in Path('similar.txt').read_text().splitlines():
    names=line.split()[1:3]
    if "pass" in [statuses.get(name) for name in names] and 'stale' not in [statuses.get(name) for name in names]:pairs.append(line)
 failures=[name for name,verdict in statuses.items() if verdict=='fail']
 stale=[name for name,verdict in statuses.items() if verdict=='stale' and Path('scenes',name,'verdict.json').stat().st_mtime>Path('scenes',name,'ready').stat().st_mtime]
 if len(pairs)+len(failures)+len(stale) or counts['pass']==400 or time.time()>end:
    print(time.strftime('%H:%M:%S UTC',time.gmtime()),counts,'flags',pairs,'fails',failures,'stale',stale,flush=True)
    break
 time.sleep(8)

