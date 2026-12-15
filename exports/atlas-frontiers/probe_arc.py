import json, hashlib,collections,subprocess,shutil,pathlib,concurrent.futures as futures
from pathlib import Path
def read(p):return json.loads(p.read_text())
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def media(p):
 t=json.loads(subprocess.check_output([shutil.which('ffprobe'),'-v','error','-show_entries','format=duration:stream=codec_name,width,height,r_frame_rate','-of','json',str(p)]))
 return dict(path=str(p),sha=digest(p),duration=float(t['format']['duration']),streams=t['streams'])

movies=sorted([p for suffix in ['.webm','-tall.webm'] for p in Path('static/motion').glob('arc??'+suffix)])
with futures.ThreadPoolExecutor(4) as pool: films=list(pool.map(media,movies))
print(len(films),len(set(x['sha'] for x in films)),collections.Counter(x['duration'] for x in films))
print(collections.Counter(str(x['streams']) for x in films))
assert len(films)==200 and all(len(t['streams'])==2 and abs(t['duration']-12)<.1 for t in films)
Path('static/arc-films.json').write_text(json.dumps(films,indent=1))
