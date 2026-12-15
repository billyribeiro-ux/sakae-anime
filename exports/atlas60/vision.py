from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import json,numpy as np,hashlib,sys,os,time
import onnxruntime as ort
base=Path('audit');out=Path('build')
opt=ort.SessionOptions();opt.intra_op_num_threads=1
model=next((Path.home()/'.cache/huggingface/hub/models--Xenova--dinov2-small/snapshots').glob('*/onnx/model_quantized.onnx'))
net=ort.InferenceSession(str(model),opt,providers=['CPUExecutionProvider'])
def vec(path):
 p=Path(path)
 key=hashlib.sha256(p.read_bytes()).hexdigest()
 if path.startswith('../'):
    store=Path(*p.parts[:2])/'features'/(key+'.npy')
    if store.is_file():return np.load(store)
 with Image.open(p)as im:
    a=np.asarray(im.convert('RGB').resize((224,224),Image.Resampling.BICUBIC))
 b=((a/255-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1).astype(np.float32)[None]
 v=net.run(None,{net.get_inputs()[0].name:b})[0][0,0]
 return v/np.linalg.norm(v)
def features(prev):
 if prev:
    files=json.loads((base/'originals.json').read_text());tag='old'
 else:
    files={s['id']:'build/thumb/'+s['id'][1:3]+'/'+s['id']+'.webp' for s in json.loads((out/'current.json').read_text())};tag='new'
 path=base/(tag+'.npy')
 data=np.load(path)if path.exists()else np.zeros((len(files),384),dtype=np.float32)
 ids=list(files)
 hashes=base/(tag+'.json')
 seen=json.loads(hashes.read_text()) if hashes.exists()else {}
 pending=[]
 for i,k in enumerate(ids):
    f=Path(files[k])
    if not f.exists():continue
    s=f.stat().st_mtime_ns
    if k not in seen or s!=seen[k] or not data[i].any():pending.append((i,str(f),s))
 print('new previews',len(pending),flush=True)
 def process(row):
    i,f,s=row
    return i,vec(f),s
 with ThreadPoolExecutor(max_workers=int(sys.argv[2]))as pool:
    for n,(i,v,s)in enumerate(pool.map(process,pending)):
        data[i]=v;seen[ids[i]]=s
        if n%2000==1999:print(n+1,flush=True)
 np.save(path,data);hashes.write_text(json.dumps(seen))
 print('features',len(seen),flush=True)
if __name__=='__main__' and sys.argv[1] in ('old','new'):features(sys.argv[1]=='old')
