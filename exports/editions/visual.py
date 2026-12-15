import numpy as np,onnxruntime as ort,json,time,os,hashlib,collections
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
root=Path('build')
rows=json.loads(Path(os.getenv('FOLIO_ROWS','audit/works.json')).read_text())
opt=ort.SessionOptions();opt.intra_op_num_threads=1
model=next((Path.home()/'.cache/huggingface/hub/models--Xenova--dinov2-small/snapshots').glob('*/onnx/model_quantized.onnx'))
net=ort.InferenceSession(str(model),opt,providers=['CPUExecutionProvider'])
ref=net.get_inputs()[0].name
def vector(im):
  v=np.array(im.convert("RGB").resize((224,224),Image.Resampling.BICUBIC),np.float32)
  data=((v/255-np.array([.485,.456,.406],np.float32))/np.array([.229,.224,.225],np.float32)).transpose(2,0,1)[None]
  a=net.run(None,{ref:data})[0][0,0]
  return a/np.linalg.norm(a)
def task(r):
  k=r['id'];path=root/'strips'/k[1:3]/(k+'.webp')
  with Image.open(path)as im:
    m=len(r['scenes'])
    assert im.size==(184*m,99)
    return [vector(im.crop((184*i,0,184*(i+1),99))) for i in range(m)]
def compute(first=0,end=None):
  x=[];start=time.time()
  for j in range(first,end or len(rows),500):
    path=Path('audit/block-'+str(j+int(os.getenv('FOLIO_OFFSET','0')))+'.npy')
    latest=max((root/'strips'/k[1:3]/(k+'.webp')).stat().st_mtime_ns for k in [r['id'] for r in rows[j:j+500]])
    if (os.getenv('RECHECK_METROPOLIS') and 50000<=j<52500) or not path.exists() or path.stat().st_mtime_ns<latest:
        with ThreadPoolExecutor(max_workers=15) as pool:
            a=np.vstack(list(pool.map(task,rows[j:j+500])))
        np.save(path,a)
    x.append(np.load(path));print('projects',j+500,'seconds',round(time.time()-start,1),flush=True)
  return np.vstack(x)
def compare(x):
  scores=np.zeros(len(x),np.float32);nn=np.zeros(len(x),int)
  for i in range(0,len(x),250):
    s=x[i:i+250]@x.T;s[np.arange(len(s)),i+np.arange(len(s))]=-2
    nn[i:i+250]=s.argmax(axis=1);scores[i:i+250]=s.max(axis=1)
  return scores,nn
if __name__=='__main__':
 X=compute();a=[];n=0
 for r in rows:
    m=len(r['scenes']);q=X[n:n+m];n+=m
    a.append(q[np.rint(np.linspace(0,m-1,6)).astype(int)].reshape(-1))
 assert n==len(X)
 mat=np.stack(a)/np.sqrt(np.float32(6))
 start,near=compare(mat[:,:384]*np.sqrt(np.float32(6)))
 seq,best=compare(mat)
 print('opening and sequence',np.percentile(start,[50,90,100]),np.percentile(seq,[50,90,100]),sum(seq>.85),sum(seq>.95))
 entries={r['id']:[rows[best[i]]['id'],round(float(seq[i]),6),rows[near[i]]['id'],round(float(start[i]),6)]for i,r in enumerate(rows)}
 dest=Path(os.getenv('FOLIO_STAGE','build'));dest.mkdir(exist_ok=True)
 (dest/'similar.json').write_text(json.dumps(entries,separators=(',',':')))
 report={'n':len(rows),'shots':n,'pairs':len(rows)*(len(rows)-1)//2,'opening85':int((start>.85).sum()),'sequence85':int((seq>.85).sum()),'sequence95':int((seq>.95).sum()),'median':round(float(np.median(seq)),5),'maximum':round(float(seq.max()),6)}
 report.update(newSequence85=int((seq[40000:]>.85).sum()),newOpening85=int((start[40000:]>.85).sum()))
 Path('audit/visual.json').write_text(json.dumps(report))

