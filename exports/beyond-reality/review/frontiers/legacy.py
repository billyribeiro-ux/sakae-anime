from package import *
from collections import Counter
records=json.load(open('../sakae7/records.json'))
images=['mobile_390x844_t600.png','enterprise_desktop_1440x900_t1500.png']
audited={}
issues=[]
for r,path in records:
 key=r['id']
 old=Path(path)
 live=(dest if r['volume']==9 else dest/'archive')/'scenes'/key
 compared=(root/'inbox/14_multiturn_repair_and_honesty'/key if key[4:6]=='14' else old)
 v=json.load(open(live/'verdict.json'))
 sig=digest(live)
 if sig!=digest(old) or sig!=v['source_sha256'] or not v['pass']:issues.append((key,'verdict'))
 for filename in images:
    if not same(live/'renders'/filename,compared/'renders'/filename):issues.append((key,filename))
 audited[key]={'source_sha256':sig,'frames':{image:hashlib.sha256((live/'renders'/image).read_bytes()).hexdigest() for image in images}}
print(len(audited),len(set(v['source_sha256']for v in audited.values())),len(issues),issues[:5])
Path('legacy.json').write_text(json.dumps(audited,indent=1))
