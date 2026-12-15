from pathlib import Path
import numpy as np,hashlib,json,time,sys
from PIL import Image
import onnxruntime as ort
from concurrent.futures import ThreadPoolExecutor
home=Path(__file__).parent
cache=home/'features'
cache.mkdir(exist_ok=True)
opt=ort.SessionOptions()
opt.intra_op_num_threads=1
model=next((Path.home()/'.cache/huggingface/hub/models--Xenova--dinov2-small/snapshots').glob('*/onnx/model_quantized.onnx'))
net=ort.InferenceSession(str(model),opt,providers=['CPUExecutionProvider'])
def file(key):
 f=home/'settled'/(key+'.webp')
 return f if f.exists()else home/'images'/(key+'.webp')
def vec(key):
 f=file(key)
 if not f.exists():return None
 path=cache/(hashlib.sha256(f.read_bytes()).hexdigest()+'.npy')
 if path.exists():return np.load(path)
 with Image.open(f) as im:
    a=np.asarray(im.convert('RGB').resize((224,224),Image.Resampling.BICUBIC))
 b=((a/255-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1).astype(np.float32)[None]
 v=net.run(None,{net.get_inputs()[0].name:b})[0][0,0];v/=np.linalg.norm(v);np.save(path,v)
 return v
rows=json.loads((home/'static/index.json').read_text())
start=time.time()
with ThreadPoolExecutor(max_workers=int(sys.argv[1]))as pool:
 vectors=list(pool.map(vec,[r['id']for r in rows]))
print(len(list(cache.glob('*.npy'))),time.time()-start,flush=True)
pairs=[]
for i,v in enumerate(vectors):
 if v is not None:pairs.append((rows[i]['id'],v))
X=np.stack([v for k,v in pairs]);ids=[k for k,v in pairs]
res={}
for i in range(0,len(ids),200):
 block=X[i:i+200]@X.T
 for j,row in enumerate(block):
    row[i+j]=-1
    n=np.argmax(row)
    res[ids[i+j]]=[ids[n],float(row[n])]
print('N, p50/90/max, over 0.85',len(res),np.quantile([v for k,v in res.values()],[.5,.9,1]),sum(v>.85 for k,v in res.values()))
(home/('matches.json' if len(res)==10000 else 'preview-matches.json')).write_text(json.dumps(res))

