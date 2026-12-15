from lab import scenes,check
exec(open('/private/tmp/repair14b/dino.py').read().split('for root in sys.argv')[0])
import time
from lab import root
old=sorted((root/'inbox/14_multiturn_repair_and_honesty').glob('SFT-14-O???'))+sorted((root/'exports/motion-atlas/site/scenes').glob('SFT-??-O4??'))
old+=sorted((root/'exports/moving-pictures/site/scenes').glob('SFT-??-O???'))
old+=sorted((root/'exports/midnight-fair/site/scenes').glob('SFT-??-O???'))
old+=sorted((root/'exports/beyond-reality/site/scenes').glob('SFT-??-O10??'))
assert len(old)==3200
prev={}
for key,tag in [('desktop','enterprise_desktop_1440x900_t1500.png'),('phone','mobile_390x844_t600.png')]:
 prev[key]=np.stack([encode(d/'renders'/tag) for d in old])

def compare():
 ds=[d for d in scenes() if check(d)=="pass"]
 if not ds:return
 stats={}
 for key,tag in [('desktop','enterprise_desktop_1440x900_t1500.png'),('phone','mobile_390x844_t600.png')]:
    feats=np.stack([encode(d/'renders'/tag) for d in ds])
    mat=feats@feats.T
    np.fill_diagonal(mat,-1)
    idx=np.triu_indices(len(ds),1)
    high=sorted([[ds[i].name,ds[j].name,round(float(mat[i,j]),6)] for i,j in zip(*np.where(np.triu(mat,1)>.85))],key=lambda x:-x[2])
    stats[key]=dict(count=len(ds),pairs_tested=len(idx[0]),max=float(mat.max()),mean=float(mat[idx].mean()),above_085=high,nearest={ds[i].name:[ds[int(row.argmax())].name,float(row.max())] for i,row in enumerate(mat)})
    m=feats@prev[key].T
    cross=[[ds[i].name,old[j].name,round(float(m[i,j]),6)] for i,j in zip(*np.where(m>.85))]
    stats[key]['previous_vs_new']=dict(count=m.size,max=float(m.max()),above_085=cross)
    print(key,len(ds),len(high),len(cross),flush=True)
 stats['method']='Quantized Xenova/dinov2-small ONNX. Full RGB frames, bicubic 224 × 224, ImageNet normalization. Cosine of L2-normalized CLS tokens per viewport. This still-image screen does not establish originality or human preference.'
 stats['weights_sha256']=hashlib.sha256(model.read_bytes()).hexdigest()
 Path('sim.tmp').write_text(json.dumps(stats,indent=2))
 Path('sim.tmp').replace('similarity.json')
 for team in ['type','spatial','product','studio']:
    ids={d.name for d in ds if d.parents[1].name==team}
    Path(team+'/similar.txt').write_text('\n'.join(f'{key} {i} {j} {v}' for key in ['desktop','phone'] for i,j,v in stats[key]['above_085']+stats[key]['previous_vs_new']['above_085'] if i in ids or j in ids)+'\n')
while True:
 try:compare()
 except Exception as e:print(e,flush=True)
 if len(sys.argv)==1 or Path('stopscan').exists():break
 time.sleep(18)
