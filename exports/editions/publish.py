import html,json,sys,hashlib,zipfile
from pathlib import Path
site=Path('build')
import os
works=json.loads(Path(os.environ.get('FOLIO_ROWS','audit/works.json')).read_bytes())
def dump(x):return json.dumps(x,separators=(',',':'),ensure_ascii=False)
def sha(b):return hashlib.sha256(b).hexdigest()
def place(path,data):
 if not path.exists()or path.read_bytes()!=data:
    tmp=path.with_suffix(path.suffix+'.next')
    tmp.write_bytes(data)
    tmp.replace(path)
def publish(g):
 template=Path('frame.html').read_text()
 engine=(Path('audit/lib/'+g+'/draw.js').read_text()+';\n'+Path('audit/player/player.js').read_text()).replace('</script','<\\/script')
 out=[]
 for w in works:
    if w['division']!=g:continue
    key=w['id'];shard=key[1:3]
    d=site/'projects'/shard
    d.mkdir(exist_ok=True,parents=True)
    markup=template
    for k in ['title','brief','id','division']:markup=markup.replace('@'+k,html.escape(w[k]))
    data=dump(w).replace('<','\\u003c')
    content=markup.replace('@work',data).replace('@engine',engine).encode()
    assert b'src="http' not in content and b'@engine' not in content
    place(d/(key+'.html'),content)
    place(d/(key+'.json'),data.encode())
    out.append(dict(id=key,html=sha(content),json=sha(data.encode())))
 assert len(out)==2500
 Path('audit/files-'+g+'.json').write_text(dump(out));print(g,len(out),flush=True)
if __name__=='__main__':
 for g in sys.argv[1:]:publish(g)

