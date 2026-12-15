from pathlib import Path
import json,hashlib,collections,zipfile
from itertools import chain
here=Path(__file__).parent
groups=['press','depth','lab','workflow']
works={g:json.loads((here/'src/lib'/g/'works.json').read_text()) for g in groups}
folder=here/'static/scenes'
folder.mkdir(exist_ok=True)
ids=set();titles=set();hashes=set();catalog=[]
with zipfile.ZipFile(here/'static/Folio20.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 for i in range(2500):
    for j,g in enumerate(groups):
        w=works[g][i]
        key='F'+str(10001+i*4+j)
        if w['title'] in titles:w['title']+=' · '+w['collection']
        assert w['title']not in titles
        ids.add(key);titles.add(w['title'])
        h=hashlib.sha256(json.dumps({k:v for k,v in w.items()if k not in ('title','description','tags','seed','collection')},sort_keys=True).encode()).hexdigest()
        assert h not in hashes
        hashes.add(h)
        w.update(id=key,group=g)
        data=json.dumps(w,ensure_ascii=False,separators=(',',':'))
        path=folder/(key+'.json')
        if not path.exists() or path.read_text()!=data:path.write_text(data)
        z.writestr('scenes/'+path.name,data)
        catalog.append({k:w[k]for k in ['id','group','title','collection','tags']})
assert len(ids)==len(list(folder.glob('*.json')))==len(titles)==10000
(here/'static/index.json').write_text(json.dumps(catalog,separators=(',',':'),ensure_ascii=False))
print(len(titles),len(hashes),len(set(w['collection']for w in catalog)),len(set(chain.from_iterable(w['tags']for w in catalog))))

