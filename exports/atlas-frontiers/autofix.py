from pathlib import Path
import subprocess,hashlib,json,shutil,os
out=Path('autofix.json')
result=json.loads(out.read_text()) if out.exists() else {}
for f in Path('src').rglob('*.svelte'):
 sig=hashlib.sha256(f.read_bytes()).hexdigest()
 if result.get(str(f),{}).get('sig')==sig:continue
 req=dict(jsonrpc='2.0',method='tools/call',id=1,params=dict(name='svelte-autofixer',arguments=dict(code=f.read_text(),desired_svelte_version='5.60.2',filename=f.name)))
 r=subprocess.run([os.environ.get('SVELTE_MCP') or shutil.which('svelte-mcp') or 'svelte-mcp'],input=json.dumps(req)+'\n',capture_output=True,text=True)
 if not r.stdout: print(r.stderr[:250]);continue
 a=json.loads(r.stdout)['result']
 data=a.get('structuredContent') or json.loads(a['content'][0]['text'])
 print(str(f),data.get('issues'),flush=True)
 result[str(f)]=dict(sig=sig,result=data)
 out.write_text(json.dumps(result,indent=1))

