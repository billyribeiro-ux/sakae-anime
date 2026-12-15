import sys,time,json
from pathlib import Path
sys.path.insert(0,'..')
import lab
root=Path.cwd()
def now():
 dirs=sorted((root/'scenes').glob('SFT-*'))
 stats={d.name:lab.check(d) for d in dirs}
 return {v:{k for k,x in stats.items() if x==v} for v in ('pass','pending','stale','fail')}
def viewable(status):
 return [row for row in (root/'similar.txt').read_text().splitlines() if "SFT-09-O1319" not in row and len(row.split())==4 and not any(s in (status['pending']|status['stale']) for s in row.split()[1:3])]
if __name__=='__main__':
 t=time.time()
 start=now()
 n=int(sys.argv[1]) if len(sys.argv)>1 else 12
 while True:
    status=now(); alerts=viewable(status)
    if alerts or status['fail'] or time.time()-t>75 or len(status['pass'])>=min(400,len(start['pass'])+n):break
    time.sleep(3)
 print(time.strftime("%H:%M:%S",time.gmtime()),{k:len(v) for k,v in status.items()},'new',sorted(status['pass']-start['pass']),'failed',status['fail'],'alerts',alerts)

