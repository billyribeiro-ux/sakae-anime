from base import *
path=Path.home()/'.local/share/mise/installs/node/24.22.0/bin/svelte-mcp'
out=Path('af.json')
res=json.loads(out.read_text())if out.exists()else{}
files=[f for t in ['product','product_remix'] for f in Path('glide/app/src/lib/'+t).glob('*.svelte')]
out=Path('glide/af.json')
res={}
for f in files:
 if not f.exists():continue
 sig=hashlib.sha256(f.read_bytes()).hexdigest()
 if res.get(str(f),{}).get('sig')==sig:continue
 args=dict(code=f.read_text(),desired_svelte_version="5.60.2",filename=f.name)
 obj=dict(jsonrpc="2.0",id=1,method="tools/call",params=dict(name="svelte-autofixer",arguments=args))
 a=subprocess.run([str(path)],input=json.dumps(obj)+'\n',capture_output=True,text=True,timeout=50)
 if not a.stdout:print('empty',a.stderr[:240]);continue
 r=json.loads(a.stdout)['result']
 v=r.get('structuredContent',r['content'][0]['text'])
 print(f,str(v)[:490],flush=True)
 res[str(f)]=dict(sig=sig,result=v)
 out.write_text(json.dumps(res,indent=1))
