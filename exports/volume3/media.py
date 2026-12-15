# Derive block displacement from the original procedural films for predictive frame effects.
from pathlib import Path
import json,subprocess,numpy as np,base64,re
folder=Path('static/takes')
folder.mkdir(parents=True,exist_ok=True)
movies=[]
for i in range(25):
 source='SFT-09-O'+str(1466+i)
 d=Path('../beyond-reality/site/frontiers/scenes')/source
 meta=json.loads((d/'meta.json').read_text())
 assert 'Original procedural' in meta['media']['attribution']
 file=folder/(str(i)+'.webm')
 file.write_bytes(base64.b64decode(re.search('base64,([A-Za-z0-9+/=]+)',(d/'plate.ts').read_text())[1]))
 raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(file),'-vf','fps=8,scale=128:128,format=gray','-f','rawvideo','-'])
 f=np.frombuffer(raw,np.uint8).reshape(-1,128,128).astype('int16')
 pr=np.roll(f,1,axis=0)
 pad=np.pad(pr,((0,0),(6,6),(6,6)),mode='edge')
 flow=np.zeros((len(f),16,16,2),dtype='int8')
 best=np.ones(flow.shape[:-1])*1e6
 for y in range(-6,7,2):
    for x in range(-6,7,2):
        err=abs(f-pad[:,6+y:134+y,6+x:134+x]).reshape(len(f),16,8,16,8).sum((2,4))+(abs(x)+abs(y))*5
        flow[err<best]=[-x,-y]
        best=np.minimum(best,err)
 (folder/(str(i)+'.bin')).write_bytes(flow.tobytes())
 movies.append(dict(name=meta['title'],origin=source,file='/takes/'+file.name,frames=len(f),vectors='/takes/'+str(i)+'.bin'))
 print(i,meta['title'],len(f),np.mean(abs(flow)),flush=True)
(folder/'reels.json').write_text(json.dumps(movies))

