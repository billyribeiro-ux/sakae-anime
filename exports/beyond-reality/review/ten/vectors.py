from base import *
import numpy as np
from PIL import Image
import onnxruntime as ort
model=next((Path.home()/'.cache/huggingface/hub/models--Xenova--dinov2-small/snapshots').glob('*/onnx/model_quantized.onnx'))
opt=ort.SessionOptions()
opt.intra_op_num_threads=1
s=ort.InferenceSession(str(model),opt,providers=['CPUExecutionProvider'])
cache=base/'features'
cache.mkdir(exist_ok=True)
def encode(file):
 key=hashlib.sha256(file.read_bytes()).hexdigest()+'.npy'
 dest=cache/key
 if dest.exists():return np.load(dest)
 if (base.parent/'sakae8/features'/key).exists():return np.load(base.parent/'sakae8/features'/key)
 with Image.open(file) as im:
    img=np.asarray(im.convert('RGB').resize((224,224),Image.Resampling.BICUBIC))
 z=((img/255.-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1).astype(np.float32)[None]
 u=s.run(None,{s.get_inputs()[0].name:z})[0][0,0]
 u/=np.linalg.norm(u)
 np.save(dest,u)
 return u
oldrows=json.load(open(site.parent/'review/frontiers/records.json'))
if __name__=='__main__':
 for mode,tag in [('desktop','enterprise_desktop_1440x900_t1500'),('phone','mobile_390x844_t600')]:
    m=np.stack([encode(Path(d)/'renders'/(tag+'.png'))for r,d in oldrows])
    print(mode,m.shape,flush=True)
    np.save('old-'+mode,m)
    a=m@m.T
    print('historical',float(np.triu(a,1).max()),int((np.triu(a,1)>.85).sum()),flush=True)

