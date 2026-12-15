import sys
sys.path.insert(0,'..')
from lab import scenes,check,root
exec(open('/private/tmp/repair14b/dino.py').read().split('for root in sys.argv')[0].replace('num_threads=4','num_threads=1').replace('if dest.exists()',"""parent=Path('../features')/(key+'.npy')
 if parent.exists():return np.load(parent)
 if dest.exists()"""))
exec('old='+open('../sim.py').read().split('old=')[1].split('prev={}')[0])
verified=[d for d in scenes() if check(d)=='pass']
pending=[d for d in Path('scenes').glob('SFT-*') if check(d)!='pass']
print(f'{len(verified)} regular {len(pending)} pending {len(old)} prior')
for kind,tag in [('desktop','enterprise_desktop_1440x900_t1500.png'),('tests','mobile_390x844_t600.png')]:
  mat=Path('previous.'+kind+'.npy')
  if not mat.exists():np.save(mat,np.stack([encode(d/'renders'/tag) for d in old]))
  known=old+verified+pending
  prev=np.load(mat)
  feats=np.stack([encode(Path(kind)/(d.name+'.png')) for d in pending])
  ref=np.vstack([prev,np.stack([encode(d/'renders'/tag) for d in verified]),feats])
  sim=feats@ref.T 
  for i,j in zip(*np.where(sim>.843)):
     if j>=len(known)-len(pending)+i:continue
     print(kind,pending[i].name,known[j].name,round(float(sim[i,j]),5),flush=True)
